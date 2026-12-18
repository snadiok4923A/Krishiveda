import{r as e,t}from"./rolldown-runtime-hePW80VL.js";import{a as n,c as r,d as i,f as a,i as o,l as s,n as c,o as l,p as u,r as d,s as f,t as p,u as m}from"./r3f-B6xtISIP.js";import{$ as h,B as g,D as _,E as v,G as y,I as b,K as x,L as ee,M as te,N as ne,O as re,P as ie,Q as ae,S as oe,T as se,U as ce,W as le,Y as ue,Z as de,_ as fe,b as S,j as C,k as pe,nt as w,q as me,rt as he,tt as ge,v as T,w as _e,y as ve,z as ye}from"./post-B8AzgBN5.js";import{n as be,r as xe,t as Se}from"./motion-CNdmYaWK.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var Ce=t((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`);function o(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var s=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function c(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return o(e,t,null,r)},e.flushSync=function(e){var t=s.T,n=i.p;try{if(s.T=null,i.p=2,e)return e()}finally{s.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=c(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=c(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return s.H.useFormState(e,t,n)},e.useFormStatus=function(){return s.H.useHostTransitionStatus()},e.version=`19.2.8`})),we=t(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=Ce()})),Te=t((e=>{var t=a(),n=u(),r=we();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function o(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function s(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function c(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d(e){if(s(e)!==e)throw Error(i(188))}function f(e){var t=e.alternate;if(!t){if(t=s(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var o=a.alternate;if(o===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===o.child){for(o=a.child;o;){if(o===n)return d(a),e;if(o===r)return d(a),t;o=o.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=o;else{for(var c=!1,l=a.child;l;){if(l===n){c=!0,n=a,r=o;break}if(l===r){c=!0,r=a,n=o;break}l=l.sibling}if(!c){for(l=o.child;l;){if(l===n){c=!0,n=o,r=a;break}if(l===r){c=!0,r=o,n=a;break}l=l.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}var m=Object.assign,h=Symbol.for(`react.element`),g=Symbol.for(`react.transitional.element`),_=Symbol.for(`react.portal`),v=Symbol.for(`react.fragment`),y=Symbol.for(`react.strict_mode`),b=Symbol.for(`react.profiler`),x=Symbol.for(`react.consumer`),ee=Symbol.for(`react.context`),te=Symbol.for(`react.forward_ref`),ne=Symbol.for(`react.suspense`),re=Symbol.for(`react.suspense_list`),ie=Symbol.for(`react.memo`),ae=Symbol.for(`react.lazy`),oe=Symbol.for(`react.activity`),se=Symbol.for(`react.memo_cache_sentinel`),ce=Symbol.iterator;function le(e){return typeof e!=`object`||!e?null:(e=ce&&e[ce]||e[`@@iterator`],typeof e==`function`?e:null)}var ue=Symbol.for(`react.client.reference`);function de(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===ue?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case v:return`Fragment`;case b:return`Profiler`;case y:return`StrictMode`;case ne:return`Suspense`;case re:return`SuspenseList`;case oe:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case _:return`Portal`;case ee:return e.displayName||`Context`;case x:return(e._context.displayName||`Context`)+`.Consumer`;case te:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||``,e=e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case ie:return t=e.displayName||null,t===null?de(e.type)||`Memo`:t;case ae:t=e._payload,e=e._init;try{return de(e(t))}catch{}}return null}var fe=Array.isArray,S=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,C=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,pe={pending:!1,data:null,method:null,action:null},w=[],me=-1;function he(e){return{current:e}}function ge(e){0>me||(e.current=w[me],w[me]=null,me--)}function T(e,t){me++,w[me]=e.current,e.current=t}var _e=he(null),ve=he(null),ye=he(null),be=he(null);function xe(e,t){switch(T(ye,t),T(ve,e),T(_e,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Vd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Vd(t),e=Hd(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}ge(_e),T(_e,e)}function Se(){ge(_e),ge(ve),ge(ye)}function Ce(e){e.memoizedState!==null&&T(be,e);var t=_e.current,n=Hd(t,e.type);t!==n&&(T(ve,e),T(_e,n))}function Te(e){ve.current===e&&(ge(_e),ge(ve)),be.current===e&&(ge(be),Qf._currentValue=pe)}var Ee,E;function De(e){if(Ee===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Ee=t&&t[1]||``,E=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Ee+e+E}var Oe=!1;function ke(e,t){if(!e||Oe)return``;Oe=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Oe=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?De(n):``}function Ae(e,t){switch(e.tag){case 26:case 27:case 5:return De(e.type);case 16:return De(`Lazy`);case 13:return e.child!==t&&t!==null?De(`Suspense Fallback`):De(`Suspense`);case 19:return De(`SuspenseList`);case 0:case 15:return ke(e.type,!1);case 11:return ke(e.type.render,!1);case 1:return ke(e.type,!0);case 31:return De(`Activity`);default:return``}}function je(e){try{var t=``,n=null;do t+=Ae(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Me=Object.prototype.hasOwnProperty,Ne=t.unstable_scheduleCallback,Pe=t.unstable_cancelCallback,Fe=t.unstable_shouldYield,Ie=t.unstable_requestPaint,Le=t.unstable_now,Re=t.unstable_getCurrentPriorityLevel,ze=t.unstable_ImmediatePriority,Be=t.unstable_UserBlockingPriority,Ve=t.unstable_NormalPriority,He=t.unstable_LowPriority,Ue=t.unstable_IdlePriority,We=t.log,Ge=t.unstable_setDisableYieldValue,Ke=null,qe=null;function D(e){if(typeof We==`function`&&Ge(e),qe&&typeof qe.setStrictMode==`function`)try{qe.setStrictMode(Ke,e)}catch{}}var Je=Math.clz32?Math.clz32:Ze,Ye=Math.log,Xe=Math.LN2;function Ze(e){return e>>>=0,e===0?32:31-(Ye(e)/Xe|0)|0}var Qe=256,O=262144,$e=4194304;function et(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function tt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=et(n))):i=et(o):i=et(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=et(n))):i=et(o)):i=et(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function nt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function rt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function it(){var e=$e;return $e<<=1,!($e&62914560)&&($e=4194304),e}function at(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ot(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function st(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Je(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&ct(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function ct(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Je(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function lt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Je(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function ut(e,t){var n=t&-t;return n=n&42?1:dt(n),(n&(e.suspendedLanes|t))===0?n:0}function dt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ft(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function pt(){var e=C.p;return e===0?(e=window.event,e===void 0?32:mp(e.type)):e}function mt(e,t){var n=C.p;try{return C.p=e,t()}finally{C.p=n}}var ht=Math.random().toString(36).slice(2),k=`__reactFiber$`+ht,gt=`__reactProps$`+ht,_t=`__reactContainer$`+ht,vt=`__reactEvents$`+ht,yt=`__reactListeners$`+ht,bt=`__reactHandles$`+ht,xt=`__reactResources$`+ht,St=`__reactMarker$`+ht;function Ct(e){delete e[k],delete e[gt],delete e[vt],delete e[yt],delete e[bt]}function wt(e){var t=e[k];if(t)return t;for(var n=e.parentNode;n;){if(t=n[_t]||n[k]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=df(e);e!==null;){if(n=e[k])return n;e=df(e)}return t}e=n,n=e.parentNode}return null}function A(e){if(e=e[k]||e[_t]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Tt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Et(e){var t=e[xt];return t||(t=e[xt]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function j(e){e[St]=!0}var Dt=new Set,Ot={};function kt(e,t){At(e,t),At(e+`Capture`,t)}function At(e,t){for(Ot[e]=t,e=0;e<t.length;e++)Dt.add(t[e])}var jt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Mt={},Nt={};function Pt(e){return Me.call(Nt,e)?!0:Me.call(Mt,e)?!1:jt.test(e)?Nt[e]=!0:(Mt[e]=!0,!1)}function Ft(e,t,n){if(Pt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}}function It(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function Lt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}function Rt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function zt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function Bt(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Vt(e){if(!e._valueTracker){var t=zt(e)?`checked`:`value`;e._valueTracker=Bt(e,t,``+e[t])}}function Ht(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=zt(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}function Ut(e){if(e=e||(typeof document<`u`?document:void 0),e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var Wt=/[\n"\\]/g;function Gt(e){return e.replace(Wt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function M(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Rt(t)):e.value!==``+Rt(t)&&(e.value=``+Rt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):P(e,o,Rt(n)):P(e,o,Rt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Rt(s):e.removeAttribute(`name`)}function N(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Vt(e);return}n=n==null?``:``+Rt(n),t=t==null?n:``+Rt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r=r??i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Vt(e)}function P(e,t,n){t===`number`&&Ut(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function Kt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Rt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function qt(e,t,n){if(t!=null&&(t=``+Rt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+Rt(n)}function Jt(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(fe(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??(n=``),t=n}n=Rt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Vt(e)}function Yt(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Xt=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function Zt(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||Xt.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Qt(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&Zt(e,a,r)}else for(var o in t)t.hasOwnProperty(o)&&Zt(e,o,t[o])}function $t(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var en=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),tn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function nn(e){return tn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function rn(){}var an=null;function on(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var sn=null,cn=null;function ln(e){var t=A(e);if(t&&(e=t.stateNode)){var n=e[gt]||null;a:switch(e=t.stateNode,t.type){case`input`:if(M(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Gt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[gt]||null;if(!a)throw Error(i(90));M(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Ht(r)}break a;case`textarea`:qt(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&Kt(e,!!n.multiple,t,!1)}}}var un=!1;function dn(e,t,n){if(un)return e(t,n);un=!0;try{return e(t)}finally{if(un=!1,(sn!==null||cn!==null)&&(bu(),sn&&(t=sn,e=cn,cn=sn=null,ln(t),e)))for(t=0;t<e.length;t++)ln(e[t])}}function fn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[gt]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var pn=!(typeof window>`u`||window.document===void 0||window.document.createElement===void 0),mn=!1;if(pn)try{var hn={};Object.defineProperty(hn,"passive",{get:function(){mn=!0}}),window.addEventListener(`test`,hn,hn),window.removeEventListener(`test`,hn,hn)}catch{mn=!1}var gn=null,_n=null,vn=null;function yn(){if(vn)return vn;var e,t=_n,n=t.length,r,i=`value`in gn?gn.value:gn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return vn=i.slice(e,1<r?1-r:void 0)}function bn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function xn(){return!0}function Sn(){return!1}function Cn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?xn:Sn,this.isPropagationStopped=Sn,this}return m(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=xn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=xn)},persist:function(){},isPersistent:xn}),t}var wn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Tn=Cn(wn),En=m({},wn,{view:0,detail:0}),Dn=Cn(En),On,kn,An,jn=m({},En,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Hn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==An&&(An&&e.type===`mousemove`?(On=e.screenX-An.screenX,kn=e.screenY-An.screenY):kn=On=0,An=e),On)},movementY:function(e){return`movementY`in e?e.movementY:kn}}),Mn=Cn(jn),Nn=Cn(m({},jn,{dataTransfer:0})),Pn=Cn(m({},En,{relatedTarget:0})),Fn=Cn(m({},wn,{animationName:0,elapsedTime:0,pseudoElement:0})),In=Cn(m({},wn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Ln=Cn(m({},wn,{data:0})),Rn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},zn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Bn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Vn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Bn[e])?!!t[e]:!1}function Hn(){return Vn}var Un=Cn(m({},En,{key:function(e){if(e.key){var t=Rn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=bn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?zn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Hn,charCode:function(e){return e.type===`keypress`?bn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?bn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Wn=Cn(m({},jn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Gn=Cn(m({},En,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Hn})),Kn=Cn(m({},wn,{propertyName:0,elapsedTime:0,pseudoElement:0})),qn=Cn(m({},jn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),Jn=Cn(m({},wn,{newState:0,oldState:0})),Yn=[9,13,27,32],Xn=pn&&`CompositionEvent`in window,Zn=null;pn&&`documentMode`in document&&(Zn=document.documentMode);var F=pn&&`TextEvent`in window&&!Zn,Qn=pn&&(!Xn||Zn&&8<Zn&&11>=Zn),$n=` `,er=!1;function tr(e,t){switch(e){case`keyup`:return Yn.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function nr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var rr=!1;function ir(e,t){switch(e){case`compositionend`:return nr(t);case`keypress`:return t.which===32?(er=!0,$n):null;case`textInput`:return e=t.data,e===$n&&er?null:e;default:return null}}function ar(e,t){if(rr)return e===`compositionend`||!Xn&&tr(e,t)?(e=yn(),vn=_n=gn=null,rr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return Qn&&t.locale!==`ko`?null:t.data;default:return null}}var or={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function sr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!or[e.type]:t===`textarea`}function cr(e,t,n,r){sn?cn?cn.push(r):cn=[r]:sn=r,t=Ed(t,`onChange`),0<t.length&&(n=new Tn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var lr=null,ur=null;function dr(e){yd(e,0)}function fr(e){if(Ht(Tt(e)))return e}function pr(e,t){if(e===`change`)return t}var mr=!1;if(pn){var hr;if(pn){var gr=`oninput`in document;if(!gr){var _r=document.createElement(`div`);_r.setAttribute(`oninput`,`return;`),gr=typeof _r.oninput==`function`}hr=gr}else hr=!1;mr=hr&&(!document.documentMode||9<document.documentMode)}function vr(){lr&&(lr.detachEvent(`onpropertychange`,yr),ur=lr=null)}function yr(e){if(e.propertyName===`value`&&fr(ur)){var t=[];cr(t,ur,e,on(e)),dn(dr,t)}}function br(e,t,n){e===`focusin`?(vr(),lr=t,ur=n,lr.attachEvent(`onpropertychange`,yr)):e===`focusout`&&vr()}function xr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return fr(ur)}function Sr(e,t){if(e===`click`)return fr(t)}function Cr(e,t){if(e===`input`||e===`change`)return fr(t)}function wr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Tr=typeof Object.is==`function`?Object.is:wr;function Er(e,t){if(Tr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Me.call(t,i)||!Tr(e[i],t[i]))return!1}return!0}function Dr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Or(e,t){var n=Dr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Dr(n)}}function kr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?kr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ar(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Ut(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ut(e.document)}return t}function jr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Mr=pn&&`documentMode`in document&&11>=document.documentMode,Nr=null,Pr=null,Fr=null,Ir=!1;function Lr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ir||Nr==null||Nr!==Ut(r)||(r=Nr,`selectionStart`in r&&jr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Fr&&Er(Fr,r)||(Fr=r,r=Ed(Pr,`onSelect`),0<r.length&&(t=new Tn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Nr)))}function Rr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var zr={animationend:Rr(`Animation`,`AnimationEnd`),animationiteration:Rr(`Animation`,`AnimationIteration`),animationstart:Rr(`Animation`,`AnimationStart`),transitionrun:Rr(`Transition`,`TransitionRun`),transitionstart:Rr(`Transition`,`TransitionStart`),transitioncancel:Rr(`Transition`,`TransitionCancel`),transitionend:Rr(`Transition`,`TransitionEnd`)},Br={},Vr={};pn&&(Vr=document.createElement(`div`).style,`AnimationEvent`in window||(delete zr.animationend.animation,delete zr.animationiteration.animation,delete zr.animationstart.animation),`TransitionEvent`in window||delete zr.transitionend.transition);function Hr(e){if(Br[e])return Br[e];if(!zr[e])return e;var t=zr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Vr)return Br[e]=t[n];return e}var Ur=Hr(`animationend`),Wr=Hr(`animationiteration`),Gr=Hr(`animationstart`),Kr=Hr(`transitionrun`),qr=Hr(`transitionstart`),Jr=Hr(`transitioncancel`),Yr=Hr(`transitionend`),Xr=new Map,Zr=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Zr.push(`scrollEnd`);function Qr(e,t){Xr.set(e,t),kt(t,[e])}var $r=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},ei=[],ti=0,ni=0;function ri(){for(var e=ti,t=ni=ti=0;t<e;){var n=ei[t];ei[t++]=null;var r=ei[t];ei[t++]=null;var i=ei[t];ei[t++]=null;var a=ei[t];if(ei[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&si(n,i,a)}}function ii(e,t,n,r){ei[ti++]=e,ei[ti++]=t,ei[ti++]=n,ei[ti++]=r,ni|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function ai(e,t,n,r){return ii(e,t,n,r),ci(e)}function oi(e,t){return ii(e,null,null,t),ci(e)}function si(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Je(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function ci(e){if(50<du)throw du=0,fu=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var li={};function ui(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function di(e,t,n,r){return new ui(e,t,n,r)}function fi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function pi(e,t){var n=e.alternate;return n===null?(n=di(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function mi(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function hi(e,t,n,r,a,o){var s=0;if(r=e,typeof e==`function`)fi(e)&&(s=1);else if(typeof e==`string`)s=Uf(e,n,_e.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(e){case oe:return e=di(31,n,t,a),e.elementType=oe,e.lanes=o,e;case v:return gi(n.children,a,o,t);case y:s=8,a|=24;break;case b:return e=di(12,n,t,a|2),e.elementType=b,e.lanes=o,e;case ne:return e=di(13,n,t,a),e.elementType=ne,e.lanes=o,e;case re:return e=di(19,n,t,a),e.elementType=re,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case ee:s=10;break a;case x:s=9;break a;case te:s=11;break a;case ie:s=14;break a;case ae:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=di(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function gi(e,t,n,r){return e=di(7,e,r,t),e.lanes=n,e}function _i(e,t,n){return e=di(6,e,null,t),e.lanes=n,e}function vi(e){var t=di(18,null,null,0);return t.stateNode=e,t}function yi(e,t,n){return t=di(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var bi=new WeakMap;function xi(e,t){if(typeof e==`object`&&e){var n=bi.get(e);return n===void 0?(t={value:e,source:t,stack:je(t)},bi.set(e,t),t):n}return{value:e,source:t,stack:je(t)}}var Si=[],Ci=0,wi=null,Ti=0,Ei=[],Di=0,Oi=null,ki=1,Ai=``;function ji(e,t){Si[Ci++]=Ti,Si[Ci++]=wi,wi=e,Ti=t}function Mi(e,t,n){Ei[Di++]=ki,Ei[Di++]=Ai,Ei[Di++]=Oi,Oi=e;var r=ki;e=Ai;var i=32-Je(r)-1;r&=~(1<<i),n+=1;var a=32-Je(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,ki=1<<32-Je(t)+i|n<<i|r,Ai=a+e}else ki=1<<a|n<<i|r,Ai=e}function Ni(e){e.return!==null&&(ji(e,1),Mi(e,1,0))}function Pi(e){for(;e===wi;)wi=Si[--Ci],Si[Ci]=null,Ti=Si[--Ci],Si[Ci]=null;for(;e===Oi;)Oi=Ei[--Di],Ei[Di]=null,Ai=Ei[--Di],Ei[Di]=null,ki=Ei[--Di],Ei[Di]=null}function Fi(e,t){Ei[Di++]=ki,Ei[Di++]=Ai,Ei[Di++]=Oi,ki=t.id,Ai=t.overflow,Oi=e}var Ii=null,I=null,L=!1,Li=null,Ri=!1,zi=Error(i(519));function Bi(e){throw Ki(xi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),zi}function Vi(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[k]=e,t[gt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<_d.length;n++)Q(_d[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),N(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),Jt(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||Md(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=rn),t=!0):t=!1,t||Bi(e,!0)}function Hi(e){for(Ii=e.return;Ii;)switch(Ii.tag){case 5:case 31:case 13:Ri=!1;return;case 27:case 3:Ri=!0;return;default:Ii=Ii.return}}function Ui(e){if(e!==Ii)return!1;if(!L)return Hi(e),L=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||Ud(e.type,e.memoizedProps)),n=!n),n&&I&&Bi(e),Hi(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));I=uf(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));I=uf(e)}else t===27?(t=I,Zd(e.type)?(e=lf,lf=null,I=e):I=t):I=Ii?cf(e.stateNode.nextSibling):null;return!0}function Wi(){I=Ii=null,L=!1}function Gi(){var e=Li;return e!==null&&(Zl===null?Zl=e:Zl.push.apply(Zl,e),Li=null),e}function Ki(e){Li===null?Li=[e]:Li.push(e)}var qi=he(null),Ji=null,Yi=null;function Xi(e,t,n){T(qi,t._currentValue),t._currentValue=n}function Zi(e){e._currentValue=qi.current,ge(qi)}function Qi(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function $i(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Qi(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Qi(s,n,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function ea(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Tr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===be.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[Qf]:e.push(Qf))}a=a.return}e!==null&&$i(t,e,n,r),t.flags|=262144}function ta(e){for(e=e.firstContext;e!==null;){if(!Tr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function na(e){Ji=e,Yi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ra(e){return aa(Ji,e)}function ia(e,t){return Ji===null&&na(e),aa(e,t)}function aa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Yi===null){if(e===null)throw Error(i(308));Yi=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Yi=Yi.next=t;return n}var oa=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},sa=t.unstable_scheduleCallback,ca=t.unstable_NormalPriority,la={$$typeof:ee,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ua(){return{controller:new oa,data:new Map,refCount:0}}function da(e){e.refCount--,e.refCount===0&&sa(ca,function(){e.controller.abort()})}var fa=null,pa=0,ma=0,ha=null;function ga(e,t){if(fa===null){var n=fa=[];pa=0,ma=dd(),ha={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return pa++,t.then(_a,_a),t}function _a(){if(--pa===0&&fa!==null){ha!==null&&(ha.status=`fulfilled`);var e=fa;fa=null,ma=0,ha=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function va(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var ya=S.S;S.S=function(e,t){eu=Le(),typeof t==`object`&&t&&typeof t.then==`function`&&ga(e,t),ya!==null&&ya(e,t)};var ba=he(null);function xa(){var e=ba.current;return e===null?K.pooledCache:e}function Sa(e,t){t===null?T(ba,ba.current):T(ba,t.pool)}function Ca(){var e=xa();return e===null?null:{parent:la._currentValue,pool:e}}var wa=Error(i(460)),Ta=Error(i(474)),Ea=Error(i(542)),Da={then:function(){}};function Oa(e){return e=e.status,e===`fulfilled`||e===`rejected`}function ka(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(rn,rn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Na(e),e;default:if(typeof t.status==`string`)t.then(rn,rn);else{if(e=K,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Na(e),e}throw ja=t,wa}}function Aa(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(ja=e,wa):e}}var ja=null;function Ma(){if(ja===null)throw Error(i(459));var e=ja;return ja=null,e}function Na(e){if(e===wa||e===Ea)throw Error(i(483))}var Pa=null,Fa=0;function Ia(e){var t=Fa;return Fa+=1,Pa===null&&(Pa=[]),ka(Pa,e,t)}function La(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function Ra(e,t){throw t.$$typeof===h?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function za(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=pi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=67108866,n):(r=r.index,r<n?(t.flags|=67108866,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=_i(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===v?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===ae&&Aa(i)===t.type)?(t=a(t,n.props),La(t,n),t.return=e,t):(t=hi(n.type,n.key,n.props,null,e.mode,r),La(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=yi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=gi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=_i(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case g:return n=hi(t.type,t.key,t.props,null,e.mode,n),La(n,t),n.return=e,n;case _:return t=yi(t,e.mode,n),t.return=e,t;case ae:return t=Aa(t),f(e,t,n)}if(fe(t)||le(t))return t=gi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,Ia(t),n);if(t.$$typeof===ee)return f(e,ia(e,t),n);Ra(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case g:return n.key===i?l(e,t,n,r):null;case _:return n.key===i?u(e,t,n,r):null;case ae:return n=Aa(n),p(e,t,n,r)}if(fe(n)||le(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,Ia(n),r);if(n.$$typeof===ee)return p(e,t,ia(e,n),r);Ra(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case g:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case _:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case ae:return r=Aa(r),m(e,t,n,r,i)}if(fe(r)||le(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,Ia(r),i);if(r.$$typeof===ee)return m(e,t,n,ia(t,r),i);Ra(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),L&&ji(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return L&&ji(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),L&&ji(i,h),l}function y(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),L&&ji(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return L&&ji(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),L&&ji(a,g),u}function b(e,r,o,c){if(typeof o==`object`&&o&&o.type===v&&o.key===null&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case g:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===v){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===ae&&Aa(l)===r.type){n(e,r.sibling),c=a(r,o.props),La(c,o),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}o.type===v?(c=gi(o.props.children,e.mode,c,o.key),c.return=e,e=c):(c=hi(o.type,o.key,o.props,null,e.mode,c),La(c,o),c.return=e,e=c)}return s(e);case _:a:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}c=yi(o,e.mode,c),c.return=e,e=c}return s(e);case ae:return o=Aa(o),b(e,r,o,c)}if(fe(o))return h(e,r,o,c);if(le(o)){if(l=le(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),y(e,r,o,c)}if(typeof o.then==`function`)return b(e,r,Ia(o),c);if(o.$$typeof===ee)return b(e,r,ia(e,o),c);Ra(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=_i(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{Fa=0;var i=b(e,t,n,r);return Pa=null,i}catch(t){if(t===wa||t===Ea)throw t;var a=di(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Ba=za(!0),Va=za(!1),Ha=!1;function Ua(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Wa(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ga(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ka(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,G&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=ci(e),si(e,null,n),t}return ii(e,r,t,n),ci(e)}function qa(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,lt(e,n)}}function Ja(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Ya=!1;function Xa(){if(Ya){var e=ha;if(e!==null)throw e}}function Za(e,t,n,r){Ya=!1;var i=e.updateQueue;Ha=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(J&f)===f:(r&f)===f){f!==0&&f===ma&&(Ya=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var h=e,g=s;f=t;var _=n;switch(g.tag){case 1:if(h=g.payload,typeof h==`function`){d=h.call(_,d,f);break a}d=h;break a;case 3:h.flags=h.flags&-65537|128;case 0:if(h=g.payload,f=typeof h==`function`?h.call(_,d,f):h,f==null)break a;d=m({},d,f);break a;case 2:Ha=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Gl|=o,e.lanes=o,e.memoizedState=d}}function Qa(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function $a(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Qa(n[e],t)}var eo=he(null),to=he(0);function no(e,t){e=Wl,T(to,e),T(eo,t),Wl=e|t.baseLanes}function ro(){T(to,Wl),T(eo,eo.current)}function io(){Wl=to.current,ge(eo),ge(to)}var ao=he(null),oo=null;function so(e){var t=e.alternate;T(R,R.current&1),T(ao,e),oo===null&&(t===null||eo.current!==null||t.memoizedState!==null)&&(oo=e)}function co(e){T(R,R.current),T(ao,e),oo===null&&(oo=e)}function lo(e){e.tag===22?(T(R,R.current),T(ao,e),oo===null&&(oo=e)):uo(e)}function uo(){T(R,R.current),T(ao,ao.current)}function fo(e){ge(ao),oo===e&&(oo=null),ge(R)}var R=he(0);function po(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||af(n)||of(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===`forwards`||t.memoizedProps.revealOrder===`backwards`||t.memoizedProps.revealOrder===`unstable_legacy-backwards`||t.memoizedProps.revealOrder===`together`)){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var mo=0,z=null,B=null,ho=null,go=!1,_o=!1,vo=!1,yo=0,bo=0,xo=null,So=0;function V(){throw Error(i(321))}function Co(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Tr(e[n],t[n]))return!1;return!0}function wo(e,t,n,r,i,a){return mo=a,z=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,S.H=e===null||e.memoizedState===null?Bs:Vs,vo=!1,a=n(r,i),vo=!1,_o&&(a=Eo(t,n,r,i)),To(e),a}function To(e){S.H=zs;var t=B!==null&&B.next!==null;if(mo=0,ho=B=z=null,go=!1,bo=0,xo=null,t)throw Error(i(300));e===null||ic||(e=e.dependencies,e!==null&&ta(e)&&(ic=!0))}function Eo(e,t,n,r){z=e;var a=0;do{if(_o&&(xo=null),bo=0,_o=!1,25<=a)throw Error(i(301));if(a+=1,ho=B=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}S.H=Hs,o=t(n,r)}while(_o);return o}function Do(){var e=S.H,t=e.useState()[0];return t=typeof t.then==`function`?No(t):t,e=e.useState()[0],(B===null?null:B.memoizedState)!==e&&(z.flags|=1024),t}function Oo(){var e=yo!==0;return yo=0,e}function ko(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Ao(e){if(go){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}go=!1}mo=0,ho=B=z=null,_o=!1,bo=yo=0,xo=null}function jo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ho===null?z.memoizedState=ho=e:ho=ho.next=e,ho}function H(){if(B===null){var e=z.alternate;e=e===null?null:e.memoizedState}else e=B.next;var t=ho===null?z.memoizedState:ho.next;if(t!==null)ho=t,B=e;else{if(e===null)throw z.alternate===null?Error(i(467)):Error(i(310));B=e,e={memoizedState:B.memoizedState,baseState:B.baseState,baseQueue:B.baseQueue,queue:B.queue,next:null},ho===null?z.memoizedState=ho=e:ho=ho.next=e}return ho}function Mo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function No(e){var t=bo;return bo+=1,xo===null&&(xo=[]),e=ka(xo,e,t),t=z,(ho===null?t.memoizedState:ho.next)===null&&(t=t.alternate,S.H=t===null||t.memoizedState===null?Bs:Vs),e}function Po(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return No(e);if(e.$$typeof===ee)return ra(e)}throw Error(i(438,String(e)))}function Fo(e){var t=null,n=z.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=z.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??(t={data:[],index:0}),n===null&&(n=Mo(),z.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=se;return t.index++,n}function Io(e,t){return typeof t==`function`?t(e):t}function Lo(e){return Ro(H(),B,e)}function Ro(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(mo&f)===f:(J&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===ma&&(d=!0);else if((mo&p)===p){u=u.next,p===ma&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,z.lanes|=p,Gl|=p;f=u.action,vo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,z.lanes|=f,Gl|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Tr(o,e.memoizedState)&&(ic=!0,d&&(n=ha,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function zo(e){var t=H(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Tr(o,t.memoizedState)||(ic=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Bo(e,t,n){var r=z,a=H(),o=L;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Tr((B||a).memoizedState,n);if(s&&(a.memoizedState=n,ic=!0),a=a.queue,ds(Uo.bind(null,r,a,e),[e]),a.getSnapshot!==t||s||ho!==null&&ho.memoizedState.tag&1){if(r.flags|=2048,os(9,{destroy:void 0},Ho.bind(null,r,a,n,t),null),K===null)throw Error(i(349));o||mo&127||Vo(r,t,n)}return n}function Vo(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=z.updateQueue,t===null?(t=Mo(),z.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Ho(e,t,n,r){t.value=n,t.getSnapshot=r,Wo(t)&&Go(e)}function Uo(e,t,n){return n(function(){Wo(t)&&Go(e)})}function Wo(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Tr(e,n)}catch{return!0}}function Go(e){var t=oi(e,2);t!==null&&hu(t,e,2)}function Ko(e){var t=jo();if(typeof e==`function`){var n=e;if(e=n(),vo){D(!0);try{n()}finally{D(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Io,lastRenderedState:e},t}function qo(e,t,n,r){return e.baseState=n,Ro(e,B,typeof r==`function`?r:Io)}function Jo(e,t,n,r,a){if(Is(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};S.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Yo(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Yo(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=S.T,o={};S.T=o;try{var s=n(i,r),c=S.S;c!==null&&c(o,s),Xo(e,t,s)}catch(n){Qo(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),S.T=a}}else try{a=n(i,r),Xo(e,t,a)}catch(n){Qo(e,t,n)}}function Xo(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Zo(e,t,n)},function(n){return Qo(e,t,n)}):Zo(e,t,n)}function Zo(e,t,n){t.status=`fulfilled`,t.value=n,$o(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Yo(e,n)))}function Qo(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,$o(t),t=t.next;while(t!==r)}e.action=null}function $o(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function es(e,t){return t}function ts(e,t){if(L){var n=K.formState;if(n!==null){a:{var r=z;if(L){if(I){b:{for(var i=I,a=Ri;i.nodeType!==8;){if(!a){i=null;break b}if(i=cf(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){I=cf(i.nextSibling),r=i.data===`F!`;break a}}Bi(r)}r=!1}r&&(t=n[0])}}return n=jo(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:es,lastRenderedState:t},n.queue=r,n=Ns.bind(null,z,r),r.dispatch=n,r=Ko(!1),a=Fs.bind(null,z,!1,r.queue),r=jo(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Jo.bind(null,z,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function ns(e){return rs(H(),B,e)}function rs(e,t,n){if(t=Ro(e,t,es)[0],e=Lo(Io)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=No(t)}catch(e){throw e===wa?Ea:e}else r=t;t=H();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(z.flags|=2048,os(9,{destroy:void 0},is.bind(null,i,n),null)),[r,a,e]}function is(e,t){e.action=t}function as(e){var t=H(),n=B;if(n!==null)return rs(t,n,e);H(),t=t.memoizedState,n=H();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function os(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=z.updateQueue,t===null&&(t=Mo(),z.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function ss(){return H().memoizedState}function cs(e,t,n,r){var i=jo();z.flags|=e,i.memoizedState=os(1|t,{destroy:void 0},n,r===void 0?null:r)}function ls(e,t,n,r){var i=H();r=r===void 0?null:r;var a=i.memoizedState.inst;B!==null&&r!==null&&Co(r,B.memoizedState.deps)?i.memoizedState=os(t,a,n,r):(z.flags|=e,i.memoizedState=os(1|t,a,n,r))}function us(e,t){cs(8390656,8,e,t)}function ds(e,t){ls(2048,8,e,t)}function fs(e){z.flags|=4;var t=z.updateQueue;if(t===null)t=Mo(),z.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function ps(e){var t=H().memoizedState;return fs({ref:t,nextImpl:e}),function(){if(G&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function ms(e,t){return ls(4,2,e,t)}function hs(e,t){return ls(4,4,e,t)}function gs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function _s(e,t,n){n=n==null?null:n.concat([e]),ls(4,4,gs.bind(null,t,e),n)}function vs(){}function ys(e,t){var n=H();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Co(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function bs(e,t){var n=H();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Co(t,r[1]))return r[0];if(r=e(),vo){D(!0);try{e()}finally{D(!1)}}return n.memoizedState=[r,t],r}function xs(e,t,n){return n===void 0||mo&1073741824&&!(J&261930)?e.memoizedState=t:(e.memoizedState=n,e=mu(),z.lanes|=e,Gl|=e,n)}function Ss(e,t,n,r){return Tr(n,t)?n:eo.current===null?!(mo&42)||mo&1073741824&&!(J&261930)?(ic=!0,e.memoizedState=n):(e=mu(),z.lanes|=e,Gl|=e,t):(e=xs(e,n,r),Tr(e,t)||(ic=!0),e)}function Cs(e,t,n,r,i){var a=C.p;C.p=a!==0&&8>a?a:8;var o=S.T,s={};S.T=s,Fs(e,!1,t,n);try{var c=i(),l=S.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?Ps(e,t,va(c,r),pu(e)):Ps(e,t,r,pu(e))}catch(n){Ps(e,t,{then:function(){},status:`rejected`,reason:n},pu())}finally{C.p=a,o!==null&&s.types!==null&&(o.types=s.types),S.T=o}}function ws(){}function Ts(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=Es(e).queue;Cs(e,a,t,pe,n===null?ws:function(){return Ds(e),n(r)})}function Es(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:pe,baseState:pe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Io,lastRenderedState:pe},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Io,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Ds(e){var t=Es(e);t.next===null&&(t=e.alternate.memoizedState),Ps(e,t.next.queue,{},pu())}function Os(){return ra(Qf)}function ks(){return H().memoizedState}function As(){return H().memoizedState}function js(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=pu();e=Ga(n);var r=Ka(t,e,n);r!==null&&(hu(r,t,n),qa(r,t,n)),t={cache:ua()},e.payload=t;return}t=t.return}}function Ms(e,t,n){var r=pu();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Is(e)?Ls(t,n):(n=ai(e,t,n,r),n!==null&&(hu(n,e,r),Rs(n,t,r)))}function Ns(e,t,n){Ps(e,t,n,pu())}function Ps(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Is(e))Ls(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Tr(s,o))return ii(e,t,i,0),K===null&&ri(),!1}catch{}if(n=ai(e,t,i,r),n!==null)return hu(n,e,r),Rs(n,t,r),!0}return!1}function Fs(e,t,n,r){if(r={lane:2,revertLane:dd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Is(e)){if(t)throw Error(i(479))}else t=ai(e,n,r,2),t!==null&&hu(t,e,2)}function Is(e){var t=e.alternate;return e===z||t!==null&&t===z}function Ls(e,t){_o=go=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Rs(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,lt(e,n)}}var zs={readContext:ra,use:Po,useCallback:V,useContext:V,useEffect:V,useImperativeHandle:V,useLayoutEffect:V,useInsertionEffect:V,useMemo:V,useReducer:V,useRef:V,useState:V,useDebugValue:V,useDeferredValue:V,useTransition:V,useSyncExternalStore:V,useId:V,useHostTransitionStatus:V,useFormState:V,useActionState:V,useOptimistic:V,useMemoCache:V,useCacheRefresh:V};zs.useEffectEvent=V;var Bs={readContext:ra,use:Po,useCallback:function(e,t){return jo().memoizedState=[e,t===void 0?null:t],e},useContext:ra,useEffect:us,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),cs(4194308,4,gs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return cs(4194308,4,e,t)},useInsertionEffect:function(e,t){cs(4,2,e,t)},useMemo:function(e,t){var n=jo();t=t===void 0?null:t;var r=e();if(vo){D(!0);try{e()}finally{D(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=jo();if(n!==void 0){var i=n(t);if(vo){D(!0);try{n(t)}finally{D(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=Ms.bind(null,z,e),[r.memoizedState,e]},useRef:function(e){var t=jo();return e={current:e},t.memoizedState=e},useState:function(e){e=Ko(e);var t=e.queue,n=Ns.bind(null,z,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:vs,useDeferredValue:function(e,t){return xs(jo(),e,t)},useTransition:function(){var e=Ko(!1);return e=Cs.bind(null,z,e.queue,!0,!1),jo().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=z,a=jo();if(L){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),K===null)throw Error(i(349));J&127||Vo(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,us(Uo.bind(null,r,o,e),[e]),r.flags|=2048,os(9,{destroy:void 0},Ho.bind(null,r,o,n,t),null),n},useId:function(){var e=jo(),t=K.identifierPrefix;if(L){var n=Ai,r=ki;n=(r&~(1<<32-Je(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=yo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=So++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Os,useFormState:ts,useActionState:ts,useOptimistic:function(e){var t=jo();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Fs.bind(null,z,!0,n),n.dispatch=t,[e,t]},useMemoCache:Fo,useCacheRefresh:function(){return jo().memoizedState=js.bind(null,z)},useEffectEvent:function(e){var t=jo(),n={impl:e};return t.memoizedState=n,function(){if(G&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},Vs={readContext:ra,use:Po,useCallback:ys,useContext:ra,useEffect:ds,useImperativeHandle:_s,useInsertionEffect:ms,useLayoutEffect:hs,useMemo:bs,useReducer:Lo,useRef:ss,useState:function(){return Lo(Io)},useDebugValue:vs,useDeferredValue:function(e,t){return Ss(H(),B.memoizedState,e,t)},useTransition:function(){var e=Lo(Io)[0],t=H().memoizedState;return[typeof e==`boolean`?e:No(e),t]},useSyncExternalStore:Bo,useId:ks,useHostTransitionStatus:Os,useFormState:ns,useActionState:ns,useOptimistic:function(e,t){return qo(H(),B,e,t)},useMemoCache:Fo,useCacheRefresh:As};Vs.useEffectEvent=ps;var Hs={readContext:ra,use:Po,useCallback:ys,useContext:ra,useEffect:ds,useImperativeHandle:_s,useInsertionEffect:ms,useLayoutEffect:hs,useMemo:bs,useReducer:zo,useRef:ss,useState:function(){return zo(Io)},useDebugValue:vs,useDeferredValue:function(e,t){var n=H();return B===null?xs(n,e,t):Ss(n,B.memoizedState,e,t)},useTransition:function(){var e=zo(Io)[0],t=H().memoizedState;return[typeof e==`boolean`?e:No(e),t]},useSyncExternalStore:Bo,useId:ks,useHostTransitionStatus:Os,useFormState:as,useActionState:as,useOptimistic:function(e,t){var n=H();return B===null?(n.baseState=e,[e,n.queue.dispatch]):qo(n,B,e,t)},useMemoCache:Fo,useCacheRefresh:As};Hs.useEffectEvent=ps;function Us(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:m({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ws={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Ga(r);i.payload=t,n!=null&&(i.callback=n),t=Ka(e,i,r),t!==null&&(hu(t,e,r),qa(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Ga(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Ka(e,i,r),t!==null&&(hu(t,e,r),qa(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=pu(),r=Ga(n);r.tag=2,t!=null&&(r.callback=t),t=Ka(e,r,n),t!==null&&(hu(t,e,n),qa(t,e,n))}};function Gs(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Er(n,r)||!Er(i,a):!0}function Ks(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Ws.enqueueReplaceState(t,t.state,null)}function qs(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=m({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Js(e){$r(e)}function Ys(e){console.error(e)}function Xs(e){$r(e)}function Zs(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Qs(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function $s(e,t,n){return n=Ga(n),n.tag=3,n.payload={element:null},n.callback=function(){Zs(e,t)},n}function ec(e){return e=Ga(e),e.tag=3,e}function tc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Qs(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Qs(t,n,r),typeof i!=`function`&&(ru===null?ru=new Set([this]):ru.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function nc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ea(t,n,a,!0),n=ao.current,n!==null){switch(n.tag){case 31:case 13:return oo===null?Du():n.alternate===null&&X===0&&(X=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Da?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),Gu(e,r,a)),!1;case 22:return n.flags|=65536,r===Da?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Gu(e,r,a)),!1}throw Error(i(435,n.tag))}return Gu(e,r,a),Du(),!1}if(L)return t=ao.current,t===null?(r!==zi&&(t=Error(i(423),{cause:r}),Ki(xi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=xi(r,n),a=$s(e.stateNode,r,a),Ja(e,a),X!==4&&(X=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==zi&&(e=Error(i(422),{cause:r}),Ki(xi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=xi(o,n),Xl===null?Xl=[o]:Xl.push(o),X!==4&&(X=2),t===null)return!0;r=xi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=$s(n.stateNode,r,e),Ja(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(ru===null||!ru.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=ec(a),tc(a,e,n,r),Ja(n,a),!1}n=n.return}while(n!==null);return!1}var rc=Error(i(461)),ic=!1;function ac(e,t,n,r){t.child=e===null?Va(t,null,n,r):Ba(t,e.child,n,r)}function oc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return na(t),r=wo(e,t,n,o,a,i),s=Oo(),e!==null&&!ic?(ko(e,t,i),Ac(e,t,i)):(L&&s&&Ni(t),t.flags|=1,ac(e,t,r,i),t.child)}function sc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!fi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,cc(e,t,a,r,i)):(e=hi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!jc(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Er:n,n(o,r)&&e.ref===t.ref)return Ac(e,t,i)}return t.flags|=1,e=pi(a,r),e.ref=t.ref,e.return=t,t.child=e}function cc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Er(a,r)&&e.ref===t.ref){if(ic=!1,t.pendingProps=r=a,jc(e,i))e.flags&131072&&(ic=!0);else return t.lanes=e.lanes,Ac(e,t,i)}}return gc(e,t,n,r,i)}function lc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return dc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Sa(t,a===null?null:a.cachePool),a===null?ro():no(t,a),lo(t);else return r=t.lanes=536870912,dc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Sa(t,null),ro(),uo(t)):(Sa(t,a.cachePool),no(t,a),uo(t),t.memoizedState=null);return ac(e,t,i,n),t.child}function uc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function dc(e,t,n,r,i){var a=xa();return a=a===null?null:{parent:la._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Sa(t,null),ro(),lo(t),e!==null&&ea(e,t,r,!0),t.childLanes=i,null}function fc(e,t){return t=Tc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function pc(e,t,n){return Ba(t,e.child,null,n),e=fc(t,t.pendingProps),e.flags|=2,fo(t),t.memoizedState=null,e}function mc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(L){if(r.mode===`hidden`)return e=fc(t,r),t.lanes=536870912,uc(null,e);if(co(t),(e=I)?(e=rf(e,Ri),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Oi===null?null:{id:ki,overflow:Ai},retryLane:536870912,hydrationErrors:null},n=vi(e),n.return=t,t.child=n,Ii=t,I=null)):e=null,e===null)throw Bi(t);return t.lanes=536870912,null}return fc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(co(t),a){if(t.flags&256)t.flags&=-257,t=pc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(ic||ea(e,t,n,!1),a=(n&e.childLanes)!==0,ic||a){if(r=K,r!==null&&(s=ut(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,oi(e,s),hu(r,e,s),rc;Du(),t=pc(e,t,n)}else e=o.treeContext,I=cf(s.nextSibling),Ii=t,L=!0,Li=null,Ri=!1,e!==null&&Fi(t,e),t=fc(t,r),t.flags|=4096;return t}return e=pi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function hc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function gc(e,t,n,r,i){return na(t),n=wo(e,t,n,r,void 0,i),r=Oo(),e!==null&&!ic?(ko(e,t,i),Ac(e,t,i)):(L&&r&&Ni(t),t.flags|=1,ac(e,t,n,i),t.child)}function _c(e,t,n,r,i,a){return na(t),t.updateQueue=null,n=Eo(t,r,n,i),To(e),r=Oo(),e!==null&&!ic?(ko(e,t,a),Ac(e,t,a)):(L&&r&&Ni(t),t.flags|=1,ac(e,t,n,a),t.child)}function vc(e,t,n,r,i){if(na(t),t.stateNode===null){var a=li,o=n.contextType;typeof o==`object`&&o&&(a=ra(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Ws,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Ua(t),o=n.contextType,a.context=typeof o==`object`&&o?ra(o):li,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Us(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Ws.enqueueReplaceState(a,a.state,null),Za(t,r,a,i),Xa(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=qs(n,s);a.props=c;var l=a.context,u=n.contextType;o=li,typeof u==`object`&&u&&(o=ra(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Ks(t,a,r,o),Ha=!1;var f=t.memoizedState;a.state=f,Za(t,r,a,i),Xa(),l=t.memoizedState,s||f!==l||Ha?(typeof d==`function`&&(Us(t,n,d,r),l=t.memoizedState),(c=Ha||Gs(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,Wa(e,t),o=t.memoizedProps,u=qs(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=li,typeof l==`object`&&l&&(c=ra(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Ks(t,a,r,c),Ha=!1,f=t.memoizedState,a.state=f,Za(t,r,a,i),Xa();var p=t.memoizedState;o!==d||f!==p||Ha||e!==null&&e.dependencies!==null&&ta(e.dependencies)?(typeof s==`function`&&(Us(t,n,s,r),p=t.memoizedState),(u=Ha||Gs(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&ta(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,hc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Ba(t,e.child,null,i),t.child=Ba(t,null,n,i)):ac(e,t,n,i),t.memoizedState=a.state,e=t.child):e=Ac(e,t,i),e}function yc(e,t,n,r){return Wi(),t.flags|=256,ac(e,t,n,r),t.child}var bc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function xc(e){return{baseLanes:e,cachePool:Ca()}}function Sc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Jl),e}function Cc(e,t,n){var r=t.pendingProps,a=!1,o=!!(t.flags&128),s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:!!(R.current&2)),s&&(a=!0,t.flags&=-129),s=!!(t.flags&32),t.flags&=-33,e===null){if(L){if(a?so(t):uo(t),(e=I)?(e=rf(e,Ri),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Oi===null?null:{id:ki,overflow:Ai},retryLane:536870912,hydrationErrors:null},n=vi(e),n.return=t,t.child=n,Ii=t,I=null)):e=null,e===null)throw Bi(t);return of(e)?t.lanes=32:t.lanes=536870912,null}var c=r.children;return r=r.fallback,a?(uo(t),a=t.mode,c=Tc({mode:`hidden`,children:c},a),r=gi(r,a,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,r=t.child,r.memoizedState=xc(n),r.childLanes=Sc(e,s,n),t.memoizedState=bc,uc(null,r)):(so(t),wc(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(o)t.flags&256?(so(t),t.flags&=-257,t=Ec(e,t,n)):t.memoizedState===null?(uo(t),c=r.fallback,a=t.mode,r=Tc({mode:`visible`,children:r.children},a),c=gi(c,a,n,null),c.flags|=2,r.return=t,c.return=t,r.sibling=c,t.child=r,Ba(t,e.child,null,n),r=t.child,r.memoizedState=xc(n),r.childLanes=Sc(e,s,n),t.memoizedState=bc,t=uc(null,r)):(uo(t),t.child=e.child,t.flags|=128,t=null);else if(so(t),of(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var u=s.dgst;s=u,r=Error(i(419)),r.stack=``,r.digest=s,Ki({value:r,source:null,stack:null}),t=Ec(e,t,n)}else if(ic||ea(e,t,n,!1),s=(n&e.childLanes)!==0,ic||s){if(s=K,s!==null&&(r=ut(s,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,oi(e,r),hu(s,e,r),rc;af(c)||Du(),t=Ec(e,t,n)}else af(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,I=cf(c.nextSibling),Ii=t,L=!0,Li=null,Ri=!1,e!==null&&Fi(t,e),t=wc(t,r.children),t.flags|=4096);return t}return a?(uo(t),c=r.fallback,a=t.mode,l=e.child,u=l.sibling,r=pi(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(c=gi(c,a,n,null),c.flags|=2):c=pi(u,c),c.return=t,r.return=t,r.sibling=c,t.child=r,uc(null,r),r=t.child,c=e.child.memoizedState,c===null?c=xc(n):(a=c.cachePool,a===null?a=Ca():(l=la._currentValue,a=a.parent===l?a:{parent:l,pool:l}),c={baseLanes:c.baseLanes|n,cachePool:a}),r.memoizedState=c,r.childLanes=Sc(e,s,n),t.memoizedState=bc,uc(e.child,r)):(so(t),n=e.child,e=n.sibling,n=pi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function wc(e,t){return t=Tc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Tc(e,t){return e=di(22,e,null,t),e.lanes=0,e}function Ec(e,t,n){return Ba(t,e.child,null,n),e=wc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Dc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Qi(e.return,t,n)}function Oc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function kc(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=R.current,s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,T(R,o),ac(e,t,r,n),r=L?Ti:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Dc(e,n,t);else if(e.tag===19)Dc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&po(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Oc(t,!1,i,n,a,r);break;case`backwards`:case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&po(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Oc(t,!0,n,null,a,r);break;case`together`:Oc(t,!1,null,null,void 0,r);break;default:t.memoizedState=null}return t.child}function Ac(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Gl|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(ea(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=pi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=pi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function jc(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&ta(e)))}function Mc(e,t,n){switch(t.tag){case 3:xe(t,t.stateNode.containerInfo),Xi(t,la,e.memoizedState.cache),Wi();break;case 27:case 5:Ce(t);break;case 4:xe(t,t.stateNode.containerInfo);break;case 10:Xi(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,co(t),null;break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(so(t),e=Ac(e,t,n),e===null?null:e.sibling):Cc(e,t,n):(so(t),t.flags|=128,null);so(t);break;case 19:var i=!!(e.flags&128);if(r=(n&t.childLanes)!==0,r||(ea(e,t,n,!1),r=(n&t.childLanes)!==0),i){if(r)return kc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),T(R,R.current),r)break;return null;case 22:return t.lanes=0,lc(e,t,n,t.pendingProps);case 24:Xi(t,la,e.memoizedState.cache)}return Ac(e,t,n)}function Nc(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)ic=!0;else{if(!jc(e,n)&&!(t.flags&128))return ic=!1,Mc(e,t,n);ic=!!(e.flags&131072)}}else ic=!1,L&&t.flags&1048576&&Mi(t,Ti,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=Aa(t.elementType),t.type=e,typeof e==`function`)fi(e)?(r=qs(e,r),t.tag=1,t=vc(null,t,e,r,n)):(t.tag=0,t=gc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===te){t.tag=11,t=oc(null,t,e,r,n);break a}if(a===ie){t.tag=14,t=sc(null,t,e,r,n);break a}}throw t=de(e)||e,Error(i(306,t,``))}}return t;case 0:return gc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=qs(r,t.pendingProps),vc(e,t,r,a,n);case 3:a:{if(xe(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,Wa(e,t),Za(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Xi(t,la,r),r!==o.cache&&$i(t,[la],n,!0),Xa(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=yc(e,t,r,n);break a}if(r!==a){a=xi(Error(i(424)),t),Ki(a),t=yc(e,t,r,n);break a}switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(I=cf(e.firstChild),Ii=t,L=!0,Li=null,Ri=!0,n=Va(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Wi(),r===a){t=Ac(e,t,n);break a}ac(e,t,r,n)}t=t.child}return t;case 26:return hc(e,t),e===null?(n=kf(t.type,null,t.pendingProps,null))?t.memoizedState=n:L||(n=t.type,e=t.pendingProps,r=Bd(ye.current).createElement(n),r[k]=t,r[gt]=e,Pd(r,n,e),j(r),t.stateNode=r):t.memoizedState=kf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ce(t),e===null&&L&&(r=t.stateNode=ff(t.type,t.pendingProps,ye.current),Ii=t,Ri=!0,a=I,Zd(t.type)?(lf=a,I=cf(r.firstChild)):I=a),ac(e,t,t.pendingProps.children,n),hc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&L&&((a=r=I)&&(r=tf(r,t.type,t.pendingProps,Ri),r===null?a=!1:(t.stateNode=r,Ii=t,I=cf(r.firstChild),Ri=!1,a=!0)),a||Bi(t)),Ce(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,Ud(a,o)?r=null:s!==null&&Ud(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=wo(e,t,Do,null,null,n),Qf._currentValue=a),hc(e,t),ac(e,t,r,n),t.child;case 6:return e===null&&L&&((e=n=I)&&(n=nf(n,t.pendingProps,Ri),n===null?e=!1:(t.stateNode=n,Ii=t,I=null,e=!0)),e||Bi(t)),null;case 13:return Cc(e,t,n);case 4:return xe(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Ba(t,null,r,n):ac(e,t,r,n),t.child;case 11:return oc(e,t,t.type,t.pendingProps,n);case 7:return ac(e,t,t.pendingProps,n),t.child;case 8:return ac(e,t,t.pendingProps.children,n),t.child;case 12:return ac(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,Xi(t,t.type,r.value),ac(e,t,r.children,n),t.child;case 9:return a=t.type._context,r=t.pendingProps.children,na(t),a=ra(a),r=r(a),t.flags|=1,ac(e,t,r,n),t.child;case 14:return sc(e,t,t.type,t.pendingProps,n);case 15:return cc(e,t,t.type,t.pendingProps,n);case 19:return kc(e,t,n);case 31:return mc(e,t,n);case 22:return lc(e,t,n,t.pendingProps);case 24:return na(t),r=ra(la),e===null?(a=xa(),a===null&&(a=K,o=ua(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},Ua(t),Xi(t,la,a)):((e.lanes&n)!==0&&(Wa(e,t),Za(t,null,null,n),Xa()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Xi(t,la,r),r!==a.cache&&$i(t,[la],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Xi(t,la,r))),ac(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function Pc(e){e.flags|=4}function Fc(e,t,n,r,i){if((t=!!(e.mode&32))&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(wu())e.flags|=8192;else throw ja=Da,Ta}}else e.flags&=-16777217}function Ic(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Wf(t)){if(wu())e.flags|=8192;else throw ja=Da,Ta}}function Lc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:it(),e.lanes|=t,Yl|=t)}function Rc(e,t){if(!L)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function U(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function zc(e,t,n){var r=t.pendingProps;switch(Pi(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return U(t),null;case 1:return U(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Zi(la),Se(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ui(t)?Pc(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Gi())),U(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(Pc(t),o===null?(U(t),Fc(t,a,null,r,n)):(U(t),Ic(t,o))):o?o===e.memoizedState?(U(t),t.flags&=-16777217):(Pc(t),U(t),Ic(t,o)):(e=e.memoizedProps,e!==r&&Pc(t),U(t),Fc(t,a,e,r,n)),null;case 27:if(Te(t),n=ye.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Pc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return U(t),null}e=_e.current,Ui(t)?Vi(t,e):(e=ff(a,r,n),t.stateNode=e,Pc(t))}return U(t),null;case 5:if(Te(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Pc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return U(t),null}if(o=_e.current,Ui(t))Vi(t,o);else{var s=Bd(ye.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[k]=t,o[gt]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(Pd(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&Pc(t)}}return U(t),Fc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&Pc(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=ye.current,Ui(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=Ii,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[k]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||Md(e.nodeValue,n)),e||Bi(t,!0)}else e=Bd(e).createTextNode(r),e[k]=t,t.stateNode=e}return U(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=Ui(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[k]=t}else Wi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;U(t),e=!1}else n=Gi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(fo(t),t):(fo(t),null);if(t.flags&128)throw Error(i(558))}return U(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Ui(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[k]=t}else Wi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;U(t),a=!1}else a=Gi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(fo(t),t):(fo(t),null)}return fo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Lc(t,t.updateQueue),U(t),null);case 4:return Se(),e===null&&Sd(t.stateNode.containerInfo),U(t),null;case 10:return Zi(t.type),U(t),null;case 19:if(ge(R),r=t.memoizedState,r===null)return U(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)Rc(r,!1);else{if(X!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=po(e),o!==null){for(t.flags|=128,Rc(r,!1),e=o.updateQueue,t.updateQueue=e,Lc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)mi(n,e),n=n.sibling;return T(R,R.current&1|2),L&&ji(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Le()>tu&&(t.flags|=128,a=!0,Rc(r,!1),t.lanes=4194304)}}else{if(!a){if(e=po(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Lc(t,e),Rc(r,!0),r.tail===null&&r.tailMode===`hidden`&&!o.alternate&&!L)return U(t),null}else 2*Le()-r.renderingStartTime>tu&&n!==536870912&&(t.flags|=128,a=!0,Rc(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}return r.tail===null?(U(t),null):(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Le(),e.sibling=null,n=R.current,T(R,a?n&1|2:n&1),L&&ji(t,r.treeForkCount),e);case 22:case 23:return fo(t),io(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(U(t),t.subtreeFlags&6&&(t.flags|=8192)):U(t),n=t.updateQueue,n!==null&&Lc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&ge(ba),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Zi(la),U(t),null;case 25:return null;case 30:return null}throw Error(i(156,t.tag))}function Bc(e,t){switch(Pi(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Zi(la),Se(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Te(t),null;case 31:if(t.memoizedState!==null){if(fo(t),t.alternate===null)throw Error(i(340));Wi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(fo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));Wi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ge(R),null;case 4:return Se(),null;case 10:return Zi(t.type),null;case 22:case 23:return fo(t),io(),e!==null&&ge(ba),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Zi(la),null;case 25:return null;default:return null}}function Vc(e,t){switch(Pi(t),t.tag){case 3:Zi(la),Se();break;case 26:case 27:case 5:Te(t);break;case 4:Se();break;case 31:t.memoizedState!==null&&fo(t);break;case 13:fo(t);break;case 19:ge(R);break;case 10:Zi(t.type);break;case 22:case 23:fo(t),io(),e!==null&&ge(ba);break;case 24:Zi(la)}}function Hc(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Uc(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Wc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{$a(t,n)}catch(t){Z(e,e.return,t)}}}function Gc(e,t,n){n.props=qs(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Kc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function qc(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Jc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Yc(e,t,n){try{var r=e.stateNode;Fd(r,e.type,n,t),r[gt]=t}catch(t){Z(e,e.return,t)}}function Xc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zd(e.type)||e.tag===4}function Zc(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Xc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zd(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Qc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=rn));else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Qc(e,t,n),e=e.sibling;e!==null;)Qc(e,t,n),e=e.sibling}function $c(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode),e=e.child,e!==null))for($c(e,t,n),e=e.sibling;e!==null;)$c(e,t,n),e=e.sibling}function el(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Pd(t,r,n),t[k]=e,t[gt]=n}catch(t){Z(e,e.return,t)}}var tl=!1,nl=!1,rl=!1,il=typeof WeakSet==`function`?WeakSet:Set,al=null;function ol(e,t){if(e=e.containerInfo,Rd=sp,e=Ar(e),jr(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||a!==0&&f.nodeType!==3||(c=s+a),f!==o||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===a&&(c=s),p===o&&++d===r&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(zd={focusedElem:e,selectionRange:n},sp=!1,al=t;al!==null;)if(t=al,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,al=e;else for(;al!==null;){switch(t=al,o=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e===null?null:e.events,e!==null))for(n=0;n<e.length;n++)a=e[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&o!==null){e=void 0,n=t,a=o.memoizedProps,o=o.memoizedState,r=n.stateNode;try{var h=qs(n.type,a);e=r.getSnapshotBeforeUpdate(h,o),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){Z(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ef(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:ef(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(i(163))}if(e=t.sibling,e!==null){e.return=t.return,al=e;break}al=t.return}}function sl(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:xl(e,n),r&4&&Hc(5,n);break;case 1:if(xl(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=qs(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Wc(n),r&512&&Kc(n,n.return);break;case 3:if(xl(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{$a(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&el(n);case 26:case 5:xl(e,n),t===null&&r&4&&Jc(n),r&512&&Kc(n,n.return);break;case 12:xl(e,n);break;case 31:xl(e,n),r&4&&fl(e,n);break;case 13:xl(e,n),r&4&&pl(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Ju.bind(null,n),sf(e,n))));break;case 22:if(r=n.memoizedState!==null||tl,!r){t=t!==null&&t.memoizedState!==null||nl,i=tl;var a=nl;tl=r,(nl=t)&&!a?Cl(e,n,!!(n.subtreeFlags&8772)):xl(e,n),tl=i,nl=a}break;case 30:break;default:xl(e,n)}}function cl(e){var t=e.alternate;t!==null&&(e.alternate=null,cl(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ct(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var W=null,ll=!1;function ul(e,t,n){for(n=n.child;n!==null;)dl(e,t,n),n=n.sibling}function dl(e,t,n){if(qe&&typeof qe.onCommitFiberUnmount==`function`)try{qe.onCommitFiberUnmount(Ke,n)}catch{}switch(n.tag){case 26:nl||qc(n,t),ul(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:nl||qc(n,t);var r=W,i=ll;Zd(n.type)&&(W=n.stateNode,ll=!1),ul(e,t,n),pf(n.stateNode),W=r,ll=i;break;case 5:nl||qc(n,t);case 6:if(r=W,i=ll,W=null,ul(e,t,n),W=r,ll=i,W!==null){if(ll)try{(W.nodeType===9?W.body:W.nodeName===`HTML`?W.ownerDocument.body:W).removeChild(n.stateNode)}catch(e){Z(n,t,e)}else try{W.removeChild(n.stateNode)}catch(e){Z(n,t,e)}}break;case 18:W!==null&&(ll?(e=W,Qd(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Np(e)):Qd(W,n.stateNode));break;case 4:r=W,i=ll,W=n.stateNode.containerInfo,ll=!0,ul(e,t,n),W=r,ll=i;break;case 0:case 11:case 14:case 15:Uc(2,n,t),nl||Uc(4,n,t),ul(e,t,n);break;case 1:nl||(qc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Gc(n,t,r)),ul(e,t,n);break;case 21:ul(e,t,n);break;case 22:nl=(r=nl)||n.memoizedState!==null,ul(e,t,n),nl=r;break;default:ul(e,t,n)}}function fl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Np(e)}catch(e){Z(t,t.return,e)}}}function pl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Np(e)}catch(e){Z(t,t.return,e)}}function ml(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new il),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new il),t;default:throw Error(i(435,e.tag))}}function hl(e,t){var n=ml(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=Yu.bind(null,e,t);t.then(r,r)}})}function gl(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r],o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 27:if(Zd(c.type)){W=c.stateNode,ll=!1;break a}break;case 5:W=c.stateNode,ll=!1;break a;case 3:case 4:W=c.stateNode.containerInfo,ll=!0;break a}c=c.return}if(W===null)throw Error(i(160));dl(o,s,a),W=null,ll=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)vl(t,e),t=t.sibling}var _l=null;function vl(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:gl(t,e),yl(e),r&4&&(Uc(3,e,e.return),Hc(3,e),Uc(5,e,e.return));break;case 1:gl(t,e),yl(e),r&512&&(nl||n===null||qc(n,n.return)),r&64&&tl&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var a=_l;if(gl(t,e),yl(e),r&512&&(nl||n===null||qc(n,n.return)),r&4){var o=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null){if(r===null){if(e.stateNode===null){a:{r=e.type,n=e.memoizedProps,a=a.ownerDocument||a;b:switch(r){case`title`:o=a.getElementsByTagName(`title`)[0],(!o||o[St]||o[k]||o.namespaceURI===`http://www.w3.org/2000/svg`||o.hasAttribute(`itemprop`))&&(o=a.createElement(r),a.head.insertBefore(o,a.querySelector(`head > title`))),Pd(o,r,n),o[k]=e,j(o),r=o;break a;case`link`:var s=Vf(`link`,`href`,a).get(r+(n.href||``));if(s){for(var c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&o.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&o.getAttribute(`title`)===(n.title==null?null:n.title)&&o.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;case`meta`:if(s=Vf(`meta`,`content`,a).get(r+(n.content||``))){for(c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`content`)===(n.content==null?null:``+n.content)&&o.getAttribute(`name`)===(n.name==null?null:n.name)&&o.getAttribute(`property`)===(n.property==null?null:n.property)&&o.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;default:throw Error(i(468,r))}o[k]=e,j(o),r=o}e.stateNode=r}else Hf(a,e.type,e.stateNode)}else e.stateNode=If(a,r,e.memoizedProps)}else o===r?r===null&&e.stateNode!==null&&Yc(e,e.memoizedProps,n.memoizedProps):(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,r===null?Hf(a,e.type,e.stateNode):If(a,r,e.memoizedProps))}break;case 27:gl(t,e),yl(e),r&512&&(nl||n===null||qc(n,n.return)),n!==null&&r&4&&Yc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(gl(t,e),yl(e),r&512&&(nl||n===null||qc(n,n.return)),e.flags&32){a=e.stateNode;try{Yt(a,``)}catch(t){Z(e,e.return,t)}}r&4&&e.stateNode!=null&&(a=e.memoizedProps,Yc(e,a,n===null?a:n.memoizedProps)),r&1024&&(rl=!0);break;case 6:if(gl(t,e),yl(e),r&4){if(e.stateNode===null)throw Error(i(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){Z(e,e.return,t)}}break;case 3:if(Bf=null,a=_l,_l=gf(t.containerInfo),gl(t,e),_l=a,yl(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Np(t.containerInfo)}catch(t){Z(e,e.return,t)}rl&&(rl=!1,bl(e));break;case 4:r=_l,_l=gf(e.stateNode.containerInfo),gl(t,e),yl(e),_l=r;break;case 12:gl(t,e),yl(e);break;case 31:gl(t,e),yl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 13:gl(t,e),yl(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&($l=Le()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 22:a=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=tl,d=nl;if(tl=u||a,nl=d||l,gl(t,e),nl=d,tl=u,yl(e),r&8192)a:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(n===null||l||tl||nl||Sl(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(o=l.stateNode,a)s=o.style,typeof s.setProperty==`function`?s.setProperty(`display`,`none`,`important`):s.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){Z(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=a?``:l.memoizedProps}catch(e){Z(l,l.return,e)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;a?$d(m,!0):$d(l.stateNode,!1)}catch(e){Z(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,hl(e,n))));break;case 19:gl(t,e),yl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 30:break;case 21:break;default:gl(t,e),yl(e)}}function yl(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Xc(r)){n=r;break}r=r.return}if(n==null)throw Error(i(160));switch(n.tag){case 27:var a=n.stateNode;$c(e,Zc(e),a);break;case 5:var o=n.stateNode;n.flags&32&&(Yt(o,``),n.flags&=-33),$c(e,Zc(e),o);break;case 3:case 4:var s=n.stateNode.containerInfo;Qc(e,Zc(e),s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function bl(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;bl(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function xl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)sl(e,t.alternate,t),t=t.sibling}function Sl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Uc(4,t,t.return),Sl(t);break;case 1:qc(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&Gc(t,t.return,n),Sl(t);break;case 27:pf(t.stateNode);case 26:case 5:qc(t,t.return),Sl(t);break;case 22:t.memoizedState===null&&Sl(t);break;case 30:Sl(t);break;default:Sl(t)}e=e.sibling}}function Cl(e,t,n){for(n=n&&!!(t.subtreeFlags&8772),t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:Cl(i,a,n),Hc(4,a);break;case 1:if(Cl(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)Qa(c[i],s)}catch(e){Z(r,r.return,e)}}n&&o&64&&Wc(a),Kc(a,a.return);break;case 27:el(a);case 26:case 5:Cl(i,a,n),n&&r===null&&o&4&&Jc(a),Kc(a,a.return);break;case 12:Cl(i,a,n);break;case 31:Cl(i,a,n),n&&o&4&&fl(i,a);break;case 13:Cl(i,a,n),n&&o&4&&pl(i,a);break;case 22:a.memoizedState===null&&Cl(i,a,n),Kc(a,a.return);break;case 30:break;default:Cl(i,a,n)}t=t.sibling}}function wl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&da(n))}function Tl(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&da(e))}function El(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Dl(e,t,n,r),t=t.sibling}function Dl(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:El(e,t,n,r),i&2048&&Hc(9,t);break;case 1:El(e,t,n,r);break;case 3:El(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&da(e)));break;case 12:if(i&2048){El(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else El(e,t,n,r);break;case 31:El(e,t,n,r);break;case 13:El(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?El(e,t,n,r):(a._visibility|=2,Ol(e,t,n,r,!!(t.subtreeFlags&10256)||!1)):a._visibility&2?El(e,t,n,r):kl(e,t),i&2048&&wl(o,t);break;case 24:El(e,t,n,r),i&2048&&Tl(t.alternate,t);break;default:El(e,t,n,r)}}function Ol(e,t,n,r,i){for(i=i&&(!!(t.subtreeFlags&10256)||!1),t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Ol(a,o,s,c,i),Hc(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Ol(a,o,s,c,i)):u._visibility&2?Ol(a,o,s,c,i):kl(a,o),i&&l&2048&&wl(o.alternate,o);break;case 24:Ol(a,o,s,c,i),i&&l&2048&&Tl(o.alternate,o);break;default:Ol(a,o,s,c,i)}t=t.sibling}}function kl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:kl(n,r),i&2048&&wl(r.alternate,r);break;case 24:kl(n,r),i&2048&&Tl(r.alternate,r);break;default:kl(n,r)}t=t.sibling}}var Al=8192;function jl(e,t,n){if(e.subtreeFlags&Al)for(e=e.child;e!==null;)Ml(e,t,n),e=e.sibling}function Ml(e,t,n){switch(e.tag){case 26:jl(e,t,n),e.flags&Al&&e.memoizedState!==null&&Gf(n,_l,e.memoizedState,e.memoizedProps);break;case 5:jl(e,t,n);break;case 3:case 4:var r=_l;_l=gf(e.stateNode.containerInfo),jl(e,t,n),_l=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Al,Al=16777216,jl(e,t,n),Al=r):jl(e,t,n));break;default:jl(e,t,n)}}function Nl(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Pl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];al=r,Ll(r,e)}Nl(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Fl(e),e=e.sibling}function Fl(e){switch(e.tag){case 0:case 11:case 15:Pl(e),e.flags&2048&&Uc(9,e,e.return);break;case 3:Pl(e);break;case 12:Pl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Il(e)):Pl(e);break;default:Pl(e)}}function Il(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];al=r,Ll(r,e)}Nl(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Uc(8,t,t.return),Il(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Il(t));break;default:Il(t)}e=e.sibling}}function Ll(e,t){for(;al!==null;){var n=al;switch(n.tag){case 0:case 11:case 15:Uc(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:da(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,al=r;else a:for(n=e;al!==null;){r=al;var i=r.sibling,a=r.return;if(cl(r),r===n){al=null;break a}if(i!==null){i.return=a,al=i;break a}al=a}}}var Rl={getCacheForType:function(e){var t=ra(la),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ra(la).controller.signal}},zl=typeof WeakMap==`function`?WeakMap:Map,G=0,K=null,q=null,J=0,Y=0,Bl=null,Vl=!1,Hl=!1,Ul=!1,Wl=0,X=0,Gl=0,Kl=0,ql=0,Jl=0,Yl=0,Xl=null,Zl=null,Ql=!1,$l=0,eu=0,tu=1/0,nu=null,ru=null,iu=0,au=null,ou=null,su=0,cu=0,lu=null,uu=null,du=0,fu=null;function pu(){return G&2&&J!==0?J&-J:S.T===null?pt():dd()}function mu(){if(Jl===0){if(!(J&536870912)||L){var e=O;O<<=1,!(O&3932160)&&(O=262144),Jl=e}else Jl=536870912}return e=ao.current,e!==null&&(e.flags|=32),Jl}function hu(e,t,n){(e===K&&(Y===2||Y===9)||e.cancelPendingCommit!==null)&&(Su(e,0),yu(e,J,Jl,!1)),ot(e,n),(!(G&2)||e!==K)&&(e===K&&(!(G&2)&&(Kl|=n),X===4&&yu(e,J,Jl,!1)),rd(e))}function gu(e,t,n){if(G&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||nt(e,t),a=r?Au(e,t):Ou(e,t,!0),o=r;do{if(a===0){Hl&&!r&&yu(e,t,0,!1);break}if(n=e.current.alternate,o&&!vu(n)){a=Ou(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=Xl;var l=c.current.memoizedState.isDehydrated;if(l&&(Su(c,s).flags|=256),s=Ou(c,s,!1),s!==2){if(Ul&&!l){c.errorRecoveryDisabledLanes|=o,Kl|=o,a=4;break a}o=Zl,Zl=a,o!==null&&(Zl===null?Zl=o:Zl.push.apply(Zl,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Su(e,0),yu(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t)break;case 6:yu(r,t,Jl,!Vl);break a;case 2:Zl=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=$l+300-Le(),10<a)){if(yu(r,t,Jl,!Vl),tt(r,0,!0)!==0)break a;su=t,r.timeoutHandle=Kd(_u.bind(null,r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Vl,o,`Throttled`,-0,0),a);break a}_u(r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Vl,o,null,-0,0)}break}while(1);rd(e)}function _u(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)==16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:rn},Ml(t,a,d);var m=(a&62914560)===a?$l-Le():(a&4194048)===a?eu-Le():0;if(m=qf(d,m),m!==null){su=a,e.cancelPendingCommit=m(Lu.bind(null,e,t,a,n,r,i,o,s,c,u,d,null,f,p)),yu(e,a,o,!l);return}}Lu(e,t,a,n,r,i,o,s,c)}function vu(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Tr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function yu(e,t,n,r){t&=~ql,t&=~Kl,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Je(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&ct(e,n,t)}function bu(){return G&6?!0:(id(0,!1),!1)}function xu(){if(q!==null){if(Y===0)var e=q.return;else e=q,Yi=Ji=null,Ao(e),Pa=null,Fa=0,e=q;for(;e!==null;)Vc(e.alternate,e),e=e.return;q=null}}function Su(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,qd(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),su=0,xu(),K=e,q=n=pi(e.current,null),J=t,Y=0,Bl=null,Vl=!1,Hl=nt(e,t),Ul=!1,Yl=Jl=ql=Kl=Gl=X=0,Zl=Xl=null,Ql=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-Je(r),a=1<<i;t|=e[i],r&=~a}return Wl=t,ri(),n}function Cu(e,t){z=null,S.H=zs,t===wa||t===Ea?(t=Ma(),Y=3):t===Ta?(t=Ma(),Y=4):Y=t===rc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Bl=t,q===null&&(X=1,Zs(e,xi(t,e.current)))}function wu(){var e=ao.current;return e===null?!0:(J&4194048)===J?oo===null:(J&62914560)===J||J&536870912?e===oo:!1}function Tu(){var e=S.H;return S.H=zs,e===null?zs:e}function Eu(){var e=S.A;return S.A=Rl,e}function Du(){X=4,Vl||(J&4194048)!==J&&ao.current!==null||(Hl=!0),!(Gl&134217727)&&!(Kl&134217727)||K===null||yu(K,J,Jl,!1)}function Ou(e,t,n){var r=G;G|=2;var i=Tu(),a=Eu();(K!==e||J!==t)&&(nu=null,Su(e,t)),t=!1;var o=X;a:do try{if(Y!==0&&q!==null){var s=q,c=Bl;switch(Y){case 8:xu(),o=6;break a;case 3:case 2:case 9:case 6:ao.current===null&&(t=!0);var l=Y;if(Y=0,Bl=null,Pu(e,s,c,l),n&&Hl){o=0;break a}break;default:l=Y,Y=0,Bl=null,Pu(e,s,c,l)}}ku(),o=X;break}catch(t){Cu(e,t)}while(1);return t&&e.shellSuspendCounter++,Yi=Ji=null,G=r,S.H=i,S.A=a,q===null&&(K=null,J=0,ri()),o}function ku(){for(;q!==null;)Mu(q)}function Au(e,t){var n=G;G|=2;var r=Tu(),a=Eu();K!==e||J!==t?(nu=null,tu=Le()+500,Su(e,t)):Hl=nt(e,t);a:do try{if(Y!==0&&q!==null){t=q;var o=Bl;b:switch(Y){case 1:Y=0,Bl=null,Pu(e,t,o,1);break;case 2:case 9:if(Oa(o)){Y=0,Bl=null,Nu(t);break}t=function(){Y!==2&&Y!==9||K!==e||(Y=7),rd(e)},o.then(t,t);break a;case 3:Y=7;break a;case 4:Y=5;break a;case 7:Oa(o)?(Y=0,Bl=null,Nu(t)):(Y=0,Bl=null,Pu(e,t,o,7));break;case 5:var s=null;switch(q.tag){case 26:s=q.memoizedState;case 5:case 27:var c=q;if(s?Wf(s):c.stateNode.complete){Y=0,Bl=null;var l=c.sibling;if(l!==null)q=l;else{var u=c.return;u===null?q=null:(q=u,Fu(u))}break b}}Y=0,Bl=null,Pu(e,t,o,5);break;case 6:Y=0,Bl=null,Pu(e,t,o,6);break;case 8:xu(),X=6;break a;default:throw Error(i(462))}}ju();break}catch(t){Cu(e,t)}while(1);return Yi=Ji=null,S.H=r,S.A=a,G=n,q===null?(K=null,J=0,ri(),X):0}function ju(){for(;q!==null&&!Fe();)Mu(q)}function Mu(e){var t=Nc(e.alternate,e,Wl);e.memoizedProps=e.pendingProps,t===null?Fu(e):q=t}function Nu(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=_c(n,t,t.pendingProps,t.type,void 0,J);break;case 11:t=_c(n,t,t.pendingProps,t.type.render,t.ref,J);break;case 5:Ao(t);default:Vc(n,t),t=q=mi(t,Wl),t=Nc(n,t,Wl)}e.memoizedProps=e.pendingProps,t===null?Fu(e):q=t}function Pu(e,t,n,r){Yi=Ji=null,Ao(t),Pa=null,Fa=0;var i=t.return;try{if(nc(e,i,t,n,J)){X=1,Zs(e,xi(n,e.current)),q=null;return}}catch(t){if(i!==null)throw q=i,t;X=1,Zs(e,xi(n,e.current)),q=null;return}t.flags&32768?(L||r===1?e=!0:Hl||J&536870912?e=!1:(Vl=e=!0,(r===2||r===9||r===3||r===6)&&(r=ao.current,r!==null&&r.tag===13&&(r.flags|=16384))),Iu(t,e)):Fu(t)}function Fu(e){var t=e;do{if(t.flags&32768){Iu(t,Vl);return}e=t.return;var n=zc(t.alternate,t,Wl);if(n!==null){q=n;return}if(t=t.sibling,t!==null){q=t;return}q=t=e}while(t!==null);X===0&&(X=5)}function Iu(e,t){do{var n=Bc(e.alternate,e);if(n!==null){n.flags&=32767,q=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){q=e;return}q=e=n}while(e!==null);X=6,q=null}function Lu(e,t,n,r,a,o,s,c,l){e.cancelPendingCommit=null;do Hu();while(iu!==0);if(G&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));if(o=t.lanes|t.childLanes,o|=ni,st(e,n,o,s,c,l),e===K&&(q=K=null,J=0),ou=t,au=e,su=n,cu=o,lu=a,uu=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,Xu(Ve,function(){return Uu(),null})):(e.callbackNode=null,e.callbackPriority=0),r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=S.T,S.T=null,a=C.p,C.p=2,s=G,G|=4;try{ol(e,t,n)}finally{G=s,C.p=a,S.T=r}}iu=1,Ru(),zu(),Bu()}}function Ru(){if(iu===1){iu=0;var e=au,t=ou,n=!!(t.flags&13878);if(t.subtreeFlags&13878||n){n=S.T,S.T=null;var r=C.p;C.p=2;var i=G;G|=4;try{vl(t,e);var a=zd,o=Ar(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&kr(s.ownerDocument.documentElement,s)){if(c!==null&&jr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Or(s,h),v=Or(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}sp=!!Rd,zd=Rd=null}finally{G=i,C.p=r,S.T=n}}e.current=t,iu=2}}function zu(){if(iu===2){iu=0;var e=au,t=ou,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=S.T,S.T=null;var r=C.p;C.p=2;var i=G;G|=4;try{sl(e,t.alternate,t)}finally{G=i,C.p=r,S.T=n}}iu=3}}function Bu(){if(iu===4||iu===3){iu=0,Ie();var e=au,t=ou,n=su,r=uu;t.subtreeFlags&10256||t.flags&10256?iu=5:(iu=0,ou=au=null,Vu(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(ru=null),ft(n),t=t.stateNode,qe&&typeof qe.onCommitFiberRoot==`function`)try{qe.onCommitFiberRoot(Ke,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=S.T,i=C.p,C.p=2,S.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{S.T=t,C.p=i}}su&3&&Hu(),rd(e),i=e.pendingLanes,n&261930&&i&42?e===fu?du++:(du=0,fu=e):du=0,id(0,!1)}}function Vu(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,da(t)))}function Hu(){return Ru(),zu(),Bu(),Uu()}function Uu(){if(iu!==5)return!1;var e=au,t=cu;cu=0;var n=ft(su),r=S.T,a=C.p;try{C.p=32>n?32:n,S.T=null,n=lu,lu=null;var o=au,s=su;if(iu=0,ou=au=null,su=0,G&6)throw Error(i(331));var c=G;if(G|=4,Fl(o.current),Dl(o,o.current,s,n),G=c,id(0,!1),qe&&typeof qe.onPostCommitFiberRoot==`function`)try{qe.onPostCommitFiberRoot(Ke,o)}catch{}return!0}finally{C.p=a,S.T=r,Vu(e,t)}}function Wu(e,t,n){t=xi(n,t),t=$s(e.stateNode,t,2),e=Ka(e,t,2),e!==null&&(ot(e,2),rd(e))}function Z(e,t,n){if(e.tag===3)Wu(e,e,n);else for(;t!==null;){if(t.tag===3){Wu(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(ru===null||!ru.has(r))){e=xi(n,e),n=ec(2),r=Ka(t,n,2),r!==null&&(tc(n,r,t,e),ot(r,2),rd(r));break}}t=t.return}}function Gu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new zl;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Ul=!0,i.add(n),e=Ku.bind(null,e,t,n),t.then(e,e))}function Ku(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,K===e&&(J&n)===n&&(X===4||X===3&&(J&62914560)===J&&300>Le()-$l?!(G&2)&&Su(e,0):ql|=n,Yl===J&&(Yl=0)),rd(e)}function qu(e,t){t===0&&(t=it()),e=oi(e,t),e!==null&&(ot(e,t),rd(e))}function Ju(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),qu(e,n)}function Yu(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),qu(e,n)}function Xu(e,t){return Ne(e,t)}var Zu=null,Qu=null,$u=!1,ed=!1,td=!1,nd=0;function rd(e){e!==Qu&&e.next===null&&(Qu===null?Zu=Qu=e:Qu=Qu.next=e),ed=!0,$u||($u=!0,ud())}function id(e,t){if(!td&&ed){td=!0;do for(var n=!1,r=Zu;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Je(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,ld(r,a))}else a=J,a=tt(r,r===K?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||nt(r,a)||(n=!0,ld(r,a))}r=r.next}while(n);td=!1}}function ad(){od()}function od(){ed=$u=!1;var e=0;nd!==0&&Gd()&&(e=nd);for(var t=Le(),n=null,r=Zu;r!==null;){var i=r.next,a=sd(r,t);a===0?(r.next=null,n===null?Zu=i:n.next=i,i===null&&(Qu=n)):(n=r,(e!==0||a&3)&&(ed=!0)),r=i}iu!==0&&iu!==5||id(e,!1),nd!==0&&(nd=0)}function sd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Je(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=rt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=K,n=J,n=tt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Y===2||Y===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Pe(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||nt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Pe(r),ft(n)){case 2:case 8:n=Be;break;case 32:n=Ve;break;case 268435456:n=Ue;break;default:n=Ve}return r=cd.bind(null,e),n=Ne(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Pe(r),e.callbackPriority=2,e.callbackNode=null,2}function cd(e,t){if(iu!==0&&iu!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Hu()&&e.callbackNode!==n)return null;var r=J;return r=tt(e,e===K?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(gu(e,r,t),sd(e,Le()),e.callbackNode!=null&&e.callbackNode===n?cd.bind(null,e):null)}function ld(e,t){if(Hu())return null;gu(e,t,!0)}function ud(){Yd(function(){G&6?Ne(ze,ad):od()})}function dd(){if(nd===0){var e=ma;e===0&&(e=Qe,Qe<<=1,!(Qe&261888)&&(Qe=256)),nd=e}return nd}function fd(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:nn(``+e)}function pd(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function md(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=fd((i[gt]||null).action),o=r.submitter;o&&(t=(t=o[gt]||null)?fd(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Tn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(nd!==0){var e=o?pd(i,o):new FormData(i);Ts(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?pd(i,o):new FormData(i),Ts(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var hd=0;hd<Zr.length;hd++){var gd=Zr[hd];Qr(gd.toLowerCase(),`on`+(gd[0].toUpperCase()+gd.slice(1)))}Qr(Ur,`onAnimationEnd`),Qr(Wr,`onAnimationIteration`),Qr(Gr,`onAnimationStart`),Qr(`dblclick`,`onDoubleClick`),Qr(`focusin`,`onFocus`),Qr(`focusout`,`onBlur`),Qr(Kr,`onTransitionRun`),Qr(qr,`onTransitionStart`),Qr(Jr,`onTransitionCancel`),Qr(Yr,`onTransitionEnd`),At(`onMouseEnter`,[`mouseout`,`mouseover`]),At(`onMouseLeave`,[`mouseout`,`mouseover`]),At(`onPointerEnter`,[`pointerout`,`pointerover`]),At(`onPointerLeave`,[`pointerout`,`pointerover`]),kt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),kt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),kt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),kt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),kt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),kt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var _d=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),vd=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(_d));function yd(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){$r(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){$r(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[vt];n===void 0&&(n=t[vt]=new Set);var r=e+`__bubble`;n.has(r)||(Cd(t,e,2,!1),n.add(r))}function bd(e,t,n){var r=0;t&&(r|=4),Cd(n,e,r,t)}var xd=`_reactListening`+Math.random().toString(36).slice(2);function Sd(e){if(!e[xd]){e[xd]=!0,Dt.forEach(function(t){t!==`selectionchange`&&(vd.has(t)||bd(t,!1,e),bd(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xd]||(t[xd]=!0,bd(`selectionchange`,!1,t))}}function Cd(e,t,n,r){switch(mp(t)){case 2:var i=cp;break;case 8:i=lp;break;default:i=up}n=i.bind(null,t,n,e),i=void 0,!mn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function wd(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var c=r.stateNode.containerInfo;if(c===i)break;if(o===4)for(o=r.return;o!==null;){var l=o.tag;if((l===3||l===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;c!==null;){if(o=wt(c),o===null)return;if(l=o.tag,l===5||l===6||l===26||l===27){r=a=o;continue a}c=c.parentNode}}r=r.return}dn(function(){var r=a,i=on(n),o=[];a:{var c=Xr.get(e);if(c!==void 0){var l=Tn,u=e;switch(e){case`keypress`:if(bn(n)===0)break a;case`keydown`:case`keyup`:l=Un;break;case`focusin`:u=`focus`,l=Pn;break;case`focusout`:u=`blur`,l=Pn;break;case`beforeblur`:case`afterblur`:l=Pn;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Mn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Nn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=Gn;break;case Ur:case Wr:case Gr:l=Fn;break;case Yr:l=Kn;break;case`scroll`:case`scrollend`:l=Dn;break;case`wheel`:l=qn;break;case`copy`:case`cut`:case`paste`:l=In;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=Wn;break;case`toggle`:case`beforetoggle`:l=Jn}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=fn(m,p),g!=null&&d.push(Td(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),o.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(c=e===`mouseover`||e===`pointerover`,l=e===`mouseout`||e===`pointerout`,c&&n!==an&&(u=n.relatedTarget||n.fromElement)&&(wt(u)||u[_t]))break a;if((l||c)&&(c=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,l?(u=n.relatedTarget||n.toElement,l=r,u=u?wt(u):null,u!==null&&(f=s(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(l=null,u=r),l!==u)){if(d=Mn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Wn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=l==null?c:Tt(l),h=u==null?c:Tt(u),c=new d(g,m+`leave`,l,n,i),c.target=f,c.relatedTarget=h,g=null,wt(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,l&&u)b:{for(d=Dd,p=l,m=u,h=0,g=p;g;g=d(g))h++;g=0;for(var _=m;_;_=d(_))g++;for(;0<h-g;)p=d(p),h--;for(;0<g-h;)m=d(m),g--;for(;h--;){if(p===m||m!==null&&p===m.alternate){d=p;break b}p=d(p),m=d(m)}d=null}else d=null;l!==null&&Od(o,c,l,d,!1),u!==null&&f!==null&&Od(o,f,u,d,!0)}}a:{if(c=r?Tt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var v=pr;else if(sr(c)){if(mr)v=Cr;else{v=xr;var y=br}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&$t(r.elementType)&&(v=pr):v=Sr;if(v&&(v=v(e,r))){cr(o,v,n,i);break a}y&&y(e,c,r),e===`focusout`&&r&&c.type===`number`&&r.memoizedProps.value!=null&&P(c,`number`,c.value)}switch(y=r?Tt(r):window,e){case`focusin`:(sr(y)||y.contentEditable===`true`)&&(Nr=y,Pr=r,Fr=null);break;case`focusout`:Fr=Pr=Nr=null;break;case`mousedown`:Ir=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Ir=!1,Lr(o,n,i);break;case`selectionchange`:if(Mr)break;case`keydown`:case`keyup`:Lr(o,n,i)}var b;if(Xn)b:{switch(e){case`compositionstart`:var x=`onCompositionStart`;break b;case`compositionend`:x=`onCompositionEnd`;break b;case`compositionupdate`:x=`onCompositionUpdate`;break b}x=void 0}else rr?tr(e,n)&&(x=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(x=`onCompositionStart`);x&&(Qn&&n.locale!==`ko`&&(rr||x!==`onCompositionStart`?x===`onCompositionEnd`&&rr&&(b=yn()):(gn=i,_n=`value`in gn?gn.value:gn.textContent,rr=!0)),y=Ed(r,x),0<y.length&&(x=new Ln(x,e,null,n,i),o.push({event:x,listeners:y}),b?x.data=b:(b=nr(n),b!==null&&(x.data=b)))),(b=F?ir(e,n):ar(e,n))&&(x=Ed(r,`onBeforeInput`),0<x.length&&(y=new Ln(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:y,listeners:x}),y.data=b)),md(o,e,r,n,i)}yd(o,t)})}function Td(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ed(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=fn(e,n),i!=null&&r.unshift(Td(e,i,a)),i=fn(e,t),i!=null&&r.push(Td(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Dd(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Od(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=fn(n,a),l!=null&&o.unshift(Td(n,l,c))):i||(l=fn(n,a),l!=null&&o.push(Td(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var kd=/\r\n?/g,Ad=/\u0000|\uFFFD/g;function jd(e){return(typeof e==`string`?e:``+e).replace(kd,`
`).replace(Ad,``)}function Md(e,t){return t=jd(t),jd(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||Yt(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&Yt(e,``+r);break;case`className`:It(e,`class`,r);break;case`tabIndex`:It(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:It(e,n,r);break;case`style`:Qt(e,r,o);break;case`data`:if(t!==`object`){It(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=nn(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=nn(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=rn);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=nn(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Ft(e,`popover`,r);break;case`xlinkActuate`:Lt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Lt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Lt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Lt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Lt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Lt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Lt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Lt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Lt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Ft(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=en.get(n)||n,Ft(e,n,r))}}function Nd(e,t,n,r,a,o){switch(n){case`style`:Qt(e,r,o);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?Yt(e,r):(typeof r==`number`||typeof r==`bigint`)&&Yt(e,``+r);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=rn);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:break;case`innerText`:case`textContent`:break;default:if(!Ot.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),t=n.slice(2,a?n.length-7:void 0),o=e[gt]||null,o=o==null?null:o[n],typeof o==`function`&&e.removeEventListener(t,o,a),typeof r==`function`)){typeof o!=`function`&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,a);break a}n in e?e[n]=r:!0===r?e.setAttribute(n,``):Ft(e,n,r)}}}function Pd(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}N(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&Kt(e,!!r,n,!0):Kt(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}Jt(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<_d.length;r++)Q(_d[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if($t(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&Nd(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}function Fd(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:o=m;break;case`name`:a=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:s=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}M(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:p=o;break;case`defaultValue`:c=o;break;case`multiple`:s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?Kt(e,!!n,n?[]:``,!1):Kt(e,!!n,t,!0)):Kt(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:p=a;break;case`defaultValue`:m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}qt(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if($t(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&Nd(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||Nd(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function Id(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function Ld(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&Id(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&Id(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var Rd=null,zd=null;function Bd(e){return e.nodeType===9?e:e.ownerDocument}function Vd(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function Hd(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function Ud(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wd=null;function Gd(){var e=window.event;return e&&e.type===`popstate`?e!==Wd&&(Wd=e,!0):(Wd=null,!1)}var Kd=typeof setTimeout==`function`?setTimeout:void 0,qd=typeof clearTimeout==`function`?clearTimeout:void 0,Jd=typeof Promise==`function`?Promise:void 0,Yd=typeof queueMicrotask==`function`?queueMicrotask:Jd===void 0?Kd:function(e){return Jd.resolve(null).then(e).catch(Xd)};function Xd(e){setTimeout(function(){throw e})}function Zd(e){return e===`head`}function Qd(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Np(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)pf(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,pf(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[St]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&pf(e.ownerDocument.body)}n=i}while(n);Np(t)}function $d(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function ef(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:ef(n),Ct(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function tf(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[St])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=cf(e.nextSibling),e===null)break}return null}function nf(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=cf(e.nextSibling),e===null))return null;return e}function rf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=cf(e.nextSibling),e===null))return null;return e}function af(e){return e.data===`$?`||e.data===`$~`}function of(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function sf(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function cf(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var lf=null;function uf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return cf(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function df(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ff(e,t,n){switch(t=Bd(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function pf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ct(e)}var mf=new Map,hf=new Set;function gf(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var _f=C.d;C.d={f:vf,r:yf,D:Sf,C:Cf,L:wf,m:Tf,X:Df,S:Ef,M:Of};function vf(){var e=_f.f(),t=bu();return e||t}function yf(e){var t=A(e);t!==null&&t.tag===5&&t.type===`form`?Ds(t):_f.r(e)}var bf=typeof document>`u`?null:document;function xf(e,t,n){var r=bf;if(r&&typeof t==`string`&&t){var i=Gt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),hf.has(i)||(hf.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),Pd(t,`link`,e),j(t),r.head.appendChild(t)))}}function Sf(e){_f.D(e),xf(`dns-prefetch`,e,null)}function Cf(e,t){_f.C(e,t),xf(`preconnect`,e,t)}function wf(e,t,n){_f.L(e,t,n);var r=bf;if(r&&e&&t){var i=`link[rel="preload"][as="`+Gt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Gt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Gt(n.imageSizes)+`"]`)):i+=`[href="`+Gt(e)+`"]`;var a=i;switch(t){case`style`:a=Af(e);break;case`script`:a=Pf(e)}mf.has(a)||(e=m({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),mf.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(jf(a))||t===`script`&&r.querySelector(Ff(a))||(t=r.createElement(`link`),Pd(t,`link`,e),j(t),r.head.appendChild(t)))}}function Tf(e,t){_f.m(e,t);var n=bf;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Gt(r)+`"][href="`+Gt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Pf(e)}if(!mf.has(a)&&(e=m({rel:`modulepreload`,href:e},t),mf.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Ff(a)))return}r=n.createElement(`link`),Pd(r,`link`,e),j(r),n.head.appendChild(r)}}}function Ef(e,t,n){_f.S(e,t,n);var r=bf;if(r&&e){var i=Et(r).hoistableStyles,a=Af(e);t=t||`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(jf(a)))s.loading=5;else{e=m({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=mf.get(a))&&Rf(e,n);var c=o=r.createElement(`link`);j(c),Pd(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Lf(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Df(e,t){_f.X(e,t);var n=bf;if(n&&e){var r=Et(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=m({src:e,async:!0},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),j(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Of(e,t){_f.M(e,t);var n=bf;if(n&&e){var r=Et(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=m({src:e,async:!0,type:`module`},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),j(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function kf(e,t,n,r){var a=(a=ye.current)?gf(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=Af(n.href),n=Et(a).hoistableStyles,r=n.get(t),r||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Af(n.href);var o=Et(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(jf(e)))&&!o._p&&(s.instance=o,s.state.loading=5),mf.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},mf.set(e,n),o||Nf(a,e,n,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=Pf(n),n=Et(a).hoistableScripts,r=n.get(t),r||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Af(e){return`href="`+Gt(e)+`"`}function jf(e){return`link[rel="stylesheet"][`+e+`]`}function Mf(e){return m({},e,{"data-precedence":e.precedence,precedence:null})}function Nf(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),Pd(t,`link`,n),j(t),e.head.appendChild(t))}function Pf(e){return`[src="`+Gt(e)+`"]`}function Ff(e){return`script[async]`+e}function If(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Gt(n.href)+`"]`);if(r)return t.instance=r,j(r),r;var a=m({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),j(r),Pd(r,`style`,a),Lf(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Af(n.href);var o=e.querySelector(jf(a));if(o)return t.state.loading|=4,t.instance=o,j(o),o;r=Mf(n),(a=mf.get(a))&&Rf(r,a),o=(e.ownerDocument||e).createElement(`link`),j(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),Pd(o,`link`,r),t.state.loading|=4,Lf(o,n.precedence,e),t.instance=o;case`script`:return o=Pf(n.src),(a=e.querySelector(Ff(o)))?(t.instance=a,j(a),a):(r=n,(a=mf.get(o))&&(r=m({},n),zf(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),j(a),Pd(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Lf(r,n.precedence,e));return t.instance}function Lf(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Rf(e,t){e.crossOrigin??(e.crossOrigin=t.crossOrigin),e.referrerPolicy??(e.referrerPolicy=t.referrerPolicy),e.title??(e.title=t.title)}function zf(e,t){e.crossOrigin??(e.crossOrigin=t.crossOrigin),e.referrerPolicy??(e.referrerPolicy=t.referrerPolicy),e.integrity??(e.integrity=t.integrity)}var Bf=null;function Vf(e,t,n){if(Bf===null){var r=new Map,i=Bf=new Map;i.set(n,r)}else i=Bf,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[St]||a[k]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Hf(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Uf(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Wf(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Gf(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Af(r.href),a=t.querySelector(jf(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=Jf.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,j(a);return}a=t.ownerDocument||t,r=Mf(r),(i=mf.get(i))&&Rf(r,i),a=a.createElement(`link`),j(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Pd(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Jf.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var Kf=0;function qf(e,t){return e.stylesheets&&e.count===0&&Xf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&Kf===0&&(Kf=62500*Ld());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>Kf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function Jf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yf=null;function Xf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yf=new Map,t.forEach(Zf,e),Yf=null,Jf.call(e))}function Zf(e,t){if(!(t.state.loading&4)){var n=Yf.get(e);if(n)var r=n.get(null);else{n=new Map,Yf.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=Jf.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Qf={$$typeof:ee,Provider:null,Consumer:null,_currentValue:pe,_currentValue2:pe,_threadCount:0};function $f(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=at(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=at(0),this.hiddenUpdates=at(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function ep(e,t,n,r,i,a,o,s,c,l,u,d){return e=new $f(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=di(3,null,null,t),e.current=a,a.stateNode=e,t=ua(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Ua(a),e}function tp(e){return e?(e=li,e):li}function np(e,t,n,r,i,a){i=tp(i),r.context===null?r.context=i:r.pendingContext=i,r=Ga(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Ka(e,r,t),n!==null&&(hu(n,e,t),qa(n,e,t))}function rp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ip(e,t){rp(e,t),(e=e.alternate)&&rp(e,t)}function ap(e){if(e.tag===13||e.tag===31){var t=oi(e,67108864);t!==null&&hu(t,e,67108864),ip(e,67108864)}}function op(e){if(e.tag===13||e.tag===31){var t=pu();t=dt(t);var n=oi(e,t);n!==null&&hu(n,e,t),ip(e,t)}}var sp=!0;function cp(e,t,n,r){var i=S.T;S.T=null;var a=C.p;try{C.p=2,up(e,t,n,r)}finally{C.p=a,S.T=i}}function lp(e,t,n,r){var i=S.T;S.T=null;var a=C.p;try{C.p=8,up(e,t,n,r)}finally{C.p=a,S.T=i}}function up(e,t,n,r){if(sp){var i=dp(r);if(i===null)wd(e,t,r,fp,n),Cp(e,r);else if(Tp(i,e,t,n,r))r.stopPropagation();else if(Cp(e,r),t&4&&-1<Sp.indexOf(e)){for(;i!==null;){var a=A(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=et(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Je(o);s.entanglements[1]|=c,o&=~c}rd(a),!(G&6)&&(tu=Le()+500,id(0,!1))}}break;case 31:case 13:s=oi(a,2),s!==null&&hu(s,a,2),bu(),ip(a,2)}if(a=dp(r),a===null&&wd(e,t,r,fp,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else wd(e,t,r,null,n)}}function dp(e){return e=on(e),pp(e)}var fp=null;function pp(e){if(fp=null,e=wt(e),e!==null){var t=s(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=c(t),e!==null)return e;e=null}else if(n===31){if(e=l(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fp=e,null}function mp(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Re()){case ze:return 2;case Be:return 8;case Ve:case He:return 32;case Ue:return 268435456;default:return 32}default:return 32}}var hp=!1,gp=null,_p=null,vp=null,yp=new Map,bp=new Map,xp=[],Sp=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Cp(e,t){switch(e){case`focusin`:case`focusout`:gp=null;break;case`dragenter`:case`dragleave`:_p=null;break;case`mouseover`:case`mouseout`:vp=null;break;case`pointerover`:case`pointerout`:yp.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:bp.delete(t.pointerId)}}function wp(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=A(t),t!==null&&ap(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Tp(e,t,n,r,i){switch(t){case`focusin`:return gp=wp(gp,e,t,n,r,i),!0;case`dragenter`:return _p=wp(_p,e,t,n,r,i),!0;case`mouseover`:return vp=wp(vp,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return yp.set(a,wp(yp.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,bp.set(a,wp(bp.get(a)||null,e,t,n,r,i)),!0}return!1}function Ep(e){var t=wt(e.target);if(t!==null){var n=s(t);if(n!==null){if(t=n.tag,t===13){if(t=c(n),t!==null){e.blockedOn=t,mt(e.priority,function(){op(n)});return}}else if(t===31){if(t=l(n),t!==null){e.blockedOn=t,mt(e.priority,function(){op(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Dp(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=dp(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);an=r,n.target.dispatchEvent(r),an=null}else return t=A(n),t!==null&&ap(t),e.blockedOn=n,!1;t.shift()}return!0}function Op(e,t,n){Dp(e)&&n.delete(t)}function kp(){hp=!1,gp!==null&&Dp(gp)&&(gp=null),_p!==null&&Dp(_p)&&(_p=null),vp!==null&&Dp(vp)&&(vp=null),yp.forEach(Op),bp.forEach(Op)}function Ap(e,n){e.blockedOn===n&&(e.blockedOn=null,hp||(hp=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,kp)))}var jp=null;function Mp(e){jp!==e&&(jp=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){jp===e&&(jp=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(pp(r||n)===null)continue;break}var a=A(n);a!==null&&(e.splice(t,3),t-=3,Ts(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Np(e){function t(t){return Ap(t,e)}gp!==null&&Ap(gp,e),_p!==null&&Ap(_p,e),vp!==null&&Ap(vp,e),yp.forEach(t),bp.forEach(t);for(var n=0;n<xp.length;n++){var r=xp[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<xp.length&&(n=xp[0],n.blockedOn===null);)Ep(n),n.blockedOn===null&&xp.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[gt]||null;if(typeof a==`function`)o||Mp(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[gt]||null)s=o.formAction;else if(pp(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Mp(n)}}}function Pp(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Fp(e){this._internalRoot=e}Ip.prototype.render=Fp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;np(n,pu(),e,t,null,null)},Ip.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;np(e.current,2,null,e,null,null),bu(),t[_t]=null}};function Ip(e){this._internalRoot=e}Ip.prototype.unstable_scheduleHydration=function(e){if(e){var t=pt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<xp.length&&t!==0&&t<xp[n].priority;n++);xp.splice(n,0,e),n===0&&Ep(e)}};var Lp=n.version;if(Lp!==`19.2.8`)throw Error(i(527,Lp,`19.2.8`));C.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=f(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var Rp={bundleType:0,version:`19.2.8`,rendererPackageName:`react-dom`,currentDispatcherRef:S,reconcilerVersion:`19.2.8`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var zp=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zp.isDisabled&&zp.supportsFiber)try{Ke=zp.inject(Rp),qe=zp}catch{}}e.createRoot=function(e,t){if(!o(e))throw Error(i(299));var n=!1,r=``,a=Js,s=Ys,c=Xs;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=ep(e,1,!1,null,null,n,r,null,a,s,c,Pp),e[_t]=t.current,Sd(e),new Fp(t)}})),Ee=t(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=Te()})),E=e(u(),1),De=e(Ee(),1),Oe=[[0,[.62,1.3,3.3]],[.05,[.74,1.36,3.02]],[.1,[1.05,1.62,2.45]],[.16,[1.18,.96,2.02]],[.22,[-.86,1.94,1.96]],[.27,[-1.34,2.34,1.34]],[.31,[-.56,2.56,1.58]],[.36,[.26,1.76,3.16]],[.42,[2.36,1.26,2.34]],[.47,[1.34,.76,1.86]],[.52,[.56,.3,1.24]],[.56,[.3,-.22,.86]],[.6,[.86,-.62,1.66]],[.66,[1.26,-1.04,1.54]],[.7,[-1.16,-1.34,1.56]],[.75,[-.46,-2.05,2.05]],[.8,[.16,-3.6,2.95]],[.85,[.06,-5,2.55]],[.9,[2.45,-5.3,1.55]],[.93,[.86,-5.95,1.85]],[.955,[.44,-6.92,1.26]],[.985,[.06,-7.3,2.1]],[1,[0,-7.75,2.6]]],ke=[[0,[-.3,1.22,0]],[.05,[-.28,1.3,0]],[.1,[-.16,1.52,0]],[.16,[-.05,.85,0]],[.22,[-.1,1.86,0]],[.27,[.02,2.26,0]],[.31,[0,2.44,0]],[.36,[0,1.55,0]],[.42,[0,1.3,0]],[.47,[0,.7,0]],[.52,[0,.12,0]],[.56,[0,-.45,0]],[.6,[0,-.85,0]],[.66,[0,-1.15,0]],[.7,[0,-1.35,0]],[.75,[0,-2.4,0]],[.8,[0,-4.3,0]],[.85,[0,-5.05,0]],[.9,[0,-5.15,0]],[.93,[0,-6.25,0]],[.955,[-.1,-6.94,0]],[.985,[0,-6.98,0]],[1,[0,-7.8,0]]],Ae=[[0,33],[.1,31],[.22,36],[.27,42],[.36,34],[.42,36],[.52,44],[.56,52],[.62,44],[.7,40],[.75,42],[.8,36],[.85,32],[.9,30],[.955,27],[1,32]],je=[[0,.018],[.16,-.012],[.27,-.032],[.42,.036],[.56,-.05],[.7,.028],[.85,-.02],[1,0]],Me=[[0,.34],[.1,.52],[.22,1.24],[.31,1.72],[.42,2.34],[.55,2.9],[.7,3.28],[1,3.62]],Ne=[[0,0],[.1,.06],[.2,-.05],[.3,.05],[.44,0],[1,0]],Pe=[[0,.94],[.12,1],[.3,1.02],[.44,1],[1,1]],Fe=[[.17,0],[.31,1],[1,1]],Ie=[[0,1],[.7,1],[.78,.4],[.84,0],[1,0]],Le=[[0,.055],[.3,.05],[.5,.028],[.6,.012],[1,.006]],Re=(e,t=0,n=1)=>e<t?t:e>n?n:e,ze=(e,t,n)=>e+(t-e)*n,Be=(e,t,n)=>Re((n-e)/(t-e||1e-6)),Ve=(e,t,n)=>{let r=Be(e,t,n);return r*r*(3-2*r)},He=(e,t,n)=>{let r=Be(e,t,n);return r*r*r*(r*(r*6-15)+10)},Ue=(e,t,n,r)=>ze(e,t,1-Math.exp(-n*Math.min(r,.1)));function We(e,t){let n=e.length;if(!n)return 0;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];for(let r=0;r<n-1;r++){let[n,i]=e[r],[a,o]=e[r+1];if(t<=a)return ze(i,o,He(n,a,t))}return e[n-1][1]}function Ge(e,t,n){let r=e.length;if(t<=e[0][0])return n.set(e[0][1][0],e[0][1][1],e[0][1][2]),n;if(t>=e[r-1][0]){let t=e[r-1][1];return n.set(t[0],t[1],t[2]),n}for(let i=0;i<r-1;i++){let[r,a]=e[i],[o,s]=e[i+1];if(t<=o){let e=He(r,o,t);return n.set(ze(a[0],s[0],e),ze(a[1],s[1],e),ze(a[2],s[2],e)),n}}return n}function Ke(e,t,n){let r=e.length;if(t<=e[0][0])return n.copy(e[0][1]);if(t>=e[r-1][0])return n.copy(e[r-1][1]);for(let i=0;i<r-1;i++){let[r,a]=e[i],[o,s]=e[i+1];if(t<=o)return n.copy(a).lerp(s,He(r,o,t)),n}return n}function qe(e,t,n,r=.025,i=.025){return e<=t||e>=n?0:Math.min(He(t,t+r,e),1-He(n-i,n,e))}function D(e=1){let t=e>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}Math.PI*2;var Je=[{at:0,id:`field`,name:`Paddy Field`},{at:.085,id:`growth`,name:`Growth Cycle`},{at:.3,id:`system`,name:`Plant System`},{at:.44,id:`descent`,name:`Soil Descent`},{at:.545,id:`roots`,name:`Root Zone`},{at:.7,id:`signal`,name:`Bio Signal`},{at:.79,id:`dna`,name:`Genome`},{at:.9,id:`grain`,name:`Seed Anatomy`},{at:.958,id:`enter`,name:`Krishiveda`}],Ye=[{id:`hero`,layout:`hero`,intro:!0,title:`KRISHIVEDA`,sub:`The digital doctor for every crop.`,rule:!0,in:null,out:[.048,.082]},{id:`growth`,layout:`left`,kicker:`Growth cycle`,title:`FOLLOW
THE PLANT.`,body:`Five stages. Each one a narrow window where a decision still changes the season.`,in:[.1,.128],out:[.17,.2]},{id:`system`,layout:`top`,kicker:`Every plant is a system`,title:`UNDERSTAND THE PLANT.
NOT JUST THE FIELD.`,rule:!0,in:[.318,.348],out:[.408,.438]},{id:`descent`,layout:`center`,kicker:`Subsurface`,title:`THE HALF
YOU NEVER SEE.`,in:[.455,.482],out:[.512,.54]},{id:`roots`,layout:`right`,kicker:`Root zone`,title:`WHERE YIELD
IS DECIDED.`,body:`Bottom → roots → stem → leaves. Uptake is the plant’s slowest, most honest signal.`,data:[{k:`Depth`,v:`0—40 CM`},{k:`Uptake`,v:`Active`}],in:[.562,.59],out:[.662,.688]},{id:`signal`,layout:`center`,kicker:`Biological signal`,title:`MATTER BECOMES
INFORMATION.`,in:[.716,.742],out:[.762,.786]},{id:`dna`,layout:`left`,kicker:`Genome`,title:`INSIDE THE BIOLOGY
OF THE CROP.`,body:`Genetics set the ceiling. The field decides how close a season gets to it.`,data:[{k:`Chromosomes`,v:`12`},{k:`Genes`,v:`≈37,000`}],in:[.802,.828],out:[.872,.896]},{id:`grain`,layout:`left-low`,kicker:`Seed anatomy`,title:`ORYZA SATIVA`,titleSm:!0,sub:`Paddy grain — longitudinal section`,in:[.906,.928],out:[.946,.957]}],Xe=[{sym:`N`,name:`Nitrogen`,note:`Growth + leaf development`,color:`#a9c86b`,speed:.19},{sym:`P`,name:`Phosphorus`,note:`Root + energy support`,color:`#d8a35f`,speed:.15},{sym:`K`,name:`Potassium`,note:`Strength + stress tolerance`,color:`#63d6bd`,speed:.17},{sym:`Fe`,name:`Iron`,note:`Chlorophyll + enzymes`,color:`#c9866a`,speed:.13},{sym:`Zn`,name:`Zinc`,note:`Early vigour`,color:`#9fb8d6`,speed:.12},{sym:`H₂O`,name:`Water`,note:`Transport + turgor`,color:`#7fbfd6`,speed:.24}],Ze={in:[.6,.626],out:[.678,.7]},Qe={culmTop:2.02,panicleTop:2.56,soilY:0,rootBottom:-1.95,soilFloor:-3.2,dnaY:-5.05,dnaHeight:1.7,grainY:-6.9,endY:-7.8};be.registerPlugin(Se);var O={target:0,p:0,v:0,dir:1,chapter:0,ready:!1},$e=new Set,et=null,tt=null;function nt(e){for(let t=Je.length-1;t>=0;t--)if(e>=Je[t].at)return t;return 0}function rt(e,t){et&&et.raf(e*1e3);let n=Math.min(t,60)/1e3;O.p=Ue(O.p,O.target,9.5,n);let r=nt(O.target);r!==O.chapter&&(O.chapter=r,$e.forEach(e=>e(r)))}function it({reducedMotion:e=!1}={}){return et?{lenis:et,st:tt}:(`scrollRestoration`in history&&(history.scrollRestoration=`manual`),window.scrollTo(0,0),et=new xe({duration:1.25,lerp:e?1:.085,smoothWheel:!e,syncTouch:!1,wheelMultiplier:.92,touchMultiplier:1.5,gestureOrientation:`vertical`,autoRaf:!1}),et.on(`scroll`,Se.update),be.ticker.add(rt),be.ticker.lagSmoothing(0),tt=Se.create({trigger:`#scroll-track`,start:`top top`,end:`bottom bottom`,onUpdate:e=>{O.target=e.progress,O.v=e.getVelocity(),O.dir=e.direction}}),O.ready=!0,requestAnimationFrame(()=>Se.refresh()),{lenis:et,st:tt})}function at(){be.ticker.remove(rt),tt&&tt.kill(),et&&et.destroy(),et=null,tt=null,O.ready=!1}function ot(){return et}var st=e=>new oe(e),ct={uTime:{value:0},uProgress:{value:0},uDepth:{value:0},uFogColor:{value:st(`#0e1510`)},uFogDensity:{value:.055},uSunDir:{value:new w(-.35,.88,-.32).normalize()},uSunColor:{value:st(`#faefe0`)},uSunI:{value:.48},uSkyColor:{value:st(`#18241d`)},uAmbient:{value:st(`#162219`)},uAmbientI:{value:.45},uSoilLight:{value:0},uBioLight:{value:0}},lt=[[0,st(`#0e1510`)],[.3,st(`#0d140f`)],[.45,st(`#161009`)],[.56,st(`#1c1208`)],[.66,st(`#140c07`)],[.75,st(`#080a0c`)],[.85,st(`#040608`)],[1,st(`#020304`)]],ut=[[0,.055],[.3,.06],[.45,.11],[.56,.19],[.62,.17],[.72,.13],[.82,.095],[.9,.07],[1,.055]],dt=[[0,st(`#18241d`)],[.32,st(`#162019`)],[.5,st(`#1e140a`)],[.62,st(`#110905`)],[.78,st(`#06080b`)],[1,st(`#020304`)]],ft=[[0,.48],[.44,.45],[.52,.28],[.58,.06],[.64,0],[1,0]],pt=[[.46,0],[.58,1],[.7,.92],[.8,.35],[.88,0],[1,0]],mt=[[.68,0],[.8,.7],[.87,1],[.96,.6],[1,.28]],ht=[[0,.45],[.45,.4],[.58,.2],[.8,.12],[1,.07]],k={sun:.48,soil:0,bio:0,depth:0,atmo:1,particleDensity:.25};function gt(e,t){ct.uTime.value=t,ct.uProgress.value=e;let n=He(.44,.62,e);ct.uDepth.value=n,Ke(lt,e,ct.uFogColor.value),Ke(dt,e,ct.uSkyColor.value),ct.uFogDensity.value=We(ut,e),ct.uSunI.value=We(ft,e),ct.uAmbientI.value=We(ht,e),ct.uSoilLight.value=We(pt,e),ct.uBioLight.value=We(mt,e),k.sun=ct.uSunI.value,k.soil=ct.uSoilLight.value,k.bio=ct.uBioLight.value,k.depth=n,k.atmo=1-He(.5,.66,e),k.particleDensity=Re(.22+e*1.15,0,1.35)}var _t={focus:3.3,target:new w(0,1.2,0),position:new w(.62,1.3,3.3)},vt=Math.PI/180,yt=1.7,bt=new w,xt=new w,St=new w,Ct=new w;function wt({mobile:e=!1}){let{camera:t,size:n}=m();return(0,E.useEffect)(()=>{Ge(Oe,O.p,St),Ge(ke,O.p,Ct),t.position.copy(St),t.lookAt(Ct)},[t]),s((r,i)=>{let a=O.p,o=r.clock.elapsedTime;Ge(Oe,a,bt),Ge(ke,a,xt),e&&(bt.x*=1.04,bt.z*=1.12);let s=1-k.depth*.6;bt.x+=Math.sin(o*.21)*.014*s,bt.y+=Math.cos(o*.17)*.011*s,xt.x+=Math.sin(o*.13)*.006*s;let c=5.5;St.set(Ue(St.x,bt.x,c,i),Ue(St.y,bt.y,c,i),Ue(St.z,bt.z,c,i)),Ct.set(Ue(Ct.x,xt.x,c,i),Ue(Ct.y,xt.y,c,i),Ue(Ct.z,xt.z,c,i));let l=We(je,a);t.position.copy(St),t.up.set(Math.sin(l),Math.cos(l),0),t.lookAt(Ct);let u=n.width/Math.max(n.height,1),d=We(Ae,a);u<yt&&(d=2*Math.atan(Math.tan(d*vt*.5)*(yt/u))/vt,d=Math.min(d,88)),t.fov=Ue(t.fov,d,6,i),t.updateProjectionMatrix(),_t.position.copy(St),_t.target.copy(Ct),_t.focus=St.distanceTo(Ct)}),null}var A=`
uniform float uTime;
uniform float uProgress;
uniform float uDepth;
uniform vec3  uFogColor;
uniform float uFogDensity;
uniform vec3  uSunDir;
uniform vec3  uSunColor;
uniform float uSunI;
uniform vec3  uSkyColor;
uniform vec3  uAmbient;
uniform float uAmbientI;
uniform float uSoilLight;
uniform float uBioLight;
`,Tt=`
varying float vFogDepth;
`,Et=`
varying float vFogDepth;
vec3 applyFog(vec3 col) {
  float f = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  return mix(col, uFogColor, clamp(f, 0.0, 1.0));
}
`,j=`
float hash11(float p){ p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
vec2  hash21(float p){ vec3 p3 = fract(vec3(p) * vec3(0.1031, 0.103, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
vec3  hash31(float p){ vec3 p3 = fract(vec3(p) * vec3(0.1031, 0.103, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xxy + p3.yzz) * p3.zyx); }
`,Dt=`
vec3 mod289(vec3 x){ return x - floor(x * (1.0/289.0)) * 289.0; }
vec4 mod289(vec4 x){ return x - floor(x * (1.0/289.0)) * 289.0; }
vec4 permute(vec4 x){ return mod289(((x*34.0)+1.0)*x); }
vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}

float fbm(vec3 p){
  float f = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { f += a * snoise(p); p *= 2.02; a *= 0.5; }
  return f;
}
`,Ot=`
float softPoint(vec2 uv, float feather) {
  float d = length(uv - 0.5) * 2.0;
  return smoothstep(1.0, 1.0 - feather, d);
}
`,kt=`
vec2 windBend(float y, float wind, float t) {
  float k = max(y, 0.0);
  k = k * k * 0.3;
  float sway = sin(t * 1.05 + y * 0.85) * 0.6 + sin(t * 1.92 + y * 1.7) * 0.25;
  float d = sway * k * wind;
  return vec2(d * 0.92, d * 0.44);
}
`,At=`
vec3 subsurfaceLight(vec3 N, vec3 V, float fres) {
  vec3 warm = vec3(0.85, 0.55, 0.26);
  vec3 bio  = vec3(0.28, 0.78, 0.7);
  float up = clamp(-N.y * 0.5 + 0.5, 0.0, 1.0);
  return warm * uSoilLight * (0.18 + 0.42 * up)
       + bio * uBioLight * (0.12 + 0.5 * fres);
}
`;`${A}${Tt}${kt}`,`${A}${Et}${At}${Dt}`;var jt=`
${A}
${Tt}
${kt}
attribute float aAge;
attribute float aPhase;
uniform float uWind;
varying vec2 vBlade;
varying vec2 vTraits;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vExposure;

void main() {
  float t = uv.y;
  vec3 pos = position;
  // Match the stem at the collar. The free end responds a little later.
  pos.xz += windBend(pos.y, uWind, uTime);
  float gust = sin(1.7*uTime + aPhase - 2.4*t) + 0.24*sin(3.9*uTime + 2.0*aPhase - 4.6*t);
  pos += vec3(0.55, 0.18, 0.26) * (gust * uWind * t*t * (0.64 + aAge));
  vec4 world = modelMatrix * vec4(pos, 1.0);
  vBlade = uv;
  vTraits = vec2(aAge, sin(aPhase * 8.3));
  vNormal = mat3(modelMatrix) * normal;
  vWorld = world.xyz;
  vExposure = smoothstep(0.1, 1.95, position.y + 0.56 * length(position.xz));
  vec4 mv = viewMatrix * world;
  vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`,Mt=`
${A}
${Et}
${Dt}
uniform float uFade;
uniform float uMature;
varying vec2 vBlade;
varying vec2 vTraits;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vExposure;

void main() {
  vec3 N = normalize(vNormal) * (gl_FrontFacing ? 1.0 : -1.0);
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 L = normalize(uSunDir);
  float side = abs(vBlade.x);
  float t = vBlade.y;
  float age = vTraits.x;
  float tint = vTraits.y;
  float light = dot(N, L);
  float width = fwidth(vBlade.x);

  // Work in blade coordinates so the fibres stay put as the plant sways.
  // Attenuate fine lines before they become subpixel during the orbit.
  float midrib = 1.0 - smoothstep(0.0, 0.07 + 0.38 * width, side);
  float veins = cos(25.133 * side) * (1.0 - smoothstep(0.055, 0.25, width));
  float fibres = sin(91.1 * side + tint) * (1.0 - smoothstep(0.018, 0.068, width));
  float mottling = snoise(vec3(vBlade * vec2(4.0, 8.0), tint));
  float edge = smoothstep(0.86, 1.0, side);

  vec3 deep = vec3(0.026, 0.144, 0.030);
  vec3 lime = vec3(0.221, 0.463, 0.058);
  float chlorophyll = clamp(0.13 + 0.41*t + 0.21*tint + 0.28*age, 0.0, 1.0);
  vec3 tissue = mix(deep, lime, chlorophyll);
  tissue *= 1.0 + 0.048*veins + 0.025*fibres + 0.09*mottling;
  tissue = mix(tissue, vec3(0.52, 0.67, 0.165), 0.43*midrib + 0.26*edge);
  float senescence = age * (0.3 + 0.7*uMature);
  float dry = smoothstep(0.99 - 0.19*senescence + tint*0.016, 1.02, t);
  tissue = mix(tissue, vec3(0.59, 0.354, 0.079), dry + 0.07*senescence*(1.0 - dry));

  float exposure = mix(0.40, 1.0, vExposure);
  float collar = 0.45 + 0.55*smoothstep(0.0, 0.24, t);
  float shade = exposure * collar;
  // Diffuse occlusion inside the clump, strongest on older basal leaves.
  shade *= mix(0.55, 1.0, smoothstep(0.06, 0.44, length(vWorld.xz)));
  shade = mix(shade, exposure * collar, smoothstep(1.0, 1.9, vWorld.y));
  float wrap = clamp((light + 0.3) / 1.3, 0.0, 1.0);
  vec3 sky = vec3(0.21, 0.255, 0.225) + uSkyColor * 2.4;
  vec3 sun = uSunColor * uSunI;
  vec3 col = tissue * (sky + sun * (1.65*wrap + 0.12));
  // Thin tissue transmits a warm green from the back. The central vein is denser.
  col += tissue * vec3(1.16, 1.0, 0.34) * sun * max(-light, 0.0) * (1.0 - 0.63*midrib);
  float grazing = pow(1.0 - clamp(dot(N,V), 0.0, 1.0), 3.0);
  float spec = pow(max(0.0, dot(N, normalize(L+V))), 28.0);
  col += (0.095*spec + 0.028*grazing) * vec3(0.95, 1.0, 0.76);
  col *= shade * (1.0 - 0.66*uDepth);
  gl_FragColor = vec4(applyFog(mix(uFogColor, col, uFade)), 1.0);
}
`,Nt=`
${A}
${Tt}
${kt}
attribute float aT;
uniform float uWind;
uniform float uSway;
varying float vT;
varying vec2 vUv;
varying vec3 vNrm;
varying vec3 vWorld;
varying vec3 vLocal;

void main() {
  vec3 pos = position;
  pos.xz += windBend(pos.y, uWind, uTime) * uSway;

  vec4 world = modelMatrix * vec4(pos, 1.0);
  vT = aT;
  vUv = uv;
  vLocal = position;
  vNrm = normalize(mat3(modelMatrix) * normal);
  vWorld = world.xyz;

  vec4 mv = viewMatrix * world;
  vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`,Pt=`
${A}
${Et}
${At}
${j}
${Dt}
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uFlowColor;
uniform float uNodes;
uniform float uFlow;
uniform float uFlowSpeed;
uniform float uFade;
uniform float uSpec;
varying float vT;
varying vec2 vUv;
varying vec3 vNrm;
varying vec3 vWorld;
varying vec3 vLocal;

void main() {
  vec3 N = normalize(vNrm);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 L = normalize(uSunDir);

  vec3 base = mix(uColorA, uColorB, smoothstep(0.0, 1.0, vT));

  /* Culm nodes: soft organic ligule band */
  if (uNodes > 0.5) {
    float band = abs(sin(vT * uNodes * 3.14159));
    float nodeRing = smoothstep(0.95, 1.0, band);
    vec3 colNode = mix(base, vec3(0.35, 0.48, 0.24), 0.38);
    base = mix(base, colNode, nodeRing * 0.42);
  }

  /* Longitudinal cellulose fibres and subtle tactile grooving */
  float fibre = 0.5 + 0.5 * sin(vUv.x * 32.0 + hash11(floor(vT * 40.0)) * 6.0);
  float microGroove = 0.5 + 0.5 * sin(vUv.x * 96.0);
  base *= 0.96 + 0.05 * fibre + 0.02 * microGroove;

  /* ── Canopy Height Occlusion & Contact AO (Stems Meeting Soil) ── */
  float canopyHeight = smoothstep(-0.05, 0.85, vWorld.y);
  float soilContactAO = mix(0.35, 1.0, smoothstep(0.0, 0.30, vWorld.y + 0.05));
  float contactAO = mix(0.45, 1.0, smoothstep(0.0, 0.25, vT)) * soilContactAO * mix(0.55, 1.0, canopyHeight);

  /* ── Soft Cloud-Diffused Solar Model ── */
  float ndl = dot(N, L);
  float diffuseSun = clamp((ndl + 0.45) / 1.45, 0.0, 1.0);
  float directLightTerm = diffuseSun * contactAO;

  /* Cool atmospheric sky fill */
  float skyHemi = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 skyLight = uSkyColor * skyHemi * 1.15 * contactAO;

  /* Warm earth bounce from below */
  float groundHemi = clamp(-N.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 groundBounce = vec3(0.14, 0.09, 0.05) * groundHemi * (1.0 - canopyHeight * 0.55) * contactAO;

  vec3 ambientTotal = skyLight + groundBounce;
  ambientTotal = max(ambientTotal, vec3(0.07, 0.10, 0.07) * contactAO);

  /* Weak, warm, cloud-filtered direct sunlight */
  vec3 directSun = uSunColor * (uSunI * directLightTerm * 1.05);
  vec3 col = base * (ambientTotal + directSun);

  float fres = pow(1.0 - max(dot(N, V), 0.0), 3.2);
  col += base * subsurfaceLight(N, V, fres) * 0.25;

  /* Specular highlight with waxy cuticle gloss */
  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), 36.0) * uSpec * uSunI * directLightTerm * 0.55;
  col += (spec * vec3(0.80, 0.90, 0.78) + uSkyColor * fres * 0.14 * contactAO);

  /* Sap / uptake pulse travelling along the length */
  if (uFlow > 0.001) {
    float w = fract(vT * 2.0 - uTime * uFlowSpeed);
    float pulse = pow(1.0 - abs(w * 2.0 - 1.0), 7.0);
    col += uFlowColor * pulse * uFlow;
  }

  col = mix(uFogColor, col, uFade);
  col = applyFog(col);
  gl_FragColor = vec4(col, 1.0);
}
`,Ft=`
${A}
${Tt}
${kt}
attribute float aInstRand;
attribute float aInstExposure;
uniform float uWind;
uniform float uMature;
varying vec3 vNrm;
varying vec3 vWorld;
varying vec3 vLocal;
varying float vRand;
varying float vExposure;

void main() {
  // Grain fills out from the centerline, leaving its base at the pedicel.
  float fill = mix(0.87, 1.0, uMature);
  vec3 scale = vec3(fill, 1.0, fill);
  vec4 local = instanceMatrix * vec4(position * scale, 1.0);
  local.xz += windBend(local.y, uWind, uTime);
  vec4 world = modelMatrix * local;
  vRand = aInstRand;
  vExposure = aInstExposure;
  vLocal = position;
  // Correct normals for the wider low-resolution hulls.
  mat3 axes = mat3(instanceMatrix);
  vec3 scale2 = vec3(dot(axes[0], axes[0]), dot(axes[1], axes[1]), dot(axes[2], axes[2]));
  vNrm = normalize(mat3(modelMatrix) * axes * (normal / (scale * scale2)));
  vWorld = world.xyz;
  vec4 mv = viewMatrix * world;
  vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`,It=`
${A}
${Et}
uniform vec3 uColorGreen;
uniform vec3 uColorGold;
uniform vec3 uColorTip;
uniform float uMature;
uniform float uFade;
varying vec3 vNrm;
varying vec3 vWorld;
varying vec3 vLocal;
varying float vRand;
varying float vExposure;

void main() {
  vec3 N = normalize(vNrm);
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 L = normalize(uSunDir);
  float t = vLocal.y;
  float a = atan(vLocal.z, vLocal.x);
  float ripe = clamp(0.06 + 0.24*vRand + uMature*(0.78 + 0.14*vRand) + 0.08*t, 0.0, 1.0);
  float ridges = cos(5.0*a) * (1.0 - smoothstep(0.2, 0.82, fwidth(a)));
  float seam = 1.0 - smoothstep(0.0, 0.12, abs(sin(a)));
  vec3 straw = mix(uColorGold, vec3(0.82, 0.393, 0.062), 0.54*vRand);
  vec3 hull = mix(uColorGreen, straw, ripe);
  hull *= 0.85 + 0.24*vRand + 0.07*ridges - 0.12*seam;
  hull = mix(hull, uColorTip, 0.74*smoothstep(0.82, 1.0, t));

  float diffuse = clamp((dot(N,L) + 0.36) / 1.36, 0.0, 1.0);
  float sheen = pow(max(dot(N, normalize(V + L)), 0.0), 16.0);
  float rim = pow(1.0 - clamp(dot(N,V), 0.0, 1.0), 2.5);
  vec3 light = vec3(0.34, 0.32, 0.25) + uSunColor * uSunI * (0.19 + 1.7*diffuse);
  vec3 col = hull * light + vec3(1.0, 0.89, 0.54) * (0.12*sheen + 0.046*rim);
  col *= vExposure * (0.53 + 0.47*smoothstep(0.0, 0.35, t));
  gl_FragColor = vec4(applyFog(mix(uFogColor, col, uFade)), 1.0);
}
`,Lt=`
uniform sampler2D uField;
uniform vec4 uFieldUv;

vec3 fieldColor() {
  if (uFieldUv.x == 0.0) return vec3(0.009, 0.013, 0.008);
  vec2 uv = gl_FragCoord.xy * uFieldUv.xy + uFieldUv.zw;
  vec3 field = textureLod(uField, uv, 1.25).rgb;
  float luma = dot(field, vec3(0.2126, 0.7152, 0.0722));
  return mix(vec3(luma), field, 0.55) * 0.85 + vec3(0.0035, 0.0035, 0.003);
}
`,Rt=`
${A}
${Tt}
attribute float aT;
varying float vT;
varying vec2 vUv;
varying vec3 vWorld;
varying vec3 vNrm;

void main() {
  vec3 pos = position;
  /* subtle natural water ripple in depressions, gentle near center */
  float damp = 1.0 - smoothstep(0.85, 1.0, aT);
  float ripple = (sin(pos.x * 2.8 + uTime * 0.45) * 0.0028 + cos(pos.z * 2.1 - uTime * 0.38) * 0.0032) * damp;
  pos.y += ripple;

  vec4 world = modelMatrix * vec4(pos, 1.0);
  vT = aT;
  vUv = uv;
  vWorld = world.xyz;
  vNrm = normalize(mat3(modelMatrix) * normal);
  vec4 mv = viewMatrix * world;
  vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`,zt=`
${A}
${Et}
${j}
${Dt}
${At}
${Lt}
uniform vec3 uColorMud;
uniform vec3 uColorWet;
uniform vec3 uColorAlgae;
varying float vT;
varying vec2 vUv;
varying vec3 vWorld;
varying vec3 vNrm;

/* Cellular / Voronoi distance for soil particle aggregates and pebble granules */
vec3 soilCellular(vec2 p) {
  vec2 ip = floor(p);
  vec2 fp = fract(p);
  float d1 = 1.0;
  float d2 = 1.0;
  vec2 id = vec2(0.0);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = hash21(dot(ip + g, vec2(127.1, 311.7)));
      vec2 r = g + o - fp;
      float d = dot(r, r);
      if (d < d1) {
        d2 = d1;
        d1 = d;
        id = ip + g;
      } else if (d < d2) {
        d2 = d;
      }
    }
  }
  return vec3(sqrt(d1), sqrt(d2), hash11(dot(id, vec2(1.0, 57.0))));
}

/* Multi-frequency procedural soil heightfield for 3D micro-relief bump mapping */
float soilHeight(vec3 p) {
  /* Macro till clods & furrows */
  float clods = snoise(p * 4.2) * 0.5 + 0.5;
  /* Medium aggregates / crumbs */
  float crumbs = snoise(p * 14.0) * 0.5 + 0.5;
  /* Granular soil particles & sand */
  float grain = snoise(p * 42.0) * 0.5 + 0.5;
  /* Micro silt & mineral granules */
  float micro = snoise(p * 92.0) * 0.5 + 0.5;
  return clods * 0.40 + crumbs * 0.32 + grain * 0.20 + micro * 0.08;
}

/* Water pooling calculation */
float waterPools(vec3 p) {
  float macro = fbm(vec3(p.x * 0.9, 0.0, p.z * 0.9));
  float puddles = snoise(vec3(p.x * 2.4, 0.0, p.z * 2.4)) * 0.5 + 0.5;
  return clamp(macro * 0.62 + puddles * 0.38, 0.0, 1.0);
}

void main() {
  vec3 N = normalize(vNrm);
  // Still write depth to hide roots until the camera crosses the surface.
  // Keep the distant ground identical to the sky, even at a grazing angle.
  float radius = length(vWorld.xz);
  float descent = 1.0 - smoothstep(0.32, 0.78, cameraPosition.y);
  // Reveal the surface from the bottom of the frame towards the horizon.
  float front = 3.3 * descent;
  float nearSoil = 1.0 - smoothstep(front - 1.25, front, vFogDepth);
  float soil = mix(1.0, nearSoil, smoothstep(-0.055, 0.07, cameraPosition.y));
  vec3 field = vec3(0.0);
  if (soil < 1.0) {
    float contact = mix(0.25, 1.0, smoothstep(0.05, 0.36, radius));
    field = fieldColor() * contact;
    if (soil == 0.0) {
      gl_FragColor = vec4(field, 1.0);
      return;
    }
  }
  bool under = !gl_FrontFacing;
  if (under) N = -N;
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 L = normalize(uSunDir);

  /* Distance from camera for LOD detail falloff */
  float dist = length(vWorld - cameraPosition);
  float detailFactor = 1.0 - smoothstep(1.5, 14.0, dist);
  float closeDetail = 1.0 - smoothstep(0.4, 6.5, dist);

  /* Compute water mask */
  float waterRaw = waterPools(vWorld);
  float waterMask = smoothstep(0.48, 0.74, waterRaw);
  float wetTransition = smoothstep(0.35, 0.64, waterRaw);

  /* Multi-scale procedural soil normal perturbation for genuine 3D texture */
  if (!under && detailFactor > 0.01) {
    float eps = 0.016 * (1.0 + dist * 0.22);
    float hC = soilHeight(vWorld);
    float hX = soilHeight(vWorld + vec3(eps, 0.0, 0.0));
    float hZ = soilHeight(vWorld + vec3(0.0, 0.0, eps));
    vec3 grad = vec3((hX - hC) / eps, 0.0, (hZ - hC) / eps);
    /* Flatten normal where water is pooling, heighten on rough soil crumbs */
    float bumpWeight = (1.0 - waterMask * 0.9) * detailFactor * 0.42;
    N = normalize(N + vec3(-grad.x, 0.0, -grad.z) * bumpWeight);
  }

  /* Deeper, richer agricultural soil color palette */
  vec3 soilDeepLoam   = vec3(0.10, 0.068, 0.040); // dark fertile humus loam
  vec3 soilWarmBrown  = vec3(0.16, 0.110, 0.068); // rich dark agricultural earth
  vec3 soilOchre      = vec3(0.23, 0.155, 0.090); // moist earthy loam & silt clods
  vec3 soilLightCrumb = vec3(0.30, 0.205, 0.125); // sunlit soil crumb edges
  vec3 soilWetMud     = vec3(0.07, 0.048, 0.030); // saturated dark wet mud
  vec3 mineralQuartz  = vec3(0.34, 0.28, 0.20);   // quartz sand / mineral granules
  vec3 organicHumus   = vec3(0.035, 0.022, 0.012); // decomposed carbonaceous organic flecks
  vec3 algaeFlora     = vec3(0.10, 0.15, 0.08);   // subtle living organic crust

  /* Multi-scale soil noise components */
  float nMacro = fbm(vec3(vWorld.x * 0.45, 0.0, vWorld.z * 0.45));
  float nMid   = snoise(vec3(vWorld.x * 2.8, 1.2, vWorld.z * 2.8)) * 0.5 + 0.5;
  float nClod  = snoise(vec3(vWorld.x * 9.5, 0.7, vWorld.z * 9.5)) * 0.5 + 0.5;
  float nFine  = snoise(vec3(vWorld.x * 32.0, 3.1, vWorld.z * 32.0)) * 0.5 + 0.5;
  float nMicro = snoise(vec3(vWorld.x * 82.0, 5.7, vWorld.z * 82.0)) * 0.5 + 0.5;

  /* Cellular aggregate texture for realistic soil granules & crumbs */
  vec3 cell1 = soilCellular(vWorld.xz * 16.0);
  vec3 cell2 = soilCellular(vWorld.xz * 48.0);
  vec3 cell3 = soilCellular(vWorld.xz * 110.0);
  float particleCrumb = smoothstep(0.08, 0.45, cell1.y - cell1.x);
  float microParticle = smoothstep(0.05, 0.40, cell2.y - cell2.x);
  float nanoGrain     = smoothstep(0.04, 0.35, cell3.y - cell3.x);

  /* Build rich deep base soil color */
  vec3 base = mix(soilDeepLoam, soilWarmBrown, clamp(nMacro * 0.55 + 0.5, 0.0, 1.0));
  base = mix(base, soilOchre, nMid * 0.42);
  base = mix(base, soilLightCrumb, nClod * particleCrumb * 0.32);

  /* Add fine grain & soil particle color variance */
  float grainVar = (cell2.z - 0.5) * 0.35;
  base += vec3(grainVar * 0.05, grainVar * 0.038, grainVar * 0.02);

  /* Micro-cracks in dried soil ridges between wet channels */
  float crackNoise = abs(snoise(vec3(vWorld.x * 24.0, 0.0, vWorld.z * 24.0)));
  float cracks = smoothstep(0.02, 0.08, crackNoise) * (1.0 - wetTransition) * closeDetail;
  base = mix(organicHumus, base, 0.75 + 0.25 * cracks);

  /* Individual mineral & sand particles */
  float sandSpecks = smoothstep(0.74, 0.94, nMicro) * closeDetail;
  base = mix(base, mineralQuartz, sandSpecks * 0.65);

  /* Organic humus flecks */
  float humusSpecks = smoothstep(0.76, 0.96, snoise(vWorld * 58.0)) * closeDetail;
  base = mix(base, organicHumus, humusSpecks * 0.78);

  /* Saturated wet mud in depressions and moisture margins */
  base = mix(base, soilWetMud, wetTransition * 0.78);

  /* Subtle living algae & micro-flora in moist hollows */
  float algaeMask = smoothstep(0.52, 0.82, nMacro) * wetTransition;
  base = mix(base, algaeFlora, algaeMask * 0.38);

  /* Multi-frequency micro grain modulation */
  base *= 0.86 + 0.28 * nFine;
  base *= 0.90 + 0.20 * microParticle;
  base *= 0.94 + 0.12 * nanoGrain;

  /* ── Soft Directional Plant Shadows on Flooded Soil ── */
  /* Hero plant cast shadow offset along the projected sun ray */
  vec2 sunShadowOffset = -uSunDir.xz * 0.08;
  vec2 shadowCoord = vWorld.xz + sunShadowOffset;
  float heroDist = length(shadowCoord);
  float heroShadow = 1.0 - exp(-heroDist * heroDist * 2.8) * 0.52;

  /* Directional sunlight calculation */
  float ndl = dot(N, L);
  float diffuseSun = clamp((ndl + 0.45) / 1.45, 0.0, 1.0);

  /* Ambient sky fill & ground bounce */
  vec3 ambientLight = uAmbient * uAmbientI * 1.15 + vec3(0.05, 0.04, 0.03);
  vec3 directSun = uSunColor * (uSunI * diffuseSun * heroShadow * 1.10);
  vec3 col = base * (ambientLight + directSun);

  if (!under) {
    /* Halfway vector for specular highlights */
    vec3 H = normalize(L + V);
    float ndh = max(dot(N, H), 0.0);
    float ndv = max(dot(N, V), 0.0);
    float fres = pow(1.0 - ndv, 4.0);

    /* 1. Water pools: sky reflection and sun specular */
    float waterReflect = waterMask * (1.0 - closeDetail * 0.35);
    vec3 waterSkyColor = mix(uSkyColor * 1.15, vec3(0.12, 0.16, 0.14), 0.5);
    col += waterSkyColor * fres * waterReflect * 0.90;

    /* Sun glint on water surface with canopy shadow attenuation */
    float sunGlintSharp = pow(ndh, 140.0) * 1.1 * uSunI * waterReflect * heroShadow;
    float sunGlintSoft  = pow(ndh, 24.0) * 0.14 * uSunI * waterReflect * heroShadow;
    col += uSunColor * (sunGlintSharp + sunGlintSoft);

    /* 2. Moist soil sheen on damp mud around water */
    float mudSheen = wetTransition * (1.0 - waterMask) * 0.65;
    col += vec3(0.14, 0.11, 0.08) * pow(ndh, 16.0) * mudSheen * uSunI * 0.28 * heroShadow;
    col += uSkyColor * fres * mudSheen * 0.18;

    /* 3. Micro-facet mineral glints on dry quartz sand particles */
    float sandGlint = pow(ndh, 50.0) * sandSpecks * uSunI * 0.45 * heroShadow;
    col += mineralQuartz * sandGlint;
  } else {
    /* Seen from below: lit ceiling of the subterranean world */
    col = base * 0.65 * (0.35 + 1.5 * uSoilLight);
    col += vec3(0.85, 0.55, 0.28) * uSoilLight * 0.4;
  }

  /* Subsurface soil light bounce */
  col += base * subsurfaceLight(N, V, 0.0) * 0.5;

  /* ──── Soft horizon integration ──── */
  float rimFade = smoothstep(0.72, 0.98, vT);
  vec3 horizonHaze = mix(uSkyColor * 1.1, uFogColor * 1.1 + vec3(0.03, 0.04, 0.03), 0.5);
  col = mix(col, horizonHaze, rimFade);

  /* Distance fog with soft atmospheric blending */
  col = applyFog(col);

  gl_FragColor = vec4(mix(field, col, soil), 1.0);
}
`,Bt=`
${A}
${Tt}
varying vec3 vWorld;
varying vec3 vNrm;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vNrm = normalize(mat3(modelMatrix) * normal);
  vec4 mv = viewMatrix * world;
  vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`,Vt=`
${A}
${Et}
${j}
${Dt}
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uFloor;
varying vec3 vWorld;
varying vec3 vNrm;

void main() {
  /* Rich geological strata and sedimentary soil layers */
  float warp = fbm(vec3(vWorld.x * 0.5, vWorld.y * 0.9, vWorld.z * 0.5));
  float subWarp = snoise(vec3(vWorld.x * 2.2, vWorld.y * 4.1, vWorld.z * 2.2));
  float bands = 0.5 + 0.5 * sin(vWorld.y * 3.8 + warp * 2.4 + subWarp * 0.4);

  /* Rich subterranean soil colors */
  vec3 strataDark = mix(uColorA, vec3(0.12, 0.08, 0.05), 0.4);
  vec3 strataMid  = mix(uColorB, vec3(0.24, 0.16, 0.09), 0.35);
  vec3 strataWarm = vec3(0.34, 0.22, 0.12);

  vec3 col = mix(strataDark, strataMid, clamp(bands * 0.75 + warp * 0.25, 0.0, 1.0));
  col = mix(col, strataWarm, smoothstep(0.68, 0.95, subWarp) * 0.35);

  /* Dense mineral grit, pebbles & porous soil particles */
  float grit1 = snoise(vWorld * 14.0) * 0.5 + 0.5;
  float grit2 = snoise(vWorld * 38.0) * 0.5 + 0.5;
  float microGrit = snoise(vWorld * 85.0) * 0.5 + 0.5;

  col *= 0.82 + 0.36 * (grit1 * 0.6 + grit2 * 0.4);
  col *= 0.90 + 0.20 * microGrit;

  /* Sparkling mineral inclusions / quartz crystals in soil */
  float crystal = smoothstep(0.82, 0.98, microGrit);
  col += vec3(0.55, 0.44, 0.30) * crystal * 0.35;

  /* Organic root debris & iron oxide streaks */
  float ironStreak = smoothstep(0.72, 0.92, snoise(vec3(vWorld.x * 1.2, vWorld.y * 12.0, vWorld.z * 1.2)));
  col = mix(col, vec3(0.40, 0.20, 0.10), ironStreak * 0.3);

  /* Light bleeding down from the surface into subterranean earth */
  float fall = exp(vWorld.y * 0.55);
  col *= 0.26 + 1.80 * uSoilLight * fall;

  /* Fade out cleanly at surface line and floor without pitch-black banding */
  float top = smoothstep(0.05, -0.32, vWorld.y);
  float bottom = 1.0 - smoothstep(uFloor + 0.45, uFloor, vWorld.y);
  vec3 soilFog = uFogColor * 1.1 + vec3(0.03, 0.025, 0.018);
  col = mix(soilFog, col, clamp(top * bottom, 0.0, 1.0));
  col = applyFog(col);

  gl_FragColor = vec4(col, 1.0);
}
`,Ht=`
${A}
${Tt}
attribute float aT;
varying float vT;
varying vec2 vUv;
varying vec3 vNrm;
varying vec3 vWorld;
varying vec3 vLocal;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vT = aT;
  vUv = uv;
  vLocal = position;
  vNrm = normalize(mat3(modelMatrix) * normal);
  vWorld = world.xyz;
  vec4 mv = viewMatrix * world;
  vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`,Ut=`
${A}
${Et}
${Dt}
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uEdgeColor;
uniform vec3 uKeyDir;
uniform vec3 uKeyColor;
uniform float uKeyI;
uniform float uCut;
uniform float uCutStart;
uniform float uWire;
uniform float uGrainNoise;
uniform float uTranslucent;
uniform float uGlow;
uniform float uReveal;
varying float vT;
varying vec2 vUv;
varying vec3 vNrm;
varying vec3 vWorld;
varying vec3 vLocal;

void main() {
  /* longitudinal cutaway */
  float plane = mix(uCutStart, 0.0, uCut);
  if (vLocal.z > plane) discard;

  vec3 N = normalize(vNrm);
  bool inside = !gl_FrontFacing;
  if (inside) N = -N;
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 L = normalize(uKeyDir);

  vec3 base = mix(uColorA, uColorB, smoothstep(0.0, 1.0, vT));

  /* husk / bran surface texture */
  if (uGrainNoise > 0.001) {
    /* 5 longitudinal lemma/palea ribs */
    float angle = atan(vLocal.z, vLocal.x);
    float nerveWave = cos(angle * 5.0);
    float nerveRib = smoothstep(0.25, 0.85, nerveWave);
    base *= 0.94 + 0.12 * nerveRib * uGrainNoise;

    /* micro-tuberculate texture */
    float cellRows = 0.5 + 0.5 * sin(vT * 80.0);
    float cellCols = 0.5 + 0.5 * sin(angle * 16.0);
    base *= 0.96 + 0.08 * (cellRows * cellCols) * uGrainNoise;

    float n = snoise(vec3(vUv * vec2(38.0, 9.0), vT * 3.0));
    base *= 1.0 + n * 0.06 * uGrainNoise;
  }

  float ndl = dot(N, L);
  float wrap = clamp((ndl + 0.45) / 1.45, 0.0, 1.0);
  float fres = pow(1.0 - max(dot(N, V), 0.0), 2.6);

  vec3 col = base * (uAmbient * uAmbientI * 1.4 + uKeyColor * uKeyI * wrap);
  /* the inner faces of the shell read as bounce, not shadow */
  if (inside) col = base * (uAmbient * uAmbientI * 1.2 + uKeyColor * uKeyI * 0.42);

  /* starchy translucency for the endosperm */
  col += base * uTranslucent * pow(clamp(dot(-N, L) * 0.5 + 0.5, 0.0, 1.0), 2.0) * 0.55;
  col += uKeyColor * pow(max(dot(N, normalize(L + V)), 0.0), 40.0) * 0.35 * uKeyI;
  col += uEdgeColor * fres * (0.35 + uGlow * 0.9);
  col += base * uGlow * 0.5;

  /* thin technical contour lines, in the spirit of the reference plate */
  if (uWire > 0.001) {
    float lat = abs(fract(vUv.y * 14.0) - 0.5) * 2.0;
    float lon = abs(fract(vUv.x * 20.0) - 0.5) * 2.0;
    float line = (1.0 - smoothstep(0.86, 1.0, lat)) + (1.0 - smoothstep(0.9, 1.0, lon));
    col += uEdgeColor * (1.0 - clamp(line, 0.0, 1.0)) * uWire * 0.35;
  }

  /* bright hairline exactly on the cut */
  float edge = 1.0 - smoothstep(0.0, 0.006, plane - vLocal.z);
  col += uEdgeColor * edge * 1.6 * uCut;

  col *= uReveal;
  col = applyFog(col);
  gl_FragColor = vec4(col, 1.0);
}
`,Wt=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Gt=`
${A}
${Dt}
${Lt}
uniform float uHaze;
varying vec3 vDir;

/* Multi-octave fractal noise for natural volumetric cloud billows */
float cloudFbm(vec3 p) {
  float f = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 5; i++) {
    f += amp * (snoise(p) * 0.5 + 0.5);
    p = p * 2.22 + vec3(0.17, 0.31, 0.23);
    amp *= 0.47;
  }
  return f;
}

/* High-detail fine cloud turbulence for billow edges */
float cloudDetail(vec3 p) {
  float n1 = snoise(p * 3.5) * 0.5 + 0.5;
  float n2 = snoise(p * 7.5 + vec3(1.2, 0.8, 2.1)) * 0.5 + 0.5;
  float n3 = snoise(p * 15.0) * 0.5 + 0.5;
  return n1 * 0.55 + n2 * 0.32 + n3 * 0.13;
}

void main() {
  // Damping lets the camera lag behind a fast scroll. Keep the field in
  // view until the lens actually crosses the ground, in either direction.
  float above = smoothstep(-0.22, 0.0, cameraPosition.y);
  if (above == 1.0) {
    gl_FragColor = vec4(fieldColor(), 1.0);
    return;
  }
  float up = clamp(vDir.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 sunDir = normalize(uSunDir);

  /* ── Dark fallback: for underground / deep biology chapters ── */
  vec3 darkHorizon = uFogColor;
  vec3 darkZenith  = uSkyColor * 1.15;
  vec3 darkGround  = uFogColor * 0.5;
  vec3 darkCol = mix(darkGround, darkHorizon, smoothstep(0.0, 0.5, up));
  darkCol = mix(darkCol, darkZenith, smoothstep(0.5, 1.0, up));

  /* Low mist banding for deep subterranean sections */
  float darkBand = snoise(vec3(vDir.x * 2.4, vDir.y * 5.5, vDir.z * 2.4) + uTime * 0.008) * 0.5 + 0.5;
  darkCol += uSkyColor * darkBand * 0.14 * uHaze * (1.0 - smoothstep(0.35, 0.9, up));

  /* ── Detailed Moody Cloudy Sky (Paddy Field Chapters) ── */
  /* Deeper, more atmospheric sky background */
  vec3 horizonBase = mix(
    vec3(0.045, 0.065, 0.055),
    vec3(0.065, 0.085, 0.075),
    smoothstep(0.0, 0.2, up)
  );

  vec3 horizonWarm = mix(
    horizonBase,
    vec3(0.095, 0.085, 0.065),
    smoothstep(0.1, 0.3, up) * (1.0 - smoothstep(0.3, 0.5, up))
  );

  vec3 midSky = mix(
    vec3(0.04, 0.065, 0.08),
    vec3(0.025, 0.045, 0.065),
    smoothstep(0.0, 1.0, up)
  );

  vec3 naturalCol = mix(horizonWarm, midSky, smoothstep(0.18, 0.58, up));
  naturalCol = mix(naturalCol, uSkyColor * 0.85, smoothstep(0.55, 1.0, up));

  /* Horizon atmospheric haze */
  float horizonHaze = exp(-up * 4.2) * 0.28;
  vec3 hazeColor = mix(vec3(0.08, 0.08, 0.065), vec3(0.06, 0.075, 0.065), 0.6);
  naturalCol = mix(naturalCol, hazeColor, horizonHaze * uHaze);

  /* Sun forward scattering / subtle atmospheric halo */
  float sunScatter = max(dot(vDir, sunDir), 0.0);
  float scatter = pow(sunScatter, 3.5) * 0.055 + pow(sunScatter, 14.0) * 0.065;
  naturalCol += uSunColor * scatter * uSunI * uHaze;

  /* ── Multi-Layer Detailed Cloud Formations ── */
  if (up > 0.02 && uHaze > 0.05) {
    /* 1. Main Cumulus / Stratocumulus Banks */
    vec3 p1 = vec3(
      vDir.x * 2.4 + uTime * 0.0035,
      vDir.y * 1.6 / max(vDir.y * 0.65 + 0.35, 0.18),
      vDir.z * 2.4 + uTime * 0.0025
    );

    /* Domain warp for natural organic vortices and billow shapes */
    float warpX = snoise(p1 * 1.4 + vec3(uTime * 0.002)) * 0.35;
    float warpZ = snoise(p1 * 1.4 + vec3(4.3, 1.1, uTime * 0.002)) * 0.35;
    vec3 warpedP1 = p1 + vec3(warpX, 0.0, warpZ);

    float fbm1 = cloudFbm(warpedP1 * 1.15);
    float det1 = cloudDetail(warpedP1 * 1.8);
    float billows = fbm1 * 0.68 + det1 * 0.32;

    /* Altitude mask for lower/mid cloud deck */
    float deckMask = smoothstep(0.03, 0.18, up) * (1.0 - smoothstep(0.85, 0.98, up));
    float cloudAlpha = smoothstep(0.38, 0.65, billows) * deckMask * uHaze;

    if (cloudAlpha > 0.003) {
      /* Volumetric lighting & edge transmission */
      float sunOnCloud = pow(sunScatter, 2.0) * 0.55 + 0.45;
      float silverLining = pow(sunScatter, 4.5) * (1.0 - smoothstep(0.5, 0.75, billows)) * 0.65;
      float underDarkening = smoothstep(0.05, 0.45, up) * 0.4 + 0.6;

      /* Moody, realistic overcast palette */
      vec3 cloudBaseShade = vec3(0.045, 0.06, 0.07) * underDarkening;
      vec3 cloudMidLit    = vec3(0.13, 0.14, 0.13);
      vec3 cloudSunRim    = vec3(0.20, 0.19, 0.15);

      vec3 cCol = mix(cloudBaseShade, cloudMidLit, sunOnCloud * uSunI);
      cCol = mix(cCol, cloudSunRim, silverLining * uSunI);

      naturalCol = mix(naturalCol, cCol, cloudAlpha * 0.88);
    }

    /* 2. Altocumulus ripple wave sheets (mid sky) */
    vec3 p2 = vec3(vDir.x * 4.8 + uTime * 0.005, vDir.y * 3.4, vDir.z * 4.8);
    float rippleWaves = sin(p2.x * 3.2 + p2.z * 2.8 + snoise(p2) * 2.0) * 0.5 + 0.5;
    float altocumulus = rippleWaves * snoise(p2 * 1.8) * 0.5 + 0.25;
    float altoMask = smoothstep(0.22, 0.65, up) * (1.0 - smoothstep(0.75, 0.95, up));
    float altoAlpha = smoothstep(0.42, 0.72, altocumulus) * altoMask * uHaze * 0.35;
    if (altoAlpha > 0.005) {
      vec3 altoCol = mix(vec3(0.06, 0.08, 0.09), vec3(0.12, 0.13, 0.12), sunScatter * 0.5 + 0.5);
      naturalCol = mix(naturalCol, altoCol, altoAlpha);
    }

    /* 3. High Cirrus filament streaks */
    vec3 p3 = vec3(vDir.x * 6.5 + uTime * 0.007, vDir.y * 4.2, vDir.z * 6.5);
    float cirrusFbm = snoise(p3 * 0.8) * 0.6 + snoise(p3 * 2.4) * 0.4;
    float cirrusMask = smoothstep(0.4, 0.85, up);
    float cirrusAlpha = smoothstep(0.48, 0.78, cirrusFbm) * cirrusMask * uHaze * 0.28;
    if (cirrusAlpha > 0.005) {
      vec3 cirrusCol = vec3(0.12, 0.13, 0.13) * (0.85 + 0.4 * sunScatter);
      naturalCol = mix(naturalCol, cirrusCol, cirrusAlpha);
    }
  }

  /* ── Blend: natural cloudy sky → deep dark subterranean ── */
  vec3 col = mix(darkCol, naturalCol, uHaze);

  /* Sun disc (filtered through overcast atmosphere) */
  float s = max(dot(vDir, sunDir), 0.0);
  col += uSunColor * pow(s, 160.0) * 0.55 * uSunI;
  col += uSunColor * pow(s, 12.0) * 0.08 * uSunI;
  col += uSunColor * pow(s, 4.0) * 0.03 * uSunI * uHaze;

  if (above > 0.0) col = mix(col, fieldColor(), above);
  gl_FragColor = vec4(col, 1.0);
}
`,M=e=>new oe(e),N={leafDeep:`#102412`,leafLight:`#2e5620`,leafEdge:`#527c34`,leafSss:`#4a742c`,culmA:`#729432`,culmB:`#b6ce51`,panicleA:`#a9c759`,panicleB:`#ecd976`,spikeGreen:`#b2d862`,spikeGold:`#ffd77c`,spikeTip:`#745622`,mud:`#18100a`,wet:`#22160d`,algae:`#182214`,soilA:`#120a05`,soilB:`#2e1c0d`,rootA:`#4c361e`,rootB:`#9e7440`,amber:`#c49050`,bio:`#52bfa8`,lime:`#94b25c`,bone:`#dedccd`,hull:`#a6904e`,hullDeep:`#6c5a28`,bran:`#7c482a`,branDeep:`#4c2a18`,endo:`#dad6c6`,endoDeep:`#a8a290`,germ:`#b8c06e`,germDeep:`#6e7832`},P={uWind:{value:.055},uFade:{value:1},uMature:{value:0},uViewH:{value:1080}},Kt={uField:{value:null},uFieldUv:{value:new he(0,0,0,0)}},qt=(e,t,n,r={})=>new de({uniforms:{...ct,...n},vertexShader:e,fragmentShader:t,...r});function Jt(){return qt(jt,Mt,{uWind:P.uWind,uFade:P.uFade,uMature:P.uMature},{side:2})}function Yt({colorA:e=N.culmA,colorB:t=N.culmB,nodes:n=0,flow:r=0,flowColor:i=N.lime,flowSpeed:a=.22,sway:o=1,spec:s=.16,fadeU:c=P.uFade}={}){return qt(Nt,Pt,{uWind:P.uWind,uSway:{value:o},uColorA:{value:M(e)},uColorB:{value:M(t)},uFlowColor:{value:M(i)},uNodes:{value:n},uFlow:{value:r},uFlowSpeed:{value:a},uFade:c,uSpec:{value:s}})}function Xt(){return qt(Ft,It,{uWind:P.uWind,uFade:P.uFade,uMature:P.uMature,uColorGreen:{value:M(N.spikeGreen)},uColorGold:{value:M(N.spikeGold)},uColorTip:{value:M(N.spikeTip)}})}function Zt(){return qt(Rt,zt,{...Kt,uColorMud:{value:M(N.mud)},uColorWet:{value:M(N.wet)},uColorAlgae:{value:M(N.algae)}},{side:2})}function Qt({floor:e=-3.2}={}){return qt(Bt,Vt,{uColorA:{value:M(N.soilA)},uColorB:{value:M(N.soilB)},uFloor:{value:e}},{side:1})}function $t({colorA:e,colorB:t,edge:n=N.bone,cutStart:r=.09,wire:i=0,noise:a=1,translucent:o=0,glow:s=0}={}){return qt(Ht,Ut,{uColorA:{value:M(e)},uColorB:{value:M(t)},uEdgeColor:{value:M(n)},uKeyDir:{value:new w(-.55,.62,.56).normalize()},uKeyColor:{value:M(`#dedccd`)},uKeyI:{value:1},uCut:{value:0},uCutStart:{value:r},uWire:{value:i},uGrainNoise:{value:a},uTranslucent:{value:o},uGlow:{value:s},uReveal:{value:1}},{side:2})}function en(){return qt(Wt,Gt,{...Kt,uHaze:{value:1}},{side:1,depthWrite:!1})}var tn=`
${A}
${Tt}
attribute float aSeed;
attribute float aScale;
attribute float aTint;
uniform float uSize;
uniform float uViewH;
uniform float uOpacity;
uniform float uDrift;
uniform float uRise;
uniform float uSpan;
uniform float uFlicker;
varying float vAlpha;
varying float vTint;
varying float vSeed;

void main() {
  vec3 p = position;
  float s = aSeed * 6.2831853;

  p.x += sin(uTime * 0.24 + s) * uDrift + sin(uTime * 0.11 + s * 2.3) * uDrift * 0.6;
  p.z += cos(uTime * 0.19 + s * 1.7) * uDrift + cos(uTime * 0.09 + s * 3.1) * uDrift * 0.5;
  p.y += sin(uTime * 0.31 + s * 1.3) * uDrift * 0.35;

  /* wrap vertically inside the cloud's own box */
  float halfSpan = uSpan * 0.5;
  float y = p.y + uTime * uRise * (0.45 + aSeed * 0.9) + halfSpan;
  p.y = mod(mod(y, uSpan) + uSpan, uSpan) - halfSpan;

  vec4 world = modelMatrix * vec4(p, 1.0);
  vec4 mv = viewMatrix * world;
  float dist = max(-mv.z, 0.001);
  vFogDepth = dist;

  gl_PointSize = clamp(
    uSize * aScale * projectionMatrix[1][1] * uViewH * 0.5 / dist,
    0.7,
    72.0
  );
  gl_Position = projectionMatrix * mv;

  float flick = 0.6 + 0.4 * sin(uTime * (1.1 + aSeed * 2.4) + s * 3.0);
  vAlpha = uOpacity * mix(1.0, flick, uFlicker) * smoothstep(0.06, 0.5, dist);
  vTint = aTint;
  vSeed = aSeed;
}
`,nn=`
${A}
${Ot}
${j}
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uGlow;
varying float vAlpha;
varying float vTint;
varying float vSeed;
varying float vFogDepth;

void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if (d > 1.0) discard;
  float a = softPoint(gl_PointCoord, 0.9);

  vec3 col = mix(uColorA, uColorB, vTint);
  col += col * pow(1.0 - d, 5.0) * uGlow * 1.6;

  float f = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  gl_FragColor = vec4(col, a * vAlpha * (1.0 - clamp(f, 0.0, 1.0)));
}
`,rn=`
${A}
${Tt}
${kt}
attribute float aT;
attribute float aRand;
uniform float uWind;
uniform float uSway;
uniform float uLife;
varying float vT;
varying float vRand;
varying float vDist;

void main() {
  vec3 p = position;
  p.xz += windBend(p.y, uWind, uTime) * uSway;

  /* slow organic drift — soil water moving, not wind */
  float s = aRand * 42.0;
  float k = aT * uLife;
  p.x += sin(uTime * 0.62 + s + aT * 3.1) * 0.014 * k;
  p.y += cos(uTime * 0.51 + s * 1.3) * 0.008 * k;
  p.z += cos(uTime * 0.57 + s * 0.7 + aT * 2.4) * 0.014 * k;

  vec4 world = modelMatrix * vec4(p, 1.0);
  vec4 mv = viewMatrix * world;
  vFogDepth = -mv.z;
  vDist = -mv.z;
  vT = aT;
  vRand = aRand;
  gl_Position = projectionMatrix * mv;
}
`,an=`
${A}
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uFlowColor;
uniform float uOpacity;
uniform float uReveal;
uniform float uTipBias;
uniform float uFlow;
uniform float uFlowSpeed;
varying float vT;
varying float vRand;
varying float vDist;
varying float vFogDepth;

void main() {
  float grow = 1.0 - smoothstep(uReveal, uReveal + 0.18, vT);
  if (grow <= 0.001) discard;

  float ramp = mix(1.0 - vT * 0.62, 0.25 + vT * 0.75, uTipBias);
  vec3 col = mix(uColorA, uColorB, vT);
  col *= 0.75 + 0.5 * vRand;

  if (uFlow > 0.001) {
    float w = fract(vT * 1.5 - uTime * uFlowSpeed + vRand * 3.7);
    col += uFlowColor * pow(1.0 - abs(w * 2.0 - 1.0), 9.0) * uFlow;
  }

  col += vec3(0.85, 0.55, 0.26) * uSoilLight * 0.25;

  float f = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  float a = uOpacity * ramp * grow * (1.0 - clamp(f, 0.0, 1.0));
  /* keep very distant hairs from aliasing into shimmer */
  a *= smoothstep(0.05, 0.4, vDist);
  gl_FragColor = vec4(col, a);
}
`,on=`
${A}
attribute float aPath;
attribute float aOffset;
attribute float aSpeed;
attribute float aScale;
attribute vec3 aColor;
uniform sampler2D uPaths;
uniform float uCols;
uniform float uRows;
uniform float uSize;
uniform float uViewH;
uniform float uOpacity;
uniform float uSpeedScale;
varying vec3 vColor;
varying float vAlpha;
varying float vFogDepth;
varying float vHead;

vec3 pathAt(float row, float t) {
  float u = clamp(t, 0.0, 1.0) * (uCols - 1.0);
  float i0 = floor(u);
  float f = u - i0;
  vec3 a = texture2D(uPaths, vec2((i0 + 0.5) / uCols, row)).xyz;
  vec3 b = texture2D(uPaths, vec2((min(i0 + 1.0, uCols - 1.0) + 0.5) / uCols, row)).xyz;
  return mix(a, b, f);
}

void main() {
  float row = (aPath + 0.5) / uRows;
  float t = fract(uTime * aSpeed * uSpeedScale + aOffset);
  vec3 p = pathAt(row, t);

  /* wander around the vessel instead of riding a perfect line */
  float s = aOffset * 31.4;
  p += position * (0.6 + 0.4 * sin(uTime * 0.8 + s));

  vec4 world = modelMatrix * vec4(p, 1.0);
  vec4 mv = viewMatrix * world;
  float dist = max(-mv.z, 0.001);
  vFogDepth = dist;

  gl_PointSize = clamp(uSize * aScale * projectionMatrix[1][1] * uViewH * 0.5 / dist, 0.7, 46.0);
  gl_Position = projectionMatrix * mv;

  /* fade in at the soil end, out at the leaf end */
  float ends = smoothstep(0.0, 0.07, t) * (1.0 - smoothstep(0.88, 1.0, t));
  vAlpha = uOpacity * ends;
  vHead = smoothstep(0.55, 1.0, t);
  vColor = aColor;
}
`,sn=`
${A}
${Ot}
varying vec3 vColor;
varying float vAlpha;
varying float vFogDepth;
varying float vHead;

void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if (d > 1.0) discard;
  float a = softPoint(gl_PointCoord, 0.95);

  vec3 col = vColor * (0.7 + 0.6 * vHead);
  col += vColor * pow(1.0 - d, 4.0) * 1.4;

  float f = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  gl_FragColor = vec4(col, a * vAlpha * (1.0 - clamp(f, 0.0, 1.0)));
}
`,cn=`
${A}
${Tt}
attribute float aT;
uniform float uHeight;
uniform float uBreathe;
varying float vT;
varying float vH;
varying vec3 vNrm;
varying vec3 vWorld;

void main() {
  vec3 pos = position;
  /* the whole helix breathes very slightly, like something alive */
  float b = 1.0 + sin(uTime * 0.5 + pos.y * 1.4) * 0.012 * uBreathe;
  pos.xz *= b;

  vec4 world = modelMatrix * vec4(pos, 1.0);
  vT = aT;
  vH = position.y / uHeight + 0.5;
  vNrm = normalize(mat3(modelMatrix) * normal);
  vWorld = world.xyz;
  vec4 mv = viewMatrix * world;
  vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`,ln=`
${A}
${Et}
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uPulseColor;
uniform float uReveal;
uniform float uGlow;
varying float vT;
varying float vH;
varying vec3 vNrm;
varying vec3 vWorld;

void main() {
  float vis = 1.0 - smoothstep(uReveal, uReveal + 0.22, vH);
  if (vis <= 0.002) discard;

  vec3 N = normalize(vNrm);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vWorld);
  float rim = pow(1.0 - max(dot(N, V), 0.0), 2.2);

  vec3 col = mix(uColorA, uColorB, vH) * (0.3 + 1.15 * rim);

  /* signals travelling along the backbone */
  float w = fract(vT * 3.0 - uTime * 0.19);
  col += uPulseColor * pow(1.0 - abs(w * 2.0 - 1.0), 13.0) * 1.5;
  float w2 = fract(vT * 5.0 + uTime * 0.11);
  col += uPulseColor * pow(1.0 - abs(w2 * 2.0 - 1.0), 22.0) * 0.7;

  col *= 0.55 + 0.75 * uGlow;
  col = mix(uFogColor, col, vis);
  col = applyFog(col);
  gl_FragColor = vec4(col, 1.0);
}
`,un=`
${A}
${Tt}
attribute float aInstRand;
uniform float uHeight;
uniform float uBreathe;
varying vec3 vNrm;
varying vec3 vWorld;
varying float vH;
varying float vRand;

void main() {
  vec4 local = instanceMatrix * vec4(position, 1.0);
  float b = 1.0 + sin(uTime * 0.5 + local.y * 1.4) * 0.012 * uBreathe;
  local.xz *= b;
  vec4 world = modelMatrix * local;

  vH = local.y / uHeight + 0.5;
  vRand = aInstRand;
  vNrm = normalize(mat3(modelMatrix) * (mat3(instanceMatrix) * normal));
  vWorld = world.xyz;
  vec4 mv = viewMatrix * world;
  vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`,dn=`
${A}
${Et}
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uReveal;
uniform float uGlow;
uniform float uPulse;
varying vec3 vNrm;
varying vec3 vWorld;
varying float vH;
varying float vRand;

void main() {
  float vis = 1.0 - smoothstep(uReveal, uReveal + 0.22, vH);
  if (vis <= 0.002) discard;

  vec3 N = normalize(vNrm);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vWorld);
  float rim = pow(1.0 - max(dot(N, V), 0.0), 2.0);

  /* each base pair lights up on its own clock */
  float beat = 0.5 + 0.5 * sin(uTime * (0.7 + vRand * 1.6) + vRand * 24.0);
  vec3 col = mix(uColorA, uColorB, vRand) * (0.28 + 0.9 * rim + beat * uPulse);
  col *= 0.5 + 0.85 * uGlow;

  col = mix(uFogColor, col, vis);
  col = applyFog(col);
  gl_FragColor = vec4(col, 1.0);
}
`,fn=`
${A}
attribute vec3 aTo;
attribute float aSeed;
attribute float aScale;
uniform float uMorph;
uniform float uSize;
uniform float uViewH;
uniform float uOpacity;
uniform float uSpread;
uniform float uDrift;
varying float vAlpha;
varying float vMix;
varying float vFogDepth;
varying float vSeed;

void main() {
  /* stagger: some particles leave the soil early, some hang back */
  float delay = aSeed * 0.42;
  float m = clamp((uMorph - delay) / 0.58, 0.0, 1.0);
  m = m * m * m * (m * (m * 6.0 - 15.0) + 10.0);

  vec3 p = mix(position, aTo, m);

  /* mid-flight swirl */
  float arc = sin(m * 3.14159265);
  float ang = aSeed * 6.2831853 + uTime * 0.26 + m * 2.4;
  p.x += cos(ang) * arc * uSpread * (0.35 + aSeed * 0.9);
  p.z += sin(ang) * arc * uSpread * (0.35 + aSeed * 0.9);
  p.y += arc * uSpread * (0.35 + aSeed * 0.5);

  /* never completely still */
  float s = aSeed * 37.0;
  p += vec3(sin(uTime * 0.5 + s), cos(uTime * 0.43 + s * 1.3), sin(uTime * 0.61 + s * 0.7))
       * uDrift * (0.4 + 0.6 * m);

  vec4 world = modelMatrix * vec4(p, 1.0);
  vec4 mv = viewMatrix * world;
  float dist = max(-mv.z, 0.001);
  vFogDepth = dist;

  gl_PointSize = clamp(
    uSize * aScale * (0.7 + arc * 0.8) * projectionMatrix[1][1] * uViewH * 0.5 / dist,
    0.7,
    54.0
  );
  gl_Position = projectionMatrix * mv;

  vMix = m;
  vSeed = aSeed;
  /* brightest in flight — that is the "biological signal" beat of the story */
  vAlpha = uOpacity * (0.35 + 0.65 * arc) * smoothstep(0.05, 0.5, dist);
}
`,pn=`
${A}
${Ot}
uniform vec3 uColorSoil;
uniform vec3 uColorBio;
uniform vec3 uColorHot;
varying float vAlpha;
varying float vMix;
varying float vFogDepth;
varying float vSeed;

void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if (d > 1.0) discard;
  float a = softPoint(gl_PointCoord, 0.92);

  vec3 col = mix(uColorSoil, uColorBio, vMix);
  /* a hot core on the ones in transit */
  float heat = sin(vMix * 3.14159265);
  col = mix(col, uColorHot, heat * 0.45 * (0.4 + 0.6 * vSeed));
  col += col * pow(1.0 - d, 5.0) * 1.5;

  float f = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  gl_FragColor = vec4(col, a * vAlpha * (1.0 - clamp(f, 0.0, 1.0)));
}
`,mn=`
uniform float uFade[8];
float fadeFor(float idx) {
  float f = 0.0;
  for (int i = 0; i < 8; i++) {
    if (i == int(idx + 0.5)) f = uFade[i];
  }
  return f;
}
`,hn=`
${A}
${mn}
attribute float aIdx;
attribute vec3 aColor;
uniform float uSize;
uniform float uViewH;
varying float vFade;
varying float vFogDepth;
varying vec3 vColor;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vec4 mv = viewMatrix * world;
  float dist = max(-mv.z, 0.001);
  vFogDepth = dist;
  float f = fadeFor(aIdx);
  /* markers ease outward slightly as they appear */
  gl_PointSize = clamp(uSize * (0.55 + 0.45 * f) * projectionMatrix[1][1] * uViewH * 0.5 / dist, 1.0, 60.0);
  gl_Position = projectionMatrix * mv;
  vFade = f;
  vColor = aColor;
}
`,gn=`
${A}
${Ot}
varying float vFade;
varying float vFogDepth;
varying vec3 vColor;

void main() {
  if (vFade <= 0.002) discard;
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if (d > 1.0) discard;

  float core = 1.0 - smoothstep(0.16, 0.34, d);
  float ring = (1.0 - smoothstep(0.06, 0.14, abs(d - 0.74))) * 0.55;
  float halo = pow(1.0 - d, 3.0) * 0.35;
  float a = clamp(core + ring + halo, 0.0, 1.0);

  vec3 col = vColor * (0.7 + core * 1.5 + ring * 0.6);
  float f = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  gl_FragColor = vec4(col, a * vFade * (1.0 - clamp(f, 0.0, 1.0)) * 0.95);
}
`,_n=`
${A}
${mn}
attribute float aIdx;
attribute float aT;
attribute vec3 aColor;
varying float vFade;
varying float vT;
varying float vFogDepth;
varying vec3 vColor;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vec4 mv = viewMatrix * world;
  vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
  vFade = fadeFor(aIdx);
  vT = aT;
  vColor = aColor;
}
`,vn=`
${A}
varying float vFade;
varying float vT;
varying float vFogDepth;
varying vec3 vColor;

void main() {
  if (vFade <= 0.002) discard;
  /* the line draws itself from the culm outward as the marker appears */
  float draw = 1.0 - smoothstep(vFade * 1.15, vFade * 1.15 + 0.12, vT);
  if (draw <= 0.002) discard;

  /* a data packet running along the connector */
  float w = fract(vT * 1.2 - uTime * 0.35);
  float pulse = pow(1.0 - abs(w * 2.0 - 1.0), 14.0);

  vec3 col = vColor * (0.5 + pulse * 1.8);
  float f = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  float a = (0.34 + pulse * 0.5) * vFade * draw * (1.0 - clamp(f, 0.0, 1.0));
  gl_FragColor = vec4(col, a);
}
`,yn=`
${A}
${Tt}
attribute float aT;
attribute float aInstRand;
uniform float uAmp;
uniform float uSpeed;
uniform float uWander;
varying vec3 vNrm;
varying vec3 vWorld;
varying float vT;
varying float vRand;

void main() {
  float r = aInstRand;
  vec3 pos = position;

  /* body undulation — a travelling wave down the length */
  float w = sin(aT * 7.5 - uTime * uSpeed * (0.7 + r * 0.8) + r * 41.0);
  pos.x += w * uAmp * (0.25 + aT * 0.9);
  pos.z += cos(aT * 6.2 - uTime * uSpeed * 0.8 + r * 23.0) * uAmp * 0.35;

  vec4 local = instanceMatrix * vec4(pos, 1.0);
  /* slow wander through the volume */
  float t = uTime * 0.12;
  local.xyz += vec3(
    sin(t + r * 19.0),
    cos(t * 0.83 + r * 11.0) * 0.6,
    sin(t * 0.71 + r * 27.0)
  ) * uWander;

  vec4 world = modelMatrix * local;
  vT = aT;
  vRand = r;
  vNrm = normalize(mat3(modelMatrix) * (mat3(instanceMatrix) * normal));
  vWorld = world.xyz;
  vec4 mv = viewMatrix * world;
  vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`,bn=`
${A}
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uOpacity;
varying vec3 vNrm;
varying vec3 vWorld;
varying float vT;
varying float vRand;
varying float vFogDepth;

void main() {
  vec3 N = normalize(vNrm);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vWorld);
  float rim = pow(1.0 - max(dot(N, V), 0.0), 2.4);

  vec3 col = mix(uColorA, uColorB, vT) * (0.18 + rim * 1.1);
  col *= 0.5 + 0.9 * (0.5 + 0.5 * sin(uTime * (0.8 + vRand) + vRand * 30.0));
  col += vec3(0.85, 0.55, 0.26) * uSoilLight * 0.12;

  float taper = sin(vT * 3.14159265);
  float f = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  gl_FragColor = vec4(col, uOpacity * (0.25 + rim * 0.75) * taper * (1.0 - clamp(f, 0.0, 1.0)));
}
`,xn={transparent:!0,depthWrite:!1,blending:2},Sn=(e,t,n,r={})=>new de({uniforms:{...ct,...n},vertexShader:e,fragmentShader:t,...xn,...r});function Cn({colorA:e=N.bone,colorB:t=N.lime,size:n=.012,opacity:r=.5,drift:i=.12,rise:a=.02,span:o=6,flicker:s=.5,glow:c=.4}={}){return Sn(tn,nn,{uColorA:{value:M(e)},uColorB:{value:M(t)},uSize:{value:n},uViewH:P.uViewH,uOpacity:{value:r},uDrift:{value:i},uRise:{value:a},uSpan:{value:o},uFlicker:{value:s},uGlow:{value:c}})}function wn({colorA:e=N.rootA,colorB:t=N.rootB,flowColor:n=N.amber,opacity:r=.55,reveal:i=1,tipBias:a=.4,flow:o=0,flowSpeed:s=.3,sway:c=0,life:l=1}={}){return Sn(rn,an,{uColorA:{value:M(e)},uColorB:{value:M(t)},uFlowColor:{value:M(n)},uOpacity:{value:r},uReveal:{value:i},uTipBias:{value:a},uFlow:{value:o},uFlowSpeed:{value:s},uWind:P.uWind,uSway:{value:c},uLife:{value:l}})}function Tn({texture:e,cols:t,rows:n,size:r=.02,speedScale:i=1}){return Sn(on,sn,{uPaths:{value:e},uCols:{value:t},uRows:{value:n},uSize:{value:r},uViewH:P.uViewH,uOpacity:{value:0},uSpeedScale:{value:i}})}function En({size:e=.014}={}){return Sn(fn,pn,{uColorSoil:{value:M(N.amber)},uColorBio:{value:M(N.bio)},uColorHot:{value:M(`#eaf2c9`)},uMorph:{value:0},uSize:{value:e},uViewH:P.uViewH,uOpacity:{value:0},uSpread:{value:.55},uDrift:{value:.02}})}function Dn({height:e=1.7}={}){return new de({uniforms:{...ct,uColorA:{value:M(`#2f6f68`)},uColorB:{value:M(N.bio)},uPulseColor:{value:M(`#d8f5e6`)},uReveal:{value:0},uGlow:{value:1},uHeight:{value:e},uBreathe:{value:1}},vertexShader:cn,fragmentShader:ln,side:2})}function On({height:e=1.7,colorA:t=N.bio,colorB:n=N.lime}={}){return new de({uniforms:{...ct,uColorA:{value:M(t)},uColorB:{value:M(n)},uReveal:{value:0},uGlow:{value:1},uPulse:{value:.6},uHeight:{value:e},uBreathe:{value:1}},vertexShader:un,fragmentShader:dn,side:2})}function kn({size:e=.055}={}){return Sn(hn,gn,{uSize:{value:e},uViewH:P.uViewH,uFade:{value:new Float32Array(8)}})}function An(){return Sn(_n,vn,{uFade:{value:new Float32Array(8)}})}function jn({opacity:e=.4}={}){return Sn(yn,bn,{uColorA:{value:M(`#2a6d63`)},uColorB:{value:M(N.bio)},uOpacity:{value:e},uAmp:{value:.045},uSpeed:{value:1.6},uWander:{value:.5}})}function Mn(e,t,n,r,i={}){let a=new ne(e,t,r);a.instanceMatrix=new te(n,16),a.instanceMatrix.needsUpdate=!0;for(let[t,n]of Object.entries(i))e.setAttribute(t,new te(n,n.itemSize||1));return a.frustumCulled=!1,a}function Nn(e,t){let n=new T;for(let[e,r]of Object.entries(t)){let t=e===`position`||e===`aTo`||e===`aColor`?3:1;n.setAttribute(e,new fe(r,t))}let r=new le(n,e);return r.frustumCulled=!1,r}function Pn(e,t){let n=new ee(e,t);return n.frustumCulled=!1,n}function Fn(e,t,n=1,r=0){let i=new Float32Array(e);for(let a=0;a<e;a++)i[a]=r+t()*n;return i}function In(e,t=128){let n=e.length,r=new Float32Array(t*n*4),i=new w;e.forEach((e,n)=>{for(let a=0;a<t;a++){e.getPointAt(a/(t-1),i);let o=(n*t+a)*4;r[o]=i.x,r[o+1]=i.y,r[o+2]=i.z,r[o+3]=1}});let a=new v(r,t,n,me,pe);return a.minFilter=g,a.magFilter=g,a.wrapS=S,a.wrapT=S,a.needsUpdate=!0,{texture:a,cols:t,rows:n}}function Ln(e,{samples:t=32,radial:n=7,radius:r=()=>.02,capStart:i=!1,capEnd:a=!0}={}){let o=e.computeFrenetFrames(t,!1),s=[],c=[],l=[],u=[],d=new w,f=new w,p=new w,m=new w,h=new w;for(let i=0;i<=t;i++){let a=i/t;e.getPointAt(Math.min(a,1),d),f.copy(o.normals[Math.min(i,t-1)]),p.copy(o.binormals[Math.min(i,t-1)]);let m=r(a);for(let e=0;e<=n;e++){let t=e/n*Math.PI*2,r=Math.sin(t),i=-Math.cos(t);h.set(f.x*i+p.x*r,f.y*i+p.y*r,f.z*i+p.z*r).normalize(),s.push(d.x+m*h.x,d.y+m*h.y,d.z+m*h.z),c.push(h.x,h.y,h.z),l.push(e/n,a),u.push(a)}}let g=[];for(let e=0;e<t;e++)for(let t=0;t<n;t++){let r=(n+1)*e+t,i=(n+1)*(e+1)+t,a=(n+1)*(e+1)+t+1,o=(n+1)*e+t+1;g.push(r,i,o,i,a,o)}if(a){e.getPointAt(1,d),e.getTangentAt(1,m).normalize();let i=r(1),a=new w(d.x+m.x*i*.4,d.y+m.y*i*.4,d.z+m.z*i*.4),o=s.length/3;s.push(a.x,a.y,a.z),c.push(m.x,m.y,m.z),l.push(.5,1),u.push(1);let f=t*(n+1);for(let e=0;e<n;e++)g.push(f+e,f+e+1,o)}if(i){e.getPointAt(0,d),e.getTangentAt(0,m).normalize().negate();let t=r(0),i=new w(d.x+m.x*t*.4,d.y+m.y*t*.4,d.z+m.z*t*.4),a=s.length/3;s.push(i.x,i.y,i.z),c.push(m.x,m.y,m.z),l.push(.5,0),u.push(0);for(let e=0;e<n;e++)g.push(e+1,e,a)}let _=new T;return _.setAttribute(`position`,new re(s,3)),_.setAttribute(`normal`,new re(c,3)),_.setAttribute(`uv`,new re(l,2)),_.setAttribute(`aT`,new re(u,1)),_.setIndex(g),_}function Rn(e){let t=Object.keys(e[0].attributes),n=0,r=0;for(let t of e)n+=t.attributes.position.count,r+=t.index?t.index.count:0;let i=new T;for(let r of t){let t=e[0].attributes[r].itemSize,a=new Float32Array(n*t),o=0;for(let n of e){let e=n.attributes[r];a.set(e.array.subarray(0,e.count*t),o),o+=e.count*t}i.setAttribute(r,new fe(a,t))}if(r){let t=new(n>65535?Uint32Array:Uint16Array)(r),a=0,o=0;for(let n of e){let e=n.index;for(let n=0;n<e.count;n++)t[a+n]=e.getX(n)+o;a+=e.count,o+=n.attributes.position.count}i.setIndex(new fe(t,1))}return i}function zn(e,t,n){let r=e.attributes.position.count,i=new Float32Array(r);return i.fill(n),e.setAttribute(t,new fe(i,1)),e}function Bn(e,t=.5){return new ve(e.map(e=>new w(e[0],e[1],e[2])),!1,`catmullrom`,t)}function Vn({origin:e,angle:t,length:n,width:r,pitch:i,bend:a,twist:o,phase:s,age:c,segments:l}){let u=[],d=[],f=[],p=[-1,-.55,-.1,0,.1,.55,1],m=p.length,h=e.clone(),g=new w,_=new w,v=new w,y=new w;function b(e){let n=i+a*(.4*e+.6*e*e),r=t+.15*e*Math.sin(s+e*4),o=Math.sin(n);g.set(Math.cos(r)*o,Math.cos(n),Math.sin(r)*o),_.set(-Math.sin(r),0,Math.cos(r))}for(let e=0;e<=l;e++){let t=e/l;e>0&&(b((e-.5)/l),h.addScaledVector(g,n/l)),b(t),_.applyAxisAngle(g,o*t+.12*Math.sin(s+t*6)*t),v.crossVectors(_,g);let i=Ve(0,.16,t),a=(1-.14*t)*(1-t**3.2),c=r*(.53+.47*i)*Math.max(.003,a),x=.16+.5*(1-i)+.08*Math.sin(s+t*5);for(let n=0;n<m;n++){let r=p[n],i=r===0?.052:0,a=.032*Math.sin(t*24+s+r)*t;if(y.copy(h).addScaledVector(_,c*r).addScaledVector(v,c*((x+a)*r*r+i)),u.push(y.x,y.y,y.z),d.push(r,t),e>0&&n>0){let t=e*m+n;f.push(t-m-1,t-m,t,t-m-1,t,t-1)}}}let x=new T;return x.setAttribute(`position`,new re(u,3)),x.setAttribute(`uv`,new re(d,2)),zn(x,`aPhase`,s),zn(x,`aAge`,c),x.setIndex(f),x.computeVertexNormals(),x}function Hn({segments:e=10,rings:t=14}={}){let n=[];for(let e=0;e<=t;e++){let r=e/t,i=Math.sin(Math.PI*r**.88),a=.168*Math.max(i,0)**.56*(1.1-.23*r);n.push(new ge(a+.022*(1-r)+.001,r))}let r=new ie(n,e);return r.scale(1,1,.72),r}function Un(e){return e.map(t=>{let n=0;for(let r of e){if(r.y<=t.y)continue;let e=r.distanceToSquared(t);e<.0036&&(n+=(1-e/.0036)**2)}return .58+.42/(1+.8*n)})}function Wn({origin:e,tangent:t,heading:n,radius:r,scale:i,radial:a,seed:o,branches:s}){let c=D(o),l=new w(Math.cos(n),0,Math.sin(n)),u=new w(-l.z,0,l.x),d=new w(0,1,0),f=[],p=[],m=[],h=[],g=a<=5?1.6:1.08;function _(e,t,n,r=0){return e.clone().addScaledVector(l,t*i).addScaledVector(d,n*i).addScaledVector(u,r*i)}function v(e,t,n,r,i,a=g){return e.arcLengthDivisions=Math.max(5,t*2),f.push(Ln(e,{samples:t,radial:n,radius:e=>(r+(i-r)*e)*a,capEnd:!1})),e}let ee=(c()-.5)*.085,te=.355+c()*.115,ne=v(new _e(e,e.clone().addScaledVector(t,.39*i),_(e,te*.83,.33,ee),_(e,te,-.08-.07*c(),ee*1.5)),28,a,r,.0011,1),re=new x,ie=new x,ae=new w,oe=new ye;function se(e,t,n,r){let o=e.getPointAt(t),s=e.getTangentAt(t),f=u.clone().multiplyScalar(Math.cos(r)).addScaledVector(l,Math.sin(r)),g=n*(.36+.36*c()),_=(.037+.012*c())*(.77+.23*i);s.addScaledVector(f,g).addScaledVector(d,-.32).normalize();let y=o.clone().addScaledVector(s,_*(n?.36:.17));v(new b(o,y),1,3,.001,72e-5),s.addScaledVector(d,-.32-.3*c()).normalize(),re.setFromUnitVectors(d,s).multiply(ie.setFromAxisAngle(d,c()*Math.PI));let x=_*(a<=5?1.18:1);ae.set(x,_,x),h.push(y.clone().addScaledVector(s,_*.5)),oe.compose(y,re,ae).toArray(p,p.length),m.push(c())}for(let e=0;e<s;e++){let t=e/(s-1),n=.2+.71*t+.018*c(),r=ne.getPointAt(n),a=ne.getTangentAt(n),o=2.4*e+c()*.48,l=.145-.12*t+.048*Math.sin(o),u=(.11-.058*t)*Math.cos(o),d=.19-.06*t+c()*.092,f=v(new _e(r,_(r,.031,0,u*.52).addScaledVector(a,.082*i),_(r,l*.92,-d*.28,u*.94),_(r,l,-d,u)),10,4,.0024*i,95e-5),p=Math.round(7-2*t+c());for(let e=0;e<p;e++)se(f,e===p-1?1:.23+.77*e/(p-1),e===p-1?0:e%2?1:-1,o*.73);let m=t<.46?2:+(t<.8);for(let e=0;e<m;e++){let t=e?1:-1,n=f.getPointAt(.2+.24*e),r=.046*t,i=v(new y(n,_(n,.034,-.023,r),_(n,.049,-.108-.036*c(),r*1.15)),5,3,.0014,8e-4);se(i,.39,t,o),se(i,.69,-t,o),se(i,1,0,o)}}se(ne,1,0,0);let ce=Rn(f);return f.forEach(e=>e.dispose()),{stems:ce,instanceMatrix:p,rand:m,count:m.length,exposure:Un(h),tip:ne.getPointAt(1).toArray()}}var Gn=[[2.01,.055,3.54,1,-.57],[1.68,.315,.08,.88,.24],[1.53,.245,1.38,.77,1.75],[1.82,.28,2.62,.89,2.81],[1.48,.385,3.35,.76,3.74],[1.71,.27,4.45,.83,4.02],[1.81,.195,5.48,.84,5.28],[1.06,.325,.68,0],[.93,.295,2,0],[1.12,.345,3.91,0],[.86,.35,5.14,0]];function Kn(e){let t=Rn(e);return e.forEach(e=>e.dispose()),t}function qn({leafSegments:e=28,radial:t=8,seed:n=11}={}){let r=D(n),i=[],a=[],o=[];Gn.forEach(([s,c,l,u,d],f)=>{let p=Math.cos(l),m=Math.sin(l),h=f===0?0:u?.032:.061,g=(r()-.5)*.08,_=Bn([0,.24,.54,.8,1].map(e=>{let t=h+c*e*(.72+.28*e),n=g*Math.sin(e*Math.PI);return[p*t-m*n,s*e,m*t+p*n]})),v=(u?.014:.009)*(t<=5?1.15:1)*(.9+.2*r()),y=e=>v*(1-.58*e),b=u?[.095,.265,.44,.62,.815]:[.1,.36,.62,.87];i.push(Ln(_,{radial:t,samples:42,capStart:!0,capEnd:!u,radius:e=>{let t=b.some(t=>Math.abs(e-t)<.014);return y(e)*(t?1.16:1)}}));let x=u?d+Math.PI+(r()-.5)*.85:l+Math.PI;b.forEach((n,i)=>{let o=1-i/(b.length-1),s=u&&i===b.length-1,c=x+i*Math.PI+(r()-.5)*.58,l=_.getPointAt(n),d=new w(Math.cos(c),0,Math.sin(c));l.addScaledVector(d,y(n)*.72);let f=u?[.82,1.06,1.26,1.02,.64]:[.64,.91,1.07,.92];a.push(Vn({origin:l,angle:c,age:o,segments:e,length:f[i]*(.84+.28*r()),width:(s?.021:.023)*(.82+.35*r())*(t<=5?1.16:1),pitch:(s?.16:.17+.22*o)+r()*.17,bend:s?.28+.55*r():.65+1.35*o+.74*r(),twist:(r()-.5)*2.6,phase:r()*Math.PI*2}))}),u&&o.push(Wn({origin:_.getPointAt(1),tangent:_.getTangentAt(1),heading:d,scale:u,radius:y(1),radial:t,branches:f===0?11:8,seed:n+37*(f+1)}))});let s=o.reduce((e,t)=>e+t.count,0),c=new Float32Array(s*16),l=new Float32Array(s),u=new Float32Array(s),d=0;for(let e of o)c.set(e.instanceMatrix,d*16),l.set(e.rand,d),u.set(e.exposure,d),d+=e.count;return{culms:Kn(i),leaves:Kn(a),panicleStems:Kn(o.map(e=>e.stems)),grains:{instanceMatrix:c,rand:l,exposure:u,count:s},height:Gn[0][0],panicleTip:o[0].tip}}var Jn={plant:null,dna:null,grain:null};function Yn(e,t){Jn[e]=t}var Xn=new Map;function Zn(e){return Xn.get(e)}var F=i();function Qn({profile:e,children:t}){let n=(0,E.useRef)(),r=(0,E.useRef)(),i=(0,E.useMemo)(()=>qn({leafSegments:e.leafSegments,radial:e.tubeRadial}),[e]),a=(0,E.useMemo)(()=>({leaf:Jt(),culm:Yt({nodes:5,flow:0,flowColor:N.lime,flowSpeed:.17}),panicle:Yt({colorA:N.panicleA,colorB:N.panicleB,spec:.3}),spikelet:Xt()}),[]),o=(0,E.useMemo)(()=>Mn(Hn({segments:e.tier===`low`?6:9,rings:e.tier===`low`?7:10}),a.spikelet,i.grains.instanceMatrix,i.grains.count,{aInstRand:i.grains.rand,aInstExposure:i.grains.exposure}),[i,a,e]);return(0,E.useEffect)(()=>(Yn(`plant`,n.current),()=>Yn(`plant`,null)),[]),(0,E.useEffect)(()=>()=>{i.culms.dispose(),i.leaves.dispose(),i.panicleStems.dispose(),o.geometry.dispose(),Object.values(a).forEach(e=>e.dispose())},[i,a,o]),s(()=>{let e=O.p,t=n.current;if(!t)return;t.rotation.y=We(Me,e),t.position.y=We(Ne,e);let i=We(Pe,e);t.scale.setScalar(i),r.current.scale.y=1+.082*P.uMature.value;let o=We(Ie,e);P.uFade.value=o,r.current.visible=o>.008,a.culm.uniforms.uFlow.value=qe(e,.54,.74,.06,.06)*.55}),(0,F.jsxs)(`group`,{ref:n,children:[(0,F.jsxs)(`group`,{ref:r,children:[(0,F.jsx)(`mesh`,{geometry:i.culms,material:a.culm}),(0,F.jsx)(`mesh`,{geometry:i.leaves,material:a.leaf}),(0,F.jsx)(`mesh`,{geometry:i.panicleStems,material:a.panicle}),(0,F.jsx)(`primitive`,{object:o})]}),t]})}function $n(e,t=D(77)){return(0,E.useMemo)(()=>{let n=new Float32Array(e*3);for(let r=0;r<e;r++){let e=.4+t()**.6*7,i=t()*Math.PI*2;n[r*3+0]=Math.cos(i)*e,n[r*3+1]=(t()-.2)*4.2,n[r*3+2]=Math.sin(i)*e}return{position:n,aSeed:Fn(e,t),aScale:Fn(e,t,1.4,.35),aTint:Fn(e,t)}},[e])}function er({profile:e}){let t=(0,E.useRef)(),n=(0,E.useMemo)(()=>en(),[]),r=(0,E.useMemo)(()=>new ae(62,32,20),[]),i=$n(e.dust,D(77)),a=(0,E.useMemo)(()=>Cn({colorA:N.bone,colorB:N.lime,size:e.isMobile?.014:.011,opacity:.3,drift:.11,rise:.016,span:4.8,flicker:.55,glow:.45}),[e]),o=(0,E.useMemo)(()=>Nn(a,i),[a,i]);return(0,E.useEffect)(()=>()=>{r.dispose(),n.dispose(),o.geometry.dispose(),a.dispose()},[r,n,o,a]),s(({camera:e})=>{let r=O.p;t.current.position.copy(e.position),n.uniforms.uHaze.value=.15+k.atmo*.9;let i=k.atmo*(1-He(.5,.64,r)),s=Math.min(k.particleDensity,1);a.uniforms.uOpacity.value=(.2+.48*s)*i,o.visible=i>.01}),(0,F.jsxs)(`group`,{children:[(0,F.jsx)(`mesh`,{ref:t,geometry:r,material:n,frustumCulled:!1}),(0,F.jsx)(`group`,{position:[0,1.35,0],children:(0,F.jsx)(`primitive`,{object:o})})]})}var tr=`/Krishiveda/assets/paddy-field--gayvlRk.webp`;function nr({radius:e=30,divisions:t=72}={}){let n=new ce(e*2,e*2,t,t);n.rotateX(-Math.PI/2);let r=n.attributes.position,i=new Float32Array(r.count),a=(e,t)=>{let n=Math.sin(e*.65)*Math.cos(t*.58)*.05,r=Math.sin(e*1.8+t*1.4)*.025,i=Math.sin(e*4.6)*Math.cos(t*4.2)*.015,a=Math.sin(e*9.2+t*8.4)*.008,o=Math.sin(e*.95)*Math.cos(t*1.15)*.02;return n+r+i+a+o};for(let t=0;t<r.count;t++){let n=r.getX(t),o=r.getZ(t),s=Math.sqrt(n*n+o*o),c=Math.min(s/e,1);i[t]=c;let l=1-c**4,u=a(n,o)*l-.018;r.setY(t,u)}return n.setAttribute(`aT`,new fe(i,1)),n.computeVertexNormals(),n}function rr({profile:e}){let t=(0,E.useRef)(),n=(0,E.useMemo)(()=>nr({radius:32,divisions:e.tier===`low`?56:80}),[e]),r=(0,E.useMemo)(()=>Zt(),[]);return(0,E.useEffect)(()=>{let e=new h().load(tr);return e.colorSpace=ue,Kt.uField.value=e,()=>{Kt.uField.value=null,Kt.uFieldUv.value.set(0,0,0,0),e.dispose()}},[]),(0,E.useEffect)(()=>()=>{n.dispose(),r.dispose()},[n,r]),s(({gl:e})=>{t.current.visible=O.p<.88;let n=Kt.uField.value?.image;if(!n)return;let{width:r,height:i}=e.domElement,a=Math.max(r/n.width,i/n.height);if(!a)return;let o=1/(n.width*a),s=1/(n.height*a),c=.115+.385*Ve(.5,1.1,r/i);Kt.uFieldUv.value.set(o,s,(1-r*o)*c,(1-i*s)/2)}),(0,F.jsx)(`mesh`,{ref:t,geometry:n,material:r})}var ir=[{id:`germination`,group:`plant`,local:[.07,.115,.07],accent:`lime`,side:`right`,code:`Stage 01`,label:`Germination`,meta:`Day 0 — 10`,text:`Seed awakens. The first biological signal begins.`,win:[.095,.158],lead:[58,-46]},{id:`tillering`,group:`plant`,local:[-.19,.66,.1],accent:`lime`,side:`left`,code:`Stage 02`,label:`Tillering`,meta:`Day 20 — 45`,text:`New shoots develop and establish plant strength.`,win:[.148,.208],lead:[62,-40]},{id:`heading`,group:`plant`,local:[.15,1.64,-.06],accent:`lime`,side:`right`,code:`Stage 03`,label:`Heading`,meta:`Day 60 — 75`,text:`The panicle emerges — yield potential begins to reveal itself.`,win:[.198,.252],lead:[70,-44]},{id:`flowering`,group:`plant`,local:[.11,2.24,.06],accent:`bone`,side:`left`,code:`Stage 04`,label:`Flowering`,meta:`Day 75 — 85`,text:`Pollination becomes the critical transition.`,win:[.238,.284],lead:[64,42]},{id:`maturity`,group:`plant`,local:[-.08,2.44,.02],accent:`amber`,side:`right`,code:`Stage 05`,label:`Maturity`,meta:`Day 100 — 120`,text:`Grain fills, hardens and prepares for harvest.`,win:[.272,.322],lead:[66,38]},{id:`soil`,group:`world`,local:[-1.12,.34,.6],accent:`amber`,side:`left`,variant:`node`,label:`Soil`,meta:`pH 6.4`,win:[.322,.436],lead:[40,-26],link:.18},{id:`water`,group:`world`,local:[1.02,.5,.8],accent:`bio`,side:`right`,variant:`node`,label:`Water`,meta:`5 cm`,win:[.328,.436],lead:[40,-24],link:.24},{id:`nutrients`,group:`world`,local:[-.92,1.2,-.4],accent:`lime`,side:`left`,variant:`node`,label:`Nutrients`,meta:`N · P · K`,win:[.334,.436],lead:[42,-22],link:1},{id:`temperature`,group:`world`,local:[1.12,1.6,.28],accent:`bio`,side:`right`,variant:`node`,label:`Temperature`,meta:`28 °C`,win:[.34,.436],lead:[40,-24],link:1.42},{id:`light`,group:`world`,local:[-.6,2.18,.5],accent:`lime`,side:`left`,variant:`node`,label:`Light`,meta:`1120 μmol`,win:[.346,.436],lead:[42,-20],link:2.1},{id:`humidity`,group:`world`,local:[.9,2.08,-.5],accent:`bio`,side:`right`,variant:`node`,label:`Humidity`,meta:`74 %`,win:[.352,.436],lead:[40,-22],link:1.86},{id:`disease`,group:`world`,local:[-1.2,1.72,.16],accent:`amber`,side:`left`,variant:`node`,label:`Disease`,meta:`Blast · risk 12%`,win:[.358,.436],lead:[44,-18],link:1.6},{id:`pests`,group:`world`,local:[1.22,.98,-.3],accent:`amber`,side:`right`,variant:`node`,label:`Pests`,meta:`BPH · low`,win:[.364,.436],lead:[42,-20],link:.78},{id:`n-flow`,group:`world`,local:[.6,-.5,.4],accent:`lime`,side:`right`,label:`Nitrogen`,meta:`Xylem flow`,text:`Growth + leaf development`,win:[.598,.694],lead:[58,-30]},{id:`p-flow`,group:`world`,local:[-.66,-.98,.22],accent:`amber`,side:`left`,label:`Phosphorus`,meta:`Root interface`,text:`Root + energy support`,win:[.612,.694],lead:[60,-26]},{id:`k-flow`,group:`world`,local:[.5,-1.42,-.28],accent:`bio`,side:`right`,label:`Potassium`,meta:`Stress buffer`,text:`Strength + stress tolerance`,win:[.628,.694],lead:[56,30]},{id:`genetics`,group:`dna`,local:[.36,.62,.06],accent:`bone`,side:`right`,variant:`node`,label:`Genetics`,meta:`Oryza sativa`,win:[.806,.892],lead:[46,-26],hideBehind:!0},{id:`cellular`,group:`dna`,local:[-.38,.18,.04],accent:`bio`,side:`left`,variant:`node`,label:`Cellular signals`,meta:`Expression`,win:[.816,.892],lead:[48,-22],hideBehind:!0},{id:`stress`,group:`dna`,local:[.37,-.3,-.05],accent:`bio`,side:`right`,variant:`node`,label:`Stress response`,meta:`Drought · heat`,win:[.828,.892],lead:[46,24],hideBehind:!0},{id:`disease-res`,group:`dna`,local:[-.36,-.72,.05],accent:`amber`,side:`left`,variant:`node`,label:`Disease response`,meta:`Blast · blight`,win:[.84,.892],lead:[48,26],hideBehind:!0},{id:`yield`,group:`dna`,local:[.3,.98,.02],accent:`lime`,side:`right`,variant:`node`,label:`Yield potential`,meta:`Panicle · fill`,win:[.85,.892],lead:[44,-28],hideBehind:!0},{id:`hull`,group:`grain`,local:[.055,.2,.03],accent:`bone`,side:`right`,code:`Layer 01`,label:`Hull`,text:`Protective outer husk`,meta:`Lemma + palea`,win:[.912,.956],lead:[86,-52],hideBehind:!0},{id:`bran`,group:`grain`,local:[.062,-.02,.05],accent:`amber`,side:`right`,code:`Layer 02`,label:`Bran`,text:`Protective nutrient-rich layer`,meta:`Pericarp`,win:[.918,.956],lead:[92,40],hideBehind:!0},{id:`endosperm`,group:`grain`,local:[-.045,.08,.05],accent:`bone`,side:`left`,code:`Layer 03`,label:`Endosperm`,text:`Stored energy for early growth`,meta:`Starch body`,win:[.924,.956],lead:[96,-46],hideBehind:!0},{id:`germ`,group:`grain`,local:[-.05,-.19,.04],accent:`lime`,side:`left`,code:`Layer 04`,label:`Germ / Embryo`,text:`Future plant embryo`,meta:`Scutellum`,win:[.93,.956],lead:[90,44],hideBehind:!0}],ar=ir.filter(e=>typeof e.link==`number`),or={lime:N.lime,bio:N.bio,amber:N.amber,bone:N.bone},sr=14,cr=ar.slice(0,8);function lr(){let e=(0,E.useRef)(),t=(0,E.useMemo)(()=>{let e=cr.length,t=new Float32Array(e*3),n=new Float32Array(e),r=new Float32Array(e*3),i=new Float32Array(e*sr*2*3),a=new Float32Array(e*sr*2),o=new Float32Array(e*sr*2),s=new Float32Array(e*sr*2*3),c=new oe,l=new w,u=new w,d=new w,f=new w,p=new w,m=0,h=0;cr.forEach((e,g)=>{let[_,v,y]=e.local;t[g*3+0]=_,t[g*3+1]=v,t[g*3+2]=y,n[g]=g,c.set(or[e.accent]||N.bone),r[g*3+0]=c.r,r[g*3+1]=c.g,r[g*3+2]=c.b,l.set(0,e.link,0),u.set(_,v,y),d.addVectors(l,u).multiplyScalar(.5),d.y+=.1,d.x+=_*.12,d.z+=y*.12;for(let e=0;e<sr;e++){let t=e/sr,n=(e+1)/sr;ur(l,d,u,t,f),ur(l,d,u,n,p),i[m++]=f.x,i[m++]=f.y,i[m++]=f.z,i[m++]=p.x,i[m++]=p.y,i[m++]=p.z,a[h]=t,o[h]=g,s[h*3+0]=c.r,s[h*3+1]=c.g,s[h*3+2]=c.b,h++,a[h]=n,o[h]=g,s[h*3+0]=c.r,s[h*3+1]=c.g,s[h*3+2]=c.b,h++}});let g=new T;return g.setAttribute(`position`,new fe(i,3)),g.setAttribute(`aT`,new fe(a,1)),g.setAttribute(`aIdx`,new fe(o,1)),g.setAttribute(`aColor`,new fe(s,3)),{marks:{position:t,aIdx:n,aColor:r},linkGeo:g}},[]),n=(0,E.useMemo)(()=>{let e=kn({size:.05}),t=An();return t.uniforms.uFade.value=e.uniforms.uFade.value,{mark:e,link:t}},[]),r=(0,E.useMemo)(()=>({marks:Nn(n.mark,t.marks),links:Pn(t.linkGeo,n.link)}),[t,n]);return(0,E.useEffect)(()=>()=>{r.marks.geometry.dispose(),t.linkGeo.dispose(),n.mark.dispose(),n.link.dispose()},[r,t,n]),s(()=>{let t=O.p,r=n.mark.uniforms.uFade.value,i=0;for(let e=0;e<8;e++){let n=cr[e],a=n?qe(t,n.win[0],n.win[1],.03,.035):0;r[e]=a,a>i&&(i=a)}e.current.visible=i>.002}),(0,F.jsxs)(`group`,{ref:e,visible:!1,children:[(0,F.jsx)(`primitive`,{object:r.links}),(0,F.jsx)(`primitive`,{object:r.marks})]})}function ur(e,t,n,r,i){let a=1-r;return i.set(a*a*e.x+2*a*r*t.x+r*r*n.x,a*a*e.y+2*a*r*t.y+r*r*n.y,a*a*e.z+2*a*r*t.z+r*r*n.z)}var dr=-.05,fr=Qe.soilFloor;function pr({profile:e}){let t=(0,E.useRef)(),n=(0,E.useMemo)(()=>{let t=dr-fr,n=new se(4.4,3.5,t,e.tier===`low`?28:44,1,!0);return n.translate(0,dr-t/2,0),n},[e]),r=(0,E.useMemo)(()=>Qt({floor:fr}),[]),i=(0,E.useMemo)(()=>{let t=D(131),n=e.soilMotes,r=new Float32Array(n*3);for(let e=0;e<n;e++){let n=.12+t()**.55*3.3,i=t()*Math.PI*2;r[e*3+0]=Math.cos(i)*n,r[e*3+1]=(t()-.5)*3.1,r[e*3+2]=Math.sin(i)*n}let i=Cn({colorA:N.amber,colorB:N.rootB,size:.0095,opacity:0,drift:.055,rise:-.012,span:3.2,flicker:.4,glow:.35});return{mat:i,object:Nn(i,{position:r,aSeed:Fn(n,t),aScale:Fn(n,t,1.5,.4),aTint:Fn(n,t)})}},[e]),a=(0,E.useMemo)(()=>{let t=D(311),n=Ln(Bn([[0,-.15,0],[.012,-.05,.01],[-.008,.05,-.006],[.006,.15,.004]]),{samples:14,radial:4,radius:e=>.0072*Math.sin(Math.PI*e)+9e-4}),r=e.micro,i=new Float32Array(r*16),a=new ye,o=new x,s=new _,c=new w,l=new w;for(let e=0;e<r;e++){let n=e%5>=3,r=n?.6+t()*2.1:.7+t()*2.9,u=t()*Math.PI*2;c.set(Math.cos(u)*r,n?-4.1-t()*2.6:-.3-t()*2.7,Math.sin(u)*r),s.set(t()*Math.PI,t()*Math.PI*2,t()*Math.PI,`YXZ`),o.setFromEuler(s);let d=.7+t()*1.6;l.set(d,d*(.8+t()*.9),d),a.compose(c,o,l).toArray(i,e*16)}let u=jn({opacity:0});return{geo:n,mat:u,object:Mn(n,u,i,r,{aInstRand:Fn(r,t)})}},[e]);return(0,E.useEffect)(()=>()=>{n.dispose(),r.dispose(),i.object.geometry.dispose(),i.mat.dispose(),a.geo.dispose(),a.mat.dispose()},[n,r,i,a]),s(()=>{let e=O.p,n=Re(k.particleDensity,0,1.2);t.current.visible=e>.38&&e<.92;let r=k.soil;i.mat.uniforms.uOpacity.value=.42*r*(.5+.5*n),i.object.visible=r>.01;let o=Re(r*.9+k.bio*.8,0,1);a.mat.uniforms.uOpacity.value=.4*o,a.object.visible=o>.015}),(0,F.jsxs)(`group`,{children:[(0,F.jsx)(`mesh`,{ref:t,geometry:n,material:r,visible:!1}),(0,F.jsx)(`group`,{position:[0,-1.7,0],children:(0,F.jsx)(`primitive`,{object:i.object})}),(0,F.jsx)(`primitive`,{object:a.object})]})}var mr=Xe.length;function hr({profile:e,roots:t}){let n=(0,E.useRef)(),r=(0,E.useMemo)(()=>({tube:Yt({colorA:N.rootA,colorB:N.rootB,sway:0,spec:.1,flow:0,flowColor:N.amber,flowSpeed:-.26,fadeU:{value:0}}),strand:wn({colorA:N.rootA,colorB:N.rootB,flowColor:N.amber,opacity:0,reveal:0,tipBias:.62,flow:0,flowSpeed:-.34,sway:0})}),[]),i=(0,E.useMemo)(()=>Pn(t.strands,r.strand),[t,r]),a=(0,E.useMemo)(()=>{let n=D(59),r=In(t.paths(mr),128),i=Math.max(20,Math.round(e.nutrient/mr)),a=i*mr,o=new Float32Array(a*3),s=new Float32Array(a),c=new Float32Array(a),l=new Float32Array(a),u=new Float32Array(a),d=new Float32Array(a*3),f=0;Xe.forEach((e,t)=>{let r=M(e.color);for(let a=0;a<i;a++,f++){let i=.004+n()**1.6*.026,a=n()*Math.PI*2,p=Math.acos(2*n()-1);o[f*3+0]=Math.sin(p)*Math.cos(a)*i,o[f*3+1]=Math.cos(p)*i*.7,o[f*3+2]=Math.sin(p)*Math.sin(a)*i,s[f]=t,c[f]=n(),l[f]=e.speed*(.86+n()*.3),u[f]=.65+n()**2*1.5,d[f*3+0]=r.r,d[f*3+1]=r.g,d[f*3+2]=r.b}});let p=Tn({texture:r.texture,cols:r.cols,rows:r.rows,size:e.isMobile?.026:.021});return{mat:p,texture:r.texture,object:Nn(p,{position:o,aPath:s,aOffset:c,aSpeed:l,aScale:u,aColor:d})}},[t,e]);return(0,E.useEffect)(()=>()=>{r.tube.dispose(),r.strand.dispose(),a.object.geometry.dispose(),a.mat.dispose(),a.texture.dispose()},[r,a]),s(()=>{let e=O.p,t=He(.4,.56,e),o=t*(1-He(.7,.79,e));r.tube.uniforms.uFade.value=o,n.current.visible=o>.005;let s=qe(e,.55,.75,.05,.07);r.tube.uniforms.uFlow.value=s*.5,r.strand.uniforms.uFlow.value=s*.85,r.strand.uniforms.uReveal.value=ze(-.2,1.24,t),r.strand.uniforms.uOpacity.value=.6*o,i.visible=o>.005,a.mat.uniforms.uOpacity.value=.9*s,a.object.visible=s>.008}),(0,F.jsxs)(`group`,{children:[(0,F.jsx)(`mesh`,{ref:n,geometry:t.tubes,material:r.tube,visible:!1}),(0,F.jsx)(`primitive`,{object:i}),(0,F.jsx)(`primitive`,{object:a.object})]})}function gr({height:e=1.7,radius:t=.34,turns:n=3.15,bases:r=34,radial:i=6,seed:a=7}={}){let o=D(a),s=e=>.78+.22*Math.sin(Math.PI*e)**.6,c=(r,i,a=new w)=>{let o=r*n*Math.PI*2+i*Math.PI,c=t*s(r);return a.set(Math.cos(o)*c,(r-.5)*e,Math.sin(o)*c)},l=Rn([0,1].map(e=>{let t=[];for(let n=0;n<=72;n++){let r=n/72,i=c(r,e);t.push([i.x,i.y,i.z])}return Bn(t,.5)}).map(e=>Ln(e,{samples:150,radial:i,radius:e=>.0135*(.72+.28*Math.sin(Math.PI*e))}))),u=new Float32Array(r*16),d=new Float32Array(r),f=new Float32Array(r*2*16),p=new Float32Array(r*2),m=new w,h=new w,g=new w,_=new w,v=new w(0,1,0),y=new x,b=new w,ee=new ye;for(let e=0;e<r;e++){let t=.035+e/(r-1)*.93;c(t,0,m),c(t,1,h),g.addVectors(m,h).multiplyScalar(.5),_.subVectors(h,m);let n=_.length();y.setFromUnitVectors(v,_.normalize());let i=.0055*(.7+o()*.6);ee.compose(g,y,b.set(i,n*.92,i)).toArray(u,e*16),d[e]=o();for(let t=0;t<2;t++){let n=t===0?m:h,r=.019*(.7+o()*.7);ee.compose(n,y,b.set(r,r,r)).toArray(f,(e*2+t)*16),p[e*2+t]=o()}}return{strands:l,rung:new se(1,1,1,5,1,!0),rungMatrix:u,rungRand:d,rungCount:r,node:new C(1,0),nodeMatrix:f,nodeRand:p,nodeCount:r*2,height:e,radius:t,samplePoints(e){let t=new Float32Array(e*3),n=D(a+3),r=new w;for(let i=0;i<e;i++){let e=n();n()<.62?(c(e,n()<.5?0:1,r),r.x+=(n()-.5)*.035,r.y+=(n()-.5)*.02,r.z+=(n()-.5)*.035):(c(e,0,m),c(e,1,h),r.lerpVectors(m,h,n()),r.x+=(n()-.5)*.05,r.y+=(n()-.5)*.05,r.z+=(n()-.5)*.05),t[i*3+0]=r.x,t[i*3+1]=r.y,t[i*3+2]=r.z}return t}}}var _r=Qe.dnaY;function vr({profile:e,roots:t}){let n=(0,E.useRef)(),r=(0,E.useMemo)(()=>gr({height:Qe.dnaHeight,radial:e.tier===`low`?5:6,bases:e.tier===`low`?26:34}),[e]),i=(0,E.useMemo)(()=>({strand:Dn({height:Qe.dnaHeight}),rung:On({height:Qe.dnaHeight,colorA:`#3d8f80`,colorB:N.bio}),node:On({height:Qe.dnaHeight,colorA:N.bio,colorB:N.lime})}),[]),a=(0,E.useMemo)(()=>(i.rung.uniforms.uPulse.value=.35,{rungs:Mn(r.rung,i.rung,r.rungMatrix,r.rungCount,{aInstRand:r.rungRand}),nodes:Mn(r.node,i.node,r.nodeMatrix,r.nodeCount,{aInstRand:r.nodeRand})}),[r,i]),o=(0,E.useMemo)(()=>{let n=D(401),i=e.morph,a=r.samplePoints(i);for(let e=0;e<i;e++)a[e*3+1]+=_r;let o=En({size:e.isMobile?.017:.013});return{mat:o,object:Nn(o,{position:t.samplePoints(i),aTo:a,aSeed:Fn(i,n),aScale:Fn(i,n,1.6,.5)})}},[r,t,e]),c=(0,E.useMemo)(()=>{let t=D(433),n=e.dnaAmbient,r=new Float32Array(n*3);for(let e=0;e<n;e++){let n=.35+t()**.7*2.5,i=t()*Math.PI*2;r[e*3+0]=Math.cos(i)*n,r[e*3+1]=(t()-.5)*3.8,r[e*3+2]=Math.sin(i)*n}let i=Cn({colorA:N.bio,colorB:N.bone,size:.0075,opacity:0,drift:.075,rise:.008,span:3.9,flicker:.62,glow:.5});return{mat:i,object:Nn(i,{position:r,aSeed:Fn(n,t),aScale:Fn(n,t,1.4,.35),aTint:Fn(n,t)})}},[e]);return(0,E.useEffect)(()=>(Yn(`dna`,n.current),()=>Yn(`dna`,null)),[]),(0,E.useEffect)(()=>()=>{r.strands.dispose(),r.rung.dispose(),r.node.dispose(),i.strand.dispose(),i.rung.dispose(),i.node.dispose(),o.object.geometry.dispose(),o.mat.dispose(),c.object.geometry.dispose(),c.mat.dispose()},[r,i,o,c]),s(()=>{let e=O.p;o.mat.uniforms.uMorph.value=He(.655,.8,e);let t=qe(e,.655,.9,.04,.055);o.mat.uniforms.uOpacity.value=.85*t,o.object.visible=t>.008;let r=He(.715,.83,e),a=ze(-.25,1.25,r),s=.45+.75*k.bio;i.strand.uniforms.uReveal.value=a,i.strand.uniforms.uGlow.value=s,i.rung.uniforms.uReveal.value=a,i.rung.uniforms.uGlow.value=s*.85,i.node.uniforms.uReveal.value=a,i.node.uniforms.uGlow.value=s,n.current.visible=r>.004&&e<.955;let l=Re(k.particleDensity,0,1.3),u=qe(e,.66,.95,.05,.05);c.mat.uniforms.uOpacity.value=.46*u*(.45+.55*l),c.object.visible=u>.01}),(0,F.jsxs)(`group`,{children:[(0,F.jsx)(`primitive`,{object:o.object}),(0,F.jsxs)(`group`,{ref:n,position:[0,_r,0],visible:!1,children:[(0,F.jsx)(`mesh`,{geometry:r.strands,material:i.strand}),(0,F.jsx)(`primitive`,{object:a.rungs}),(0,F.jsx)(`primitive`,{object:a.nodes})]}),(0,F.jsx)(`group`,{position:[0,_r,0],children:(0,F.jsx)(`primitive`,{object:c.object})})]})}function yr({length:e=.5,widthScale:t=1,rings:n=26,segments:r=44,ridge:i=.03,flatten:a=.74,nerves:o=7}={}){let s=.132*e*t,c=[],l=[],u=[];for(let t=0;t<=n;t++){let d=t/n,f=(d-.5)*e,p=s*Math.sin(Math.PI*d**.9)**.5;for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,n=p*(1+i*Math.sin(t*o)*Math.sin(Math.PI*d));c.push(n*Math.cos(t),f,n*Math.sin(t)*a),l.push(e/r,d),u.push(d)}}let d=[];for(let e=0;e<n;e++)for(let t=0;t<r;t++){let n=(r+1)*e+t,i=(r+1)*(e+1)+t,a=(r+1)*(e+1)+t+1,o=(r+1)*e+t+1;d.push(n,i,o,i,a,o)}let f=new T;return f.setAttribute(`position`,new re(c,3)),f.setAttribute(`uv`,new re(l,2)),f.setAttribute(`aT`,new re(u,1)),f.setIndex(d),f.computeVertexNormals(),f}function br({length:e,count:t=130,seed:n=9}){let r=D(n),i=new Float32Array(t*2*3),a=new Float32Array(t*2),o=.132*e,s=0,c=0;for(let n=0;n<t;n++){let t=.28+r()*.68,n=r()*Math.PI*2,l=o*Math.sin(Math.PI*t**.9)**.5,u=(t-.5)*e,d=l*Math.cos(n),f=l*Math.sin(n)*.74,p=e*(.03+r()*.07);i[s++]=d,i[s++]=u,i[s++]=f,i[s++]=d+Math.cos(n)*p*.5,i[s++]=u+p*(.8+r()*.5),i[s++]=f+Math.sin(n)*p*.5,a[c++]=0,a[c++]=1}let l=new T;return l.setAttribute(`position`,new fe(i,3)),l.setAttribute(`aT`,new fe(a,1)),l}function xr({length:e=.5,quality:t=`high`}={}){let n=t===`high`,r=n?48:30,i=n?28:18,a=yr({length:e,widthScale:1,rings:i,segments:r,ridge:.045,nerves:8}),o=yr({length:e,widthScale:.9,rings:i-6,segments:r-8,ridge:.012,nerves:5}),s=yr({length:e,widthScale:.79,rings:i-8,segments:r-10,ridge:0}),c=new ae(.055*e,n?16:10,n?12:8);return c.scale(1,1.55,.78),c.translate(.012*e,-.335*e,0),{hull:a,bran:o,endosperm:s,germ:c,awn:Ln(Bn([[0,.49*e,0],[.012*e,.63*e,.004*e],[.03*e,.76*e,.01*e],[.062*e,.86*e,.016*e]]),{samples:12,radial:5,radius:t=>.0055*e*(1-.85*t)+4e-4}),bristles:br({length:e,count:n?150:70}),length:e}}var Sr=Qe.grainY;function Cr({profile:e}){let t=(0,E.useRef)(),n=(0,E.useMemo)(()=>{let t=xr({length:.5,quality:e.tier===`low`?`low`:`high`});return zn(t.germ,`aT`,.42),zn(t.bristles,`aRand`,.5),t},[e]),r=(0,E.useMemo)(()=>({hull:$t({colorA:N.hullDeep,colorB:N.hull,wire:.6,noise:1}),bran:$t({colorA:N.branDeep,colorB:N.bran,cutStart:.082,wire:.22,noise:.55}),endo:$t({colorA:N.endoDeep,colorB:N.endo,cutStart:.074,wire:.12,noise:.16,translucent:1}),germ:$t({colorA:N.germDeep,colorB:N.germ,cutStart:.066,noise:.2,translucent:.6,glow:.3}),awn:$t({colorA:N.hullDeep,colorB:N.spikeTip,noise:.35}),bristle:wn({colorA:N.spikeTip,colorB:N.hull,opacity:0,reveal:1.3,tipBias:.85,sway:0,life:.25})}),[]),i=(0,E.useMemo)(()=>Pn(n.bristles,r.bristle),[n,r]);return(0,E.useEffect)(()=>(Yn(`grain`,t.current),()=>Yn(`grain`,null)),[]),(0,E.useEffect)(()=>()=>{for(let e of[n.hull,n.bran,n.endosperm,n.germ,n.awn,n.bristles])e.dispose();for(let e of Object.values(r))e.dispose()},[n,r]),s(()=>{let e=O.p,n=t.current;n.rotation.y=-We(Me,e)+.3+He(.88,1,e)*.26;let a=He(.882,.924,e)*(1-He(.968,.998,e)),o=He(.905,.945,e);n.visible=a>.004,r.hull.uniforms.uReveal.value=a,r.hull.uniforms.uCut.value=o;for(let e of[`bran`,`endo`,`germ`])r[e].uniforms.uReveal.value=a,r[e].uniforms.uCut.value=o;r.awn.uniforms.uReveal.value=a*.85,r.bristle.uniforms.uOpacity.value=.42*a*(1-o*.85),i.visible=a>.01&&o<.99}),(0,F.jsxs)(`group`,{ref:t,position:[0,Sr,0],scale:.92,visible:!1,children:[(0,F.jsx)(`mesh`,{geometry:n.hull,material:r.hull}),(0,F.jsx)(`mesh`,{geometry:n.bran,material:r.bran}),(0,F.jsx)(`mesh`,{geometry:n.endosperm,material:r.endo}),(0,F.jsx)(`mesh`,{geometry:n.germ,material:r.germ}),(0,F.jsx)(`mesh`,{geometry:n.awn,material:r.awn}),(0,F.jsx)(`primitive`,{object:i})]})}function wr(){let e=(0,E.useMemo)(()=>({v:new w,mv:new w,cam:new w,inv:new ye}),[]);return s(({camera:t,size:n})=>{let r=O.p,{v:i,mv:a,cam:o,inv:s}=e,c=n.width,l=n.height;for(let e=0;e<ir.length;e++){let n=ir[e],u=Xn.get(n.id);u||(u={x:0,y:0,fade:0,front:!1,depth:0},Xn.set(n.id,u));let d=qe(r,n.win[0],n.win[1],.02,.026);if(d<.002){u.fade=0,u.front=!1;continue}let f=n.group===`world`?null:Jn[n.group];if(n.group!==`world`&&!f){u.fade=0,u.front=!1;continue}if(i.set(n.local[0],n.local[1],n.local[2]),f&&(f.updateWorldMatrix(!0,!1),i.applyMatrix4(f.matrixWorld),n.hideBehind)){s.copy(f.matrixWorld).invert(),o.copy(t.position).applyMatrix4(s);let e=Math.hypot(n.local[0],n.local[2]),r=Math.hypot(o.x,o.z);if(e>1e-4&&r>1e-4){let t=(n.local[0]*o.x+n.local[2]*o.z)/(e*r);d*=Ve(-.12,.3,t)}}a.copy(i).applyMatrix4(t.matrixWorldInverse);let p=-a.z;if(p<.04){u.fade=0,u.front=!1;continue}i.project(t),u.x=(i.x*.5+.5)*c,u.y=(-i.y*.5+.5)*l,u.depth=p,u.fade=d,u.front=d>.004&&u.x>-c*.35&&u.x<c*1.35&&u.y>-l*.3&&u.y<l*1.3}}),null}function Tr(e,t,n,r,i=5){let a=[[Math.cos(t)*.035,.04,Math.sin(t)*.035]];for(let o=1;o<=i;o++){let s=o/i,c=r*s**.72,l=(e()-.5)*.55*s;a.push([Math.cos(t+l)*c+(e()-.5)*.03,-n*s**.9,Math.sin(t+l)*c+(e()-.5)*.03])}return Bn(a)}function Er({tubes:e=46,strands:t=210,depth:n=1.95,radial:r=5,seed:i=23}={}){let a=D(i),o=[],s=[];for(let t=0;t<e;t++){let i=Tr(a,t/e*Math.PI*2+a()*.6,n*(.35+a()*.65),.16+a()*.52);o.push(i),s.push(Ln(i,{samples:14,radial:r,radius:e=>(.011-.0085*e)*(.6+a()*.7)+.0012}))}let c=Rn(s);s.forEach(e=>e.dispose());let l=t*21,u=new Float32Array(l*2*3),d=new Float32Array(l*2),f=new Float32Array(l*2),p=new w,m=0,h=0;for(let e=0;e<t;e++){let e=o[Math.floor(a()*o.length)],t=a()*.45,n=a()*Math.PI*2,r=.1+a()*.5,i=.25+a()*1.35,s=a(),c=null;for(let a=0;a<22;a++){let o=a/21;e.getPointAt(Math.min(t+o*(1-t),1),p);let l=o**1.35,g=p.x+Math.cos(n+o*2.6)*r*l,_=p.y-i*l*.55,v=p.z+Math.sin(n+o*2.6)*r*l;c&&(u[m++]=c[0],u[m++]=c[1],u[m++]=c[2],u[m++]=g,u[m++]=_,u[m++]=v,d[h]=(a-1)/21,f[h++]=s,d[h]=o,f[h++]=s),c=[g,_,v]}}let g=new T;g.setAttribute(`position`,new fe(u,3)),g.setAttribute(`aT`,new fe(d,1)),g.setAttribute(`aRand`,new fe(f,1));let _=(e,t)=>{let n=o[Math.floor(e/t*o.length)],r=[];for(let e=6;e>=0;e--)n.getPointAt(e/6,p),r.push([p.x,p.y,p.z]);let i=e/t*Math.PI*2;return r.push([.01,.2,0]),r.push([.02,.7,.005]),r.push([.04,1.2,0]),r.push([.055,1.62,-.01]),r.push([.06+Math.cos(i)*.18,1.9+Math.sin(i)*.1,Math.sin(i)*.18]),r.push([.06+Math.cos(i)*.42,2.02+Math.sin(i)*.14,Math.sin(i)*.42]),Bn(r,.4)};return{tubes:c,strands:g,primaries:o,paths:e=>Array.from({length:e},(t,n)=>_(n,e)),samplePoints(e){let t=new Float32Array(e*3),n=D(i+1),r=new w;for(let i=0;i<e;i++)o[Math.floor(n()*o.length)].getPointAt(n(),r),t[i*3+0]=r.x+(n()-.5)*.09,t[i*3+1]=r.y+(n()-.5)*.09,t[i*3+2]=r.z+(n()-.5)*.09;return t}}}function Dr({onReady:e}){let t=m(e=>e.gl),n=(0,E.useRef)(0);return s(r=>{let i=O.p;gt(i,r.clock.elapsedTime),P.uWind.value=We(Le,i),P.uMature.value=We(Fe,i),P.uViewH.value=t.domElement.height||1080,n.current<4&&(n.current+=1,n.current===4&&e&&e())},0),null}function Or({profile:e,onReady:t}){let n=(0,E.useMemo)(()=>Er({tubes:e.rootTubes,strands:e.rootStrands,radial:e.tier===`low`?4:5}),[e]);return(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(Dr,{onReady:t}),(0,F.jsx)(wt,{mobile:e.isMobile}),(0,F.jsx)(er,{profile:e}),(0,F.jsx)(rr,{profile:e}),(0,F.jsx)(pr,{profile:e}),(0,F.jsxs)(Qn,{profile:e,children:[(0,F.jsx)(hr,{profile:e,roots:n}),(0,F.jsx)(vr,{profile:e,roots:n}),(0,F.jsx)(Cr,{profile:e})]}),(0,F.jsx)(lr,{}),(0,F.jsx)(wr,{})]})}function kr({profile:e,degraded:t}){let r=e.post,i=r.dof&&!t,a=r.bloom;return(0,F.jsxs)(o,{multisampling:0,enableNormalPass:!1,children:[i?(0,F.jsx)(d,{target:_t.target,focusRange:.022,bokehScale:r.bokehScale}):null,a?(0,F.jsx)(p,{intensity:t?.18:.26,luminanceThreshold:.55,luminanceSmoothing:.4,radius:.65,mipmapBlur:!0}):null,r.ca&&!t?(0,F.jsx)(c,{offset:[4e-4,6e-4],radialModulation:!0,modulationOffset:.4}):null,(0,F.jsx)(l,{offset:.42,darkness:.34}),(0,F.jsx)(n,{opacity:.018,premultiply:!0})]})}function Ar({profile:e,onReady:t}){let[n,i]=(0,E.useState)(!1);return(0,F.jsxs)(r,{dpr:e.dpr,frameloop:`always`,camera:{fov:33,near:.02,far:140,position:[.62,1.3,3.3]},gl:{antialias:e.tier!==`low`,alpha:!1,powerPreference:`high-performance`,stencil:!1,depth:!0,toneMapping:4,toneMappingExposure:.98},onCreated:({gl:e,scene:t})=>{e.setClearColor(`#050806`,1),t.matrixWorldAutoUpdate=!0},children:[(0,F.jsx)(f,{bounds:()=>[46,61],flipflops:3,onFallback:()=>i(!0)}),(0,F.jsx)(Or,{profile:e,onReady:t}),(0,F.jsx)(kr,{profile:e,degraded:n})]})}function jr({ready:e,onDone:t}){let n=(0,E.useRef)(),r=(0,E.useRef)({v:0}),i=(0,E.useRef)(null),[a,o]=(0,E.useState)(!1),s=()=>{n.current&&(n.current.style.width=`${r.current.v*100}%`)};return(0,E.useEffect)(()=>(i.current=be.to(r.current,{v:.82,duration:2.5,ease:`power1.out`,onUpdate:s}),()=>i.current&&i.current.kill()),[]),(0,E.useEffect)(()=>{if(!e)return;i.current&&i.current.kill();let n=be.timeline();return n.to(r.current,{v:1,duration:.55,ease:`power2.out`,onUpdate:s}).add(()=>{o(!0),t&&t()},`+=0.3`),()=>n.kill()},[e,t]),(0,F.jsx)(`div`,{className:`preloader`,"data-done":a?`1`:`0`,"aria-hidden":a,children:(0,F.jsxs)(`div`,{className:`preloader__inner`,children:[(0,F.jsx)(`p`,{className:`preloader__word`,children:`KRISHIVEDA`}),(0,F.jsx)(`div`,{className:`preloader__bar`,children:(0,F.jsx)(`i`,{ref:n})}),(0,F.jsx)(`span`,{className:`preloader__sub`,children:e?`Field ready`:`Growing the field`})]})})}var Mr={x:0,y:0,z:0,set(e,t,n){return this.x=e,this.y=t,this.z=n,this}};function Nr({ready:e}){let t=(0,E.useRef)(),n=(0,E.useRef)(),r=(0,E.useRef)([]),i=(0,E.useRef)(),a=(0,E.useRef)(),o=(0,E.useRef)(),s=(0,E.useRef)(),c=(0,E.useRef)(),l=(0,E.useRef)();return(0,E.useEffect)(()=>{let e=0,u={p:-1,chapter:-1,cue:-1,depth:``,light:``,signal:``},d=()=>{e=requestAnimationFrame(d);let f=O.p;if(Math.abs(f-u.p)>4e-4){u.p=f;let e=`${(f*100).toFixed(2)}%`;t.current.style.height=e,n.current.style.top=e,Ge(ke,f,Mr);let r=`${Mr.y>=0?`+`:`−`}${Math.abs(Mr.y).toFixed(2)} M`;r!==u.depth&&(u.depth=r,s.current.textContent=r);let i=`${Math.round(k.sun*100)}%`;i!==u.light&&(u.light=i,c.current.textContent=i);let a=k.bio.toFixed(2);a!==u.signal&&(u.signal=a,l.current.textContent=a)}let p=O.chapter;p!==u.chapter&&(u.chapter=p,i.current.textContent=`${String(p+1).padStart(2,`0`)} / ${String(Je.length).padStart(2,`0`)}`,a.current.textContent=Je[p].name,r.current.forEach((e,t)=>{e&&(e.dataset.on=t<=p?`1`:`0`)}));let m=+(f>.022);m!==u.cue&&(u.cue=m,o.current.dataset.hidden=String(m))};return e=requestAnimationFrame(d),()=>cancelAnimationFrame(e)},[]),(0,F.jsxs)(`div`,{className:`hud`,"data-ready":e?`1`:`0`,"aria-hidden":`true`,children:[(0,F.jsxs)(`div`,{className:`hud__brand`,children:[(0,F.jsxs)(`svg`,{className:`hud__mark`,viewBox:`0 0 20 20`,fill:`none`,stroke:`#a9c86b`,strokeWidth:`1`,children:[(0,F.jsx)(`path`,{d:`M10 18V7`}),(0,F.jsx)(`path`,{d:`M10 9c0-3.4 2.3-5.9 5.6-6.6C15.2 5.9 13.3 8.6 10 9Z`}),(0,F.jsx)(`path`,{d:`M10 12.5C7 12.2 4.8 10.1 4.4 6.6 7.5 7.4 9.6 9.4 10 12.5Z`}),(0,F.jsx)(`circle`,{cx:`10`,cy:`18`,r:`0.9`,fill:`#a9c86b`,stroke:`none`})]}),(0,F.jsx)(`span`,{className:`hud__wordmark`,children:`Krishiveda`}),(0,F.jsx)(`span`,{className:`hud__tag`,children:`Farmer doctor · Paddy intelligence`})]}),(0,F.jsxs)(`div`,{className:`hud__chapter`,children:[(0,F.jsx)(`span`,{className:`hud__chapter-id`,ref:i,children:`01 / 09`}),(0,F.jsx)(`span`,{className:`hud__chapter-name`,ref:a,children:`Paddy Field`})]}),(0,F.jsxs)(`div`,{className:`hud__rail`,children:[(0,F.jsx)(`span`,{className:`hud__rail-line`}),(0,F.jsx)(`span`,{className:`hud__rail-fill`,ref:t}),Je.map((e,t)=>(0,F.jsx)(`span`,{className:`hud__tick`,"data-on":t===0?`1`:`0`,style:{top:`${e.at*100}%`},ref:e=>{r.current[t]=e}},e.id)),(0,F.jsx)(`span`,{className:`hud__rail-knob`,ref:n,style:{top:`0%`}})]}),(0,F.jsxs)(`div`,{className:`hud__cue`,ref:o,"data-hidden":`0`,children:[(0,F.jsx)(`span`,{className:`hud__cue-ring`,children:(0,F.jsx)(`span`,{className:`hud__cue-arrow`})}),(0,F.jsx)(`span`,{className:`hud__cue-label`,children:`Scroll to descend`})]}),(0,F.jsxs)(`div`,{className:`hud__telemetry`,children:[(0,F.jsxs)(`span`,{children:[`Depth `,(0,F.jsx)(`b`,{ref:s,children:`+1.22 M`})]}),(0,F.jsxs)(`span`,{children:[`Sunlight `,(0,F.jsx)(`b`,{ref:c,children:`100%`})]}),(0,F.jsxs)(`span`,{children:[`Bio signal `,(0,F.jsx)(`b`,{ref:l,children:`0.00`})]})]})]})}var Pr=e=>e.split(`
`).map((e,t,n)=>(0,F.jsxs)(`span`,{children:[e,t<n.length-1?(0,F.jsx)(`br`,{}):null]},t));function Fr(){let e=(0,E.useRef)([]),t=(0,E.useRef)([]),n=(0,E.useRef)(),r=(0,E.useRef)([]);return(0,E.useEffect)(()=>{let i=be.timeline({paused:!0});if(i.to({},{duration:1},0),Ye.forEach((n,r)=>{let a=e.current[r],o=t.current[r];!a||!o||(n.in?(be.set(a,{opacity:0}),be.set(o,{y:30}),i.to(a,{opacity:1,duration:n.in[1]-n.in[0],ease:`power1.out`},n.in[0]),i.to(o,{y:0,duration:n.in[1]-n.in[0],ease:`power2.out`},n.in[0])):(be.set(a,{opacity:1}),be.set(o,{y:0})),i.to(a,{opacity:0,duration:n.out[1]-n.out[0],ease:`power1.in`},n.out[0]),i.to(o,{y:-26,duration:n.out[1]-n.out[0],ease:`power1.in`},n.out[0]))}),n.current){let e=Ze;be.set(n.current,{opacity:0}),be.set(r.current,{opacity:0,y:14}),i.to(n.current,{opacity:1,duration:e.in[1]-e.in[0],ease:`power1.out`},e.in[0]),i.to(r.current,{opacity:1,y:0,duration:(e.in[1]-e.in[0])*.8,ease:`power2.out`,stagger:(e.in[1]-e.in[0])*.12},e.in[0]),i.to(n.current,{opacity:0,duration:e.out[1]-e.out[0],ease:`power1.in`},e.out[0])}let a=requestAnimationFrame(function e(){a=requestAnimationFrame(e),i.progress(O.p)});return()=>{cancelAnimationFrame(a),i.kill()}},[]),(0,F.jsxs)(`div`,{className:`overlay`,children:[Ye.map((n,r)=>(0,F.jsx)(`div`,{className:`block block--${n.layout}`,ref:t=>{e.current[r]=t},children:(0,F.jsxs)(`div`,{ref:e=>{t.current[r]=e},children:[n.kicker?(0,F.jsx)(`p`,{className:`block__kicker`,children:(0,F.jsx)(`span`,{children:n.kicker})}):null,(0,F.jsx)(`h2`,{className:`block__title${n.titleSm?` block__title--sm`:``}`,children:Pr(n.title)}),n.body?(0,F.jsx)(`p`,{className:`block__body`,children:n.body}):null,n.sub?(0,F.jsx)(`p`,{className:`block__sub`,children:n.sub}):null,n.rule?(0,F.jsx)(`span`,{className:`block__rule`}):null,n.data?(0,F.jsx)(`div`,{className:`block__data`,children:n.data.map(e=>(0,F.jsxs)(`span`,{children:[e.k,(0,F.jsx)(`i`,{children:e.v})]},e.k))}):null]})},n.id)),(0,F.jsx)(`div`,{className:`legend`,ref:n,children:Xe.map((e,t)=>(0,F.jsxs)(`div`,{className:`legend__row`,ref:e=>{r.current[t]=e},children:[(0,F.jsx)(`span`,{className:`legend__sym`,children:e.sym}),(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(`span`,{className:`legend__name`,children:[(0,F.jsx)(`i`,{className:`legend__dot`,style:{color:e.color}}),e.name]}),(0,F.jsx)(`p`,{className:`legend__note`,children:e.note})]})]},e.sym))})]})}var Ir=8;function Lr(){let e=(0,E.useRef)([]),t=(t,n)=>r=>{let i=e.current[t]||(e.current[t]={});i[n]=r};return(0,E.useEffect)(()=>{let t={w:window.innerWidth,h:window.innerHeight,s:1},n=!0,r=()=>{t.w=window.innerWidth,t.h=window.innerHeight,t.s=t.w<760?.6:t.w<1180?.82:1;for(let t of e.current)!t||!t.label||(t.w=t.label.offsetWidth,t.h=t.label.offsetHeight);n=!1},i=()=>{n=!0};window.addEventListener(`resize`,i),document.fonts&&document.fonts.ready&&document.fonts.ready.then(i);let a=requestAnimationFrame(function i(o){a=requestAnimationFrame(i),n&&r();let s=o*.001;for(let n=0;n<ir.length;n++){let r=ir[n],i=e.current[n],a=Zn(r.id);if(!i||!i.label||!a)continue;let o=a.front?a.fade:0;if(o<.0025){i.live!==!1&&(i.live=!1,i.g.style.visibility=`hidden`,i.label.style.visibility=`hidden`,i.label.style.opacity=`0`);continue}i.live||(i.live=!0,i.g.style.visibility=`visible`,i.label.style.visibility=`visible`);let c=r.side===`left`?-1:1,l=Math.abs(r.lead[0])*t.s,u=r.lead[1]*t.s,d=a.x,f=a.y,p=d+c*l*.56,m=f+u,h=d+c*l;i.path.setAttribute(`d`,`M${d.toFixed(1)} ${f.toFixed(1)}L${p.toFixed(1)} ${m.toFixed(1)}L${h.toFixed(1)} ${m.toFixed(1)}`),i.path.style.strokeDashoffset=(1-Re(o*1.7,0,1)).toFixed(3),i.g.style.opacity=o.toFixed(3);let g=Re(2.1/Math.max(a.depth,.35),.72,1.3),_=d.toFixed(1),v=f.toFixed(1);i.core.setAttribute(`cx`,_),i.core.setAttribute(`cy`,v),i.core.setAttribute(`r`,(1.5*g).toFixed(2)),i.ring.setAttribute(`cx`,_),i.ring.setAttribute(`cy`,v),i.ring.setAttribute(`r`,(3.7*g).toFixed(2));let y=(s*.4+n*.137)%1;i.halo.setAttribute(`cx`,_),i.halo.setAttribute(`cy`,v),i.halo.setAttribute(`r`,((4.2+7*y)*g).toFixed(2)),i.halo.style.opacity=(.6*(1-y)*(1-y)).toFixed(3);let b=i.w||200,x=i.h||40,ee=c>0?h+10:h-10-b;ee+=(1-Re(o*1.2,0,1))*c*-7;let te=u<0?m-9-x:m+9;ee=Re(ee,Ir,Math.max(Ir,t.w-b-Ir)),te=Re(te,Ir,Math.max(Ir,t.h-x-Ir)),i.label.style.transform=`translate3d(${ee.toFixed(1)}px, ${te.toFixed(1)}px, 0)`,i.label.style.opacity=o.toFixed(3)}});return()=>{cancelAnimationFrame(a),window.removeEventListener(`resize`,i)}},[]),(0,F.jsxs)(`div`,{className:`callouts`,"aria-hidden":`true`,children:[(0,F.jsx)(`svg`,{className:`callouts__svg`,children:ir.map((e,n)=>(0,F.jsxs)(`g`,{className:`co-g`,"data-accent":e.accent,style:{opacity:0,visibility:`hidden`},ref:t(n,`g`),children:[(0,F.jsx)(`path`,{pathLength:`1`,strokeDasharray:`1`,style:{strokeDashoffset:1},ref:t(n,`path`)}),(0,F.jsx)(`circle`,{className:`co-halo`,r:`6`,ref:t(n,`halo`)}),(0,F.jsx)(`circle`,{className:`co-anchor`,r:`3.6`,ref:t(n,`ring`)}),(0,F.jsx)(`circle`,{className:`co-core`,r:`1.5`,ref:t(n,`core`)})]},e.id))}),ir.map((e,n)=>(0,F.jsxs)(`div`,{className:`co${e.variant===`node`?` co--node`:``}`,"data-side":e.side,"data-accent":e.accent,style:{visibility:`hidden`},ref:t(n,`label`),children:[e.code?(0,F.jsx)(`span`,{className:`co__code`,children:e.code}):null,(0,F.jsx)(`span`,{className:`co__label`,children:e.label}),e.text?(0,F.jsx)(`span`,{className:`co__text`,children:e.text}):null,e.meta?(0,F.jsx)(`span`,{className:`co__meta`,children:e.meta}):null]},e.id))]})}var Rr=`/app`;function zr(e){let t=()=>{window.location.href=Rr};if(!e){t();return}be.timeline().to(e,{opacity:1,duration:.44,ease:`power2.in`}).add(t).to(e,{opacity:0,duration:1.1,ease:`power2.out`},`+=0.35`)}var Br=[.952,.994];function Vr(){let e=(0,E.useRef)(),t=(0,E.useRef)(),n=(0,E.useRef)(),r=(0,E.useRef)();return(0,E.useEffect)(()=>{let r=0,i={a:-1,live:-1},a=()=>{r=requestAnimationFrame(a);let o=He(Br[0],Br[1],O.p);Math.abs(o-i.a)>.002&&(i.a=o,e.current.style.opacity=o.toFixed(3),t.current.style.transform=`translate3d(0, ${((1-o)*26).toFixed(2)}px, 0)`);let s=+(o>.62);s!==i.live&&(i.live=s,e.current.dataset.live=String(s),e.current.setAttribute(`aria-hidden`,s?`false`:`true`),n.current.tabIndex=s?0:-1)};return r=requestAnimationFrame(a),()=>cancelAnimationFrame(r)},[]),(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`div`,{className:`cta`,ref:e,"data-live":`0`,"aria-hidden":`true`,children:(0,F.jsxs)(`div`,{className:`cta__inner`,ref:t,children:[(0,F.jsx)(`p`,{className:`cta__word`,children:`KRISHIVEDA`}),(0,F.jsxs)(`div`,{className:`cta__lines`,children:[(0,F.jsx)(`span`,{children:`Understand.`}),(0,F.jsx)(`span`,{children:`Diagnose.`}),(0,F.jsx)(`span`,{children:`Grow.`})]}),(0,F.jsxs)(`a`,{className:`cta__btn`,href:Rr,ref:n,tabIndex:-1,onClick:e=>{e.preventDefault(),zr(r.current)},children:[(0,F.jsx)(`span`,{children:`Explore Krishiveda`}),(0,F.jsx)(`svg`,{width:`24`,height:`8`,viewBox:`0 0 24 8`,fill:`none`,"aria-hidden":`true`,children:(0,F.jsx)(`path`,{d:`M0 4h21M17.4 0.6 21 4l-3.6 3.4`,stroke:`currentColor`,strokeWidth:`1`,strokeLinecap:`square`})})]}),(0,F.jsx)(`span`,{className:`cta__note`,children:`Platform in build · this door opens at launch`})]})}),(0,F.jsx)(`div`,{className:`enterflash`,ref:r})]})}function Hr(){try{let e=document.createElement(`canvas`);return!!(window.WebGLRenderingContext&&(e.getContext(`webgl2`)||e.getContext(`webgl`)||e.getContext(`experimental-webgl`)))}catch{return!1}}function Ur(){return typeof window<`u`&&window.matchMedia?window.matchMedia(`(prefers-reduced-motion: reduce)`).matches:!1}var Wr={high:{tier:`high`,dpr:[1,1.75],fieldBlades:380,nearBlades:48,dust:2400,soilMotes:1700,morph:9e3,dnaAmbient:4600,rootStrands:210,rootTubes:46,micro:44,nutrient:880,leafSegments:26,tubeRadial:7,post:{dof:!1,bloom:!0,ca:!0,bokehScale:3.4}},mid:{tier:`mid`,dpr:[1,1.4],fieldBlades:240,nearBlades:32,dust:1300,soilMotes:900,morph:5e3,dnaAmbient:2400,rootStrands:130,rootTubes:34,micro:26,nutrient:520,leafSegments:20,tubeRadial:6,post:{dof:!1,bloom:!0,ca:!1,bokehScale:2.2}},low:{tier:`low`,dpr:[.85,1.2],fieldBlades:120,nearBlades:18,dust:620,soilMotes:420,morph:2300,dnaAmbient:1100,rootStrands:70,rootTubes:24,micro:14,nutrient:260,leafSegments:15,tubeRadial:5,post:{dof:!1,bloom:!0,ca:!1,bokehScale:1.6}}};function Gr(){if(typeof window>`u`)return Wr.mid;let e=window.innerWidth,t=window.devicePixelRatio||1,n=navigator.hardwareConcurrency||4,r=navigator.deviceMemory||4,i=window.matchMedia&&window.matchMedia(`(hover: none) and (pointer: coarse)`).matches,a=`high`;i||e<860?a=`low`:(e<1500||n<=4||r<=4||t>2.5)&&(a=`mid`);let o={...Wr[a],isMobile:i||e<860};return Ur()&&(o.reducedMotion=!0,o.dust=Math.round(o.dust*.5),o.morph=Math.round(o.morph*.6)),o}function Kr(){return(0,F.jsx)(`div`,{className:`fallback`,children:(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`h1`,{children:`KRISHIVEDA`}),(0,F.jsx)(`p`,{children:`The digital doctor for every crop`}),(0,F.jsxs)(`a`,{className:`cta__btn`,href:Rr,children:[(0,F.jsx)(`span`,{children:`Explore Krishiveda`}),(0,F.jsx)(`svg`,{width:`24`,height:`8`,viewBox:`0 0 24 8`,fill:`none`,"aria-hidden":`true`,children:(0,F.jsx)(`path`,{d:`M0 4h21M17.4 0.6 21 4l-3.6 3.4`,stroke:`currentColor`,strokeWidth:`1`,strokeLinecap:`square`})})]})]})})}function qr(){let e=(0,E.useMemo)(()=>Hr(),[]),t=(0,E.useMemo)(()=>e?Gr():null,[e]),[n,r]=(0,E.useState)(!1),[i,a]=(0,E.useState)(!1),o=(0,E.useCallback)(()=>r(!0),[]),s=(0,E.useCallback)(()=>a(!0),[]);return(0,E.useEffect)(()=>{if(!e)return;it({reducedMotion:!!t.reducedMotion});let n=ot();return n&&n.stop(),()=>at()},[e,t]),(0,E.useEffect)(()=>{if(!i)return;let e=ot();e&&e.start()},[i]),e?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`div`,{className:`kv-stage`,children:(0,F.jsx)(Ar,{profile:t,onReady:o})}),(0,F.jsx)(`div`,{id:`scroll-track`}),(0,F.jsx)(Fr,{}),(0,F.jsx)(Lr,{}),(0,F.jsx)(Nr,{ready:i}),(0,F.jsx)(`div`,{className:`kv-vignette`}),(0,F.jsx)(Vr,{}),(0,F.jsx)(`div`,{className:`kv-grain`}),(0,F.jsx)(jr,{ready:n,onDone:s})]}):(0,F.jsx)(Kr,{})}(0,De.createRoot)(document.getElementById(`root`)).render((0,F.jsx)(E.StrictMode,{children:(0,F.jsx)(qr,{})}));