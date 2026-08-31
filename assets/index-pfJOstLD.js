import{r as e,t}from"./rolldown-runtime-hePW80VL.js";import{a as n,c as r,d as i,f as a,i as o,l as s,n as c,o as l,p as u,r as d,s as f,t as p,u as m}from"./r3f-Az_1HiHd.js";import{A as h,D as g,E as _,F as v,H as y,J as b,L as x,M as S,N as C,O as ee,Q as w,R as te,S as ne,T as re,U as ie,V as ae,W as oe,Y as se,Z as ce,_ as T,b as E,j as D,v as le,w as ue,y as de}from"./post-CVd6W4d1.js";import{n as O,r as fe,t as k}from"./motion-CNdmYaWK.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var pe=t((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`);function o(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var s=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function c(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return o(e,t,null,r)},e.flushSync=function(e){var t=s.T,n=i.p;try{if(s.T=null,i.p=2,e)return e()}finally{s.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=c(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=c(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return s.H.useFormState(e,t,n)},e.useFormStatus=function(){return s.H.useHostTransitionStatus()},e.version=`19.2.8`})),me=t(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=pe()})),he=t((e=>{var t=a(),n=u(),r=me();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function o(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function s(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function c(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d(e){if(s(e)!==e)throw Error(i(188))}function f(e){var t=e.alternate;if(!t){if(t=s(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var o=a.alternate;if(o===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===o.child){for(o=a.child;o;){if(o===n)return d(a),e;if(o===r)return d(a),t;o=o.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=o;else{for(var c=!1,l=a.child;l;){if(l===n){c=!0,n=a,r=o;break}if(l===r){c=!0,r=a,n=o;break}l=l.sibling}if(!c){for(l=o.child;l;){if(l===n){c=!0,n=o,r=a;break}if(l===r){c=!0,r=o,n=a;break}l=l.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}var m=Object.assign,h=Symbol.for(`react.element`),g=Symbol.for(`react.transitional.element`),_=Symbol.for(`react.portal`),v=Symbol.for(`react.fragment`),y=Symbol.for(`react.strict_mode`),b=Symbol.for(`react.profiler`),x=Symbol.for(`react.consumer`),S=Symbol.for(`react.context`),C=Symbol.for(`react.forward_ref`),ee=Symbol.for(`react.suspense`),w=Symbol.for(`react.suspense_list`),te=Symbol.for(`react.memo`),ne=Symbol.for(`react.lazy`),re=Symbol.for(`react.activity`),ie=Symbol.for(`react.memo_cache_sentinel`),ae=Symbol.iterator;function oe(e){return typeof e!=`object`||!e?null:(e=ae&&e[ae]||e[`@@iterator`],typeof e==`function`?e:null)}var se=Symbol.for(`react.client.reference`);function ce(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===se?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case v:return`Fragment`;case b:return`Profiler`;case y:return`StrictMode`;case ee:return`Suspense`;case w:return`SuspenseList`;case re:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case _:return`Portal`;case S:return e.displayName||`Context`;case x:return(e._context.displayName||`Context`)+`.Consumer`;case C:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||``,e=e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case te:return t=e.displayName||null,t===null?ce(e.type)||`Memo`:t;case ne:t=e._payload,e=e._init;try{return ce(e(t))}catch{}}return null}var T=Array.isArray,E=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,D=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,le={pending:!1,data:null,method:null,action:null},ue=[],de=-1;function O(e){return{current:e}}function fe(e){0>de||(e.current=ue[de],ue[de]=null,de--)}function k(e,t){de++,ue[de]=e.current,e.current=t}var pe=O(null),he=O(null),ge=O(null),A=O(null);function _e(e,t){switch(k(ge,t),k(he,e),k(pe,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Vd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Vd(t),e=Hd(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}fe(pe),k(pe,e)}function ve(){fe(pe),fe(he),fe(ge)}function ye(e){e.memoizedState!==null&&k(A,e);var t=pe.current,n=Hd(t,e.type);t!==n&&(k(he,e),k(pe,n))}function be(e){he.current===e&&(fe(pe),fe(he)),A.current===e&&(fe(A),Qf._currentValue=le)}var xe,Se;function Ce(e){if(xe===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);xe=t&&t[1]||``,Se=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+xe+e+Se}var we=!1;function Te(e,t){if(!e||we)return``;we=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{we=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Ce(n):``}function Ee(e,t){switch(e.tag){case 26:case 27:case 5:return Ce(e.type);case 16:return Ce(`Lazy`);case 13:return e.child!==t&&t!==null?Ce(`Suspense Fallback`):Ce(`Suspense`);case 19:return Ce(`SuspenseList`);case 0:case 15:return Te(e.type,!1);case 11:return Te(e.type.render,!1);case 1:return Te(e.type,!0);case 31:return Ce(`Activity`);default:return``}}function De(e){try{var t=``,n=null;do t+=Ee(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Oe=Object.prototype.hasOwnProperty,ke=t.unstable_scheduleCallback,Ae=t.unstable_cancelCallback,je=t.unstable_shouldYield,Me=t.unstable_requestPaint,Ne=t.unstable_now,Pe=t.unstable_getCurrentPriorityLevel,Fe=t.unstable_ImmediatePriority,Ie=t.unstable_UserBlockingPriority,Le=t.unstable_NormalPriority,Re=t.unstable_LowPriority,ze=t.unstable_IdlePriority,Be=t.log,Ve=t.unstable_setDisableYieldValue,He=null,Ue=null;function j(e){if(typeof Be==`function`&&Ve(e),Ue&&typeof Ue.setStrictMode==`function`)try{Ue.setStrictMode(He,e)}catch{}}var We=Math.clz32?Math.clz32:qe,Ge=Math.log,Ke=Math.LN2;function qe(e){return e>>>=0,e===0?32:31-(Ge(e)/Ke|0)|0}var Je=256,Ye=262144,Xe=4194304;function Ze(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function M(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=Ze(n))):i=Ze(o):i=Ze(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=Ze(n))):i=Ze(o)):i=Ze(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function N(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Qe(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function $e(){var e=Xe;return Xe<<=1,!(Xe&62914560)&&(Xe=4194304),e}function et(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function tt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function nt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-We(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&rt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function rt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-We(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function it(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-We(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function at(e,t){var n=t&-t;return n=n&42?1:ot(n),(n&(e.suspendedLanes|t))===0?n:0}function ot(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function st(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function ct(){var e=D.p;return e===0?(e=window.event,e===void 0?32:mp(e.type)):e}function lt(e,t){var n=D.p;try{return D.p=e,t()}finally{D.p=n}}var ut=Math.random().toString(36).slice(2),dt=`__reactFiber$`+ut,P=`__reactProps$`+ut,ft=`__reactContainer$`+ut,pt=`__reactEvents$`+ut,F=`__reactListeners$`+ut,mt=`__reactHandles$`+ut,ht=`__reactResources$`+ut,gt=`__reactMarker$`+ut;function _t(e){delete e[dt],delete e[P],delete e[pt],delete e[F],delete e[mt]}function vt(e){var t=e[dt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[ft]||n[dt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=df(e);e!==null;){if(n=e[dt])return n;e=df(e)}return t}e=n,n=e.parentNode}return null}function yt(e){if(e=e[dt]||e[ft]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function bt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function xt(e){var t=e[ht];return t||(t=e[ht]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function St(e){e[gt]=!0}var Ct=new Set,wt={};function Tt(e,t){Et(e,t),Et(e+`Capture`,t)}function Et(e,t){for(wt[e]=t,e=0;e<t.length;e++)Ct.add(t[e])}var Dt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Ot={},kt={};function At(e){return Oe.call(kt,e)?!0:Oe.call(Ot,e)?!1:Dt.test(e)?kt[e]=!0:(Ot[e]=!0,!1)}function jt(e,t,n){if(At(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}}function Mt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function Nt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}function Pt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function I(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function L(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ft(e){if(!e._valueTracker){var t=I(e)?`checked`:`value`;e._valueTracker=L(e,t,``+e[t])}}function It(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=I(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}function Lt(e){if(e=e||(typeof document<`u`?document:void 0),e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var Rt=/[\n"\\]/g;function zt(e){return e.replace(Rt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function Bt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Pt(t)):e.value!==``+Pt(t)&&(e.value=``+Pt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):Ht(e,o,Pt(n)):Ht(e,o,Pt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Pt(s):e.removeAttribute(`name`)}function Vt(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Ft(e);return}n=n==null?``:``+Pt(n),t=t==null?n:``+Pt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r=r??i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Ft(e)}function Ht(e,t,n){t===`number`&&Lt(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function Ut(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Pt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Wt(e,t,n){if(t!=null&&(t=``+Pt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+Pt(n)}function Gt(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(T(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??(n=``),t=n}n=Pt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Ft(e)}function Kt(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var qt=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function Jt(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||qt.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Yt(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&Jt(e,a,r)}else for(var o in t)t.hasOwnProperty(o)&&Jt(e,o,t[o])}function Xt(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var Zt=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),Qt=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function $t(e){return Qt.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function en(){}var tn=null;function nn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var rn=null,an=null;function on(e){var t=yt(e);if(t&&(e=t.stateNode)){var n=e[P]||null;a:switch(e=t.stateNode,t.type){case`input`:if(Bt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+zt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[P]||null;if(!a)throw Error(i(90));Bt(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&It(r)}break a;case`textarea`:Wt(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&Ut(e,!!n.multiple,t,!1)}}}var sn=!1;function cn(e,t,n){if(sn)return e(t,n);sn=!0;try{return e(t)}finally{if(sn=!1,(rn!==null||an!==null)&&(bu(),rn&&(t=rn,e=an,an=rn=null,on(t),e)))for(t=0;t<e.length;t++)on(e[t])}}function ln(e,t){var n=e.stateNode;if(n===null)return null;var r=n[P]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var un=!(typeof window>`u`||window.document===void 0||window.document.createElement===void 0),dn=!1;if(un)try{var fn={};Object.defineProperty(fn,"passive",{get:function(){dn=!0}}),window.addEventListener(`test`,fn,fn),window.removeEventListener(`test`,fn,fn)}catch{dn=!1}var pn=null,mn=null,hn=null;function gn(){if(hn)return hn;var e,t=mn,n=t.length,r,i=`value`in pn?pn.value:pn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return hn=i.slice(e,1<r?1-r:void 0)}function _n(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function vn(){return!0}function yn(){return!1}function bn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?vn:yn,this.isPropagationStopped=yn,this}return m(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=vn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=vn)},persist:function(){},isPersistent:vn}),t}var xn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Sn=bn(xn),Cn=m({},xn,{view:0,detail:0}),wn=bn(Cn),Tn,En,Dn,On=m({},Cn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Dn&&(Dn&&e.type===`mousemove`?(Tn=e.screenX-Dn.screenX,En=e.screenY-Dn.screenY):En=Tn=0,Dn=e),Tn)},movementY:function(e){return`movementY`in e?e.movementY:En}}),kn=bn(On),An=bn(m({},On,{dataTransfer:0})),jn=bn(m({},Cn,{relatedTarget:0})),Mn=bn(m({},xn,{animationName:0,elapsedTime:0,pseudoElement:0})),Nn=bn(m({},xn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Pn=bn(m({},xn,{data:0})),Fn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},In={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Ln={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Rn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Ln[e])?!!t[e]:!1}function zn(){return Rn}var R=bn(m({},Cn,{key:function(e){if(e.key){var t=Fn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=_n(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?In[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zn,charCode:function(e){return e.type===`keypress`?_n(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?_n(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Bn=bn(m({},On,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Vn=bn(m({},Cn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zn})),Hn=bn(m({},xn,{propertyName:0,elapsedTime:0,pseudoElement:0})),Un=bn(m({},On,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),Wn=bn(m({},xn,{newState:0,oldState:0})),Gn=[9,13,27,32],Kn=un&&`CompositionEvent`in window,qn=null;un&&`documentMode`in document&&(qn=document.documentMode);var Jn=un&&`TextEvent`in window&&!qn,Yn=un&&(!Kn||qn&&8<qn&&11>=qn),Xn=` `,Zn=!1;function Qn(e,t){switch(e){case`keyup`:return Gn.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function $n(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var er=!1;function tr(e,t){switch(e){case`compositionend`:return $n(t);case`keypress`:return t.which===32?(Zn=!0,Xn):null;case`textInput`:return e=t.data,e===Xn&&Zn?null:e;default:return null}}function nr(e,t){if(er)return e===`compositionend`||!Kn&&Qn(e,t)?(e=gn(),hn=mn=pn=null,er=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return Yn&&t.locale!==`ko`?null:t.data;default:return null}}var rr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ir(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!rr[e.type]:t===`textarea`}function ar(e,t,n,r){rn?an?an.push(r):an=[r]:rn=r,t=Ed(t,`onChange`),0<t.length&&(n=new Sn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var or=null,sr=null;function cr(e){yd(e,0)}function lr(e){if(It(bt(e)))return e}function ur(e,t){if(e===`change`)return t}var dr=!1;if(un){var fr;if(un){var pr=`oninput`in document;if(!pr){var mr=document.createElement(`div`);mr.setAttribute(`oninput`,`return;`),pr=typeof mr.oninput==`function`}fr=pr}else fr=!1;dr=fr&&(!document.documentMode||9<document.documentMode)}function hr(){or&&(or.detachEvent(`onpropertychange`,gr),sr=or=null)}function gr(e){if(e.propertyName===`value`&&lr(sr)){var t=[];ar(t,sr,e,nn(e)),cn(cr,t)}}function _r(e,t,n){e===`focusin`?(hr(),or=t,sr=n,or.attachEvent(`onpropertychange`,gr)):e===`focusout`&&hr()}function vr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return lr(sr)}function yr(e,t){if(e===`click`)return lr(t)}function br(e,t){if(e===`input`||e===`change`)return lr(t)}function xr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Sr=typeof Object.is==`function`?Object.is:xr;function Cr(e,t){if(Sr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Oe.call(t,i)||!Sr(e[i],t[i]))return!1}return!0}function wr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Tr(e,t){var n=wr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=wr(n)}}function Er(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Er(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Dr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Lt(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Lt(e.document)}return t}function Or(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var kr=un&&`documentMode`in document&&11>=document.documentMode,Ar=null,jr=null,Mr=null,Nr=!1;function Pr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Nr||Ar==null||Ar!==Lt(r)||(r=Ar,`selectionStart`in r&&Or(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Mr&&Cr(Mr,r)||(Mr=r,r=Ed(jr,`onSelect`),0<r.length&&(t=new Sn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Ar)))}function Fr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Ir={animationend:Fr(`Animation`,`AnimationEnd`),animationiteration:Fr(`Animation`,`AnimationIteration`),animationstart:Fr(`Animation`,`AnimationStart`),transitionrun:Fr(`Transition`,`TransitionRun`),transitionstart:Fr(`Transition`,`TransitionStart`),transitioncancel:Fr(`Transition`,`TransitionCancel`),transitionend:Fr(`Transition`,`TransitionEnd`)},Lr={},Rr={};un&&(Rr=document.createElement(`div`).style,`AnimationEvent`in window||(delete Ir.animationend.animation,delete Ir.animationiteration.animation,delete Ir.animationstart.animation),`TransitionEvent`in window||delete Ir.transitionend.transition);function zr(e){if(Lr[e])return Lr[e];if(!Ir[e])return e;var t=Ir[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Rr)return Lr[e]=t[n];return e}var Br=zr(`animationend`),Vr=zr(`animationiteration`),Hr=zr(`animationstart`),Ur=zr(`transitionrun`),Wr=zr(`transitionstart`),Gr=zr(`transitioncancel`),Kr=zr(`transitionend`),qr=new Map,Jr=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Jr.push(`scrollEnd`);function Yr(e,t){qr.set(e,t),Tt(t,[e])}var Xr=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Zr=[],Qr=0,$r=0;function ei(){for(var e=Qr,t=$r=Qr=0;t<e;){var n=Zr[t];Zr[t++]=null;var r=Zr[t];Zr[t++]=null;var i=Zr[t];Zr[t++]=null;var a=Zr[t];if(Zr[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&ii(n,i,a)}}function ti(e,t,n,r){Zr[Qr++]=e,Zr[Qr++]=t,Zr[Qr++]=n,Zr[Qr++]=r,$r|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function ni(e,t,n,r){return ti(e,t,n,r),ai(e)}function ri(e,t){return ti(e,null,null,t),ai(e)}function ii(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-We(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function ai(e){if(50<du)throw du=0,fu=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var oi={};function si(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ci(e,t,n,r){return new si(e,t,n,r)}function li(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ui(e,t){var n=e.alternate;return n===null?(n=ci(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function di(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function fi(e,t,n,r,a,o){var s=0;if(r=e,typeof e==`function`)li(e)&&(s=1);else if(typeof e==`string`)s=Uf(e,n,pe.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(e){case re:return e=ci(31,n,t,a),e.elementType=re,e.lanes=o,e;case v:return pi(n.children,a,o,t);case y:s=8,a|=24;break;case b:return e=ci(12,n,t,a|2),e.elementType=b,e.lanes=o,e;case ee:return e=ci(13,n,t,a),e.elementType=ee,e.lanes=o,e;case w:return e=ci(19,n,t,a),e.elementType=w,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case S:s=10;break a;case x:s=9;break a;case C:s=11;break a;case te:s=14;break a;case ne:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=ci(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function pi(e,t,n,r){return e=ci(7,e,r,t),e.lanes=n,e}function mi(e,t,n){return e=ci(6,e,null,t),e.lanes=n,e}function hi(e){var t=ci(18,null,null,0);return t.stateNode=e,t}function gi(e,t,n){return t=ci(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var _i=new WeakMap;function vi(e,t){if(typeof e==`object`&&e){var n=_i.get(e);return n===void 0?(t={value:e,source:t,stack:De(t)},_i.set(e,t),t):n}return{value:e,source:t,stack:De(t)}}var yi=[],bi=0,xi=null,Si=0,Ci=[],wi=0,Ti=null,Ei=1,Di=``;function Oi(e,t){yi[bi++]=Si,yi[bi++]=xi,xi=e,Si=t}function ki(e,t,n){Ci[wi++]=Ei,Ci[wi++]=Di,Ci[wi++]=Ti,Ti=e;var r=Ei;e=Di;var i=32-We(r)-1;r&=~(1<<i),n+=1;var a=32-We(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Ei=1<<32-We(t)+i|n<<i|r,Di=a+e}else Ei=1<<a|n<<i|r,Di=e}function Ai(e){e.return!==null&&(Oi(e,1),ki(e,1,0))}function ji(e){for(;e===xi;)xi=yi[--bi],yi[bi]=null,Si=yi[--bi],yi[bi]=null;for(;e===Ti;)Ti=Ci[--wi],Ci[wi]=null,Di=Ci[--wi],Ci[wi]=null,Ei=Ci[--wi],Ci[wi]=null}function Mi(e,t){Ci[wi++]=Ei,Ci[wi++]=Di,Ci[wi++]=Ti,Ei=t.id,Di=t.overflow,Ti=e}var Ni=null,z=null,B=!1,Pi=null,Fi=!1,Ii=Error(i(519));function Li(e){throw Ui(vi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),Ii}function Ri(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[dt]=e,t[P]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<_d.length;n++)Q(_d[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),Vt(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),Gt(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||Md(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=en),t=!0):t=!1,t||Li(e,!0)}function zi(e){for(Ni=e.return;Ni;)switch(Ni.tag){case 5:case 31:case 13:Fi=!1;return;case 27:case 3:Fi=!0;return;default:Ni=Ni.return}}function Bi(e){if(e!==Ni)return!1;if(!B)return zi(e),B=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||Ud(e.type,e.memoizedProps)),n=!n),n&&z&&Li(e),zi(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));z=uf(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));z=uf(e)}else t===27?(t=z,Zd(e.type)?(e=lf,lf=null,z=e):z=t):z=Ni?cf(e.stateNode.nextSibling):null;return!0}function Vi(){z=Ni=null,B=!1}function Hi(){var e=Pi;return e!==null&&(Zl===null?Zl=e:Zl.push.apply(Zl,e),Pi=null),e}function Ui(e){Pi===null?Pi=[e]:Pi.push(e)}var Wi=O(null),Gi=null,Ki=null;function qi(e,t,n){k(Wi,t._currentValue),t._currentValue=n}function Ji(e){e._currentValue=Wi.current,fe(Wi)}function Yi(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Xi(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Yi(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Yi(s,n,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Zi(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Sr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===A.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[Qf]:e.push(Qf))}a=a.return}e!==null&&Xi(t,e,n,r),t.flags|=262144}function Qi(e){for(e=e.firstContext;e!==null;){if(!Sr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function $i(e){Gi=e,Ki=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ea(e){return na(Gi,e)}function ta(e,t){return Gi===null&&$i(e),na(e,t)}function na(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Ki===null){if(e===null)throw Error(i(308));Ki=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ki=Ki.next=t;return n}var ra=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},ia=t.unstable_scheduleCallback,aa=t.unstable_NormalPriority,oa={$$typeof:S,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function sa(){return{controller:new ra,data:new Map,refCount:0}}function ca(e){e.refCount--,e.refCount===0&&ia(aa,function(){e.controller.abort()})}var la=null,ua=0,da=0,fa=null;function pa(e,t){if(la===null){var n=la=[];ua=0,da=dd(),fa={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return ua++,t.then(ma,ma),t}function ma(){if(--ua===0&&la!==null){fa!==null&&(fa.status=`fulfilled`);var e=la;la=null,da=0,fa=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function ha(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var ga=E.S;E.S=function(e,t){eu=Ne(),typeof t==`object`&&t&&typeof t.then==`function`&&pa(e,t),ga!==null&&ga(e,t)};var _a=O(null);function va(){var e=_a.current;return e===null?q.pooledCache:e}function ya(e,t){t===null?k(_a,_a.current):k(_a,t.pool)}function ba(){var e=va();return e===null?null:{parent:oa._currentValue,pool:e}}var xa=Error(i(460)),Sa=Error(i(474)),Ca=Error(i(542)),wa={then:function(){}};function Ta(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Ea(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(en,en),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Aa(e),e;default:if(typeof t.status==`string`)t.then(en,en);else{if(e=q,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Aa(e),e}throw Oa=t,xa}}function Da(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Oa=e,xa):e}}var Oa=null;function ka(){if(Oa===null)throw Error(i(459));var e=Oa;return Oa=null,e}function Aa(e){if(e===xa||e===Ca)throw Error(i(483))}var ja=null,Ma=0;function Na(e){var t=Ma;return Ma+=1,ja===null&&(ja=[]),Ea(ja,e,t)}function Pa(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function Fa(e,t){throw t.$$typeof===h?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function Ia(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=ui(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=67108866,n):(r=r.index,r<n?(t.flags|=67108866,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=mi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===v?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===ne&&Da(i)===t.type)?(t=a(t,n.props),Pa(t,n),t.return=e,t):(t=fi(n.type,n.key,n.props,null,e.mode,r),Pa(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=gi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=pi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=mi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case g:return n=fi(t.type,t.key,t.props,null,e.mode,n),Pa(n,t),n.return=e,n;case _:return t=gi(t,e.mode,n),t.return=e,t;case ne:return t=Da(t),f(e,t,n)}if(T(t)||oe(t))return t=pi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,Na(t),n);if(t.$$typeof===S)return f(e,ta(e,t),n);Fa(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case g:return n.key===i?l(e,t,n,r):null;case _:return n.key===i?u(e,t,n,r):null;case ne:return n=Da(n),p(e,t,n,r)}if(T(n)||oe(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,Na(n),r);if(n.$$typeof===S)return p(e,t,ta(e,n),r);Fa(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case g:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case _:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case ne:return r=Da(r),m(e,t,n,r,i)}if(T(r)||oe(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,Na(r),i);if(r.$$typeof===S)return m(e,t,n,ta(t,r),i);Fa(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),B&&Oi(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return B&&Oi(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),B&&Oi(i,h),l}function y(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),B&&Oi(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return B&&Oi(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),B&&Oi(a,g),u}function b(e,r,o,c){if(typeof o==`object`&&o&&o.type===v&&o.key===null&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case g:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===v){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===ne&&Da(l)===r.type){n(e,r.sibling),c=a(r,o.props),Pa(c,o),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}o.type===v?(c=pi(o.props.children,e.mode,c,o.key),c.return=e,e=c):(c=fi(o.type,o.key,o.props,null,e.mode,c),Pa(c,o),c.return=e,e=c)}return s(e);case _:a:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}c=gi(o,e.mode,c),c.return=e,e=c}return s(e);case ne:return o=Da(o),b(e,r,o,c)}if(T(o))return h(e,r,o,c);if(oe(o)){if(l=oe(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),y(e,r,o,c)}if(typeof o.then==`function`)return b(e,r,Na(o),c);if(o.$$typeof===S)return b(e,r,ta(e,o),c);Fa(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=mi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{Ma=0;var i=b(e,t,n,r);return ja=null,i}catch(t){if(t===xa||t===Ca)throw t;var a=ci(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var La=Ia(!0),Ra=Ia(!1),za=!1;function Ba(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Va(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ha(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ua(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,K&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=ai(e),ii(e,null,n),t}return ti(e,r,t,n),ai(e)}function Wa(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,it(e,n)}}function Ga(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Ka=!1;function qa(){if(Ka){var e=fa;if(e!==null)throw e}}function Ja(e,t,n,r){Ka=!1;var i=e.updateQueue;za=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Y&f)===f:(r&f)===f){f!==0&&f===da&&(Ka=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var h=e,g=s;f=t;var _=n;switch(g.tag){case 1:if(h=g.payload,typeof h==`function`){d=h.call(_,d,f);break a}d=h;break a;case 3:h.flags=h.flags&-65537|128;case 0:if(h=g.payload,f=typeof h==`function`?h.call(_,d,f):h,f==null)break a;d=m({},d,f);break a;case 2:za=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Gl|=o,e.lanes=o,e.memoizedState=d}}function Ya(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function Xa(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Ya(n[e],t)}var Za=O(null),Qa=O(0);function $a(e,t){e=Ul,k(Qa,e),k(Za,t),Ul=e|t.baseLanes}function eo(){k(Qa,Ul),k(Za,Za.current)}function to(){Ul=Qa.current,fe(Za),fe(Qa)}var no=O(null),ro=null;function io(e){var t=e.alternate;k(lo,lo.current&1),k(no,e),ro===null&&(t===null||Za.current!==null||t.memoizedState!==null)&&(ro=e)}function ao(e){k(lo,lo.current),k(no,e),ro===null&&(ro=e)}function oo(e){e.tag===22?(k(lo,lo.current),k(no,e),ro===null&&(ro=e)):so(e)}function so(){k(lo,lo.current),k(no,no.current)}function co(e){fe(no),ro===e&&(ro=null),fe(lo)}var lo=O(0);function uo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||af(n)||of(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===`forwards`||t.memoizedProps.revealOrder===`backwards`||t.memoizedProps.revealOrder===`unstable_legacy-backwards`||t.memoizedProps.revealOrder===`together`)){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var fo=0,V=null,H=null,po=null,mo=!1,ho=!1,go=!1,_o=0,vo=0,yo=null,bo=0;function U(){throw Error(i(321))}function xo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Sr(e[n],t[n]))return!1;return!0}function So(e,t,n,r,i,a){return fo=a,V=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,E.H=e===null||e.memoizedState===null?zs:Bs,go=!1,a=n(r,i),go=!1,ho&&(a=wo(t,n,r,i)),Co(e),a}function Co(e){E.H=Rs;var t=H!==null&&H.next!==null;if(fo=0,po=H=V=null,mo=!1,vo=0,yo=null,t)throw Error(i(300));e===null||rc||(e=e.dependencies,e!==null&&Qi(e)&&(rc=!0))}function wo(e,t,n,r){V=e;var a=0;do{if(ho&&(yo=null),vo=0,ho=!1,25<=a)throw Error(i(301));if(a+=1,po=H=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}E.H=Vs,o=t(n,r)}while(ho);return o}function To(){var e=E.H,t=e.useState()[0];return t=typeof t.then==`function`?Mo(t):t,e=e.useState()[0],(H===null?null:H.memoizedState)!==e&&(V.flags|=1024),t}function Eo(){var e=_o!==0;return _o=0,e}function Do(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Oo(e){if(mo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}mo=!1}fo=0,po=H=V=null,ho=!1,vo=_o=0,yo=null}function ko(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return po===null?V.memoizedState=po=e:po=po.next=e,po}function Ao(){if(H===null){var e=V.alternate;e=e===null?null:e.memoizedState}else e=H.next;var t=po===null?V.memoizedState:po.next;if(t!==null)po=t,H=e;else{if(e===null)throw V.alternate===null?Error(i(467)):Error(i(310));H=e,e={memoizedState:H.memoizedState,baseState:H.baseState,baseQueue:H.baseQueue,queue:H.queue,next:null},po===null?V.memoizedState=po=e:po=po.next=e}return po}function jo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Mo(e){var t=vo;return vo+=1,yo===null&&(yo=[]),e=Ea(yo,e,t),t=V,(po===null?t.memoizedState:po.next)===null&&(t=t.alternate,E.H=t===null||t.memoizedState===null?zs:Bs),e}function No(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return Mo(e);if(e.$$typeof===S)return ea(e)}throw Error(i(438,String(e)))}function Po(e){var t=null,n=V.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=V.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??(t={data:[],index:0}),n===null&&(n=jo(),V.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ie;return t.index++,n}function Fo(e,t){return typeof t==`function`?t(e):t}function Io(e){return Lo(Ao(),H,e)}function Lo(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(fo&f)===f:(Y&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===da&&(d=!0);else if((fo&p)===p){u=u.next,p===da&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,V.lanes|=p,Gl|=p;f=u.action,go&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,V.lanes|=f,Gl|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Sr(o,e.memoizedState)&&(rc=!0,d&&(n=fa,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Ro(e){var t=Ao(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Sr(o,t.memoizedState)||(rc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function zo(e,t,n){var r=V,a=Ao(),o=B;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Sr((H||a).memoizedState,n);if(s&&(a.memoizedState=n,rc=!0),a=a.queue,us(Ho.bind(null,r,a,e),[e]),a.getSnapshot!==t||s||po!==null&&po.memoizedState.tag&1){if(r.flags|=2048,as(9,{destroy:void 0},Vo.bind(null,r,a,n,t),null),q===null)throw Error(i(349));o||fo&127||Bo(r,t,n)}return n}function Bo(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=V.updateQueue,t===null?(t=jo(),V.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Vo(e,t,n,r){t.value=n,t.getSnapshot=r,Uo(t)&&Wo(e)}function Ho(e,t,n){return n(function(){Uo(t)&&Wo(e)})}function Uo(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Sr(e,n)}catch{return!0}}function Wo(e){var t=ri(e,2);t!==null&&hu(t,e,2)}function Go(e){var t=ko();if(typeof e==`function`){var n=e;if(e=n(),go){j(!0);try{n()}finally{j(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fo,lastRenderedState:e},t}function Ko(e,t,n,r){return e.baseState=n,Lo(e,H,typeof r==`function`?r:Fo)}function qo(e,t,n,r,a){if(Fs(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};E.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Jo(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Jo(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=E.T,o={};E.T=o;try{var s=n(i,r),c=E.S;c!==null&&c(o,s),Yo(e,t,s)}catch(n){Zo(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),E.T=a}}else try{a=n(i,r),Yo(e,t,a)}catch(n){Zo(e,t,n)}}function Yo(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Xo(e,t,n)},function(n){return Zo(e,t,n)}):Xo(e,t,n)}function Xo(e,t,n){t.status=`fulfilled`,t.value=n,Qo(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Jo(e,n)))}function Zo(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Qo(t),t=t.next;while(t!==r)}e.action=null}function Qo(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function $o(e,t){return t}function es(e,t){if(B){var n=q.formState;if(n!==null){a:{var r=V;if(B){if(z){b:{for(var i=z,a=Fi;i.nodeType!==8;){if(!a){i=null;break b}if(i=cf(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){z=cf(i.nextSibling),r=i.data===`F!`;break a}}Li(r)}r=!1}r&&(t=n[0])}}return n=ko(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$o,lastRenderedState:t},n.queue=r,n=Ms.bind(null,V,r),r.dispatch=n,r=Go(!1),a=Ps.bind(null,V,!1,r.queue),r=ko(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=qo.bind(null,V,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function ts(e){return ns(Ao(),H,e)}function ns(e,t,n){if(t=Lo(e,t,$o)[0],e=Io(Fo)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=Mo(t)}catch(e){throw e===xa?Ca:e}else r=t;t=Ao();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(V.flags|=2048,as(9,{destroy:void 0},rs.bind(null,i,n),null)),[r,a,e]}function rs(e,t){e.action=t}function is(e){var t=Ao(),n=H;if(n!==null)return ns(t,n,e);Ao(),t=t.memoizedState,n=Ao();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function as(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=V.updateQueue,t===null&&(t=jo(),V.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function os(){return Ao().memoizedState}function ss(e,t,n,r){var i=ko();V.flags|=e,i.memoizedState=as(1|t,{destroy:void 0},n,r===void 0?null:r)}function cs(e,t,n,r){var i=Ao();r=r===void 0?null:r;var a=i.memoizedState.inst;H!==null&&r!==null&&xo(r,H.memoizedState.deps)?i.memoizedState=as(t,a,n,r):(V.flags|=e,i.memoizedState=as(1|t,a,n,r))}function ls(e,t){ss(8390656,8,e,t)}function us(e,t){cs(2048,8,e,t)}function ds(e){V.flags|=4;var t=V.updateQueue;if(t===null)t=jo(),V.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function fs(e){var t=Ao().memoizedState;return ds({ref:t,nextImpl:e}),function(){if(K&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function ps(e,t){return cs(4,2,e,t)}function ms(e,t){return cs(4,4,e,t)}function hs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function gs(e,t,n){n=n==null?null:n.concat([e]),cs(4,4,hs.bind(null,t,e),n)}function _s(){}function vs(e,t){var n=Ao();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&xo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function ys(e,t){var n=Ao();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&xo(t,r[1]))return r[0];if(r=e(),go){j(!0);try{e()}finally{j(!1)}}return n.memoizedState=[r,t],r}function bs(e,t,n){return n===void 0||fo&1073741824&&!(Y&261930)?e.memoizedState=t:(e.memoizedState=n,e=mu(),V.lanes|=e,Gl|=e,n)}function xs(e,t,n,r){return Sr(n,t)?n:Za.current===null?!(fo&42)||fo&1073741824&&!(Y&261930)?(rc=!0,e.memoizedState=n):(e=mu(),V.lanes|=e,Gl|=e,t):(e=bs(e,n,r),Sr(e,t)||(rc=!0),e)}function Ss(e,t,n,r,i){var a=D.p;D.p=a!==0&&8>a?a:8;var o=E.T,s={};E.T=s,Ps(e,!1,t,n);try{var c=i(),l=E.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?Ns(e,t,ha(c,r),pu(e)):Ns(e,t,r,pu(e))}catch(n){Ns(e,t,{then:function(){},status:`rejected`,reason:n},pu())}finally{D.p=a,o!==null&&s.types!==null&&(o.types=s.types),E.T=o}}function Cs(){}function ws(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=Ts(e).queue;Ss(e,a,t,le,n===null?Cs:function(){return Es(e),n(r)})}function Ts(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:le,baseState:le,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fo,lastRenderedState:le},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fo,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Es(e){var t=Ts(e);t.next===null&&(t=e.alternate.memoizedState),Ns(e,t.next.queue,{},pu())}function Ds(){return ea(Qf)}function Os(){return Ao().memoizedState}function ks(){return Ao().memoizedState}function As(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=pu();e=Ha(n);var r=Ua(t,e,n);r!==null&&(hu(r,t,n),Wa(r,t,n)),t={cache:sa()},e.payload=t;return}t=t.return}}function js(e,t,n){var r=pu();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Fs(e)?Is(t,n):(n=ni(e,t,n,r),n!==null&&(hu(n,e,r),Ls(n,t,r)))}function Ms(e,t,n){Ns(e,t,n,pu())}function Ns(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Fs(e))Is(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Sr(s,o))return ti(e,t,i,0),q===null&&ei(),!1}catch{}if(n=ni(e,t,i,r),n!==null)return hu(n,e,r),Ls(n,t,r),!0}return!1}function Ps(e,t,n,r){if(r={lane:2,revertLane:dd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Fs(e)){if(t)throw Error(i(479))}else t=ni(e,n,r,2),t!==null&&hu(t,e,2)}function Fs(e){var t=e.alternate;return e===V||t!==null&&t===V}function Is(e,t){ho=mo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Ls(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,it(e,n)}}var Rs={readContext:ea,use:No,useCallback:U,useContext:U,useEffect:U,useImperativeHandle:U,useLayoutEffect:U,useInsertionEffect:U,useMemo:U,useReducer:U,useRef:U,useState:U,useDebugValue:U,useDeferredValue:U,useTransition:U,useSyncExternalStore:U,useId:U,useHostTransitionStatus:U,useFormState:U,useActionState:U,useOptimistic:U,useMemoCache:U,useCacheRefresh:U};Rs.useEffectEvent=U;var zs={readContext:ea,use:No,useCallback:function(e,t){return ko().memoizedState=[e,t===void 0?null:t],e},useContext:ea,useEffect:ls,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),ss(4194308,4,hs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ss(4194308,4,e,t)},useInsertionEffect:function(e,t){ss(4,2,e,t)},useMemo:function(e,t){var n=ko();t=t===void 0?null:t;var r=e();if(go){j(!0);try{e()}finally{j(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=ko();if(n!==void 0){var i=n(t);if(go){j(!0);try{n(t)}finally{j(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=js.bind(null,V,e),[r.memoizedState,e]},useRef:function(e){var t=ko();return e={current:e},t.memoizedState=e},useState:function(e){e=Go(e);var t=e.queue,n=Ms.bind(null,V,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:_s,useDeferredValue:function(e,t){return bs(ko(),e,t)},useTransition:function(){var e=Go(!1);return e=Ss.bind(null,V,e.queue,!0,!1),ko().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=V,a=ko();if(B){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),q===null)throw Error(i(349));Y&127||Bo(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,ls(Ho.bind(null,r,o,e),[e]),r.flags|=2048,as(9,{destroy:void 0},Vo.bind(null,r,o,n,t),null),n},useId:function(){var e=ko(),t=q.identifierPrefix;if(B){var n=Di,r=Ei;n=(r&~(1<<32-We(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=_o++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=bo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Ds,useFormState:es,useActionState:es,useOptimistic:function(e){var t=ko();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Ps.bind(null,V,!0,n),n.dispatch=t,[e,t]},useMemoCache:Po,useCacheRefresh:function(){return ko().memoizedState=As.bind(null,V)},useEffectEvent:function(e){var t=ko(),n={impl:e};return t.memoizedState=n,function(){if(K&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},Bs={readContext:ea,use:No,useCallback:vs,useContext:ea,useEffect:us,useImperativeHandle:gs,useInsertionEffect:ps,useLayoutEffect:ms,useMemo:ys,useReducer:Io,useRef:os,useState:function(){return Io(Fo)},useDebugValue:_s,useDeferredValue:function(e,t){return xs(Ao(),H.memoizedState,e,t)},useTransition:function(){var e=Io(Fo)[0],t=Ao().memoizedState;return[typeof e==`boolean`?e:Mo(e),t]},useSyncExternalStore:zo,useId:Os,useHostTransitionStatus:Ds,useFormState:ts,useActionState:ts,useOptimistic:function(e,t){return Ko(Ao(),H,e,t)},useMemoCache:Po,useCacheRefresh:ks};Bs.useEffectEvent=fs;var Vs={readContext:ea,use:No,useCallback:vs,useContext:ea,useEffect:us,useImperativeHandle:gs,useInsertionEffect:ps,useLayoutEffect:ms,useMemo:ys,useReducer:Ro,useRef:os,useState:function(){return Ro(Fo)},useDebugValue:_s,useDeferredValue:function(e,t){var n=Ao();return H===null?bs(n,e,t):xs(n,H.memoizedState,e,t)},useTransition:function(){var e=Ro(Fo)[0],t=Ao().memoizedState;return[typeof e==`boolean`?e:Mo(e),t]},useSyncExternalStore:zo,useId:Os,useHostTransitionStatus:Ds,useFormState:is,useActionState:is,useOptimistic:function(e,t){var n=Ao();return H===null?(n.baseState=e,[e,n.queue.dispatch]):Ko(n,H,e,t)},useMemoCache:Po,useCacheRefresh:ks};Vs.useEffectEvent=fs;function Hs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:m({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Us={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Ha(r);i.payload=t,n!=null&&(i.callback=n),t=Ua(e,i,r),t!==null&&(hu(t,e,r),Wa(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Ha(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Ua(e,i,r),t!==null&&(hu(t,e,r),Wa(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=pu(),r=Ha(n);r.tag=2,t!=null&&(r.callback=t),t=Ua(e,r,n),t!==null&&(hu(t,e,n),Wa(t,e,n))}};function Ws(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Cr(n,r)||!Cr(i,a):!0}function Gs(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Us.enqueueReplaceState(t,t.state,null)}function Ks(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=m({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function qs(e){Xr(e)}function Js(e){console.error(e)}function Ys(e){Xr(e)}function Xs(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Zs(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Qs(e,t,n){return n=Ha(n),n.tag=3,n.payload={element:null},n.callback=function(){Xs(e,t)},n}function $s(e){return e=Ha(e),e.tag=3,e}function ec(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Zs(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Zs(t,n,r),typeof i!=`function`&&(ru===null?ru=new Set([this]):ru.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function tc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Zi(t,n,a,!0),n=no.current,n!==null){switch(n.tag){case 31:case 13:return ro===null?Du():n.alternate===null&&Wl===0&&(Wl=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===wa?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),Gu(e,r,a)),!1;case 22:return n.flags|=65536,r===wa?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Gu(e,r,a)),!1}throw Error(i(435,n.tag))}return Gu(e,r,a),Du(),!1}if(B)return t=no.current,t===null?(r!==Ii&&(t=Error(i(423),{cause:r}),Ui(vi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=vi(r,n),a=Qs(e.stateNode,r,a),Ga(e,a),Wl!==4&&(Wl=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==Ii&&(e=Error(i(422),{cause:r}),Ui(vi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=vi(o,n),Xl===null?Xl=[o]:Xl.push(o),Wl!==4&&(Wl=2),t===null)return!0;r=vi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Qs(n.stateNode,r,e),Ga(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(ru===null||!ru.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=$s(a),ec(a,e,n,r),Ga(n,a),!1}n=n.return}while(n!==null);return!1}var nc=Error(i(461)),rc=!1;function ic(e,t,n,r){t.child=e===null?Ra(t,null,n,r):La(t,e.child,n,r)}function ac(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return $i(t),r=So(e,t,n,o,a,i),s=Eo(),e!==null&&!rc?(Do(e,t,i),kc(e,t,i)):(B&&s&&Ai(t),t.flags|=1,ic(e,t,r,i),t.child)}function oc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!li(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,sc(e,t,a,r,i)):(e=fi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!Ac(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Cr:n,n(o,r)&&e.ref===t.ref)return kc(e,t,i)}return t.flags|=1,e=ui(a,r),e.ref=t.ref,e.return=t,t.child=e}function sc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Cr(a,r)&&e.ref===t.ref){if(rc=!1,t.pendingProps=r=a,Ac(e,i))e.flags&131072&&(rc=!0);else return t.lanes=e.lanes,kc(e,t,i)}}return hc(e,t,n,r,i)}function cc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return uc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&ya(t,a===null?null:a.cachePool),a===null?eo():$a(t,a),oo(t);else return r=t.lanes=536870912,uc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&ya(t,null),eo(),so(t)):(ya(t,a.cachePool),$a(t,a),so(t),t.memoizedState=null);return ic(e,t,i,n),t.child}function lc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function uc(e,t,n,r,i){var a=va();return a=a===null?null:{parent:oa._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&ya(t,null),eo(),oo(t),e!==null&&Zi(e,t,r,!0),t.childLanes=i,null}function dc(e,t){return t=wc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function fc(e,t,n){return La(t,e.child,null,n),e=dc(t,t.pendingProps),e.flags|=2,co(t),t.memoizedState=null,e}function pc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(B){if(r.mode===`hidden`)return e=dc(t,r),t.lanes=536870912,lc(null,e);if(ao(t),(e=z)?(e=rf(e,Fi),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ti===null?null:{id:Ei,overflow:Di},retryLane:536870912,hydrationErrors:null},n=hi(e),n.return=t,t.child=n,Ni=t,z=null)):e=null,e===null)throw Li(t);return t.lanes=536870912,null}return dc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(ao(t),a){if(t.flags&256)t.flags&=-257,t=fc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(rc||Zi(e,t,n,!1),a=(n&e.childLanes)!==0,rc||a){if(r=q,r!==null&&(s=at(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,ri(e,s),hu(r,e,s),nc;Du(),t=fc(e,t,n)}else e=o.treeContext,z=cf(s.nextSibling),Ni=t,B=!0,Pi=null,Fi=!1,e!==null&&Mi(t,e),t=dc(t,r),t.flags|=4096;return t}return e=ui(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function mc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function hc(e,t,n,r,i){return $i(t),n=So(e,t,n,r,void 0,i),r=Eo(),e!==null&&!rc?(Do(e,t,i),kc(e,t,i)):(B&&r&&Ai(t),t.flags|=1,ic(e,t,n,i),t.child)}function gc(e,t,n,r,i,a){return $i(t),t.updateQueue=null,n=wo(t,r,n,i),Co(e),r=Eo(),e!==null&&!rc?(Do(e,t,a),kc(e,t,a)):(B&&r&&Ai(t),t.flags|=1,ic(e,t,n,a),t.child)}function _c(e,t,n,r,i){if($i(t),t.stateNode===null){var a=oi,o=n.contextType;typeof o==`object`&&o&&(a=ea(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Us,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Ba(t),o=n.contextType,a.context=typeof o==`object`&&o?ea(o):oi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Hs(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Us.enqueueReplaceState(a,a.state,null),Ja(t,r,a,i),qa(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Ks(n,s);a.props=c;var l=a.context,u=n.contextType;o=oi,typeof u==`object`&&u&&(o=ea(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Gs(t,a,r,o),za=!1;var f=t.memoizedState;a.state=f,Ja(t,r,a,i),qa(),l=t.memoizedState,s||f!==l||za?(typeof d==`function`&&(Hs(t,n,d,r),l=t.memoizedState),(c=za||Ws(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,Va(e,t),o=t.memoizedProps,u=Ks(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=oi,typeof l==`object`&&l&&(c=ea(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Gs(t,a,r,c),za=!1,f=t.memoizedState,a.state=f,Ja(t,r,a,i),qa();var p=t.memoizedState;o!==d||f!==p||za||e!==null&&e.dependencies!==null&&Qi(e.dependencies)?(typeof s==`function`&&(Hs(t,n,s,r),p=t.memoizedState),(u=za||Ws(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Qi(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,mc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=La(t,e.child,null,i),t.child=La(t,null,n,i)):ic(e,t,n,i),t.memoizedState=a.state,e=t.child):e=kc(e,t,i),e}function vc(e,t,n,r){return Vi(),t.flags|=256,ic(e,t,n,r),t.child}var yc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function bc(e){return{baseLanes:e,cachePool:ba()}}function xc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Jl),e}function Sc(e,t,n){var r=t.pendingProps,a=!1,o=!!(t.flags&128),s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:!!(lo.current&2)),s&&(a=!0,t.flags&=-129),s=!!(t.flags&32),t.flags&=-33,e===null){if(B){if(a?io(t):so(t),(e=z)?(e=rf(e,Fi),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ti===null?null:{id:Ei,overflow:Di},retryLane:536870912,hydrationErrors:null},n=hi(e),n.return=t,t.child=n,Ni=t,z=null)):e=null,e===null)throw Li(t);return of(e)?t.lanes=32:t.lanes=536870912,null}var c=r.children;return r=r.fallback,a?(so(t),a=t.mode,c=wc({mode:`hidden`,children:c},a),r=pi(r,a,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,r=t.child,r.memoizedState=bc(n),r.childLanes=xc(e,s,n),t.memoizedState=yc,lc(null,r)):(io(t),Cc(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(o)t.flags&256?(io(t),t.flags&=-257,t=Tc(e,t,n)):t.memoizedState===null?(so(t),c=r.fallback,a=t.mode,r=wc({mode:`visible`,children:r.children},a),c=pi(c,a,n,null),c.flags|=2,r.return=t,c.return=t,r.sibling=c,t.child=r,La(t,e.child,null,n),r=t.child,r.memoizedState=bc(n),r.childLanes=xc(e,s,n),t.memoizedState=yc,t=lc(null,r)):(so(t),t.child=e.child,t.flags|=128,t=null);else if(io(t),of(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var u=s.dgst;s=u,r=Error(i(419)),r.stack=``,r.digest=s,Ui({value:r,source:null,stack:null}),t=Tc(e,t,n)}else if(rc||Zi(e,t,n,!1),s=(n&e.childLanes)!==0,rc||s){if(s=q,s!==null&&(r=at(s,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,ri(e,r),hu(s,e,r),nc;af(c)||Du(),t=Tc(e,t,n)}else af(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,z=cf(c.nextSibling),Ni=t,B=!0,Pi=null,Fi=!1,e!==null&&Mi(t,e),t=Cc(t,r.children),t.flags|=4096);return t}return a?(so(t),c=r.fallback,a=t.mode,l=e.child,u=l.sibling,r=ui(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(c=pi(c,a,n,null),c.flags|=2):c=ui(u,c),c.return=t,r.return=t,r.sibling=c,t.child=r,lc(null,r),r=t.child,c=e.child.memoizedState,c===null?c=bc(n):(a=c.cachePool,a===null?a=ba():(l=oa._currentValue,a=a.parent===l?a:{parent:l,pool:l}),c={baseLanes:c.baseLanes|n,cachePool:a}),r.memoizedState=c,r.childLanes=xc(e,s,n),t.memoizedState=yc,lc(e.child,r)):(io(t),n=e.child,e=n.sibling,n=ui(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function Cc(e,t){return t=wc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function wc(e,t){return e=ci(22,e,null,t),e.lanes=0,e}function Tc(e,t,n){return La(t,e.child,null,n),e=Cc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Ec(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Yi(e.return,t,n)}function Dc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function Oc(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=lo.current,s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,k(lo,o),ic(e,t,r,n),r=B?Si:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ec(e,n,t);else if(e.tag===19)Ec(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&uo(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Dc(t,!1,i,n,a,r);break;case`backwards`:case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&uo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Dc(t,!0,n,null,a,r);break;case`together`:Dc(t,!1,null,null,void 0,r);break;default:t.memoizedState=null}return t.child}function kc(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Gl|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Zi(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=ui(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ui(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Ac(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Qi(e)))}function jc(e,t,n){switch(t.tag){case 3:_e(t,t.stateNode.containerInfo),qi(t,oa,e.memoizedState.cache),Vi();break;case 27:case 5:ye(t);break;case 4:_e(t,t.stateNode.containerInfo);break;case 10:qi(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,ao(t),null;break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(io(t),e=kc(e,t,n),e===null?null:e.sibling):Sc(e,t,n):(io(t),t.flags|=128,null);io(t);break;case 19:var i=!!(e.flags&128);if(r=(n&t.childLanes)!==0,r||(Zi(e,t,n,!1),r=(n&t.childLanes)!==0),i){if(r)return Oc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),k(lo,lo.current),r)break;return null;case 22:return t.lanes=0,cc(e,t,n,t.pendingProps);case 24:qi(t,oa,e.memoizedState.cache)}return kc(e,t,n)}function Mc(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)rc=!0;else{if(!Ac(e,n)&&!(t.flags&128))return rc=!1,jc(e,t,n);rc=!!(e.flags&131072)}}else rc=!1,B&&t.flags&1048576&&ki(t,Si,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=Da(t.elementType),t.type=e,typeof e==`function`)li(e)?(r=Ks(e,r),t.tag=1,t=_c(null,t,e,r,n)):(t.tag=0,t=hc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===C){t.tag=11,t=ac(null,t,e,r,n);break a}if(a===te){t.tag=14,t=oc(null,t,e,r,n);break a}}throw t=ce(e)||e,Error(i(306,t,``))}}return t;case 0:return hc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Ks(r,t.pendingProps),_c(e,t,r,a,n);case 3:a:{if(_e(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,Va(e,t),Ja(t,r,null,n);var s=t.memoizedState;if(r=s.cache,qi(t,oa,r),r!==o.cache&&Xi(t,[oa],n,!0),qa(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=vc(e,t,r,n);break a}if(r!==a){a=vi(Error(i(424)),t),Ui(a),t=vc(e,t,r,n);break a}switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(z=cf(e.firstChild),Ni=t,B=!0,Pi=null,Fi=!0,n=Ra(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Vi(),r===a){t=kc(e,t,n);break a}ic(e,t,r,n)}t=t.child}return t;case 26:return mc(e,t),e===null?(n=kf(t.type,null,t.pendingProps,null))?t.memoizedState=n:B||(n=t.type,e=t.pendingProps,r=Bd(ge.current).createElement(n),r[dt]=t,r[P]=e,Pd(r,n,e),St(r),t.stateNode=r):t.memoizedState=kf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ye(t),e===null&&B&&(r=t.stateNode=ff(t.type,t.pendingProps,ge.current),Ni=t,Fi=!0,a=z,Zd(t.type)?(lf=a,z=cf(r.firstChild)):z=a),ic(e,t,t.pendingProps.children,n),mc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&B&&((a=r=z)&&(r=tf(r,t.type,t.pendingProps,Fi),r===null?a=!1:(t.stateNode=r,Ni=t,z=cf(r.firstChild),Fi=!1,a=!0)),a||Li(t)),ye(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,Ud(a,o)?r=null:s!==null&&Ud(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=So(e,t,To,null,null,n),Qf._currentValue=a),mc(e,t),ic(e,t,r,n),t.child;case 6:return e===null&&B&&((e=n=z)&&(n=nf(n,t.pendingProps,Fi),n===null?e=!1:(t.stateNode=n,Ni=t,z=null,e=!0)),e||Li(t)),null;case 13:return Sc(e,t,n);case 4:return _e(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=La(t,null,r,n):ic(e,t,r,n),t.child;case 11:return ac(e,t,t.type,t.pendingProps,n);case 7:return ic(e,t,t.pendingProps,n),t.child;case 8:return ic(e,t,t.pendingProps.children,n),t.child;case 12:return ic(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,qi(t,t.type,r.value),ic(e,t,r.children,n),t.child;case 9:return a=t.type._context,r=t.pendingProps.children,$i(t),a=ea(a),r=r(a),t.flags|=1,ic(e,t,r,n),t.child;case 14:return oc(e,t,t.type,t.pendingProps,n);case 15:return sc(e,t,t.type,t.pendingProps,n);case 19:return Oc(e,t,n);case 31:return pc(e,t,n);case 22:return cc(e,t,n,t.pendingProps);case 24:return $i(t),r=ea(oa),e===null?(a=va(),a===null&&(a=q,o=sa(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},Ba(t),qi(t,oa,a)):((e.lanes&n)!==0&&(Va(e,t),Ja(t,null,null,n),qa()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,qi(t,oa,r),r!==a.cache&&Xi(t,[oa],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),qi(t,oa,r))),ic(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function Nc(e){e.flags|=4}function Pc(e,t,n,r,i){if((t=!!(e.mode&32))&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(wu())e.flags|=8192;else throw Oa=wa,Sa}}else e.flags&=-16777217}function Fc(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Wf(t)){if(wu())e.flags|=8192;else throw Oa=wa,Sa}}function Ic(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:$e(),e.lanes|=t,Yl|=t)}function Lc(e,t){if(!B)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function W(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Rc(e,t,n){var r=t.pendingProps;switch(ji(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return W(t),null;case 1:return W(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Ji(oa),ve(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Bi(t)?Nc(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Hi())),W(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(Nc(t),o===null?(W(t),Pc(t,a,null,r,n)):(W(t),Fc(t,o))):o?o===e.memoizedState?(W(t),t.flags&=-16777217):(Nc(t),W(t),Fc(t,o)):(e=e.memoizedProps,e!==r&&Nc(t),W(t),Pc(t,a,e,r,n)),null;case 27:if(be(t),n=ge.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Nc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return W(t),null}e=pe.current,Bi(t)?Ri(t,e):(e=ff(a,r,n),t.stateNode=e,Nc(t))}return W(t),null;case 5:if(be(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Nc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return W(t),null}if(o=pe.current,Bi(t))Ri(t,o);else{var s=Bd(ge.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[dt]=t,o[P]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(Pd(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&Nc(t)}}return W(t),Pc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&Nc(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=ge.current,Bi(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=Ni,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[dt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||Md(e.nodeValue,n)),e||Li(t,!0)}else e=Bd(e).createTextNode(r),e[dt]=t,t.stateNode=e}return W(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=Bi(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[dt]=t}else Vi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;W(t),e=!1}else n=Hi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(co(t),t):(co(t),null);if(t.flags&128)throw Error(i(558))}return W(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Bi(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[dt]=t}else Vi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;W(t),a=!1}else a=Hi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(co(t),t):(co(t),null)}return co(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Ic(t,t.updateQueue),W(t),null);case 4:return ve(),e===null&&Sd(t.stateNode.containerInfo),W(t),null;case 10:return Ji(t.type),W(t),null;case 19:if(fe(lo),r=t.memoizedState,r===null)return W(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)Lc(r,!1);else{if(Wl!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=uo(e),o!==null){for(t.flags|=128,Lc(r,!1),e=o.updateQueue,t.updateQueue=e,Ic(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)di(n,e),n=n.sibling;return k(lo,lo.current&1|2),B&&Oi(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ne()>tu&&(t.flags|=128,a=!0,Lc(r,!1),t.lanes=4194304)}}else{if(!a){if(e=uo(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Ic(t,e),Lc(r,!0),r.tail===null&&r.tailMode===`hidden`&&!o.alternate&&!B)return W(t),null}else 2*Ne()-r.renderingStartTime>tu&&n!==536870912&&(t.flags|=128,a=!0,Lc(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}return r.tail===null?(W(t),null):(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ne(),e.sibling=null,n=lo.current,k(lo,a?n&1|2:n&1),B&&Oi(t,r.treeForkCount),e);case 22:case 23:return co(t),to(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(W(t),t.subtreeFlags&6&&(t.flags|=8192)):W(t),n=t.updateQueue,n!==null&&Ic(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&fe(_a),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ji(oa),W(t),null;case 25:return null;case 30:return null}throw Error(i(156,t.tag))}function zc(e,t){switch(ji(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ji(oa),ve(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return be(t),null;case 31:if(t.memoizedState!==null){if(co(t),t.alternate===null)throw Error(i(340));Vi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(co(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));Vi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return fe(lo),null;case 4:return ve(),null;case 10:return Ji(t.type),null;case 22:case 23:return co(t),to(),e!==null&&fe(_a),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ji(oa),null;case 25:return null;default:return null}}function Bc(e,t){switch(ji(t),t.tag){case 3:Ji(oa),ve();break;case 26:case 27:case 5:be(t);break;case 4:ve();break;case 31:t.memoizedState!==null&&co(t);break;case 13:co(t);break;case 19:fe(lo);break;case 10:Ji(t.type);break;case 22:case 23:co(t),to(),e!==null&&fe(_a);break;case 24:Ji(oa)}}function Vc(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Hc(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Uc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Xa(t,n)}catch(t){Z(e,e.return,t)}}}function Wc(e,t,n){n.props=Ks(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Gc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Kc(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function qc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Jc(e,t,n){try{var r=e.stateNode;Fd(r,e.type,n,t),r[P]=t}catch(t){Z(e,e.return,t)}}function Yc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zd(e.type)||e.tag===4}function Xc(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Yc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zd(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Zc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=en));else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Zc(e,t,n),e=e.sibling;e!==null;)Zc(e,t,n),e=e.sibling}function Qc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(Qc(e,t,n),e=e.sibling;e!==null;)Qc(e,t,n),e=e.sibling}function $c(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Pd(t,r,n),t[dt]=e,t[P]=n}catch(t){Z(e,e.return,t)}}var el=!1,tl=!1,nl=!1,rl=typeof WeakSet==`function`?WeakSet:Set,il=null;function al(e,t){if(e=e.containerInfo,Rd=sp,e=Dr(e),Or(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||a!==0&&f.nodeType!==3||(c=s+a),f!==o||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===a&&(c=s),p===o&&++d===r&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(zd={focusedElem:e,selectionRange:n},sp=!1,il=t;il!==null;)if(t=il,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,il=e;else for(;il!==null;){switch(t=il,o=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e===null?null:e.events,e!==null))for(n=0;n<e.length;n++)a=e[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&o!==null){e=void 0,n=t,a=o.memoizedProps,o=o.memoizedState,r=n.stateNode;try{var h=Ks(n.type,a);e=r.getSnapshotBeforeUpdate(h,o),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){Z(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ef(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:ef(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(i(163))}if(e=t.sibling,e!==null){e.return=t.return,il=e;break}il=t.return}}function ol(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:bl(e,n),r&4&&Vc(5,n);break;case 1:if(bl(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Ks(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Uc(n),r&512&&Gc(n,n.return);break;case 3:if(bl(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Xa(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&$c(n);case 26:case 5:bl(e,n),t===null&&r&4&&qc(n),r&512&&Gc(n,n.return);break;case 12:bl(e,n);break;case 31:bl(e,n),r&4&&dl(e,n);break;case 13:bl(e,n),r&4&&fl(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Ju.bind(null,n),sf(e,n))));break;case 22:if(r=n.memoizedState!==null||el,!r){t=t!==null&&t.memoizedState!==null||tl,i=el;var a=tl;el=r,(tl=t)&&!a?Sl(e,n,!!(n.subtreeFlags&8772)):bl(e,n),el=i,tl=a}break;case 30:break;default:bl(e,n)}}function sl(e){var t=e.alternate;t!==null&&(e.alternate=null,sl(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&_t(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var G=null,cl=!1;function ll(e,t,n){for(n=n.child;n!==null;)ul(e,t,n),n=n.sibling}function ul(e,t,n){if(Ue&&typeof Ue.onCommitFiberUnmount==`function`)try{Ue.onCommitFiberUnmount(He,n)}catch{}switch(n.tag){case 26:tl||Kc(n,t),ll(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:tl||Kc(n,t);var r=G,i=cl;Zd(n.type)&&(G=n.stateNode,cl=!1),ll(e,t,n),pf(n.stateNode),G=r,cl=i;break;case 5:tl||Kc(n,t);case 6:if(r=G,i=cl,G=null,ll(e,t,n),G=r,cl=i,G!==null){if(cl)try{(G.nodeType===9?G.body:G.nodeName===`HTML`?G.ownerDocument.body:G).removeChild(n.stateNode)}catch(e){Z(n,t,e)}else try{G.removeChild(n.stateNode)}catch(e){Z(n,t,e)}}break;case 18:G!==null&&(cl?(e=G,Qd(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Np(e)):Qd(G,n.stateNode));break;case 4:r=G,i=cl,G=n.stateNode.containerInfo,cl=!0,ll(e,t,n),G=r,cl=i;break;case 0:case 11:case 14:case 15:Hc(2,n,t),tl||Hc(4,n,t),ll(e,t,n);break;case 1:tl||(Kc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Wc(n,t,r)),ll(e,t,n);break;case 21:ll(e,t,n);break;case 22:tl=(r=tl)||n.memoizedState!==null,ll(e,t,n),tl=r;break;default:ll(e,t,n)}}function dl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Np(e)}catch(e){Z(t,t.return,e)}}}function fl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Np(e)}catch(e){Z(t,t.return,e)}}function pl(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new rl),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new rl),t;default:throw Error(i(435,e.tag))}}function ml(e,t){var n=pl(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=Yu.bind(null,e,t);t.then(r,r)}})}function hl(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r],o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 27:if(Zd(c.type)){G=c.stateNode,cl=!1;break a}break;case 5:G=c.stateNode,cl=!1;break a;case 3:case 4:G=c.stateNode.containerInfo,cl=!0;break a}c=c.return}if(G===null)throw Error(i(160));ul(o,s,a),G=null,cl=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)_l(t,e),t=t.sibling}var gl=null;function _l(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:hl(t,e),vl(e),r&4&&(Hc(3,e,e.return),Vc(3,e),Hc(5,e,e.return));break;case 1:hl(t,e),vl(e),r&512&&(tl||n===null||Kc(n,n.return)),r&64&&el&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var a=gl;if(hl(t,e),vl(e),r&512&&(tl||n===null||Kc(n,n.return)),r&4){var o=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null){if(r===null){if(e.stateNode===null){a:{r=e.type,n=e.memoizedProps,a=a.ownerDocument||a;b:switch(r){case`title`:o=a.getElementsByTagName(`title`)[0],(!o||o[gt]||o[dt]||o.namespaceURI===`http://www.w3.org/2000/svg`||o.hasAttribute(`itemprop`))&&(o=a.createElement(r),a.head.insertBefore(o,a.querySelector(`head > title`))),Pd(o,r,n),o[dt]=e,St(o),r=o;break a;case`link`:var s=Vf(`link`,`href`,a).get(r+(n.href||``));if(s){for(var c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&o.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&o.getAttribute(`title`)===(n.title==null?null:n.title)&&o.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;case`meta`:if(s=Vf(`meta`,`content`,a).get(r+(n.content||``))){for(c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`content`)===(n.content==null?null:``+n.content)&&o.getAttribute(`name`)===(n.name==null?null:n.name)&&o.getAttribute(`property`)===(n.property==null?null:n.property)&&o.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;default:throw Error(i(468,r))}o[dt]=e,St(o),r=o}e.stateNode=r}else Hf(a,e.type,e.stateNode)}else e.stateNode=If(a,r,e.memoizedProps)}else o===r?r===null&&e.stateNode!==null&&Jc(e,e.memoizedProps,n.memoizedProps):(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,r===null?Hf(a,e.type,e.stateNode):If(a,r,e.memoizedProps))}break;case 27:hl(t,e),vl(e),r&512&&(tl||n===null||Kc(n,n.return)),n!==null&&r&4&&Jc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(hl(t,e),vl(e),r&512&&(tl||n===null||Kc(n,n.return)),e.flags&32){a=e.stateNode;try{Kt(a,``)}catch(t){Z(e,e.return,t)}}r&4&&e.stateNode!=null&&(a=e.memoizedProps,Jc(e,a,n===null?a:n.memoizedProps)),r&1024&&(nl=!0);break;case 6:if(hl(t,e),vl(e),r&4){if(e.stateNode===null)throw Error(i(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){Z(e,e.return,t)}}break;case 3:if(Bf=null,a=gl,gl=gf(t.containerInfo),hl(t,e),gl=a,vl(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Np(t.containerInfo)}catch(t){Z(e,e.return,t)}nl&&(nl=!1,yl(e));break;case 4:r=gl,gl=gf(e.stateNode.containerInfo),hl(t,e),vl(e),gl=r;break;case 12:hl(t,e),vl(e);break;case 31:hl(t,e),vl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,ml(e,r)));break;case 13:hl(t,e),vl(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&($l=Ne()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,ml(e,r)));break;case 22:a=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=el,d=tl;if(el=u||a,tl=d||l,hl(t,e),tl=d,el=u,vl(e),r&8192)a:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(n===null||l||el||tl||xl(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(o=l.stateNode,a)s=o.style,typeof s.setProperty==`function`?s.setProperty(`display`,`none`,`important`):s.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){Z(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=a?``:l.memoizedProps}catch(e){Z(l,l.return,e)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;a?$d(m,!0):$d(l.stateNode,!1)}catch(e){Z(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,ml(e,n))));break;case 19:hl(t,e),vl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,ml(e,r)));break;case 30:break;case 21:break;default:hl(t,e),vl(e)}}function vl(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Yc(r)){n=r;break}r=r.return}if(n==null)throw Error(i(160));switch(n.tag){case 27:var a=n.stateNode;Qc(e,Xc(e),a);break;case 5:var o=n.stateNode;n.flags&32&&(Kt(o,``),n.flags&=-33),Qc(e,Xc(e),o);break;case 3:case 4:var s=n.stateNode.containerInfo;Zc(e,Xc(e),s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function yl(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;yl(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function bl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)ol(e,t.alternate,t),t=t.sibling}function xl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Hc(4,t,t.return),xl(t);break;case 1:Kc(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&Wc(t,t.return,n),xl(t);break;case 27:pf(t.stateNode);case 26:case 5:Kc(t,t.return),xl(t);break;case 22:t.memoizedState===null&&xl(t);break;case 30:xl(t);break;default:xl(t)}e=e.sibling}}function Sl(e,t,n){for(n=n&&!!(t.subtreeFlags&8772),t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:Sl(i,a,n),Vc(4,a);break;case 1:if(Sl(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)Ya(c[i],s)}catch(e){Z(r,r.return,e)}}n&&o&64&&Uc(a),Gc(a,a.return);break;case 27:$c(a);case 26:case 5:Sl(i,a,n),n&&r===null&&o&4&&qc(a),Gc(a,a.return);break;case 12:Sl(i,a,n);break;case 31:Sl(i,a,n),n&&o&4&&dl(i,a);break;case 13:Sl(i,a,n),n&&o&4&&fl(i,a);break;case 22:a.memoizedState===null&&Sl(i,a,n),Gc(a,a.return);break;case 30:break;default:Sl(i,a,n)}t=t.sibling}}function Cl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&ca(n))}function wl(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ca(e))}function Tl(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)El(e,t,n,r),t=t.sibling}function El(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:Tl(e,t,n,r),i&2048&&Vc(9,t);break;case 1:Tl(e,t,n,r);break;case 3:Tl(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ca(e)));break;case 12:if(i&2048){Tl(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Tl(e,t,n,r);break;case 31:Tl(e,t,n,r);break;case 13:Tl(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?Tl(e,t,n,r):(a._visibility|=2,Dl(e,t,n,r,!!(t.subtreeFlags&10256)||!1)):a._visibility&2?Tl(e,t,n,r):Ol(e,t),i&2048&&Cl(o,t);break;case 24:Tl(e,t,n,r),i&2048&&wl(t.alternate,t);break;default:Tl(e,t,n,r)}}function Dl(e,t,n,r,i){for(i=i&&(!!(t.subtreeFlags&10256)||!1),t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Dl(a,o,s,c,i),Vc(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Dl(a,o,s,c,i)):u._visibility&2?Dl(a,o,s,c,i):Ol(a,o),i&&l&2048&&Cl(o.alternate,o);break;case 24:Dl(a,o,s,c,i),i&&l&2048&&wl(o.alternate,o);break;default:Dl(a,o,s,c,i)}t=t.sibling}}function Ol(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Ol(n,r),i&2048&&Cl(r.alternate,r);break;case 24:Ol(n,r),i&2048&&wl(r.alternate,r);break;default:Ol(n,r)}t=t.sibling}}var kl=8192;function Al(e,t,n){if(e.subtreeFlags&kl)for(e=e.child;e!==null;)jl(e,t,n),e=e.sibling}function jl(e,t,n){switch(e.tag){case 26:Al(e,t,n),e.flags&kl&&e.memoizedState!==null&&Gf(n,gl,e.memoizedState,e.memoizedProps);break;case 5:Al(e,t,n);break;case 3:case 4:var r=gl;gl=gf(e.stateNode.containerInfo),Al(e,t,n),gl=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=kl,kl=16777216,Al(e,t,n),kl=r):Al(e,t,n));break;default:Al(e,t,n)}}function Ml(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Nl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];il=r,Il(r,e)}Ml(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Pl(e),e=e.sibling}function Pl(e){switch(e.tag){case 0:case 11:case 15:Nl(e),e.flags&2048&&Hc(9,e,e.return);break;case 3:Nl(e);break;case 12:Nl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Fl(e)):Nl(e);break;default:Nl(e)}}function Fl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];il=r,Il(r,e)}Ml(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Hc(8,t,t.return),Fl(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Fl(t));break;default:Fl(t)}e=e.sibling}}function Il(e,t){for(;il!==null;){var n=il;switch(n.tag){case 0:case 11:case 15:Hc(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ca(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,il=r;else a:for(n=e;il!==null;){r=il;var i=r.sibling,a=r.return;if(sl(r),r===n){il=null;break a}if(i!==null){i.return=a,il=i;break a}il=a}}}var Ll={getCacheForType:function(e){var t=ea(oa),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ea(oa).controller.signal}},Rl=typeof WeakMap==`function`?WeakMap:Map,K=0,q=null,J=null,Y=0,X=0,zl=null,Bl=!1,Vl=!1,Hl=!1,Ul=0,Wl=0,Gl=0,Kl=0,ql=0,Jl=0,Yl=0,Xl=null,Zl=null,Ql=!1,$l=0,eu=0,tu=1/0,nu=null,ru=null,iu=0,au=null,ou=null,su=0,cu=0,lu=null,uu=null,du=0,fu=null;function pu(){return K&2&&Y!==0?Y&-Y:E.T===null?ct():dd()}function mu(){if(Jl===0){if(!(Y&536870912)||B){var e=Ye;Ye<<=1,!(Ye&3932160)&&(Ye=262144),Jl=e}else Jl=536870912}return e=no.current,e!==null&&(e.flags|=32),Jl}function hu(e,t,n){(e===q&&(X===2||X===9)||e.cancelPendingCommit!==null)&&(Su(e,0),yu(e,Y,Jl,!1)),tt(e,n),(!(K&2)||e!==q)&&(e===q&&(!(K&2)&&(Kl|=n),Wl===4&&yu(e,Y,Jl,!1)),rd(e))}function gu(e,t,n){if(K&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||N(e,t),a=r?Au(e,t):Ou(e,t,!0),o=r;do{if(a===0){Vl&&!r&&yu(e,t,0,!1);break}if(n=e.current.alternate,o&&!vu(n)){a=Ou(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=Xl;var l=c.current.memoizedState.isDehydrated;if(l&&(Su(c,s).flags|=256),s=Ou(c,s,!1),s!==2){if(Hl&&!l){c.errorRecoveryDisabledLanes|=o,Kl|=o,a=4;break a}o=Zl,Zl=a,o!==null&&(Zl===null?Zl=o:Zl.push.apply(Zl,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Su(e,0),yu(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t)break;case 6:yu(r,t,Jl,!Bl);break a;case 2:Zl=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=$l+300-Ne(),10<a)){if(yu(r,t,Jl,!Bl),M(r,0,!0)!==0)break a;su=t,r.timeoutHandle=Kd(_u.bind(null,r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Bl,o,`Throttled`,-0,0),a);break a}_u(r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Bl,o,null,-0,0)}break}while(1);rd(e)}function _u(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)==16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:en},jl(t,a,d);var m=(a&62914560)===a?$l-Ne():(a&4194048)===a?eu-Ne():0;if(m=qf(d,m),m!==null){su=a,e.cancelPendingCommit=m(Lu.bind(null,e,t,a,n,r,i,o,s,c,u,d,null,f,p)),yu(e,a,o,!l);return}}Lu(e,t,a,n,r,i,o,s,c)}function vu(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Sr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function yu(e,t,n,r){t&=~ql,t&=~Kl,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-We(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&rt(e,n,t)}function bu(){return K&6?!0:(id(0,!1),!1)}function xu(){if(J!==null){if(X===0)var e=J.return;else e=J,Ki=Gi=null,Oo(e),ja=null,Ma=0,e=J;for(;e!==null;)Bc(e.alternate,e),e=e.return;J=null}}function Su(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,qd(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),su=0,xu(),q=e,J=n=ui(e.current,null),Y=t,X=0,zl=null,Bl=!1,Vl=N(e,t),Hl=!1,Yl=Jl=ql=Kl=Gl=Wl=0,Zl=Xl=null,Ql=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-We(r),a=1<<i;t|=e[i],r&=~a}return Ul=t,ei(),n}function Cu(e,t){V=null,E.H=Rs,t===xa||t===Ca?(t=ka(),X=3):t===Sa?(t=ka(),X=4):X=t===nc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,zl=t,J===null&&(Wl=1,Xs(e,vi(t,e.current)))}function wu(){var e=no.current;return e===null?!0:(Y&4194048)===Y?ro===null:(Y&62914560)===Y||Y&536870912?e===ro:!1}function Tu(){var e=E.H;return E.H=Rs,e===null?Rs:e}function Eu(){var e=E.A;return E.A=Ll,e}function Du(){Wl=4,Bl||(Y&4194048)!==Y&&no.current!==null||(Vl=!0),!(Gl&134217727)&&!(Kl&134217727)||q===null||yu(q,Y,Jl,!1)}function Ou(e,t,n){var r=K;K|=2;var i=Tu(),a=Eu();(q!==e||Y!==t)&&(nu=null,Su(e,t)),t=!1;var o=Wl;a:do try{if(X!==0&&J!==null){var s=J,c=zl;switch(X){case 8:xu(),o=6;break a;case 3:case 2:case 9:case 6:no.current===null&&(t=!0);var l=X;if(X=0,zl=null,Pu(e,s,c,l),n&&Vl){o=0;break a}break;default:l=X,X=0,zl=null,Pu(e,s,c,l)}}ku(),o=Wl;break}catch(t){Cu(e,t)}while(1);return t&&e.shellSuspendCounter++,Ki=Gi=null,K=r,E.H=i,E.A=a,J===null&&(q=null,Y=0,ei()),o}function ku(){for(;J!==null;)Mu(J)}function Au(e,t){var n=K;K|=2;var r=Tu(),a=Eu();q!==e||Y!==t?(nu=null,tu=Ne()+500,Su(e,t)):Vl=N(e,t);a:do try{if(X!==0&&J!==null){t=J;var o=zl;b:switch(X){case 1:X=0,zl=null,Pu(e,t,o,1);break;case 2:case 9:if(Ta(o)){X=0,zl=null,Nu(t);break}t=function(){X!==2&&X!==9||q!==e||(X=7),rd(e)},o.then(t,t);break a;case 3:X=7;break a;case 4:X=5;break a;case 7:Ta(o)?(X=0,zl=null,Nu(t)):(X=0,zl=null,Pu(e,t,o,7));break;case 5:var s=null;switch(J.tag){case 26:s=J.memoizedState;case 5:case 27:var c=J;if(s?Wf(s):c.stateNode.complete){X=0,zl=null;var l=c.sibling;if(l!==null)J=l;else{var u=c.return;u===null?J=null:(J=u,Fu(u))}break b}}X=0,zl=null,Pu(e,t,o,5);break;case 6:X=0,zl=null,Pu(e,t,o,6);break;case 8:xu(),Wl=6;break a;default:throw Error(i(462))}}ju();break}catch(t){Cu(e,t)}while(1);return Ki=Gi=null,E.H=r,E.A=a,K=n,J===null?(q=null,Y=0,ei(),Wl):0}function ju(){for(;J!==null&&!je();)Mu(J)}function Mu(e){var t=Mc(e.alternate,e,Ul);e.memoizedProps=e.pendingProps,t===null?Fu(e):J=t}function Nu(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=gc(n,t,t.pendingProps,t.type,void 0,Y);break;case 11:t=gc(n,t,t.pendingProps,t.type.render,t.ref,Y);break;case 5:Oo(t);default:Bc(n,t),t=J=di(t,Ul),t=Mc(n,t,Ul)}e.memoizedProps=e.pendingProps,t===null?Fu(e):J=t}function Pu(e,t,n,r){Ki=Gi=null,Oo(t),ja=null,Ma=0;var i=t.return;try{if(tc(e,i,t,n,Y)){Wl=1,Xs(e,vi(n,e.current)),J=null;return}}catch(t){if(i!==null)throw J=i,t;Wl=1,Xs(e,vi(n,e.current)),J=null;return}t.flags&32768?(B||r===1?e=!0:Vl||Y&536870912?e=!1:(Bl=e=!0,(r===2||r===9||r===3||r===6)&&(r=no.current,r!==null&&r.tag===13&&(r.flags|=16384))),Iu(t,e)):Fu(t)}function Fu(e){var t=e;do{if(t.flags&32768){Iu(t,Bl);return}e=t.return;var n=Rc(t.alternate,t,Ul);if(n!==null){J=n;return}if(t=t.sibling,t!==null){J=t;return}J=t=e}while(t!==null);Wl===0&&(Wl=5)}function Iu(e,t){do{var n=zc(e.alternate,e);if(n!==null){n.flags&=32767,J=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){J=e;return}J=e=n}while(e!==null);Wl=6,J=null}function Lu(e,t,n,r,a,o,s,c,l){e.cancelPendingCommit=null;do Hu();while(iu!==0);if(K&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));if(o=t.lanes|t.childLanes,o|=$r,nt(e,n,o,s,c,l),e===q&&(J=q=null,Y=0),ou=t,au=e,su=n,cu=o,lu=a,uu=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,Xu(Le,function(){return Uu(),null})):(e.callbackNode=null,e.callbackPriority=0),r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=E.T,E.T=null,a=D.p,D.p=2,s=K,K|=4;try{al(e,t,n)}finally{K=s,D.p=a,E.T=r}}iu=1,Ru(),zu(),Bu()}}function Ru(){if(iu===1){iu=0;var e=au,t=ou,n=!!(t.flags&13878);if(t.subtreeFlags&13878||n){n=E.T,E.T=null;var r=D.p;D.p=2;var i=K;K|=4;try{_l(t,e);var a=zd,o=Dr(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&Er(s.ownerDocument.documentElement,s)){if(c!==null&&Or(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Tr(s,h),v=Tr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}sp=!!Rd,zd=Rd=null}finally{K=i,D.p=r,E.T=n}}e.current=t,iu=2}}function zu(){if(iu===2){iu=0;var e=au,t=ou,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=E.T,E.T=null;var r=D.p;D.p=2;var i=K;K|=4;try{ol(e,t.alternate,t)}finally{K=i,D.p=r,E.T=n}}iu=3}}function Bu(){if(iu===4||iu===3){iu=0,Me();var e=au,t=ou,n=su,r=uu;t.subtreeFlags&10256||t.flags&10256?iu=5:(iu=0,ou=au=null,Vu(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(ru=null),st(n),t=t.stateNode,Ue&&typeof Ue.onCommitFiberRoot==`function`)try{Ue.onCommitFiberRoot(He,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=E.T,i=D.p,D.p=2,E.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{E.T=t,D.p=i}}su&3&&Hu(),rd(e),i=e.pendingLanes,n&261930&&i&42?e===fu?du++:(du=0,fu=e):du=0,id(0,!1)}}function Vu(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,ca(t)))}function Hu(){return Ru(),zu(),Bu(),Uu()}function Uu(){if(iu!==5)return!1;var e=au,t=cu;cu=0;var n=st(su),r=E.T,a=D.p;try{D.p=32>n?32:n,E.T=null,n=lu,lu=null;var o=au,s=su;if(iu=0,ou=au=null,su=0,K&6)throw Error(i(331));var c=K;if(K|=4,Pl(o.current),El(o,o.current,s,n),K=c,id(0,!1),Ue&&typeof Ue.onPostCommitFiberRoot==`function`)try{Ue.onPostCommitFiberRoot(He,o)}catch{}return!0}finally{D.p=a,E.T=r,Vu(e,t)}}function Wu(e,t,n){t=vi(n,t),t=Qs(e.stateNode,t,2),e=Ua(e,t,2),e!==null&&(tt(e,2),rd(e))}function Z(e,t,n){if(e.tag===3)Wu(e,e,n);else for(;t!==null;){if(t.tag===3){Wu(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(ru===null||!ru.has(r))){e=vi(n,e),n=$s(2),r=Ua(t,n,2),r!==null&&(ec(n,r,t,e),tt(r,2),rd(r));break}}t=t.return}}function Gu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Rl;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Hl=!0,i.add(n),e=Ku.bind(null,e,t,n),t.then(e,e))}function Ku(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,q===e&&(Y&n)===n&&(Wl===4||Wl===3&&(Y&62914560)===Y&&300>Ne()-$l?!(K&2)&&Su(e,0):ql|=n,Yl===Y&&(Yl=0)),rd(e)}function qu(e,t){t===0&&(t=$e()),e=ri(e,t),e!==null&&(tt(e,t),rd(e))}function Ju(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),qu(e,n)}function Yu(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),qu(e,n)}function Xu(e,t){return ke(e,t)}var Zu=null,Qu=null,$u=!1,ed=!1,td=!1,nd=0;function rd(e){e!==Qu&&e.next===null&&(Qu===null?Zu=Qu=e:Qu=Qu.next=e),ed=!0,$u||($u=!0,ud())}function id(e,t){if(!td&&ed){td=!0;do for(var n=!1,r=Zu;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-We(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,ld(r,a))}else a=Y,a=M(r,r===q?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||N(r,a)||(n=!0,ld(r,a))}r=r.next}while(n);td=!1}}function ad(){od()}function od(){ed=$u=!1;var e=0;nd!==0&&Gd()&&(e=nd);for(var t=Ne(),n=null,r=Zu;r!==null;){var i=r.next,a=sd(r,t);a===0?(r.next=null,n===null?Zu=i:n.next=i,i===null&&(Qu=n)):(n=r,(e!==0||a&3)&&(ed=!0)),r=i}iu!==0&&iu!==5||id(e,!1),nd!==0&&(nd=0)}function sd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-We(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=Qe(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=q,n=Y,n=M(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(X===2||X===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ae(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||N(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Ae(r),st(n)){case 2:case 8:n=Ie;break;case 32:n=Le;break;case 268435456:n=ze;break;default:n=Le}return r=cd.bind(null,e),n=ke(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Ae(r),e.callbackPriority=2,e.callbackNode=null,2}function cd(e,t){if(iu!==0&&iu!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Hu()&&e.callbackNode!==n)return null;var r=Y;return r=M(e,e===q?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(gu(e,r,t),sd(e,Ne()),e.callbackNode!=null&&e.callbackNode===n?cd.bind(null,e):null)}function ld(e,t){if(Hu())return null;gu(e,t,!0)}function ud(){Yd(function(){K&6?ke(Fe,ad):od()})}function dd(){if(nd===0){var e=da;e===0&&(e=Je,Je<<=1,!(Je&261888)&&(Je=256)),nd=e}return nd}function fd(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:$t(``+e)}function pd(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function md(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=fd((i[P]||null).action),o=r.submitter;o&&(t=(t=o[P]||null)?fd(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Sn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(nd!==0){var e=o?pd(i,o):new FormData(i);ws(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?pd(i,o):new FormData(i),ws(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var hd=0;hd<Jr.length;hd++){var gd=Jr[hd];Yr(gd.toLowerCase(),`on`+(gd[0].toUpperCase()+gd.slice(1)))}Yr(Br,`onAnimationEnd`),Yr(Vr,`onAnimationIteration`),Yr(Hr,`onAnimationStart`),Yr(`dblclick`,`onDoubleClick`),Yr(`focusin`,`onFocus`),Yr(`focusout`,`onBlur`),Yr(Ur,`onTransitionRun`),Yr(Wr,`onTransitionStart`),Yr(Gr,`onTransitionCancel`),Yr(Kr,`onTransitionEnd`),Et(`onMouseEnter`,[`mouseout`,`mouseover`]),Et(`onMouseLeave`,[`mouseout`,`mouseover`]),Et(`onPointerEnter`,[`pointerout`,`pointerover`]),Et(`onPointerLeave`,[`pointerout`,`pointerover`]),Tt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Tt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Tt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Tt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Tt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Tt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var _d=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),vd=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(_d));function yd(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Xr(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Xr(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[pt];n===void 0&&(n=t[pt]=new Set);var r=e+`__bubble`;n.has(r)||(Cd(t,e,2,!1),n.add(r))}function bd(e,t,n){var r=0;t&&(r|=4),Cd(n,e,r,t)}var xd=`_reactListening`+Math.random().toString(36).slice(2);function Sd(e){if(!e[xd]){e[xd]=!0,Ct.forEach(function(t){t!==`selectionchange`&&(vd.has(t)||bd(t,!1,e),bd(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xd]||(t[xd]=!0,bd(`selectionchange`,!1,t))}}function Cd(e,t,n,r){switch(mp(t)){case 2:var i=cp;break;case 8:i=lp;break;default:i=up}n=i.bind(null,t,n,e),i=void 0,!dn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function wd(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var c=r.stateNode.containerInfo;if(c===i)break;if(o===4)for(o=r.return;o!==null;){var l=o.tag;if((l===3||l===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;c!==null;){if(o=vt(c),o===null)return;if(l=o.tag,l===5||l===6||l===26||l===27){r=a=o;continue a}c=c.parentNode}}r=r.return}cn(function(){var r=a,i=nn(n),o=[];a:{var c=qr.get(e);if(c!==void 0){var l=Sn,u=e;switch(e){case`keypress`:if(_n(n)===0)break a;case`keydown`:case`keyup`:l=R;break;case`focusin`:u=`focus`,l=jn;break;case`focusout`:u=`blur`,l=jn;break;case`beforeblur`:case`afterblur`:l=jn;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=kn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=An;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=Vn;break;case Br:case Vr:case Hr:l=Mn;break;case Kr:l=Hn;break;case`scroll`:case`scrollend`:l=wn;break;case`wheel`:l=Un;break;case`copy`:case`cut`:case`paste`:l=Nn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=Bn;break;case`toggle`:case`beforetoggle`:l=Wn}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=ln(m,p),g!=null&&d.push(Td(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),o.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(c=e===`mouseover`||e===`pointerover`,l=e===`mouseout`||e===`pointerout`,c&&n!==tn&&(u=n.relatedTarget||n.fromElement)&&(vt(u)||u[ft]))break a;if((l||c)&&(c=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,l?(u=n.relatedTarget||n.toElement,l=r,u=u?vt(u):null,u!==null&&(f=s(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(l=null,u=r),l!==u)){if(d=kn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Bn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=l==null?c:bt(l),h=u==null?c:bt(u),c=new d(g,m+`leave`,l,n,i),c.target=f,c.relatedTarget=h,g=null,vt(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,l&&u)b:{for(d=Dd,p=l,m=u,h=0,g=p;g;g=d(g))h++;g=0;for(var _=m;_;_=d(_))g++;for(;0<h-g;)p=d(p),h--;for(;0<g-h;)m=d(m),g--;for(;h--;){if(p===m||m!==null&&p===m.alternate){d=p;break b}p=d(p),m=d(m)}d=null}else d=null;l!==null&&Od(o,c,l,d,!1),u!==null&&f!==null&&Od(o,f,u,d,!0)}}a:{if(c=r?bt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var v=ur;else if(ir(c)){if(dr)v=br;else{v=vr;var y=_r}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&Xt(r.elementType)&&(v=ur):v=yr;if(v&&(v=v(e,r))){ar(o,v,n,i);break a}y&&y(e,c,r),e===`focusout`&&r&&c.type===`number`&&r.memoizedProps.value!=null&&Ht(c,`number`,c.value)}switch(y=r?bt(r):window,e){case`focusin`:(ir(y)||y.contentEditable===`true`)&&(Ar=y,jr=r,Mr=null);break;case`focusout`:Mr=jr=Ar=null;break;case`mousedown`:Nr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Nr=!1,Pr(o,n,i);break;case`selectionchange`:if(kr)break;case`keydown`:case`keyup`:Pr(o,n,i)}var b;if(Kn)b:{switch(e){case`compositionstart`:var x=`onCompositionStart`;break b;case`compositionend`:x=`onCompositionEnd`;break b;case`compositionupdate`:x=`onCompositionUpdate`;break b}x=void 0}else er?Qn(e,n)&&(x=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(x=`onCompositionStart`);x&&(Yn&&n.locale!==`ko`&&(er||x!==`onCompositionStart`?x===`onCompositionEnd`&&er&&(b=gn()):(pn=i,mn=`value`in pn?pn.value:pn.textContent,er=!0)),y=Ed(r,x),0<y.length&&(x=new Pn(x,e,null,n,i),o.push({event:x,listeners:y}),b?x.data=b:(b=$n(n),b!==null&&(x.data=b)))),(b=Jn?tr(e,n):nr(e,n))&&(x=Ed(r,`onBeforeInput`),0<x.length&&(y=new Pn(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:y,listeners:x}),y.data=b)),md(o,e,r,n,i)}yd(o,t)})}function Td(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ed(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=ln(e,n),i!=null&&r.unshift(Td(e,i,a)),i=ln(e,t),i!=null&&r.push(Td(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Dd(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Od(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=ln(n,a),l!=null&&o.unshift(Td(n,l,c))):i||(l=ln(n,a),l!=null&&o.push(Td(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var kd=/\r\n?/g,Ad=/\u0000|\uFFFD/g;function jd(e){return(typeof e==`string`?e:``+e).replace(kd,`
`).replace(Ad,``)}function Md(e,t){return t=jd(t),jd(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||Kt(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&Kt(e,``+r);break;case`className`:Mt(e,`class`,r);break;case`tabIndex`:Mt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Mt(e,n,r);break;case`style`:Yt(e,r,o);break;case`data`:if(t!==`object`){Mt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=$t(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=$t(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=en);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=$t(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),jt(e,`popover`,r);break;case`xlinkActuate`:Nt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Nt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Nt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Nt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Nt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Nt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Nt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Nt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Nt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:jt(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=Zt.get(n)||n,jt(e,n,r))}}function Nd(e,t,n,r,a,o){switch(n){case`style`:Yt(e,r,o);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?Kt(e,r):(typeof r==`number`||typeof r==`bigint`)&&Kt(e,``+r);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=en);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:break;case`innerText`:case`textContent`:break;default:if(!wt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),t=n.slice(2,a?n.length-7:void 0),o=e[P]||null,o=o==null?null:o[n],typeof o==`function`&&e.removeEventListener(t,o,a),typeof r==`function`)){typeof o!=`function`&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,a);break a}n in e?e[n]=r:!0===r?e.setAttribute(n,``):jt(e,n,r)}}}function Pd(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}Vt(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&Ut(e,!!r,n,!0):Ut(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}Gt(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<_d.length;r++)Q(_d[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(Xt(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&Nd(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}function Fd(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:o=m;break;case`name`:a=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:s=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}Bt(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:p=o;break;case`defaultValue`:c=o;break;case`multiple`:s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?Ut(e,!!n,n?[]:``,!1):Ut(e,!!n,t,!0)):Ut(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:p=a;break;case`defaultValue`:m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}Wt(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(Xt(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&Nd(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||Nd(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function Id(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function Ld(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&Id(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&Id(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var Rd=null,zd=null;function Bd(e){return e.nodeType===9?e:e.ownerDocument}function Vd(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function Hd(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function Ud(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wd=null;function Gd(){var e=window.event;return e&&e.type===`popstate`?e!==Wd&&(Wd=e,!0):(Wd=null,!1)}var Kd=typeof setTimeout==`function`?setTimeout:void 0,qd=typeof clearTimeout==`function`?clearTimeout:void 0,Jd=typeof Promise==`function`?Promise:void 0,Yd=typeof queueMicrotask==`function`?queueMicrotask:Jd===void 0?Kd:function(e){return Jd.resolve(null).then(e).catch(Xd)};function Xd(e){setTimeout(function(){throw e})}function Zd(e){return e===`head`}function Qd(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Np(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)pf(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,pf(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[gt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&pf(e.ownerDocument.body)}n=i}while(n);Np(t)}function $d(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function ef(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:ef(n),_t(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function tf(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[gt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=cf(e.nextSibling),e===null)break}return null}function nf(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=cf(e.nextSibling),e===null))return null;return e}function rf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=cf(e.nextSibling),e===null))return null;return e}function af(e){return e.data===`$?`||e.data===`$~`}function of(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function sf(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function cf(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var lf=null;function uf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return cf(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function df(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ff(e,t,n){switch(t=Bd(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function pf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);_t(e)}var mf=new Map,hf=new Set;function gf(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var _f=D.d;D.d={f:vf,r:yf,D:Sf,C:Cf,L:wf,m:Tf,X:Df,S:Ef,M:Of};function vf(){var e=_f.f(),t=bu();return e||t}function yf(e){var t=yt(e);t!==null&&t.tag===5&&t.type===`form`?Es(t):_f.r(e)}var bf=typeof document>`u`?null:document;function xf(e,t,n){var r=bf;if(r&&typeof t==`string`&&t){var i=zt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),hf.has(i)||(hf.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),Pd(t,`link`,e),St(t),r.head.appendChild(t)))}}function Sf(e){_f.D(e),xf(`dns-prefetch`,e,null)}function Cf(e,t){_f.C(e,t),xf(`preconnect`,e,t)}function wf(e,t,n){_f.L(e,t,n);var r=bf;if(r&&e&&t){var i=`link[rel="preload"][as="`+zt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+zt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+zt(n.imageSizes)+`"]`)):i+=`[href="`+zt(e)+`"]`;var a=i;switch(t){case`style`:a=Af(e);break;case`script`:a=Pf(e)}mf.has(a)||(e=m({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),mf.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(jf(a))||t===`script`&&r.querySelector(Ff(a))||(t=r.createElement(`link`),Pd(t,`link`,e),St(t),r.head.appendChild(t)))}}function Tf(e,t){_f.m(e,t);var n=bf;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+zt(r)+`"][href="`+zt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Pf(e)}if(!mf.has(a)&&(e=m({rel:`modulepreload`,href:e},t),mf.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Ff(a)))return}r=n.createElement(`link`),Pd(r,`link`,e),St(r),n.head.appendChild(r)}}}function Ef(e,t,n){_f.S(e,t,n);var r=bf;if(r&&e){var i=xt(r).hoistableStyles,a=Af(e);t=t||`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(jf(a)))s.loading=5;else{e=m({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=mf.get(a))&&Rf(e,n);var c=o=r.createElement(`link`);St(c),Pd(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Lf(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Df(e,t){_f.X(e,t);var n=bf;if(n&&e){var r=xt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=m({src:e,async:!0},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),St(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Of(e,t){_f.M(e,t);var n=bf;if(n&&e){var r=xt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=m({src:e,async:!0,type:`module`},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),St(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function kf(e,t,n,r){var a=(a=ge.current)?gf(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=Af(n.href),n=xt(a).hoistableStyles,r=n.get(t),r||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Af(n.href);var o=xt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(jf(e)))&&!o._p&&(s.instance=o,s.state.loading=5),mf.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},mf.set(e,n),o||Nf(a,e,n,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=Pf(n),n=xt(a).hoistableScripts,r=n.get(t),r||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Af(e){return`href="`+zt(e)+`"`}function jf(e){return`link[rel="stylesheet"][`+e+`]`}function Mf(e){return m({},e,{"data-precedence":e.precedence,precedence:null})}function Nf(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),Pd(t,`link`,n),St(t),e.head.appendChild(t))}function Pf(e){return`[src="`+zt(e)+`"]`}function Ff(e){return`script[async]`+e}function If(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+zt(n.href)+`"]`);if(r)return t.instance=r,St(r),r;var a=m({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),St(r),Pd(r,`style`,a),Lf(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Af(n.href);var o=e.querySelector(jf(a));if(o)return t.state.loading|=4,t.instance=o,St(o),o;r=Mf(n),(a=mf.get(a))&&Rf(r,a),o=(e.ownerDocument||e).createElement(`link`),St(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),Pd(o,`link`,r),t.state.loading|=4,Lf(o,n.precedence,e),t.instance=o;case`script`:return o=Pf(n.src),(a=e.querySelector(Ff(o)))?(t.instance=a,St(a),a):(r=n,(a=mf.get(o))&&(r=m({},n),zf(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),St(a),Pd(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Lf(r,n.precedence,e));return t.instance}function Lf(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Rf(e,t){e.crossOrigin??(e.crossOrigin=t.crossOrigin),e.referrerPolicy??(e.referrerPolicy=t.referrerPolicy),e.title??(e.title=t.title)}function zf(e,t){e.crossOrigin??(e.crossOrigin=t.crossOrigin),e.referrerPolicy??(e.referrerPolicy=t.referrerPolicy),e.integrity??(e.integrity=t.integrity)}var Bf=null;function Vf(e,t,n){if(Bf===null){var r=new Map,i=Bf=new Map;i.set(n,r)}else i=Bf,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[gt]||a[dt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Hf(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Uf(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Wf(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Gf(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Af(r.href),a=t.querySelector(jf(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=Jf.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,St(a);return}a=t.ownerDocument||t,r=Mf(r),(i=mf.get(i))&&Rf(r,i),a=a.createElement(`link`),St(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Pd(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Jf.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var Kf=0;function qf(e,t){return e.stylesheets&&e.count===0&&Xf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&Kf===0&&(Kf=62500*Ld());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>Kf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function Jf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yf=null;function Xf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yf=new Map,t.forEach(Zf,e),Yf=null,Jf.call(e))}function Zf(e,t){if(!(t.state.loading&4)){var n=Yf.get(e);if(n)var r=n.get(null);else{n=new Map,Yf.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=Jf.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Qf={$$typeof:S,Provider:null,Consumer:null,_currentValue:le,_currentValue2:le,_threadCount:0};function $f(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=et(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=et(0),this.hiddenUpdates=et(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function ep(e,t,n,r,i,a,o,s,c,l,u,d){return e=new $f(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=ci(3,null,null,t),e.current=a,a.stateNode=e,t=sa(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Ba(a),e}function tp(e){return e?(e=oi,e):oi}function np(e,t,n,r,i,a){i=tp(i),r.context===null?r.context=i:r.pendingContext=i,r=Ha(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Ua(e,r,t),n!==null&&(hu(n,e,t),Wa(n,e,t))}function rp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ip(e,t){rp(e,t),(e=e.alternate)&&rp(e,t)}function ap(e){if(e.tag===13||e.tag===31){var t=ri(e,67108864);t!==null&&hu(t,e,67108864),ip(e,67108864)}}function op(e){if(e.tag===13||e.tag===31){var t=pu();t=ot(t);var n=ri(e,t);n!==null&&hu(n,e,t),ip(e,t)}}var sp=!0;function cp(e,t,n,r){var i=E.T;E.T=null;var a=D.p;try{D.p=2,up(e,t,n,r)}finally{D.p=a,E.T=i}}function lp(e,t,n,r){var i=E.T;E.T=null;var a=D.p;try{D.p=8,up(e,t,n,r)}finally{D.p=a,E.T=i}}function up(e,t,n,r){if(sp){var i=dp(r);if(i===null)wd(e,t,r,fp,n),Cp(e,r);else if(Tp(i,e,t,n,r))r.stopPropagation();else if(Cp(e,r),t&4&&-1<Sp.indexOf(e)){for(;i!==null;){var a=yt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=Ze(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-We(o);s.entanglements[1]|=c,o&=~c}rd(a),!(K&6)&&(tu=Ne()+500,id(0,!1))}}break;case 31:case 13:s=ri(a,2),s!==null&&hu(s,a,2),bu(),ip(a,2)}if(a=dp(r),a===null&&wd(e,t,r,fp,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else wd(e,t,r,null,n)}}function dp(e){return e=nn(e),pp(e)}var fp=null;function pp(e){if(fp=null,e=vt(e),e!==null){var t=s(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=c(t),e!==null)return e;e=null}else if(n===31){if(e=l(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fp=e,null}function mp(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Pe()){case Fe:return 2;case Ie:return 8;case Le:case Re:return 32;case ze:return 268435456;default:return 32}default:return 32}}var hp=!1,gp=null,_p=null,vp=null,yp=new Map,bp=new Map,xp=[],Sp=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Cp(e,t){switch(e){case`focusin`:case`focusout`:gp=null;break;case`dragenter`:case`dragleave`:_p=null;break;case`mouseover`:case`mouseout`:vp=null;break;case`pointerover`:case`pointerout`:yp.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:bp.delete(t.pointerId)}}function wp(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=yt(t),t!==null&&ap(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Tp(e,t,n,r,i){switch(t){case`focusin`:return gp=wp(gp,e,t,n,r,i),!0;case`dragenter`:return _p=wp(_p,e,t,n,r,i),!0;case`mouseover`:return vp=wp(vp,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return yp.set(a,wp(yp.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,bp.set(a,wp(bp.get(a)||null,e,t,n,r,i)),!0}return!1}function Ep(e){var t=vt(e.target);if(t!==null){var n=s(t);if(n!==null){if(t=n.tag,t===13){if(t=c(n),t!==null){e.blockedOn=t,lt(e.priority,function(){op(n)});return}}else if(t===31){if(t=l(n),t!==null){e.blockedOn=t,lt(e.priority,function(){op(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Dp(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=dp(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);tn=r,n.target.dispatchEvent(r),tn=null}else return t=yt(n),t!==null&&ap(t),e.blockedOn=n,!1;t.shift()}return!0}function Op(e,t,n){Dp(e)&&n.delete(t)}function kp(){hp=!1,gp!==null&&Dp(gp)&&(gp=null),_p!==null&&Dp(_p)&&(_p=null),vp!==null&&Dp(vp)&&(vp=null),yp.forEach(Op),bp.forEach(Op)}function Ap(e,n){e.blockedOn===n&&(e.blockedOn=null,hp||(hp=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,kp)))}var jp=null;function Mp(e){jp!==e&&(jp=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){jp===e&&(jp=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(pp(r||n)===null)continue;break}var a=yt(n);a!==null&&(e.splice(t,3),t-=3,ws(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Np(e){function t(t){return Ap(t,e)}gp!==null&&Ap(gp,e),_p!==null&&Ap(_p,e),vp!==null&&Ap(vp,e),yp.forEach(t),bp.forEach(t);for(var n=0;n<xp.length;n++){var r=xp[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<xp.length&&(n=xp[0],n.blockedOn===null);)Ep(n),n.blockedOn===null&&xp.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[P]||null;if(typeof a==`function`)o||Mp(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[P]||null)s=o.formAction;else if(pp(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Mp(n)}}}function Pp(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Fp(e){this._internalRoot=e}Ip.prototype.render=Fp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;np(n,pu(),e,t,null,null)},Ip.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;np(e.current,2,null,e,null,null),bu(),t[ft]=null}};function Ip(e){this._internalRoot=e}Ip.prototype.unstable_scheduleHydration=function(e){if(e){var t=ct();e={blockedOn:null,target:e,priority:t};for(var n=0;n<xp.length&&t!==0&&t<xp[n].priority;n++);xp.splice(n,0,e),n===0&&Ep(e)}};var Lp=n.version;if(Lp!==`19.2.8`)throw Error(i(527,Lp,`19.2.8`));D.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=f(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var Rp={bundleType:0,version:`19.2.8`,rendererPackageName:`react-dom`,currentDispatcherRef:E,reconcilerVersion:`19.2.8`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var zp=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zp.isDisabled&&zp.supportsFiber)try{He=zp.inject(Rp),Ue=zp}catch{}}e.createRoot=function(e,t){if(!o(e))throw Error(i(299));var n=!1,r=``,a=qs,s=Js,c=Ys;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=ep(e,1,!1,null,null,n,r,null,a,s,c,Pp),e[ft]=t.current,Sd(e),new Fp(t)}})),ge=t(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=he()})),A=e(u(),1),_e=e(ge(),1),ve=[[0,[.62,1.3,3.3]],[.05,[.74,1.36,3.02]],[.1,[1.05,1.62,2.45]],[.16,[1.18,.96,2.02]],[.22,[-.86,1.94,1.96]],[.27,[-1.34,2.34,1.34]],[.31,[-.56,2.56,1.58]],[.36,[.26,1.76,3.16]],[.42,[2.36,1.26,2.34]],[.47,[1.34,.76,1.86]],[.52,[.56,.3,1.24]],[.56,[.3,-.22,.86]],[.6,[.86,-.62,1.66]],[.66,[1.26,-1.04,1.54]],[.7,[-1.16,-1.34,1.56]],[.75,[-.46,-2.05,2.05]],[.8,[.16,-3.6,2.95]],[.85,[.06,-5,2.55]],[.9,[2.45,-5.3,1.55]],[.93,[.86,-5.95,1.85]],[.955,[.44,-6.92,1.26]],[.985,[.06,-7.3,2.1]],[1,[0,-7.75,2.6]]],ye=[[0,[-.3,1.22,0]],[.05,[-.28,1.3,0]],[.1,[-.16,1.52,0]],[.16,[-.05,.85,0]],[.22,[-.1,1.86,0]],[.27,[.02,2.26,0]],[.31,[0,2.44,0]],[.36,[0,1.55,0]],[.42,[0,1.3,0]],[.47,[0,.7,0]],[.52,[0,.12,0]],[.56,[0,-.45,0]],[.6,[0,-.85,0]],[.66,[0,-1.15,0]],[.7,[0,-1.35,0]],[.75,[0,-2.4,0]],[.8,[0,-4.3,0]],[.85,[0,-5.05,0]],[.9,[0,-5.15,0]],[.93,[0,-6.25,0]],[.955,[-.1,-6.94,0]],[.985,[0,-6.98,0]],[1,[0,-7.8,0]]],be=[[0,33],[.1,31],[.22,36],[.27,42],[.36,34],[.42,36],[.52,44],[.56,52],[.62,44],[.7,40],[.75,42],[.8,36],[.85,32],[.9,30],[.955,27],[1,32]],xe=[[0,.018],[.16,-.012],[.27,-.032],[.42,.036],[.56,-.05],[.7,.028],[.85,-.02],[1,0]],Se=[[0,.34],[.1,.52],[.22,1.24],[.31,1.72],[.42,2.34],[.55,2.9],[.7,3.28],[1,3.62]],Ce=[[0,0],[.1,.06],[.2,-.05],[.3,.05],[.44,0],[1,0]],we=[[0,.94],[.12,1],[.3,1.02],[.44,1],[1,1]],Te=[[.17,0],[.31,1],[1,1]],Ee=[[0,1],[.7,1],[.78,.4],[.84,0],[1,0]],De=[[0,.055],[.3,.05],[.5,.028],[.6,.012],[1,.006]],Oe=(e,t=0,n=1)=>e<t?t:e>n?n:e,ke=(e,t,n)=>e+(t-e)*n,Ae=(e,t,n)=>Oe((n-e)/(t-e||1e-6)),je=(e,t,n)=>{let r=Ae(e,t,n);return r*r*(3-2*r)},Me=(e,t,n)=>{let r=Ae(e,t,n);return r*r*r*(r*(r*6-15)+10)},Ne=(e,t,n,r)=>ke(e,t,1-Math.exp(-n*Math.min(r,.1)));function Pe(e,t){let n=e.length;if(!n)return 0;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];for(let r=0;r<n-1;r++){let[n,i]=e[r],[a,o]=e[r+1];if(t<=a)return ke(i,o,Me(n,a,t))}return e[n-1][1]}function Fe(e,t,n){let r=e.length;if(t<=e[0][0])return n.set(e[0][1][0],e[0][1][1],e[0][1][2]),n;if(t>=e[r-1][0]){let t=e[r-1][1];return n.set(t[0],t[1],t[2]),n}for(let i=0;i<r-1;i++){let[r,a]=e[i],[o,s]=e[i+1];if(t<=o){let e=Me(r,o,t);return n.set(ke(a[0],s[0],e),ke(a[1],s[1],e),ke(a[2],s[2],e)),n}}return n}function Ie(e,t,n){let r=e.length;if(t<=e[0][0])return n.copy(e[0][1]);if(t>=e[r-1][0])return n.copy(e[r-1][1]);for(let i=0;i<r-1;i++){let[r,a]=e[i],[o,s]=e[i+1];if(t<=o)return n.copy(a).lerp(s,Me(r,o,t)),n}return n}function Le(e,t,n,r=.025,i=.025){return e<=t||e>=n?0:Math.min(Me(t,t+r,e),1-Me(n-i,n,e))}function Re(e=1){let t=e>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}Math.PI*2;var ze=[{at:0,id:`field`,name:`Paddy Field`},{at:.085,id:`growth`,name:`Growth Cycle`},{at:.3,id:`system`,name:`Plant System`},{at:.44,id:`descent`,name:`Soil Descent`},{at:.545,id:`roots`,name:`Root Zone`},{at:.7,id:`signal`,name:`Bio Signal`},{at:.79,id:`dna`,name:`Genome`},{at:.9,id:`grain`,name:`Seed Anatomy`},{at:.958,id:`enter`,name:`Krishiveda`}],Be=[{id:`hero`,layout:`hero`,intro:!0,title:`KRISHIVEDA`,sub:`The digital doctor for every crop.`,rule:!0,in:null,out:[.048,.082]},{id:`growth`,layout:`left`,kicker:`Growth cycle`,title:`FOLLOW
THE PLANT.`,body:`Five stages. Each one a narrow window where a decision still changes the season.`,in:[.1,.128],out:[.17,.2]},{id:`system`,layout:`top`,kicker:`Every plant is a system`,title:`UNDERSTAND THE PLANT.
NOT JUST THE FIELD.`,rule:!0,in:[.318,.348],out:[.408,.438]},{id:`descent`,layout:`center`,kicker:`Subsurface`,title:`THE HALF
YOU NEVER SEE.`,in:[.455,.482],out:[.512,.54]},{id:`roots`,layout:`right`,kicker:`Root zone`,title:`WHERE YIELD
IS DECIDED.`,body:`Bottom → roots → stem → leaves. Uptake is the plant’s slowest, most honest signal.`,data:[{k:`Depth`,v:`0—40 CM`},{k:`Uptake`,v:`Active`}],in:[.562,.59],out:[.662,.688]},{id:`signal`,layout:`center`,kicker:`Biological signal`,title:`MATTER BECOMES
INFORMATION.`,in:[.716,.742],out:[.762,.786]},{id:`dna`,layout:`left`,kicker:`Genome`,title:`INSIDE THE BIOLOGY
OF THE CROP.`,body:`Genetics set the ceiling. The field decides how close a season gets to it.`,data:[{k:`Chromosomes`,v:`12`},{k:`Genes`,v:`≈37,000`}],in:[.802,.828],out:[.872,.896]},{id:`grain`,layout:`left-low`,kicker:`Seed anatomy`,title:`ORYZA SATIVA`,titleSm:!0,sub:`Paddy grain — longitudinal section`,in:[.906,.928],out:[.946,.957]}],Ve=[{sym:`N`,name:`Nitrogen`,note:`Growth + leaf development`,color:`#a9c86b`,speed:.19},{sym:`P`,name:`Phosphorus`,note:`Root + energy support`,color:`#d8a35f`,speed:.15},{sym:`K`,name:`Potassium`,note:`Strength + stress tolerance`,color:`#63d6bd`,speed:.17},{sym:`Fe`,name:`Iron`,note:`Chlorophyll + enzymes`,color:`#c9866a`,speed:.13},{sym:`Zn`,name:`Zinc`,note:`Early vigour`,color:`#9fb8d6`,speed:.12},{sym:`H₂O`,name:`Water`,note:`Transport + turgor`,color:`#7fbfd6`,speed:.24}],He={in:[.6,.626],out:[.678,.7]},Ue={culmTop:2.02,panicleTop:2.56,soilY:0,rootBottom:-1.95,soilFloor:-3.2,dnaY:-5.05,dnaHeight:1.7,grainY:-6.9,endY:-7.8};O.registerPlugin(k);var j={target:0,p:0,v:0,dir:1,chapter:0,ready:!1},We=new Set,Ge=null,Ke=null;function qe(e){for(let t=ze.length-1;t>=0;t--)if(e>=ze[t].at)return t;return 0}function Je(e,t){Ge&&Ge.raf(e*1e3);let n=Math.min(t,60)/1e3;j.p=Ne(j.p,j.target,9.5,n);let r=qe(j.target);r!==j.chapter&&(j.chapter=r,We.forEach(e=>e(r)))}function Ye({reducedMotion:e=!1}={}){return Ge?{lenis:Ge,st:Ke}:(`scrollRestoration`in history&&(history.scrollRestoration=`manual`),window.scrollTo(0,0),Ge=new fe({duration:1.25,lerp:e?1:.085,smoothWheel:!e,syncTouch:!1,wheelMultiplier:.92,touchMultiplier:1.5,gestureOrientation:`vertical`,autoRaf:!1}),Ge.on(`scroll`,k.update),O.ticker.add(Je),O.ticker.lagSmoothing(0),Ke=k.create({trigger:`#scroll-track`,start:`top top`,end:`bottom bottom`,onUpdate:e=>{j.target=e.progress,j.v=e.getVelocity(),j.dir=e.direction}}),j.ready=!0,requestAnimationFrame(()=>k.refresh()),{lenis:Ge,st:Ke})}function Xe(){O.ticker.remove(Je),Ke&&Ke.kill(),Ge&&Ge.destroy(),Ge=null,Ke=null,j.ready=!1}function Ze(){return Ge}var M=e=>new ne(e),N={uTime:{value:0},uProgress:{value:0},uDepth:{value:0},uFogColor:{value:M(`#0e1510`)},uFogDensity:{value:.055},uSunDir:{value:new w(-.35,.88,-.32).normalize()},uSunColor:{value:M(`#faefe0`)},uSunI:{value:.48},uSkyColor:{value:M(`#18241d`)},uAmbient:{value:M(`#162219`)},uAmbientI:{value:.45},uSoilLight:{value:0},uBioLight:{value:0}},Qe=[[0,M(`#0e1510`)],[.3,M(`#0d140f`)],[.45,M(`#161009`)],[.56,M(`#1c1208`)],[.66,M(`#140c07`)],[.75,M(`#080a0c`)],[.85,M(`#040608`)],[1,M(`#020304`)]],$e=[[0,.055],[.3,.06],[.45,.11],[.56,.19],[.62,.17],[.72,.13],[.82,.095],[.9,.07],[1,.055]],et=[[0,M(`#18241d`)],[.32,M(`#162019`)],[.5,M(`#1e140a`)],[.62,M(`#110905`)],[.78,M(`#06080b`)],[1,M(`#020304`)]],tt=[[0,.48],[.44,.45],[.52,.28],[.58,.06],[.64,0],[1,0]],nt=[[.46,0],[.58,1],[.7,.92],[.8,.35],[.88,0],[1,0]],rt=[[.68,0],[.8,.7],[.87,1],[.96,.6],[1,.28]],it=[[0,.45],[.45,.4],[.58,.2],[.8,.12],[1,.07]],at={sun:.48,soil:0,bio:0,depth:0,atmo:1,particleDensity:.25};function ot(e,t){N.uTime.value=t,N.uProgress.value=e;let n=Me(.44,.62,e);N.uDepth.value=n,Ie(Qe,e,N.uFogColor.value),Ie(et,e,N.uSkyColor.value),N.uFogDensity.value=Pe($e,e),N.uSunI.value=Pe(tt,e),N.uAmbientI.value=Pe(it,e),N.uSoilLight.value=Pe(nt,e),N.uBioLight.value=Pe(rt,e),at.sun=N.uSunI.value,at.soil=N.uSoilLight.value,at.bio=N.uBioLight.value,at.depth=n,at.atmo=1-Me(.5,.66,e),at.particleDensity=Oe(.22+e*1.15,0,1.35)}var st={focus:3.3,target:new w(0,1.2,0),position:new w(.62,1.3,3.3)},ct=Math.PI/180,lt=1.7,ut=new w,dt=new w,P=new w,ft=new w;function pt({mobile:e=!1}){let{camera:t,size:n}=m();return(0,A.useEffect)(()=>{Fe(ve,j.p,P),Fe(ye,j.p,ft),t.position.copy(P),t.lookAt(ft)},[t]),s((r,i)=>{let a=j.p,o=r.clock.elapsedTime;Fe(ve,a,ut),Fe(ye,a,dt),e&&(ut.x*=1.04,ut.z*=1.12);let s=1-at.depth*.6;ut.x+=Math.sin(o*.21)*.014*s,ut.y+=Math.cos(o*.17)*.011*s,dt.x+=Math.sin(o*.13)*.006*s;let c=5.5;P.set(Ne(P.x,ut.x,c,i),Ne(P.y,ut.y,c,i),Ne(P.z,ut.z,c,i)),ft.set(Ne(ft.x,dt.x,c,i),Ne(ft.y,dt.y,c,i),Ne(ft.z,dt.z,c,i));let l=Pe(xe,a);t.position.copy(P),t.up.set(Math.sin(l),Math.cos(l),0),t.lookAt(ft);let u=n.width/Math.max(n.height,1),d=Pe(be,a);u<lt&&(d=2*Math.atan(Math.tan(d*ct*.5)*(lt/u))/ct,d=Math.min(d,88)),t.fov=Ne(t.fov,d,6,i),t.updateProjectionMatrix(),st.position.copy(P),st.target.copy(ft),st.focus=P.distanceTo(ft)}),null}var F=`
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
`,mt=`
varying float vFogDepth;
`,ht=`
varying float vFogDepth;
vec3 applyFog(vec3 col) {
  float f = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  return mix(col, uFogColor, clamp(f, 0.0, 1.0));
}
`,gt=`
float hash11(float p){ p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
vec2  hash21(float p){ vec3 p3 = fract(vec3(p) * vec3(0.1031, 0.103, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
vec3  hash31(float p){ vec3 p3 = fract(vec3(p) * vec3(0.1031, 0.103, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xxy + p3.yzz) * p3.zyx); }
`,_t=`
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
`,vt=`
float softPoint(vec2 uv, float feather) {
  float d = length(uv - 0.5) * 2.0;
  return smoothstep(1.0, 1.0 - feather, d);
}
`,yt=`
vec2 windBend(float y, float wind, float t) {
  float k = max(y, 0.0);
  k = k * k * 0.3;
  float sway = sin(t * 1.05 + y * 0.85) * 0.6 + sin(t * 1.92 + y * 1.7) * 0.25;
  float d = sway * k * wind;
  return vec2(d * 0.92, d * 0.44);
}
`,bt=`
vec3 subsurfaceLight(vec3 N, vec3 V, float fres) {
  vec3 warm = vec3(0.85, 0.55, 0.26);
  vec3 bio  = vec3(0.28, 0.78, 0.7);
  float up = clamp(-N.y * 0.5 + 0.5, 0.0, 1.0);
  return warm * uSoilLight * (0.18 + 0.42 * up)
       + bio * uBioLight * (0.12 + 0.5 * fres);
}
`,xt=`
${F}
${mt}
${yt}
attribute float aT;
attribute float aSide;
attribute float aPhase;
attribute float aStiff;
attribute float aBase;
#ifdef USE_INSTANCING
attribute float aInstPhase;
attribute float aInstTint;
#endif
uniform float uWind;
varying float vT;
varying float vSide;
varying vec2 vUv;
varying vec3 vNrm;
varying vec3 vWorld;
varying float vTint;

void main() {
  vec3 pos = position;
  vec3 nrm = normal;
  float phase = aPhase;
  float tint = 1.0;
  #ifdef USE_INSTANCING
    phase += aInstPhase;
    tint = aInstTint;
  #endif

  /* 1. Base translates in lockstep with the culm sheath at its attachment height */
  pos.xz += windBend(aBase, uWind, uTime);

  /* 2. Gentle blade flutter along its own surface normal */
  float t2 = aT * aT;
  float flutter = sin(uTime * 2.2 + phase + aT * 3.0) * 0.018 * uWind * aStiff * t2;
  pos += nrm * flutter;

  vec4 local = vec4(pos, 1.0);
  #ifdef USE_INSTANCING
    local = instanceMatrix * local;
    nrm = mat3(instanceMatrix) * nrm;
  #endif
  vec4 world = modelMatrix * local;

  vT = aT;
  vSide = aSide;
  vUv = uv;
  vTint = tint;
  vNrm = normalize(mat3(modelMatrix) * nrm);
  vWorld = world.xyz;

  vec4 mv = viewMatrix * world;
  vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`,St=`
${F}
${ht}
${bt}
${_t}
uniform vec3 uColorDeep;
uniform vec3 uColorLight;
uniform vec3 uColorEdge;
uniform vec3 uColorSss;
uniform float uFade;
uniform float uSpec;
uniform float uDry;
varying float vT;
varying float vSide;
varying vec2 vUv;
varying vec3 vNrm;
varying vec3 vWorld;
varying float vTint;

void main() {
  vec3 N = normalize(vNrm);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 L = normalize(uSunDir);

  /* Distance across blade from center midrib (0.0 at center, 1.0 at edge) */
  float dMid = abs(vUv.x - 0.5) * 2.0;

  /* ── 3D Micro-Rib Normal Perturbation along Veins ── */
  float veinWave = sin(dMid * 37.699);
  float midribCrease = (vUv.x - 0.5) * smoothstep(0.12, 0.0, abs(vUv.x - 0.5));
  vec3 tangentX = normalize(cross(vec3(0.0, 1.0, 0.0), N));
  if (length(tangentX) > 0.1) {
    N = normalize(N + tangentX * (veinWave * 0.14 + midribCrease * 0.28));
  }

  /* ── 1. Authentic Realistic Rice/Paddy Leaf Green Palette ── */
  vec3 colBaseSheath = vec3(0.07, 0.15, 0.08); // deep natural emerald sheath
  vec3 colBladeBody  = vec3(0.13, 0.27, 0.11); // rich medium agricultural paddy green
  vec3 colBladeSun   = vec3(0.24, 0.39, 0.15); // natural warm sunlit green
  vec3 colMidrib     = vec3(0.34, 0.50, 0.21); // pale olive-chartreuse midrib vein
  vec3 colVeinLine   = vec3(0.19, 0.34, 0.13); // secondary parallel veins
  vec3 colMargin     = vec3(0.25, 0.42, 0.16); // pale blade edge margin
  vec3 colDryTip     = vec3(0.46, 0.35, 0.17); // mature straw tip

  /* Vertical base-to-tip gradient */
  vec3 base = mix(colBaseSheath, colBladeBody, smoothstep(0.0, 0.45, vT));
  base = mix(base, colBladeSun, smoothstep(0.38, 0.85, vT) * 0.32);

  /* ── 2. Prominent Central Midrib ── */
  float midribWidth = 0.042 * (1.0 - vT * 0.42);
  float midribDist = abs(vUv.x - 0.5);
  float midribMask = 1.0 - smoothstep(0.0, midribWidth, midribDist);
  base = mix(base, colMidrib, midribMask * 0.60);
  base *= mix(1.0, 0.88, smoothstep(midribWidth * 0.6, midribWidth * 1.6, midribDist) * midribMask);

  /* ── 3. Longitudinal Parallel Secondary Veins ── */
  float parallelVeins = cos(dMid * 37.699);
  float veinStripe = smoothstep(0.32, 0.82, parallelVeins);
  base = mix(base, colVeinLine, veinStripe * 0.22 * (1.0 - midribMask));

  /* Micro longitudinal cellular striations & chloroplast mottling */
  float microFibres = 0.5 + 0.5 * sin(dMid * 125.66);
  float mottle = snoise(vWorld * 28.0) * 0.5 + 0.5;
  base *= 0.95 + 0.08 * microFibres;
  base *= 0.96 + 0.07 * mottle;

  /* ── 4. Pale Blade Margin / Edges ── */
  float edgeMask = smoothstep(0.84, 1.0, dMid);
  base = mix(base, colMargin, edgeMask * 0.30);

  /* ── 5. Mature Natural Tip Warmth ── */
  float tipDry = smoothstep(0.82, 1.0, vT) * (0.25 + uDry * 0.40);
  base = mix(base, colDryTip, tipDry);

  /* ── 6. Canopy Self-Shadowing & Contact Ambient Occlusion ── */
  /* Upper blades and tips catch direct light; deep canopy base is naturally shaded */
  float canopyHeight = smoothstep(-0.05, 0.85, vWorld.y);
  float contactAO = mix(0.38, 1.0, smoothstep(0.0, 0.32, vT));
  float clusterOcclusion = contactAO * mix(0.52, 1.0, canopyHeight);

  /* ── 7. Soft Cloud-Diffused Solar Directional Model ── */
  float ndl = dot(N, L);
  /* Heavily diffused overcast sunlight wrap */
  float diffuseSun = clamp((ndl + 0.45) / 1.45, 0.0, 1.0);
  float directLightTerm = diffuseSun * clusterOcclusion;

  /* Cool overcast sky fill from overhead hemisphere */
  float skyHemi = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 skyFill = uSkyColor * (skyHemi * 1.15) * clusterOcclusion;

  /* Warm loam bounce from flooded soil below */
  float groundHemi = clamp(-N.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 groundBounce = vec3(0.14, 0.09, 0.05) * groundHemi * (1.0 - canopyHeight * 0.55) * contactAO;

  vec3 ambientTotal = skyFill + groundBounce;
  /* Safe minimum ambient floor so shadow details are always readable */
  ambientTotal = max(ambientTotal, vec3(0.09, 0.12, 0.08) * contactAO);

  /* Weak, warm, cloud-filtered direct sunlight */
  vec3 directSun = uSunColor * (uSunI * directLightTerm * 1.10);
  vec3 lit = base * (ambientTotal + directSun);

  /* Subsurface transmission: soft diffuse translucency through leaf tissue */
  float trans = pow(clamp(dot(V, -L) * 0.52 + 0.48, 0.0, 1.0), 2.8);
  vec3 sssColor = mix(colBladeSun, colMidrib, midribMask * 0.45);
  lit += sssColor * (uSunColor * (uSunI * trans * 0.24 * canopyHeight) + uSkyColor * trans * 0.08);

  /* Soft diffused waxy cuticle sheen */
  vec3 H = normalize(L + V);
  float ndh = max(dot(N, H), 0.0);
  float ndv = max(dot(N, V), 0.0);
  float specSharp = pow(ndh, 36.0) * uSpec * uSunI * directLightTerm * 0.45;
  float specSoft  = pow(ndh, 12.0) * uSpec * uSunI * directLightTerm * 0.14;
  float fres = pow(1.0 - ndv, 3.2);

  vec3 col = lit + (specSharp + specSoft) * vec3(0.80, 0.90, 0.78) + uSkyColor * fres * 0.14 * clusterOcclusion;
  col += base * subsurfaceLight(N, V, fres) * 0.25;

  col *= vTint;
  col *= mix(1.0, 0.85, uDepth);
  col = mix(uFogColor, col, uFade);
  col = applyFog(col);

  gl_FragColor = vec4(col, 1.0);
}
`,Ct=`
${F}
${mt}
${yt}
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
`,wt=`
${F}
${ht}
${bt}
${gt}
${_t}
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
`,Tt=`
${F}
${mt}
${yt}
attribute float aInstRand;
uniform float uWind;
varying vec3 vNrm;
varying vec3 vWorld;
varying vec3 vLocal;
varying float vT;
varying float vRand;

void main() {
  vec4 local = instanceMatrix * vec4(position, 1.0);

  /* Apply the identical local wind bend as the panicle stem at this exact local height */
  local.xz += windBend(local.y, uWind, uTime);

  /* Transform through modelMatrix together with the whole plant hierarchy */
  vec4 world = modelMatrix * local;

  vT = position.y;
  vRand = aInstRand;
  vLocal = position;
  vNrm = normalize(mat3(modelMatrix) * (mat3(instanceMatrix) * normal));
  vWorld = world.xyz;

  vec4 mv = viewMatrix * world;
  vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`,Et=`
${F}
${ht}
${bt}
${gt}
${_t}
uniform vec3 uColorGreen;
uniform vec3 uColorGold;
uniform vec3 uColorTip;
uniform float uMature;
uniform float uFade;
varying vec3 vNrm;
varying vec3 vWorld;
varying vec3 vLocal;
varying float vT;
varying float vRand;

void main() {
  vec3 N = normalize(vNrm);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 L = normalize(uSunDir);

  /* Polar angle around grain body */
  float angle = atan(vLocal.z, vLocal.x);

  /* ── 1. Longitudinal 5-Vascular Lemma/Palea Nerves (Ribs) ── */
  float nerveWave = cos(angle * 5.0 + vRand * 1.5);
  float nerveRib = smoothstep(0.25, 0.85, nerveWave);
  float lateralSuture = smoothstep(0.05, 0.0, abs(sin(angle)));

  /* Normal bump perturbation for tactile 3D husk ridges */
  vec3 tangentA = normalize(cross(vec3(0.0, 1.0, 0.0), N));
  if (length(tangentA) > 0.1) {
    float bump = sin(angle * 5.0 + vRand * 1.5) * 0.20 - lateralSuture * 0.16;
    N = normalize(N + tangentA * bump);
  }

  /* ── 2. Micro-Tuberculate Hull Cell Texture ── */
  float cellRows = 0.5 + 0.5 * sin(vT * 95.0 + vRand * 10.0);
  float cellCols = 0.5 + 0.5 * sin(angle * 18.0);
  float tuberculate = cellRows * cellCols;

  /* ── 3. Natural Botanical Color Palette ── */
  vec3 colImmature     = vec3(0.24, 0.38, 0.15); // unripe fresh green grain
  vec3 colGreenPedicel = vec3(0.30, 0.44, 0.18); // sterile glumes / pedicel base
  vec3 colRipeGold     = vec3(0.68, 0.52, 0.22); // authentic golden straw hull
  vec3 colGoldAmber    = vec3(0.58, 0.42, 0.16); // warm golden body
  vec3 colHuskCrease   = vec3(0.44, 0.30, 0.12); // amber-brown seam shadows
  vec3 colNerveGlint   = vec3(0.76, 0.62, 0.34); // pale straw highlights on ribs
  vec3 colApiculus     = vec3(0.42, 0.24, 0.10); // burnt amber pointed tip awn

  /* Ripening progression driven by uMature and instance variation */
  float ripe = clamp(uMature * (0.75 + 0.45 * vRand) + (vT - 0.4) * 0.25, 0.0, 1.0);

  /* Build base hull color */
  vec3 base = mix(colImmature, colGoldAmber, ripe);
  base = mix(base, colRipeGold, nerveRib * ripe * 0.45);
  base = mix(base, colNerveGlint, pow(nerveRib, 3.0) * ripe * 0.25);

  /* Husk creases and lateral suture shadow */
  base = mix(base, colHuskCrease, (1.0 - nerveRib) * 0.18 + lateralSuture * 0.26);

  /* Micro-tuberculate textural modulation */
  base *= 0.96 + 0.08 * tuberculate;

  /* Sterile glumes at pedicel base (vT < 0.12) */
  float baseGlume = smoothstep(0.14, 0.02, vT);
  base = mix(base, colGreenPedicel, baseGlume * (0.85 - 0.4 * ripe));

  /* Distinct apiculus tip (vT > 0.88) */
  float tipAwn = smoothstep(0.85, 1.0, vT);
  base = mix(base, colApiculus, tipAwn * (0.65 + 0.35 * ripe));

  /* ── 4. Soft Cloud-Diffused Lighting & Grain Highlights ── */
  float ndl = dot(N, L);
  float diffuseSun = clamp((ndl + 0.45) / 1.45, 0.0, 1.0);

  /* Cool atmospheric sky fill */
  float skyHemi = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 skyLight = uSkyColor * skyHemi * 1.15;

  /* Warm earth bounce from below */
  float groundHemi = clamp(-N.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 groundBounce = vec3(0.14, 0.09, 0.05) * groundHemi * 0.75;

  vec3 ambientTotal = skyLight + groundBounce;
  ambientTotal = max(ambientTotal, vec3(0.09, 0.11, 0.07));

  /* Weak, warm, cloud-filtered direct sunlight */
  vec3 directSun = uSunColor * (uSunI * diffuseSun * 1.15);
  vec3 col = base * (ambientTotal + directSun);

  /* Warm subtle translucent subsurface scattering through golden husk */
  float trans = pow(clamp(dot(V, -L) * 0.52 + 0.48, 0.0, 1.0), 2.8);
  vec3 sssGold = mix(colImmature, colRipeGold, ripe);
  col += sssGold * uSunColor * (uSunI * trans * 0.28);

  float fres = pow(1.0 - max(dot(N, V), 0.0), 3.2);
  col += base * subsurfaceLight(N, V, fres) * 0.25;

  /* Satiny cuticle specular sheen */
  vec3 H = normalize(L + V);
  float ndh = max(dot(N, H), 0.0);
  float specSharp = pow(ndh, 36.0) * 0.35 * uSunI * diffuseSun * (0.4 + ripe * 0.6);
  float specSoft  = pow(ndh, 12.0) * 0.10 * uSunI * diffuseSun * (0.4 + ripe * 0.6);
  col += (specSharp + specSoft) * vec3(0.85, 0.80, 0.68) + uSkyColor * fres * 0.12;

  col = mix(uFogColor, col, uFade);
  col = applyFog(col);
  gl_FragColor = vec4(col, 1.0);
}
`,Dt=`
${F}
${mt}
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
`,Ot=`
${F}
${ht}
${gt}
${_t}
${bt}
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

  gl_FragColor = vec4(col, 1.0);
}
`,kt=`
${F}
${mt}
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
`,At=`
${F}
${ht}
${gt}
${_t}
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
`,jt=`
${F}
${mt}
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
`,Mt=`
${F}
${ht}
${_t}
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
`,Nt=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Pt=`
${F}
${_t}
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

  gl_FragColor = vec4(col, 1.0);
}
`,I=e=>new ne(e),L={leafDeep:`#102412`,leafLight:`#2e5620`,leafEdge:`#527c34`,leafSss:`#4a742c`,culmA:`#142813`,culmB:`#385424`,panicleA:`#283c1b`,panicleB:`#4e622b`,spikeGreen:`#3e5e24`,spikeGold:`#a88636`,spikeTip:`#745622`,mud:`#18100a`,wet:`#22160d`,algae:`#182214`,soilA:`#120a05`,soilB:`#2e1c0d`,rootA:`#4c361e`,rootB:`#9e7440`,amber:`#c49050`,bio:`#52bfa8`,lime:`#94b25c`,bone:`#dedccd`,hull:`#a6904e`,hullDeep:`#6c5a28`,bran:`#7c482a`,branDeep:`#4c2a18`,endo:`#dad6c6`,endoDeep:`#a8a290`,germ:`#b8c06e`,germDeep:`#6e7832`},Ft={uWind:{value:.055},uFade:{value:1},uMature:{value:0},uViewH:{value:1080}},It=(e,t,n,r={})=>new b({uniforms:{...N,...n},vertexShader:e,fragmentShader:t,...r});function Lt({spec:e=.2,dry:t=0}={}){return It(xt,St,{uWind:Ft.uWind,uFade:Ft.uFade,uColorDeep:{value:I(L.leafDeep)},uColorLight:{value:I(L.leafLight)},uColorEdge:{value:I(L.leafEdge)},uColorSss:{value:I(L.leafSss)},uSpec:{value:e},uDry:{value:t}},{side:2})}function Rt({colorA:e=L.culmA,colorB:t=L.culmB,nodes:n=0,flow:r=0,flowColor:i=L.lime,flowSpeed:a=.22,sway:o=1,spec:s=.16,fadeU:c=Ft.uFade}={}){return It(Ct,wt,{uWind:Ft.uWind,uSway:{value:o},uColorA:{value:I(e)},uColorB:{value:I(t)},uFlowColor:{value:I(i)},uNodes:{value:n},uFlow:{value:r},uFlowSpeed:{value:a},uFade:c,uSpec:{value:s}})}function zt(){return It(Tt,Et,{uWind:Ft.uWind,uFade:Ft.uFade,uMature:Ft.uMature,uColorGreen:{value:I(L.spikeGreen)},uColorGold:{value:I(L.spikeGold)},uColorTip:{value:I(L.spikeTip)}})}function Bt(){return It(Dt,Ot,{uColorMud:{value:I(L.mud)},uColorWet:{value:I(L.wet)},uColorAlgae:{value:I(L.algae)}},{side:2})}function Vt({floor:e=-3.2}={}){return It(kt,At,{uColorA:{value:I(L.soilA)},uColorB:{value:I(L.soilB)},uFloor:{value:e}},{side:1})}function Ht({colorA:e,colorB:t,edge:n=L.bone,cutStart:r=.09,wire:i=0,noise:a=1,translucent:o=0,glow:s=0}={}){return It(jt,Mt,{uColorA:{value:I(e)},uColorB:{value:I(t)},uEdgeColor:{value:I(n)},uKeyDir:{value:new w(-.55,.62,.56).normalize()},uKeyColor:{value:I(`#dedccd`)},uKeyI:{value:1},uCut:{value:0},uCutStart:{value:r},uWire:{value:i},uGrainNoise:{value:a},uTranslucent:{value:o},uGlow:{value:s},uReveal:{value:1}},{side:2})}function Ut(){return It(Nt,Pt,{uHaze:{value:1}},{side:1,depthWrite:!1})}var Wt=`
${F}
${mt}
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
`,Gt=`
${F}
${vt}
${gt}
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
`,Kt=`
${F}
${mt}
${yt}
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
`,qt=`
${F}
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
`,Jt=`
${F}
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
`,Yt=`
${F}
${vt}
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
`,Xt=`
${F}
${mt}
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
`,Zt=`
${F}
${ht}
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
`,Qt=`
${F}
${mt}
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
`,$t=`
${F}
${ht}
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
`,en=`
${F}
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
`,tn=`
${F}
${vt}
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
`,nn=`
uniform float uFade[8];
float fadeFor(float idx) {
  float f = 0.0;
  for (int i = 0; i < 8; i++) {
    if (i == int(idx + 0.5)) f = uFade[i];
  }
  return f;
}
`,rn=`
${F}
${nn}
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
`,an=`
${F}
${vt}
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
`,on=`
${F}
${nn}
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
`,sn=`
${F}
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
`,cn=`
${F}
${mt}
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
`,ln=`
${F}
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
`,un={transparent:!0,depthWrite:!1,blending:2},dn=(e,t,n,r={})=>new b({uniforms:{...N,...n},vertexShader:e,fragmentShader:t,...un,...r});function fn({colorA:e=L.bone,colorB:t=L.lime,size:n=.012,opacity:r=.5,drift:i=.12,rise:a=.02,span:o=6,flicker:s=.5,glow:c=.4}={}){return dn(Wt,Gt,{uColorA:{value:I(e)},uColorB:{value:I(t)},uSize:{value:n},uViewH:Ft.uViewH,uOpacity:{value:r},uDrift:{value:i},uRise:{value:a},uSpan:{value:o},uFlicker:{value:s},uGlow:{value:c}})}function pn({colorA:e=L.rootA,colorB:t=L.rootB,flowColor:n=L.amber,opacity:r=.55,reveal:i=1,tipBias:a=.4,flow:o=0,flowSpeed:s=.3,sway:c=0,life:l=1}={}){return dn(Kt,qt,{uColorA:{value:I(e)},uColorB:{value:I(t)},uFlowColor:{value:I(n)},uOpacity:{value:r},uReveal:{value:i},uTipBias:{value:a},uFlow:{value:o},uFlowSpeed:{value:s},uWind:Ft.uWind,uSway:{value:c},uLife:{value:l}})}function mn({texture:e,cols:t,rows:n,size:r=.02,speedScale:i=1}){return dn(Jt,Yt,{uPaths:{value:e},uCols:{value:t},uRows:{value:n},uSize:{value:r},uViewH:Ft.uViewH,uOpacity:{value:0},uSpeedScale:{value:i}})}function hn({size:e=.014}={}){return dn(en,tn,{uColorSoil:{value:I(L.amber)},uColorBio:{value:I(L.bio)},uColorHot:{value:I(`#eaf2c9`)},uMorph:{value:0},uSize:{value:e},uViewH:Ft.uViewH,uOpacity:{value:0},uSpread:{value:.55},uDrift:{value:.02}})}function gn({height:e=1.7}={}){return new b({uniforms:{...N,uColorA:{value:I(`#2f6f68`)},uColorB:{value:I(L.bio)},uPulseColor:{value:I(`#d8f5e6`)},uReveal:{value:0},uGlow:{value:1},uHeight:{value:e},uBreathe:{value:1}},vertexShader:Xt,fragmentShader:Zt,side:2})}function _n({height:e=1.7,colorA:t=L.bio,colorB:n=L.lime}={}){return new b({uniforms:{...N,uColorA:{value:I(t)},uColorB:{value:I(n)},uReveal:{value:0},uGlow:{value:1},uPulse:{value:.6},uHeight:{value:e},uBreathe:{value:1}},vertexShader:Qt,fragmentShader:$t,side:2})}function vn({size:e=.055}={}){return dn(rn,an,{uSize:{value:e},uViewH:Ft.uViewH,uFade:{value:new Float32Array(8)}})}function yn(){return dn(on,sn,{uFade:{value:new Float32Array(8)}})}function bn({opacity:e=.4}={}){return dn(cn,ln,{uColorA:{value:I(`#2a6d63`)},uColorB:{value:I(L.bio)},uOpacity:{value:e},uAmp:{value:.045},uSpeed:{value:1.6},uWander:{value:.5}})}function xn(e,t,n,r,i={}){let a=new S(e,t,r);a.instanceMatrix=new D(n,16),a.instanceMatrix.needsUpdate=!0;for(let[t,n]of Object.entries(i))e.setAttribute(t,new D(n,n.itemSize||1));return a.frustumCulled=!1,a}function Sn(e,t){let n=new le;for(let[e,r]of Object.entries(t)){let t=e===`position`||e===`aTo`||e===`aColor`?3:1;n.setAttribute(e,new T(r,t))}let r=new y(n,e);return r.frustumCulled=!1,r}function Cn(e,t){let n=new v(e,t);return n.frustumCulled=!1,n}function wn(e,t,n=1,r=0){let i=new Float32Array(e);for(let a=0;a<e;a++)i[a]=r+t()*n;return i}function Tn(e,t=128){let n=e.length,r=new Float32Array(t*n*4),i=new w;e.forEach((e,n)=>{for(let a=0;a<t;a++){e.getPointAt(a/(t-1),i);let o=(n*t+a)*4;r[o]=i.x,r[o+1]=i.y,r[o+2]=i.z,r[o+3]=1}});let a=new re(r,t,n,oe,ee);return a.minFilter=te,a.magFilter=te,a.wrapS=E,a.wrapT=E,a.needsUpdate=!0,{texture:a,cols:t,rows:n}}function En(e,{samples:t=32,radial:n=7,radius:r=()=>.02,capStart:i=!1,capEnd:a=!0}={}){let o=e.computeFrenetFrames(t,!1),s=[],c=[],l=[],u=[],d=new w,f=new w,p=new w,m=new w,h=new w;for(let i=0;i<=t;i++){let a=i/t;e.getPointAt(Math.min(a,1),d),f.copy(o.normals[Math.min(i,t-1)]),p.copy(o.binormals[Math.min(i,t-1)]);let m=r(a);for(let e=0;e<=n;e++){let t=e/n*Math.PI*2,r=Math.sin(t),i=-Math.cos(t);h.set(f.x*i+p.x*r,f.y*i+p.y*r,f.z*i+p.z*r).normalize(),s.push(d.x+m*h.x,d.y+m*h.y,d.z+m*h.z),c.push(h.x,h.y,h.z),l.push(e/n,a),u.push(a)}}let _=[];for(let e=0;e<t;e++)for(let t=0;t<n;t++){let r=(n+1)*e+t,i=(n+1)*(e+1)+t,a=(n+1)*(e+1)+t+1,o=(n+1)*e+t+1;_.push(r,i,o,i,a,o)}if(a){e.getPointAt(1,d),e.getTangentAt(1,m).normalize();let i=r(1),a=new w(d.x+m.x*i*.4,d.y+m.y*i*.4,d.z+m.z*i*.4),o=s.length/3;s.push(a.x,a.y,a.z),c.push(m.x,m.y,m.z),l.push(.5,1),u.push(1);let f=t*(n+1);for(let e=0;e<n;e++)_.push(f+e,f+e+1,o)}if(i){e.getPointAt(0,d),e.getTangentAt(0,m).normalize().negate();let t=r(0),i=new w(d.x+m.x*t*.4,d.y+m.y*t*.4,d.z+m.z*t*.4),a=s.length/3;s.push(i.x,i.y,i.z),c.push(m.x,m.y,m.z),l.push(.5,0),u.push(0);for(let e=0;e<n;e++)_.push(e+1,e,a)}let v=new le;return v.setAttribute(`position`,new g(s,3)),v.setAttribute(`normal`,new g(c,3)),v.setAttribute(`uv`,new g(l,2)),v.setAttribute(`aT`,new g(u,1)),v.setIndex(_),v}function Dn(e){let t=Object.keys(e[0].attributes),n=0,r=0;for(let t of e)n+=t.attributes.position.count,r+=t.index?t.index.count:0;let i=new le;for(let r of t){let t=e[0].attributes[r].itemSize,a=new Float32Array(n*t),o=0;for(let n of e){let e=n.attributes[r];a.set(e.array.subarray(0,e.count*t),o),o+=e.count*t}i.setAttribute(r,new T(a,t))}if(r){let t=new(n>65535?Uint32Array:Uint16Array)(r),a=0,o=0;for(let n of e){let e=n.index;for(let n=0;n<e.count;n++)t[a+n]=e.getX(n)+o;a+=e.count,o+=n.attributes.position.count}i.setIndex(new T(t,1))}return i}function On(e,t,n){let r=e.attributes.position.count,i=new Float32Array(r);return i.fill(n),e.setAttribute(t,new T(i,1)),e}function kn(e,t=.5){return new de(e.map(e=>new w(e[0],e[1],e[2])),!1,`catmullrom`,t)}function An({length:e=.95,width:t=.056,segments:n=28,arc:r=.58,droop:i=.88,twist:a=.45,fold:o=.38,wave:s=.016,phase:c=0}={}){let l=new Float32Array((n+1)*7*3),u=new Float32Array((n+1)*7*2),d=new Float32Array((n+1)*7),f=new Float32Array((n+1)*7),p=(t,n)=>{let a=e*(r*Math.sin(t*1.4)-i*t**2.8*.92),o=Math.sin(t*3.8+c)*s*e;return n.set(o,a,e*t)},m=e=>{let n=Math.min(e/.18,1)**.5*.6+.4,r=(1-e)**.45;return t*n*r},h=new w,g=new w,_=new w,v=new w,y=new w,b=new w(0,1,0),x=new w,S=0;for(let e=0;e<=n;e++){let t=e/n;p(t,h),p(Math.min(t+.001,1),g),_.copy(g).sub(h).normalize(),_.lengthSq()<1e-8&&_.set(0,0,1),v.crossVectors(_,b).normalize(),v.lengthSq()<1e-8&&v.set(1,0,0),y.crossVectors(v,_).normalize();let r=a*t*(1+.5*t),i=Math.cos(r),s=Math.sin(r),c=v.x*i+y.x*s,C=v.y*i+y.y*s,ee=v.z*i+y.z*s,w=y.x*i-v.x*s,te=y.y*i-v.y*s,ne=y.z*i-v.z*s,re=m(t);for(let e=0;e<7;e++){let n=e/6,r=(n-.5)*2,i=Math.abs(r),a=-o*re*(i*i),s=(1-Math.min(i*3.5,1))*(re*.08);x.set(h.x+c*re*r+w*(a+s),h.y+C*re*r+te*(a+s),h.z+ee*re*r+ne*(a+s)),l[S*3+0]=x.x,l[S*3+1]=x.y,l[S*3+2]=x.z,u[S*2+0]=n,u[S*2+1]=t,d[S]=t,f[S]=r,S++}}let C=[];for(let e=0;e<n;e++)for(let t=0;t<6;t++){let n=e*7+t,r=(e+1)*7+t,i=(e+1)*7+t+1,a=e*7+t+1;C.push(n,r,a,r,i,a)}let ee=new le;return ee.setAttribute(`position`,new T(l,3)),ee.setAttribute(`uv`,new T(u,2)),ee.setAttribute(`aT`,new T(d,1)),ee.setAttribute(`aSide`,new T(f,1)),ee.setIndex(C),ee.computeVertexNormals(),ee}function jn(e,{segments:t=28}={}){let n=[],r=new x,i=new ie,a=new _;e.forEach((e,o)=>{let s=An({segments:t,length:e.length,width:e.width,arc:e.arc,droop:e.droop,twist:e.twist,fold:e.fold??.38,wave:e.wave??.016,phase:o*1.7});a.set(-e.pitch,e.angle,e.roll||0,`YXZ`),i.setFromEuler(a),r.compose(new w(e.at[0],e.at[1],e.at[2]),i,new w(1,1,1)),s.applyMatrix4(r);let c=s.attributes.position.count,l=new Float32Array(c),u=new Float32Array(c),d=new Float32Array(c);l.fill(o*1.37+o%3*.7),u.fill(e.stiff??1),d.fill(e.at[1]),s.setAttribute(`aPhase`,new T(l,1)),s.setAttribute(`aStiff`,new T(u,1)),s.setAttribute(`aBase`,new T(d,1)),n.push(s)});let o=Dn(n);return n.forEach(e=>e.dispose()),o.computeBoundingSphere(),o}function Mn({segments:e=10,rings:t=14}={}){let n=[];for(let e=0;e<=t;e++){let r=e/t,i=0;if(r<.08)i=.05+r/.08*.15;else if(r<.88){let e=(r-.08)/.8;i=Math.sin(Math.PI*e**.72)**.65*.44+.04}else i=(1-(r-.88)/.12)*.16+.002;n.push(new ce(Math.max(i,6e-4),r))}let r=new C(n,e);return r.scale(1,1,.62),r}function Nn({origin:e=[0,2,0],originTangent:t=[0,1,0],length:n=.58,branches:r=10,radial:i=6,seed:a=3,scale:o=1,lean:s=[.06,-.02]}={}){let c=Re(a),[l,u,d]=e,[f,p,m]=t,h=n*o,g=Math.atan2(s[1],s[0]),_=kn([[l,u,d],[l+f*.28*h+s[0]*.15*h,u+p*.28*h,d+m*.28*h+s[1]*.15*h],[l+f*.62*h+s[0]*.65*h,u+p*.52*h-.04*h,d+m*.62*h+s[1]*.65*h],[l+f*.9*h+s[0]*1.35*h,u+p*.68*h-.2*h,d+m*.9*h+s[1]*1.35*h]]),v=[En(_,{samples:32,radial:i,radius:e=>(.0075*(1-e*.72)**.85+.0018)*o,capEnd:!0,capStart:!1})],y=[],b=[],S=new w(0,1,0),C=new w,ee=new w,te=new ie,ne=new w,re=(e,t,n,r)=>{let i=new w,a=new w;e.getPointAt(Math.min(t,1),i),e.getTangentAt(Math.min(t+.02,1),a);let s=-Math.sin(r)*Math.cos(n),l=Math.cos(r)*Math.cos(n),u=(.018+c()*.012)*o,d=new w(i.x+(a.x*.35+s*.65)*u*.5,i.y+(a.y*.35-.32)*u*.5,i.z+(a.z*.35+l*.65)*u*.5),f=new w(i.x+(a.x*.45+s*.75)*u,i.y+(a.y*.45-.68)*u,i.z+(a.z*.45+l*.75)*u),p=kn([[i.x,i.y,i.z],[d.x,d.y,d.z],[f.x,f.y,f.z]]);v.push(En(p,{samples:6,radial:4,radius:e=>(.0016*(1-.42*e)+6e-4)*o,capEnd:!0})),p.getTangentAt(1,ee),ee.set(ee.x*.65+s*.35,ee.y*.75-.52,ee.z*.65+l*.35),ee.normalize(),te.setFromUnitVectors(S,ee);let m=(.05+c()*.012)*o;ne.set(m*.34,m,m*.34);let h=new x().compose(f.clone(),te.clone(),ne);y.push(h),b.push(c())};for(let e=0;e<r;e++){let t=.1+e/r*.86;_.getPointAt(t,C);let n=g+((e/(r-1)-.5)*2.2+(c()-.5)*.25),a=.4+t*.52,s=h*(.45-t*.16)*(.9+c()*.2),l=Math.cos(n)*s,u=Math.sin(n)*s,d=kn([[C.x,C.y,C.z],[C.x+l*.36,C.y+s*(.46-a*.3),C.z+u*.36],[C.x+l*.74,C.y+s*(.36-a*.75),C.z+u*.74],[C.x+l,C.y+s*(.15-a*1.2),C.z+u]]);v.push(En(d,{samples:16,radial:Math.max(4,i-2),radius:e=>(.0036*(1-e*.65)**.8+.0012)*o,capEnd:!0}));let f=t<.65?2+ +(c()>.4):1;for(let e=0;e<f;e++){let t=.22+e*.24+c()*.08,r=new w,i=new w;d.getPointAt(Math.min(t,.85),r),d.getTangentAt(Math.min(t+.02,.85),i);let a=(e%2==0?1:-1)*(.45+c()*.35),l=-Math.sin(n)*a,u=Math.cos(n)*a,f=s*(.38+c()*.18),p=kn([[r.x,r.y,r.z],[r.x+(i.x*.5+l*.5)*f*.5,r.y+(i.y*.5-.25)*f*.5,r.z+(i.z*.5+u*.5)*f*.5],[r.x+(i.x*.6+l*.7)*f,r.y+(i.y*.6-.6)*f,r.z+(i.z*.6+u*.7)*f]]);v.push(En(p,{samples:10,radial:4,radius:e=>(.0018*(1-e*.6)**.8+8e-4)*o,capEnd:!0}));let m=2+Math.floor(c()*2);for(let e=0;e<m;e++)re(p,.3+e/m*.65+(c()-.5)*.1,(e%2==0?1:-1)*(.6+c()*.4),n)}let p=3+Math.floor(c()*3);for(let e=0;e<p;e++)re(d,.55+e/p*.42+(c()-.5)*.08,(e%2==0?1:-1)*(.55+c()*.45),n)}re(_,.98,.2,g);let ae=Dn(v);v.forEach(e=>e.dispose());let oe=new Float32Array(y.length*16);return y.forEach((e,t)=>e.toArray(oe,t*16)),{stems:ae,instanceMatrix:oe,rand:new Float32Array(b),count:y.length,tip:_.getPointAt(1).toArray()}}var Pn=(e,t,n)=>{let r=Math.cos(e),i=Math.sin(e),a=e=>.03+t*e;return[[r*.025,0,i*.025],[r*a(.25),n*.28,i*a(.25)],[r*a(.55),n*.58,i*a(.55)],[r*a(.82),n*.84,i*a(.82)],[r*a(.96),n,i*a(.96)]]};function Fn({leafSegments:e=28,radial:t=8,seed:n=11}={}){let r=Re(n),i=2.05,a=kn([[0,0,0],[.01,.48,-.015],[.024,1.02,.008],[.038,1.55,.002],[.048,i,-.02]]),o=[{angle:.55,lean:.18,h:1.75,panicle:.8},{angle:1.52,lean:.22,h:1.55,panicle:.65},{angle:2.45,lean:.16,h:1.68,panicle:.72},{angle:3.38,lean:.24,h:1.48,panicle:.58},{angle:4.3,lean:.2,h:1.62,panicle:.7},{angle:5.25,lean:.15,h:1.7,panicle:.75},{angle:1.05,lean:.3,h:1.05,panicle:0},{angle:3.95,lean:.28,h:.95,panicle:0}],s=e=>.0165*(1-.42*e**.85)+.0015,c=e=>.014*(1-.44*e**.85)+.0012,l=[En(a,{samples:48,radial:t,radius:s,capEnd:!1,capStart:!0})],u=[],d=new w,f=new w;[{f:.1,len:.75,width:.052,pitch:1.05,arc:.58,droop:.95,twist:.35,angle:.35},{f:.22,len:.92,width:.058,pitch:.98,arc:.6,droop:.9,twist:.4,angle:2.75},{f:.36,len:1.08,width:.062,pitch:.92,arc:.62,droop:.85,twist:.45,angle:5.15},{f:.5,len:1.15,width:.064,pitch:.86,arc:.58,droop:.8,twist:.48,angle:1.25},{f:.64,len:1.05,width:.06,pitch:.78,arc:.54,droop:.72,twist:.42,angle:3.65},{f:.78,len:.88,width:.054,pitch:.68,arc:.48,droop:.6,twist:.35,angle:6.05},{f:.92,len:.72,width:.046,pitch:.38,arc:.32,droop:.32,twist:.2,angle:5.18,stiff:1.25}].forEach(e=>{a.getPointAt(e.f,d);let t=s(e.f)+.0012,n=d.x+Math.cos(e.angle)*t,i=d.z+Math.sin(e.angle)*t;u.push({at:[n,d.y,i],angle:e.angle,pitch:e.pitch,length:e.len*(.95+r()*.1),width:e.width,arc:e.arc+r()*.08,droop:e.droop+r()*.1,twist:e.twist+r()*.15,roll:(r()-.5)*.15,stiff:e.stiff??1-e.f*.3})});let p=[];o.forEach((e,n)=>{let i=kn(Pn(e.angle,e.lean,e.h));l.push(En(i,{samples:36,radial:Math.max(6,t-1),radius:c,capEnd:e.panicle<=0,capStart:!0})),(e.panicle>0?[.2,.42,.65,.86]:[.25,.52,.78]).forEach((t,n)=>{i.getPointAt(t,d);let a=t>.8&&e.panicle>0,o=(.65+n*.12)*(e.h/1.7),s=e.angle+(a?.75:n*2.2+.45),l=c(t)+.001,f=d.x+Math.cos(s)*l,p=d.z+Math.sin(s)*l;u.push({at:[f,d.y,p],angle:s,pitch:a?.4:.75+n*.1,length:o*(.9+r()*.2),width:.046*(.9+r()*.2),arc:a?.35:.5+r()*.1,droop:a?.38:.78+r()*.15,twist:.35+r()*.25,roll:(r()-.5)*.2,stiff:a?1.2:.95})}),e.panicle>0&&(i.getPointAt(1,d),i.getTangentAt(1,f).normalize(),p.push(Nn({origin:[d.x,d.y,d.z],originTangent:[f.x,f.y,f.z],length:.46,branches:8,radial:Math.max(5,t-2),seed:19+n*7,scale:e.panicle,lean:[Math.cos(e.angle)*.12,Math.sin(e.angle)*.12]})))}),a.getPointAt(1,d),a.getTangentAt(1,f).normalize(),p.unshift(Nn({origin:[d.x,d.y,d.z],originTangent:[f.x,f.y,f.z],length:.56,branches:11,radial:t,seed:5,scale:1,lean:[.1,.04]}));let m=Dn(l);l.forEach(e=>e.dispose());let h=Dn(p.map(e=>e.stems));p.forEach(e=>e.stems.dispose());let g=0;p.forEach(e=>g+=e.count);let _=new Float32Array(g*16),v=new Float32Array(g),y=0;return p.forEach(e=>{_.set(e.instanceMatrix,y*16),v.set(e.rand,y),y+=e.count}),{culms:m,leaves:jn(u,{segments:e}),panicleStems:h,grains:{instanceMatrix:_,rand:v,count:g},height:i,panicleTip:p[0].tip}}var In={plant:null,dna:null,grain:null};function Ln(e,t){In[e]=t}var Rn=new Map;function zn(e){return Rn.get(e)}var R=i();function Bn({profile:e,children:t}){let n=(0,A.useRef)(),r=(0,A.useRef)(),i=(0,A.useMemo)(()=>Fn({leafSegments:e.leafSegments,radial:e.tubeRadial}),[e]),a=(0,A.useMemo)(()=>({leaf:Lt({spec:.34}),culm:Rt({nodes:7,flow:0,flowColor:L.lime,flowSpeed:.17}),panicle:Rt({colorA:L.panicleA,colorB:L.panicleB,spec:.3}),spikelet:zt()}),[]),o=(0,A.useMemo)(()=>xn(Mn({segments:e.tier===`low`?6:9,rings:e.tier===`low`?7:10}),a.spikelet,i.grains.instanceMatrix,i.grains.count,{aInstRand:i.grains.rand}),[i,a,e]);return(0,A.useEffect)(()=>(Ln(`plant`,n.current),()=>Ln(`plant`,null)),[]),(0,A.useEffect)(()=>()=>{i.culms.dispose(),i.leaves.dispose(),i.panicleStems.dispose(),o.geometry.dispose(),Object.values(a).forEach(e=>e.dispose())},[i,a,o]),s(()=>{let e=j.p,t=n.current;if(!t)return;t.rotation.y=Pe(Se,e),t.position.y=Pe(Ce,e);let i=Pe(we,e);t.scale.setScalar(i);let o=Pe(Ee,e);Ft.uFade.value=o,r.current.visible=o>.008,a.culm.uniforms.uFlow.value=Le(e,.54,.74,.06,.06)*.55}),(0,R.jsxs)(`group`,{ref:n,children:[(0,R.jsxs)(`group`,{ref:r,children:[(0,R.jsx)(`mesh`,{geometry:i.culms,material:a.culm}),(0,R.jsx)(`mesh`,{geometry:i.leaves,material:a.leaf}),(0,R.jsx)(`mesh`,{geometry:i.panicleStems,material:a.panicle}),(0,R.jsx)(`primitive`,{object:o})]}),t]})}function Vn(e,t=Re(77)){return(0,A.useMemo)(()=>{let n=new Float32Array(e*3);for(let r=0;r<e;r++){let e=.4+t()**.6*7,i=t()*Math.PI*2;n[r*3+0]=Math.cos(i)*e,n[r*3+1]=(t()-.2)*4.2,n[r*3+2]=Math.sin(i)*e}return{position:n,aSeed:wn(e,t),aScale:wn(e,t,1.4,.35),aTint:wn(e,t)}},[e])}function Hn({profile:e}){let t=(0,A.useRef)(),n=(0,A.useMemo)(()=>Ut(),[]),r=(0,A.useMemo)(()=>new se(62,32,20),[]),i=Vn(e.dust,Re(77)),a=(0,A.useMemo)(()=>fn({colorA:L.bone,colorB:L.lime,size:e.isMobile?.014:.011,opacity:.3,drift:.11,rise:.016,span:4.8,flicker:.55,glow:.45}),[e]),o=(0,A.useMemo)(()=>Sn(a,i),[a,i]);return(0,A.useEffect)(()=>()=>{r.dispose(),n.dispose(),o.geometry.dispose(),a.dispose()},[r,n,o,a]),s(({camera:e})=>{let r=j.p;t.current.position.copy(e.position),n.uniforms.uHaze.value=.15+at.atmo*.9;let i=at.atmo*(1-Me(.5,.64,r)),s=Math.min(at.particleDensity,1);a.uniforms.uOpacity.value=(.2+.48*s)*i,o.visible=i>.01}),(0,R.jsxs)(`group`,{children:[(0,R.jsx)(`mesh`,{ref:t,geometry:r,material:n,frustumCulled:!1}),(0,R.jsx)(`group`,{position:[0,1.35,0],children:(0,R.jsx)(`primitive`,{object:o})})]})}function Un({variant:e=0,segments:t=16,seed:n=23}={}){let r=Re(n+e*37);return jn([{at:[0,0,0],angle:.45+(r()-.5)*.2,pitch:.32+r()*.08,length:1.15*(.95+r()*.1),width:.042,arc:.32,droop:.38,twist:.22,stiff:1.25},{at:[.008,0,-.006],angle:3.14+(r()-.5)*.2,pitch:.36+r()*.08,length:1.08*(.95+r()*.1),width:.04,arc:.35,droop:.42,twist:.25,stiff:1.2},{at:[.015,-.005,.012],angle:1.35+(r()-.5)*.25,pitch:.62+r()*.1,length:.98*(.92+r()*.16),width:.046,arc:.52,droop:.68,twist:.35,stiff:1},{at:[-.012,-.005,.016],angle:2.45+(r()-.5)*.25,pitch:.68+r()*.1,length:.95*(.92+r()*.16),width:.045,arc:.55,droop:.72,twist:.38,stiff:.95},{at:[-.016,-.005,-.014],angle:4.65+(r()-.5)*.25,pitch:.65+r()*.1,length:1.02*(.92+r()*.16),width:.048,arc:.5,droop:.65,twist:.32,stiff:1.02},{at:[.022,-.012,-.01],angle:.85+(r()-.5)*.3,pitch:.92+r()*.12,length:.86*(.9+r()*.2),width:.05,arc:.62,droop:.96,twist:.45,stiff:.82},{at:[-.02,-.012,-.018],angle:3.85+(r()-.5)*.3,pitch:.98+r()*.12,length:.82*(.9+r()*.2),width:.048,arc:.65,droop:1.02,twist:.48,stiff:.78},{at:[.006,-.012,.024],angle:5.65+(r()-.5)*.3,pitch:.9+r()*.12,length:.88*(.9+r()*.2),width:.052,arc:.58,droop:.9,twist:.42,stiff:.85}],{segments:t})}function Wn({count:e=280,near:t=36,inner:n=.95,outer:r=16,segments:i=14,seed:a=41}={}){let o=Re(a),s=Un({variant:0,segments:i,seed:19}),c=e+t,l=new Float32Array(c*16),u=new Float32Array(c),d=new Float32Array(c),f=new w,p=new ie,m=new _,h=new w,g=new x,v=0;for(let e=0;e<t&&v<c;e++,v++){let n=e/t*Math.PI*2+(o()-.5)*.4,r=1.15+o()*2.5,i=Math.cos(n)*r,a=Math.sin(n)*r;f.set(i,-.015-o()*.015,a),m.set((o()-.5)*.12,o()*Math.PI*2,(o()-.5)*.12,`YXZ`),p.setFromEuler(m);let s=.95+o()*.35;h.set(s*(.92+o()*.16),s*(.9+o()*.25),s*(.92+o()*.16)),g.compose(f,p,h).toArray(l,v*16),u[v]=o()*Math.PI*2,d[v]=.92+o()*.16}let y=Math.ceil(r/.55),b=[];for(let e=-y;e<=y;e++)for(let t=-y;t<=y;t++){let i=e*.55+(o()-.5)*.22,a=t*.65+(o()-.5)*.22,s=Math.sqrt(i*i+a*a);s>=n&&s<=r&&b.push({x:i,z:a,dist:s})}for(let e=b.length-1;e>0;e--){let t=Math.floor(o()*(e+1)),n=b[e];b[e]=b[t],b[t]=n}for(let e=0;e<b.length&&v<c;e++,v++){let{x:t,z:n,dist:i}=b[e];f.set(t,-.015-o()*.02,n),m.set((o()-.5)*.14,o()*Math.PI*2,(o()-.5)*.14,`YXZ`),p.setFromEuler(m);let a=Math.min(i/r,1),s=.85+(1-a*.25)*(o()*.4);h.set(s*(.9+o()*.2),s*(.85+o()*.3),s*(.9+o()*.2)),g.compose(f,p,h).toArray(l,v*16),u[v]=o()*Math.PI*2;let c=1-a**1.4*.22;d[v]=c*(.85+o()*.2)}return{geometry:s,matrix:l,phase:u,tint:d,count:v}}function Gn({radius:e=30,divisions:t=72}={}){let n=new ae(e*2,e*2,t,t);n.rotateX(-Math.PI/2);let r=n.attributes.position,i=new Float32Array(r.count),a=(e,t)=>{let n=Math.sin(e*.65)*Math.cos(t*.58)*.05,r=Math.sin(e*1.8+t*1.4)*.025,i=Math.sin(e*4.6)*Math.cos(t*4.2)*.015,a=Math.sin(e*9.2+t*8.4)*.008,o=Math.sin(e*.95)*Math.cos(t*1.15)*.02;return n+r+i+a+o};for(let t=0;t<r.count;t++){let n=r.getX(t),o=r.getZ(t),s=Math.sqrt(n*n+o*o),c=Math.min(s/e,1);i[t]=c;let l=1-c**4,u=a(n,o)*l-.018;r.setY(t,u)}return n.setAttribute(`aT`,new T(i,1)),n.computeVertexNormals(),n}function Kn({profile:e}){let t=(0,A.useRef)(),n=(0,A.useMemo)(()=>Wn({count:e.fieldBlades,near:e.nearBlades,outer:e.isMobile?14:20,segments:e.tier===`low`?8:e.tier===`mid`?12:16}),[e]),r=(0,A.useMemo)(()=>Gn({radius:32,divisions:e.tier===`low`?56:80}),[e]),i=(0,A.useMemo)(()=>({blade:Lt({spec:.18,dry:.15}),ground:Bt()}),[]),a=(0,A.useMemo)(()=>xn(n.geometry,i.blade,n.matrix,n.count,{aInstPhase:n.phase,aInstTint:n.tint}),[n,i]);return(0,A.useEffect)(()=>()=>{n.geometry.dispose(),r.dispose(),i.blade.dispose(),i.ground.dispose()},[n,r,i]),s(()=>{let e=j.p;a.visible=Pe(Ee,e)>.01,t.current.visible=e<.88}),(0,R.jsxs)(`group`,{children:[(0,R.jsx)(`primitive`,{object:a}),(0,R.jsx)(`mesh`,{ref:t,geometry:r,material:i.ground,position:[0,0,0]})]})}var qn=[{id:`germination`,group:`plant`,local:[.07,.115,.07],accent:`lime`,side:`right`,code:`Stage 01`,label:`Germination`,meta:`Day 0 — 10`,text:`Seed awakens. The first biological signal begins.`,win:[.095,.158],lead:[58,-46]},{id:`tillering`,group:`plant`,local:[-.19,.66,.1],accent:`lime`,side:`left`,code:`Stage 02`,label:`Tillering`,meta:`Day 20 — 45`,text:`New shoots develop and establish plant strength.`,win:[.148,.208],lead:[62,-40]},{id:`heading`,group:`plant`,local:[.15,1.64,-.06],accent:`lime`,side:`right`,code:`Stage 03`,label:`Heading`,meta:`Day 60 — 75`,text:`The panicle emerges — yield potential begins to reveal itself.`,win:[.198,.252],lead:[70,-44]},{id:`flowering`,group:`plant`,local:[.11,2.24,.06],accent:`bone`,side:`left`,code:`Stage 04`,label:`Flowering`,meta:`Day 75 — 85`,text:`Pollination becomes the critical transition.`,win:[.238,.284],lead:[64,42]},{id:`maturity`,group:`plant`,local:[-.08,2.44,.02],accent:`amber`,side:`right`,code:`Stage 05`,label:`Maturity`,meta:`Day 100 — 120`,text:`Grain fills, hardens and prepares for harvest.`,win:[.272,.322],lead:[66,38]},{id:`soil`,group:`world`,local:[-1.12,.34,.6],accent:`amber`,side:`left`,variant:`node`,label:`Soil`,meta:`pH 6.4`,win:[.322,.436],lead:[40,-26],link:.18},{id:`water`,group:`world`,local:[1.02,.5,.8],accent:`bio`,side:`right`,variant:`node`,label:`Water`,meta:`5 cm`,win:[.328,.436],lead:[40,-24],link:.24},{id:`nutrients`,group:`world`,local:[-.92,1.2,-.4],accent:`lime`,side:`left`,variant:`node`,label:`Nutrients`,meta:`N · P · K`,win:[.334,.436],lead:[42,-22],link:1},{id:`temperature`,group:`world`,local:[1.12,1.6,.28],accent:`bio`,side:`right`,variant:`node`,label:`Temperature`,meta:`28 °C`,win:[.34,.436],lead:[40,-24],link:1.42},{id:`light`,group:`world`,local:[-.6,2.18,.5],accent:`lime`,side:`left`,variant:`node`,label:`Light`,meta:`1120 μmol`,win:[.346,.436],lead:[42,-20],link:2.1},{id:`humidity`,group:`world`,local:[.9,2.08,-.5],accent:`bio`,side:`right`,variant:`node`,label:`Humidity`,meta:`74 %`,win:[.352,.436],lead:[40,-22],link:1.86},{id:`disease`,group:`world`,local:[-1.2,1.72,.16],accent:`amber`,side:`left`,variant:`node`,label:`Disease`,meta:`Blast · risk 12%`,win:[.358,.436],lead:[44,-18],link:1.6},{id:`pests`,group:`world`,local:[1.22,.98,-.3],accent:`amber`,side:`right`,variant:`node`,label:`Pests`,meta:`BPH · low`,win:[.364,.436],lead:[42,-20],link:.78},{id:`n-flow`,group:`world`,local:[.6,-.5,.4],accent:`lime`,side:`right`,label:`Nitrogen`,meta:`Xylem flow`,text:`Growth + leaf development`,win:[.598,.694],lead:[58,-30]},{id:`p-flow`,group:`world`,local:[-.66,-.98,.22],accent:`amber`,side:`left`,label:`Phosphorus`,meta:`Root interface`,text:`Root + energy support`,win:[.612,.694],lead:[60,-26]},{id:`k-flow`,group:`world`,local:[.5,-1.42,-.28],accent:`bio`,side:`right`,label:`Potassium`,meta:`Stress buffer`,text:`Strength + stress tolerance`,win:[.628,.694],lead:[56,30]},{id:`genetics`,group:`dna`,local:[.36,.62,.06],accent:`bone`,side:`right`,variant:`node`,label:`Genetics`,meta:`Oryza sativa`,win:[.806,.892],lead:[46,-26],hideBehind:!0},{id:`cellular`,group:`dna`,local:[-.38,.18,.04],accent:`bio`,side:`left`,variant:`node`,label:`Cellular signals`,meta:`Expression`,win:[.816,.892],lead:[48,-22],hideBehind:!0},{id:`stress`,group:`dna`,local:[.37,-.3,-.05],accent:`bio`,side:`right`,variant:`node`,label:`Stress response`,meta:`Drought · heat`,win:[.828,.892],lead:[46,24],hideBehind:!0},{id:`disease-res`,group:`dna`,local:[-.36,-.72,.05],accent:`amber`,side:`left`,variant:`node`,label:`Disease response`,meta:`Blast · blight`,win:[.84,.892],lead:[48,26],hideBehind:!0},{id:`yield`,group:`dna`,local:[.3,.98,.02],accent:`lime`,side:`right`,variant:`node`,label:`Yield potential`,meta:`Panicle · fill`,win:[.85,.892],lead:[44,-28],hideBehind:!0},{id:`hull`,group:`grain`,local:[.055,.2,.03],accent:`bone`,side:`right`,code:`Layer 01`,label:`Hull`,text:`Protective outer husk`,meta:`Lemma + palea`,win:[.912,.956],lead:[86,-52],hideBehind:!0},{id:`bran`,group:`grain`,local:[.062,-.02,.05],accent:`amber`,side:`right`,code:`Layer 02`,label:`Bran`,text:`Protective nutrient-rich layer`,meta:`Pericarp`,win:[.918,.956],lead:[92,40],hideBehind:!0},{id:`endosperm`,group:`grain`,local:[-.045,.08,.05],accent:`bone`,side:`left`,code:`Layer 03`,label:`Endosperm`,text:`Stored energy for early growth`,meta:`Starch body`,win:[.924,.956],lead:[96,-46],hideBehind:!0},{id:`germ`,group:`grain`,local:[-.05,-.19,.04],accent:`lime`,side:`left`,code:`Layer 04`,label:`Germ / Embryo`,text:`Future plant embryo`,meta:`Scutellum`,win:[.93,.956],lead:[90,44],hideBehind:!0}],Jn=qn.filter(e=>typeof e.link==`number`),Yn={lime:L.lime,bio:L.bio,amber:L.amber,bone:L.bone},Xn=14,Zn=Jn.slice(0,8);function Qn(){let e=(0,A.useRef)(),t=(0,A.useMemo)(()=>{let e=Zn.length,t=new Float32Array(e*3),n=new Float32Array(e),r=new Float32Array(e*3),i=new Float32Array(e*Xn*2*3),a=new Float32Array(e*Xn*2),o=new Float32Array(e*Xn*2),s=new Float32Array(e*Xn*2*3),c=new ne,l=new w,u=new w,d=new w,f=new w,p=new w,m=0,h=0;Zn.forEach((e,g)=>{let[_,v,y]=e.local;t[g*3+0]=_,t[g*3+1]=v,t[g*3+2]=y,n[g]=g,c.set(Yn[e.accent]||L.bone),r[g*3+0]=c.r,r[g*3+1]=c.g,r[g*3+2]=c.b,l.set(0,e.link,0),u.set(_,v,y),d.addVectors(l,u).multiplyScalar(.5),d.y+=.1,d.x+=_*.12,d.z+=y*.12;for(let e=0;e<Xn;e++){let t=e/Xn,n=(e+1)/Xn;$n(l,d,u,t,f),$n(l,d,u,n,p),i[m++]=f.x,i[m++]=f.y,i[m++]=f.z,i[m++]=p.x,i[m++]=p.y,i[m++]=p.z,a[h]=t,o[h]=g,s[h*3+0]=c.r,s[h*3+1]=c.g,s[h*3+2]=c.b,h++,a[h]=n,o[h]=g,s[h*3+0]=c.r,s[h*3+1]=c.g,s[h*3+2]=c.b,h++}});let g=new le;return g.setAttribute(`position`,new T(i,3)),g.setAttribute(`aT`,new T(a,1)),g.setAttribute(`aIdx`,new T(o,1)),g.setAttribute(`aColor`,new T(s,3)),{marks:{position:t,aIdx:n,aColor:r},linkGeo:g}},[]),n=(0,A.useMemo)(()=>{let e=vn({size:.05}),t=yn();return t.uniforms.uFade.value=e.uniforms.uFade.value,{mark:e,link:t}},[]),r=(0,A.useMemo)(()=>({marks:Sn(n.mark,t.marks),links:Cn(t.linkGeo,n.link)}),[t,n]);return(0,A.useEffect)(()=>()=>{r.marks.geometry.dispose(),t.linkGeo.dispose(),n.mark.dispose(),n.link.dispose()},[r,t,n]),s(()=>{let t=j.p,r=n.mark.uniforms.uFade.value,i=0;for(let e=0;e<8;e++){let n=Zn[e],a=n?Le(t,n.win[0],n.win[1],.03,.035):0;r[e]=a,a>i&&(i=a)}e.current.visible=i>.002}),(0,R.jsxs)(`group`,{ref:e,visible:!1,children:[(0,R.jsx)(`primitive`,{object:r.links}),(0,R.jsx)(`primitive`,{object:r.marks})]})}function $n(e,t,n,r,i){let a=1-r;return i.set(a*a*e.x+2*a*r*t.x+r*r*n.x,a*a*e.y+2*a*r*t.y+r*r*n.y,a*a*e.z+2*a*r*t.z+r*r*n.z)}var er=-.05,tr=Ue.soilFloor;function nr({profile:e}){let t=(0,A.useRef)(),n=(0,A.useMemo)(()=>{let t=er-tr,n=new ue(4.4,3.5,t,e.tier===`low`?28:44,1,!0);return n.translate(0,er-t/2,0),n},[e]),r=(0,A.useMemo)(()=>Vt({floor:tr}),[]),i=(0,A.useMemo)(()=>{let t=Re(131),n=e.soilMotes,r=new Float32Array(n*3);for(let e=0;e<n;e++){let n=.12+t()**.55*3.3,i=t()*Math.PI*2;r[e*3+0]=Math.cos(i)*n,r[e*3+1]=(t()-.5)*3.1,r[e*3+2]=Math.sin(i)*n}let i=fn({colorA:L.amber,colorB:L.rootB,size:.0095,opacity:0,drift:.055,rise:-.012,span:3.2,flicker:.4,glow:.35});return{mat:i,object:Sn(i,{position:r,aSeed:wn(n,t),aScale:wn(n,t,1.5,.4),aTint:wn(n,t)})}},[e]),a=(0,A.useMemo)(()=>{let t=Re(311),n=En(kn([[0,-.15,0],[.012,-.05,.01],[-.008,.05,-.006],[.006,.15,.004]]),{samples:14,radial:4,radius:e=>.0072*Math.sin(Math.PI*e)+9e-4}),r=e.micro,i=new Float32Array(r*16),a=new x,o=new ie,s=new _,c=new w,l=new w;for(let e=0;e<r;e++){let n=e%5>=3,r=n?.6+t()*2.1:.7+t()*2.9,u=t()*Math.PI*2;c.set(Math.cos(u)*r,n?-4.1-t()*2.6:-.3-t()*2.7,Math.sin(u)*r),s.set(t()*Math.PI,t()*Math.PI*2,t()*Math.PI,`YXZ`),o.setFromEuler(s);let d=.7+t()*1.6;l.set(d,d*(.8+t()*.9),d),a.compose(c,o,l).toArray(i,e*16)}let u=bn({opacity:0});return{geo:n,mat:u,object:xn(n,u,i,r,{aInstRand:wn(r,t)})}},[e]);return(0,A.useEffect)(()=>()=>{n.dispose(),r.dispose(),i.object.geometry.dispose(),i.mat.dispose(),a.geo.dispose(),a.mat.dispose()},[n,r,i,a]),s(()=>{let e=j.p,n=Oe(at.particleDensity,0,1.2);t.current.visible=e>.38&&e<.92;let r=at.soil;i.mat.uniforms.uOpacity.value=.42*r*(.5+.5*n),i.object.visible=r>.01;let o=Oe(r*.9+at.bio*.8,0,1);a.mat.uniforms.uOpacity.value=.4*o,a.object.visible=o>.015}),(0,R.jsxs)(`group`,{children:[(0,R.jsx)(`mesh`,{ref:t,geometry:n,material:r,visible:!1}),(0,R.jsx)(`group`,{position:[0,-1.7,0],children:(0,R.jsx)(`primitive`,{object:i.object})}),(0,R.jsx)(`primitive`,{object:a.object})]})}var rr=Ve.length;function ir({profile:e,roots:t}){let n=(0,A.useRef)(),r=(0,A.useMemo)(()=>({tube:Rt({colorA:L.rootA,colorB:L.rootB,sway:0,spec:.1,flow:0,flowColor:L.amber,flowSpeed:-.26,fadeU:{value:0}}),strand:pn({colorA:L.rootA,colorB:L.rootB,flowColor:L.amber,opacity:0,reveal:0,tipBias:.62,flow:0,flowSpeed:-.34,sway:0})}),[]),i=(0,A.useMemo)(()=>Cn(t.strands,r.strand),[t,r]),a=(0,A.useMemo)(()=>{let n=Re(59),r=Tn(t.paths(rr),128),i=Math.max(20,Math.round(e.nutrient/rr)),a=i*rr,o=new Float32Array(a*3),s=new Float32Array(a),c=new Float32Array(a),l=new Float32Array(a),u=new Float32Array(a),d=new Float32Array(a*3),f=0;Ve.forEach((e,t)=>{let r=I(e.color);for(let a=0;a<i;a++,f++){let i=.004+n()**1.6*.026,a=n()*Math.PI*2,p=Math.acos(2*n()-1);o[f*3+0]=Math.sin(p)*Math.cos(a)*i,o[f*3+1]=Math.cos(p)*i*.7,o[f*3+2]=Math.sin(p)*Math.sin(a)*i,s[f]=t,c[f]=n(),l[f]=e.speed*(.86+n()*.3),u[f]=.65+n()**2*1.5,d[f*3+0]=r.r,d[f*3+1]=r.g,d[f*3+2]=r.b}});let p=mn({texture:r.texture,cols:r.cols,rows:r.rows,size:e.isMobile?.026:.021});return{mat:p,texture:r.texture,object:Sn(p,{position:o,aPath:s,aOffset:c,aSpeed:l,aScale:u,aColor:d})}},[t,e]);return(0,A.useEffect)(()=>()=>{r.tube.dispose(),r.strand.dispose(),a.object.geometry.dispose(),a.mat.dispose(),a.texture.dispose()},[r,a]),s(()=>{let e=j.p,t=Me(.4,.56,e),o=t*(1-Me(.7,.79,e));r.tube.uniforms.uFade.value=o,n.current.visible=o>.005;let s=Le(e,.55,.75,.05,.07);r.tube.uniforms.uFlow.value=s*.5,r.strand.uniforms.uFlow.value=s*.85,r.strand.uniforms.uReveal.value=ke(-.2,1.24,t),r.strand.uniforms.uOpacity.value=.6*o,i.visible=o>.005,a.mat.uniforms.uOpacity.value=.9*s,a.object.visible=s>.008}),(0,R.jsxs)(`group`,{children:[(0,R.jsx)(`mesh`,{ref:n,geometry:t.tubes,material:r.tube,visible:!1}),(0,R.jsx)(`primitive`,{object:i}),(0,R.jsx)(`primitive`,{object:a.object})]})}function ar({height:e=1.7,radius:t=.34,turns:n=3.15,bases:r=34,radial:i=6,seed:a=7}={}){let o=Re(a),s=e=>.78+.22*Math.sin(Math.PI*e)**.6,c=(r,i,a=new w)=>{let o=r*n*Math.PI*2+i*Math.PI,c=t*s(r);return a.set(Math.cos(o)*c,(r-.5)*e,Math.sin(o)*c)},l=Dn([0,1].map(e=>{let t=[];for(let n=0;n<=72;n++){let r=n/72,i=c(r,e);t.push([i.x,i.y,i.z])}return kn(t,.5)}).map(e=>En(e,{samples:150,radial:i,radius:e=>.0135*(.72+.28*Math.sin(Math.PI*e))}))),u=new Float32Array(r*16),d=new Float32Array(r),f=new Float32Array(r*2*16),p=new Float32Array(r*2),m=new w,g=new w,_=new w,v=new w,y=new w(0,1,0),b=new ie,S=new w,C=new x;for(let e=0;e<r;e++){let t=.035+e/(r-1)*.93;c(t,0,m),c(t,1,g),_.addVectors(m,g).multiplyScalar(.5),v.subVectors(g,m);let n=v.length();b.setFromUnitVectors(y,v.normalize());let i=.0055*(.7+o()*.6);C.compose(_,b,S.set(i,n*.92,i)).toArray(u,e*16),d[e]=o();for(let t=0;t<2;t++){let n=t===0?m:g,r=.019*(.7+o()*.7);C.compose(n,b,S.set(r,r,r)).toArray(f,(e*2+t)*16),p[e*2+t]=o()}}return{strands:l,rung:new ue(1,1,1,5,1,!0),rungMatrix:u,rungRand:d,rungCount:r,node:new h(1,0),nodeMatrix:f,nodeRand:p,nodeCount:r*2,height:e,radius:t,samplePoints(e){let t=new Float32Array(e*3),n=Re(a+3),r=new w;for(let i=0;i<e;i++){let e=n();n()<.62?(c(e,n()<.5?0:1,r),r.x+=(n()-.5)*.035,r.y+=(n()-.5)*.02,r.z+=(n()-.5)*.035):(c(e,0,m),c(e,1,g),r.lerpVectors(m,g,n()),r.x+=(n()-.5)*.05,r.y+=(n()-.5)*.05,r.z+=(n()-.5)*.05),t[i*3+0]=r.x,t[i*3+1]=r.y,t[i*3+2]=r.z}return t}}}var or=Ue.dnaY;function sr({profile:e,roots:t}){let n=(0,A.useRef)(),r=(0,A.useMemo)(()=>ar({height:Ue.dnaHeight,radial:e.tier===`low`?5:6,bases:e.tier===`low`?26:34}),[e]),i=(0,A.useMemo)(()=>({strand:gn({height:Ue.dnaHeight}),rung:_n({height:Ue.dnaHeight,colorA:`#3d8f80`,colorB:L.bio}),node:_n({height:Ue.dnaHeight,colorA:L.bio,colorB:L.lime})}),[]),a=(0,A.useMemo)(()=>(i.rung.uniforms.uPulse.value=.35,{rungs:xn(r.rung,i.rung,r.rungMatrix,r.rungCount,{aInstRand:r.rungRand}),nodes:xn(r.node,i.node,r.nodeMatrix,r.nodeCount,{aInstRand:r.nodeRand})}),[r,i]),o=(0,A.useMemo)(()=>{let n=Re(401),i=e.morph,a=r.samplePoints(i);for(let e=0;e<i;e++)a[e*3+1]+=or;let o=hn({size:e.isMobile?.017:.013});return{mat:o,object:Sn(o,{position:t.samplePoints(i),aTo:a,aSeed:wn(i,n),aScale:wn(i,n,1.6,.5)})}},[r,t,e]),c=(0,A.useMemo)(()=>{let t=Re(433),n=e.dnaAmbient,r=new Float32Array(n*3);for(let e=0;e<n;e++){let n=.35+t()**.7*2.5,i=t()*Math.PI*2;r[e*3+0]=Math.cos(i)*n,r[e*3+1]=(t()-.5)*3.8,r[e*3+2]=Math.sin(i)*n}let i=fn({colorA:L.bio,colorB:L.bone,size:.0075,opacity:0,drift:.075,rise:.008,span:3.9,flicker:.62,glow:.5});return{mat:i,object:Sn(i,{position:r,aSeed:wn(n,t),aScale:wn(n,t,1.4,.35),aTint:wn(n,t)})}},[e]);return(0,A.useEffect)(()=>(Ln(`dna`,n.current),()=>Ln(`dna`,null)),[]),(0,A.useEffect)(()=>()=>{r.strands.dispose(),r.rung.dispose(),r.node.dispose(),i.strand.dispose(),i.rung.dispose(),i.node.dispose(),o.object.geometry.dispose(),o.mat.dispose(),c.object.geometry.dispose(),c.mat.dispose()},[r,i,o,c]),s(()=>{let e=j.p;o.mat.uniforms.uMorph.value=Me(.655,.8,e);let t=Le(e,.655,.9,.04,.055);o.mat.uniforms.uOpacity.value=.85*t,o.object.visible=t>.008;let r=Me(.715,.83,e),a=ke(-.25,1.25,r),s=.45+.75*at.bio;i.strand.uniforms.uReveal.value=a,i.strand.uniforms.uGlow.value=s,i.rung.uniforms.uReveal.value=a,i.rung.uniforms.uGlow.value=s*.85,i.node.uniforms.uReveal.value=a,i.node.uniforms.uGlow.value=s,n.current.visible=r>.004&&e<.955;let l=Oe(at.particleDensity,0,1.3),u=Le(e,.66,.95,.05,.05);c.mat.uniforms.uOpacity.value=.46*u*(.45+.55*l),c.object.visible=u>.01}),(0,R.jsxs)(`group`,{children:[(0,R.jsx)(`primitive`,{object:o.object}),(0,R.jsxs)(`group`,{ref:n,position:[0,or,0],visible:!1,children:[(0,R.jsx)(`mesh`,{geometry:r.strands,material:i.strand}),(0,R.jsx)(`primitive`,{object:a.rungs}),(0,R.jsx)(`primitive`,{object:a.nodes})]}),(0,R.jsx)(`group`,{position:[0,or,0],children:(0,R.jsx)(`primitive`,{object:c.object})})]})}function cr({length:e=.5,widthScale:t=1,rings:n=26,segments:r=44,ridge:i=.03,flatten:a=.74,nerves:o=7}={}){let s=.132*e*t,c=[],l=[],u=[];for(let t=0;t<=n;t++){let d=t/n,f=(d-.5)*e,p=s*Math.sin(Math.PI*d**.9)**.5;for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,n=p*(1+i*Math.sin(t*o)*Math.sin(Math.PI*d));c.push(n*Math.cos(t),f,n*Math.sin(t)*a),l.push(e/r,d),u.push(d)}}let d=[];for(let e=0;e<n;e++)for(let t=0;t<r;t++){let n=(r+1)*e+t,i=(r+1)*(e+1)+t,a=(r+1)*(e+1)+t+1,o=(r+1)*e+t+1;d.push(n,i,o,i,a,o)}let f=new le;return f.setAttribute(`position`,new g(c,3)),f.setAttribute(`uv`,new g(l,2)),f.setAttribute(`aT`,new g(u,1)),f.setIndex(d),f.computeVertexNormals(),f}function lr({length:e,count:t=130,seed:n=9}){let r=Re(n),i=new Float32Array(t*2*3),a=new Float32Array(t*2),o=.132*e,s=0,c=0;for(let n=0;n<t;n++){let t=.28+r()*.68,n=r()*Math.PI*2,l=o*Math.sin(Math.PI*t**.9)**.5,u=(t-.5)*e,d=l*Math.cos(n),f=l*Math.sin(n)*.74,p=e*(.03+r()*.07);i[s++]=d,i[s++]=u,i[s++]=f,i[s++]=d+Math.cos(n)*p*.5,i[s++]=u+p*(.8+r()*.5),i[s++]=f+Math.sin(n)*p*.5,a[c++]=0,a[c++]=1}let l=new le;return l.setAttribute(`position`,new T(i,3)),l.setAttribute(`aT`,new T(a,1)),l}function ur({length:e=.5,quality:t=`high`}={}){let n=t===`high`,r=n?48:30,i=n?28:18,a=cr({length:e,widthScale:1,rings:i,segments:r,ridge:.045,nerves:8}),o=cr({length:e,widthScale:.9,rings:i-6,segments:r-8,ridge:.012,nerves:5}),s=cr({length:e,widthScale:.79,rings:i-8,segments:r-10,ridge:0}),c=new se(.055*e,n?16:10,n?12:8);return c.scale(1,1.55,.78),c.translate(.012*e,-.335*e,0),{hull:a,bran:o,endosperm:s,germ:c,awn:En(kn([[0,.49*e,0],[.012*e,.63*e,.004*e],[.03*e,.76*e,.01*e],[.062*e,.86*e,.016*e]]),{samples:12,radial:5,radius:t=>.0055*e*(1-.85*t)+4e-4}),bristles:lr({length:e,count:n?150:70}),length:e}}var dr=Ue.grainY;function fr({profile:e}){let t=(0,A.useRef)(),n=(0,A.useMemo)(()=>{let t=ur({length:.5,quality:e.tier===`low`?`low`:`high`});return On(t.germ,`aT`,.42),On(t.bristles,`aRand`,.5),t},[e]),r=(0,A.useMemo)(()=>({hull:Ht({colorA:L.hullDeep,colorB:L.hull,wire:.6,noise:1}),bran:Ht({colorA:L.branDeep,colorB:L.bran,cutStart:.082,wire:.22,noise:.55}),endo:Ht({colorA:L.endoDeep,colorB:L.endo,cutStart:.074,wire:.12,noise:.16,translucent:1}),germ:Ht({colorA:L.germDeep,colorB:L.germ,cutStart:.066,noise:.2,translucent:.6,glow:.3}),awn:Ht({colorA:L.hullDeep,colorB:L.spikeTip,noise:.35}),bristle:pn({colorA:L.spikeTip,colorB:L.hull,opacity:0,reveal:1.3,tipBias:.85,sway:0,life:.25})}),[]),i=(0,A.useMemo)(()=>Cn(n.bristles,r.bristle),[n,r]);return(0,A.useEffect)(()=>(Ln(`grain`,t.current),()=>Ln(`grain`,null)),[]),(0,A.useEffect)(()=>()=>{for(let e of[n.hull,n.bran,n.endosperm,n.germ,n.awn,n.bristles])e.dispose();for(let e of Object.values(r))e.dispose()},[n,r]),s(()=>{let e=j.p,n=t.current;n.rotation.y=-Pe(Se,e)+.3+Me(.88,1,e)*.26;let a=Me(.882,.924,e)*(1-Me(.968,.998,e)),o=Me(.905,.945,e);n.visible=a>.004,r.hull.uniforms.uReveal.value=a,r.hull.uniforms.uCut.value=o;for(let e of[`bran`,`endo`,`germ`])r[e].uniforms.uReveal.value=a,r[e].uniforms.uCut.value=o;r.awn.uniforms.uReveal.value=a*.85,r.bristle.uniforms.uOpacity.value=.42*a*(1-o*.85),i.visible=a>.01&&o<.99}),(0,R.jsxs)(`group`,{ref:t,position:[0,dr,0],scale:.92,visible:!1,children:[(0,R.jsx)(`mesh`,{geometry:n.hull,material:r.hull}),(0,R.jsx)(`mesh`,{geometry:n.bran,material:r.bran}),(0,R.jsx)(`mesh`,{geometry:n.endosperm,material:r.endo}),(0,R.jsx)(`mesh`,{geometry:n.germ,material:r.germ}),(0,R.jsx)(`mesh`,{geometry:n.awn,material:r.awn}),(0,R.jsx)(`primitive`,{object:i})]})}function pr(){let e=(0,A.useMemo)(()=>({v:new w,mv:new w,cam:new w,inv:new x}),[]);return s(({camera:t,size:n})=>{let r=j.p,{v:i,mv:a,cam:o,inv:s}=e,c=n.width,l=n.height;for(let e=0;e<qn.length;e++){let n=qn[e],u=Rn.get(n.id);u||(u={x:0,y:0,fade:0,front:!1,depth:0},Rn.set(n.id,u));let d=Le(r,n.win[0],n.win[1],.02,.026);if(d<.002){u.fade=0,u.front=!1;continue}let f=n.group===`world`?null:In[n.group];if(n.group!==`world`&&!f){u.fade=0,u.front=!1;continue}if(i.set(n.local[0],n.local[1],n.local[2]),f&&(f.updateWorldMatrix(!0,!1),i.applyMatrix4(f.matrixWorld),n.hideBehind)){s.copy(f.matrixWorld).invert(),o.copy(t.position).applyMatrix4(s);let e=Math.hypot(n.local[0],n.local[2]),r=Math.hypot(o.x,o.z);if(e>1e-4&&r>1e-4){let t=(n.local[0]*o.x+n.local[2]*o.z)/(e*r);d*=je(-.12,.3,t)}}a.copy(i).applyMatrix4(t.matrixWorldInverse);let p=-a.z;if(p<.04){u.fade=0,u.front=!1;continue}i.project(t),u.x=(i.x*.5+.5)*c,u.y=(-i.y*.5+.5)*l,u.depth=p,u.fade=d,u.front=d>.004&&u.x>-c*.35&&u.x<c*1.35&&u.y>-l*.3&&u.y<l*1.3}}),null}function mr(e,t,n,r,i=5){let a=[[Math.cos(t)*.035,.04,Math.sin(t)*.035]];for(let o=1;o<=i;o++){let s=o/i,c=r*s**.72,l=(e()-.5)*.55*s;a.push([Math.cos(t+l)*c+(e()-.5)*.03,-n*s**.9,Math.sin(t+l)*c+(e()-.5)*.03])}return kn(a)}function hr({tubes:e=46,strands:t=210,depth:n=1.95,radial:r=5,seed:i=23}={}){let a=Re(i),o=[],s=[];for(let t=0;t<e;t++){let i=mr(a,t/e*Math.PI*2+a()*.6,n*(.35+a()*.65),.16+a()*.52);o.push(i),s.push(En(i,{samples:14,radial:r,radius:e=>(.011-.0085*e)*(.6+a()*.7)+.0012}))}let c=Dn(s);s.forEach(e=>e.dispose());let l=t*21,u=new Float32Array(l*2*3),d=new Float32Array(l*2),f=new Float32Array(l*2),p=new w,m=0,h=0;for(let e=0;e<t;e++){let e=o[Math.floor(a()*o.length)],t=a()*.45,n=a()*Math.PI*2,r=.1+a()*.5,i=.25+a()*1.35,s=a(),c=null;for(let a=0;a<22;a++){let o=a/21;e.getPointAt(Math.min(t+o*(1-t),1),p);let l=o**1.35,g=p.x+Math.cos(n+o*2.6)*r*l,_=p.y-i*l*.55,v=p.z+Math.sin(n+o*2.6)*r*l;c&&(u[m++]=c[0],u[m++]=c[1],u[m++]=c[2],u[m++]=g,u[m++]=_,u[m++]=v,d[h]=(a-1)/21,f[h++]=s,d[h]=o,f[h++]=s),c=[g,_,v]}}let g=new le;g.setAttribute(`position`,new T(u,3)),g.setAttribute(`aT`,new T(d,1)),g.setAttribute(`aRand`,new T(f,1));let _=(e,t)=>{let n=o[Math.floor(e/t*o.length)],r=[];for(let e=6;e>=0;e--)n.getPointAt(e/6,p),r.push([p.x,p.y,p.z]);let i=e/t*Math.PI*2;return r.push([.01,.2,0]),r.push([.02,.7,.005]),r.push([.04,1.2,0]),r.push([.055,1.62,-.01]),r.push([.06+Math.cos(i)*.18,1.9+Math.sin(i)*.1,Math.sin(i)*.18]),r.push([.06+Math.cos(i)*.42,2.02+Math.sin(i)*.14,Math.sin(i)*.42]),kn(r,.4)};return{tubes:c,strands:g,primaries:o,paths:e=>Array.from({length:e},(t,n)=>_(n,e)),samplePoints(e){let t=new Float32Array(e*3),n=Re(i+1),r=new w;for(let i=0;i<e;i++)o[Math.floor(n()*o.length)].getPointAt(n(),r),t[i*3+0]=r.x+(n()-.5)*.09,t[i*3+1]=r.y+(n()-.5)*.09,t[i*3+2]=r.z+(n()-.5)*.09;return t}}}function gr({onReady:e}){let t=m(e=>e.gl),n=(0,A.useRef)(0);return s(r=>{let i=j.p;ot(i,r.clock.elapsedTime),Ft.uWind.value=Pe(De,i),Ft.uMature.value=Pe(Te,i),Ft.uViewH.value=t.domElement.height||1080,n.current<4&&(n.current+=1,n.current===4&&e&&e())},0),null}function _r({profile:e,onReady:t}){let n=(0,A.useMemo)(()=>hr({tubes:e.rootTubes,strands:e.rootStrands,radial:e.tier===`low`?4:5}),[e]);return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(gr,{onReady:t}),(0,R.jsx)(pt,{mobile:e.isMobile}),(0,R.jsx)(Hn,{profile:e}),(0,R.jsx)(Kn,{profile:e}),(0,R.jsx)(nr,{profile:e}),(0,R.jsxs)(Bn,{profile:e,children:[(0,R.jsx)(ir,{profile:e,roots:n}),(0,R.jsx)(sr,{profile:e,roots:n}),(0,R.jsx)(fr,{profile:e})]}),(0,R.jsx)(Qn,{}),(0,R.jsx)(pr,{})]})}function vr({profile:e,degraded:t}){let r=e.post,i=r.dof&&!t,a=r.bloom;return(0,R.jsxs)(o,{multisampling:0,enableNormalPass:!1,children:[i?(0,R.jsx)(d,{target:st.target,focusRange:.022,bokehScale:r.bokehScale}):null,a?(0,R.jsx)(p,{intensity:t?.18:.26,luminanceThreshold:.55,luminanceSmoothing:.4,radius:.65,mipmapBlur:!0}):null,r.ca&&!t?(0,R.jsx)(c,{offset:[4e-4,6e-4],radialModulation:!0,modulationOffset:.4}):null,(0,R.jsx)(l,{offset:.42,darkness:.34}),(0,R.jsx)(n,{opacity:.018,premultiply:!0})]})}function yr({profile:e,onReady:t}){let[n,i]=(0,A.useState)(!1);return(0,R.jsxs)(r,{dpr:e.dpr,frameloop:`always`,camera:{fov:33,near:.02,far:140,position:[.62,1.3,3.3]},gl:{antialias:e.tier!==`low`,alpha:!1,powerPreference:`high-performance`,stencil:!1,depth:!0,toneMapping:4,toneMappingExposure:.98},onCreated:({gl:e,scene:t})=>{e.setClearColor(`#050806`,1),t.matrixWorldAutoUpdate=!0},children:[(0,R.jsx)(f,{bounds:()=>[46,61],flipflops:3,onFallback:()=>i(!0)}),(0,R.jsx)(_r,{profile:e,onReady:t}),(0,R.jsx)(vr,{profile:e,degraded:n})]})}function br({ready:e,onDone:t}){let n=(0,A.useRef)(),r=(0,A.useRef)({v:0}),i=(0,A.useRef)(null),[a,o]=(0,A.useState)(!1),s=()=>{n.current&&(n.current.style.width=`${r.current.v*100}%`)};return(0,A.useEffect)(()=>(i.current=O.to(r.current,{v:.82,duration:2.5,ease:`power1.out`,onUpdate:s}),()=>i.current&&i.current.kill()),[]),(0,A.useEffect)(()=>{if(!e)return;i.current&&i.current.kill();let n=O.timeline();return n.to(r.current,{v:1,duration:.55,ease:`power2.out`,onUpdate:s}).add(()=>{o(!0),t&&t()},`+=0.3`),()=>n.kill()},[e,t]),(0,R.jsx)(`div`,{className:`preloader`,"data-done":a?`1`:`0`,"aria-hidden":a,children:(0,R.jsxs)(`div`,{className:`preloader__inner`,children:[(0,R.jsx)(`p`,{className:`preloader__word`,children:`KRISHIVEDA`}),(0,R.jsx)(`div`,{className:`preloader__bar`,children:(0,R.jsx)(`i`,{ref:n})}),(0,R.jsx)(`span`,{className:`preloader__sub`,children:e?`Field ready`:`Growing the field`})]})})}var xr={x:0,y:0,z:0,set(e,t,n){return this.x=e,this.y=t,this.z=n,this}};function Sr({ready:e}){let t=(0,A.useRef)(),n=(0,A.useRef)(),r=(0,A.useRef)([]),i=(0,A.useRef)(),a=(0,A.useRef)(),o=(0,A.useRef)(),s=(0,A.useRef)(),c=(0,A.useRef)(),l=(0,A.useRef)();return(0,A.useEffect)(()=>{let e=0,u={p:-1,chapter:-1,cue:-1,depth:``,light:``,signal:``},d=()=>{e=requestAnimationFrame(d);let f=j.p;if(Math.abs(f-u.p)>4e-4){u.p=f;let e=`${(f*100).toFixed(2)}%`;t.current.style.height=e,n.current.style.top=e,Fe(ye,f,xr);let r=`${xr.y>=0?`+`:`−`}${Math.abs(xr.y).toFixed(2)} M`;r!==u.depth&&(u.depth=r,s.current.textContent=r);let i=`${Math.round(at.sun*100)}%`;i!==u.light&&(u.light=i,c.current.textContent=i);let a=at.bio.toFixed(2);a!==u.signal&&(u.signal=a,l.current.textContent=a)}let p=j.chapter;p!==u.chapter&&(u.chapter=p,i.current.textContent=`${String(p+1).padStart(2,`0`)} / ${String(ze.length).padStart(2,`0`)}`,a.current.textContent=ze[p].name,r.current.forEach((e,t)=>{e&&(e.dataset.on=t<=p?`1`:`0`)}));let m=+(f>.022);m!==u.cue&&(u.cue=m,o.current.dataset.hidden=String(m))};return e=requestAnimationFrame(d),()=>cancelAnimationFrame(e)},[]),(0,R.jsxs)(`div`,{className:`hud`,"data-ready":e?`1`:`0`,"aria-hidden":`true`,children:[(0,R.jsxs)(`div`,{className:`hud__brand`,children:[(0,R.jsxs)(`svg`,{className:`hud__mark`,viewBox:`0 0 20 20`,fill:`none`,stroke:`#a9c86b`,strokeWidth:`1`,children:[(0,R.jsx)(`path`,{d:`M10 18V7`}),(0,R.jsx)(`path`,{d:`M10 9c0-3.4 2.3-5.9 5.6-6.6C15.2 5.9 13.3 8.6 10 9Z`}),(0,R.jsx)(`path`,{d:`M10 12.5C7 12.2 4.8 10.1 4.4 6.6 7.5 7.4 9.6 9.4 10 12.5Z`}),(0,R.jsx)(`circle`,{cx:`10`,cy:`18`,r:`0.9`,fill:`#a9c86b`,stroke:`none`})]}),(0,R.jsx)(`span`,{className:`hud__wordmark`,children:`Krishiveda`}),(0,R.jsx)(`span`,{className:`hud__tag`,children:`Farmer doctor · Paddy intelligence`})]}),(0,R.jsxs)(`div`,{className:`hud__chapter`,children:[(0,R.jsx)(`span`,{className:`hud__chapter-id`,ref:i,children:`01 / 09`}),(0,R.jsx)(`span`,{className:`hud__chapter-name`,ref:a,children:`Paddy Field`})]}),(0,R.jsxs)(`div`,{className:`hud__rail`,children:[(0,R.jsx)(`span`,{className:`hud__rail-line`}),(0,R.jsx)(`span`,{className:`hud__rail-fill`,ref:t}),ze.map((e,t)=>(0,R.jsx)(`span`,{className:`hud__tick`,"data-on":t===0?`1`:`0`,style:{top:`${e.at*100}%`},ref:e=>{r.current[t]=e}},e.id)),(0,R.jsx)(`span`,{className:`hud__rail-knob`,ref:n,style:{top:`0%`}})]}),(0,R.jsxs)(`div`,{className:`hud__cue`,ref:o,"data-hidden":`0`,children:[(0,R.jsx)(`span`,{className:`hud__cue-ring`,children:(0,R.jsx)(`span`,{className:`hud__cue-arrow`})}),(0,R.jsx)(`span`,{className:`hud__cue-label`,children:`Scroll to descend`})]}),(0,R.jsxs)(`div`,{className:`hud__telemetry`,children:[(0,R.jsxs)(`span`,{children:[`Depth `,(0,R.jsx)(`b`,{ref:s,children:`+1.22 M`})]}),(0,R.jsxs)(`span`,{children:[`Sunlight `,(0,R.jsx)(`b`,{ref:c,children:`100%`})]}),(0,R.jsxs)(`span`,{children:[`Bio signal `,(0,R.jsx)(`b`,{ref:l,children:`0.00`})]})]})]})}var Cr=e=>e.split(`
`).map((e,t,n)=>(0,R.jsxs)(`span`,{children:[e,t<n.length-1?(0,R.jsx)(`br`,{}):null]},t));function wr(){let e=(0,A.useRef)([]),t=(0,A.useRef)([]),n=(0,A.useRef)(),r=(0,A.useRef)([]);return(0,A.useEffect)(()=>{let i=O.timeline({paused:!0});if(i.to({},{duration:1},0),Be.forEach((n,r)=>{let a=e.current[r],o=t.current[r];!a||!o||(n.in?(O.set(a,{opacity:0}),O.set(o,{y:30}),i.to(a,{opacity:1,duration:n.in[1]-n.in[0],ease:`power1.out`},n.in[0]),i.to(o,{y:0,duration:n.in[1]-n.in[0],ease:`power2.out`},n.in[0])):(O.set(a,{opacity:1}),O.set(o,{y:0})),i.to(a,{opacity:0,duration:n.out[1]-n.out[0],ease:`power1.in`},n.out[0]),i.to(o,{y:-26,duration:n.out[1]-n.out[0],ease:`power1.in`},n.out[0]))}),n.current){let e=He;O.set(n.current,{opacity:0}),O.set(r.current,{opacity:0,y:14}),i.to(n.current,{opacity:1,duration:e.in[1]-e.in[0],ease:`power1.out`},e.in[0]),i.to(r.current,{opacity:1,y:0,duration:(e.in[1]-e.in[0])*.8,ease:`power2.out`,stagger:(e.in[1]-e.in[0])*.12},e.in[0]),i.to(n.current,{opacity:0,duration:e.out[1]-e.out[0],ease:`power1.in`},e.out[0])}let a=requestAnimationFrame(function e(){a=requestAnimationFrame(e),i.progress(j.p)});return()=>{cancelAnimationFrame(a),i.kill()}},[]),(0,R.jsxs)(`div`,{className:`overlay`,children:[Be.map((n,r)=>(0,R.jsx)(`div`,{className:`block block--${n.layout}`,ref:t=>{e.current[r]=t},children:(0,R.jsxs)(`div`,{ref:e=>{t.current[r]=e},children:[n.kicker?(0,R.jsx)(`p`,{className:`block__kicker`,children:(0,R.jsx)(`span`,{children:n.kicker})}):null,(0,R.jsx)(`h2`,{className:`block__title${n.titleSm?` block__title--sm`:``}`,children:Cr(n.title)}),n.body?(0,R.jsx)(`p`,{className:`block__body`,children:n.body}):null,n.sub?(0,R.jsx)(`p`,{className:`block__sub`,children:n.sub}):null,n.rule?(0,R.jsx)(`span`,{className:`block__rule`}):null,n.data?(0,R.jsx)(`div`,{className:`block__data`,children:n.data.map(e=>(0,R.jsxs)(`span`,{children:[e.k,(0,R.jsx)(`i`,{children:e.v})]},e.k))}):null]})},n.id)),(0,R.jsx)(`div`,{className:`legend`,ref:n,children:Ve.map((e,t)=>(0,R.jsxs)(`div`,{className:`legend__row`,ref:e=>{r.current[t]=e},children:[(0,R.jsx)(`span`,{className:`legend__sym`,children:e.sym}),(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`span`,{className:`legend__name`,children:[(0,R.jsx)(`i`,{className:`legend__dot`,style:{color:e.color}}),e.name]}),(0,R.jsx)(`p`,{className:`legend__note`,children:e.note})]})]},e.sym))})]})}var Tr=8;function Er(){let e=(0,A.useRef)([]),t=(t,n)=>r=>{let i=e.current[t]||(e.current[t]={});i[n]=r};return(0,A.useEffect)(()=>{let t={w:window.innerWidth,h:window.innerHeight,s:1},n=!0,r=()=>{t.w=window.innerWidth,t.h=window.innerHeight,t.s=t.w<760?.6:t.w<1180?.82:1;for(let t of e.current)!t||!t.label||(t.w=t.label.offsetWidth,t.h=t.label.offsetHeight);n=!1},i=()=>{n=!0};window.addEventListener(`resize`,i),document.fonts&&document.fonts.ready&&document.fonts.ready.then(i);let a=requestAnimationFrame(function i(o){a=requestAnimationFrame(i),n&&r();let s=o*.001;for(let n=0;n<qn.length;n++){let r=qn[n],i=e.current[n],a=zn(r.id);if(!i||!i.label||!a)continue;let o=a.front?a.fade:0;if(o<.0025){i.live!==!1&&(i.live=!1,i.g.style.visibility=`hidden`,i.label.style.visibility=`hidden`,i.label.style.opacity=`0`);continue}i.live||(i.live=!0,i.g.style.visibility=`visible`,i.label.style.visibility=`visible`);let c=r.side===`left`?-1:1,l=Math.abs(r.lead[0])*t.s,u=r.lead[1]*t.s,d=a.x,f=a.y,p=d+c*l*.56,m=f+u,h=d+c*l;i.path.setAttribute(`d`,`M${d.toFixed(1)} ${f.toFixed(1)}L${p.toFixed(1)} ${m.toFixed(1)}L${h.toFixed(1)} ${m.toFixed(1)}`),i.path.style.strokeDashoffset=(1-Oe(o*1.7,0,1)).toFixed(3),i.g.style.opacity=o.toFixed(3);let g=Oe(2.1/Math.max(a.depth,.35),.72,1.3),_=d.toFixed(1),v=f.toFixed(1);i.core.setAttribute(`cx`,_),i.core.setAttribute(`cy`,v),i.core.setAttribute(`r`,(1.5*g).toFixed(2)),i.ring.setAttribute(`cx`,_),i.ring.setAttribute(`cy`,v),i.ring.setAttribute(`r`,(3.7*g).toFixed(2));let y=(s*.4+n*.137)%1;i.halo.setAttribute(`cx`,_),i.halo.setAttribute(`cy`,v),i.halo.setAttribute(`r`,((4.2+7*y)*g).toFixed(2)),i.halo.style.opacity=(.6*(1-y)*(1-y)).toFixed(3);let b=i.w||200,x=i.h||40,S=c>0?h+10:h-10-b;S+=(1-Oe(o*1.2,0,1))*c*-7;let C=u<0?m-9-x:m+9;S=Oe(S,Tr,Math.max(Tr,t.w-b-Tr)),C=Oe(C,Tr,Math.max(Tr,t.h-x-Tr)),i.label.style.transform=`translate3d(${S.toFixed(1)}px, ${C.toFixed(1)}px, 0)`,i.label.style.opacity=o.toFixed(3)}});return()=>{cancelAnimationFrame(a),window.removeEventListener(`resize`,i)}},[]),(0,R.jsxs)(`div`,{className:`callouts`,"aria-hidden":`true`,children:[(0,R.jsx)(`svg`,{className:`callouts__svg`,children:qn.map((e,n)=>(0,R.jsxs)(`g`,{className:`co-g`,"data-accent":e.accent,style:{opacity:0,visibility:`hidden`},ref:t(n,`g`),children:[(0,R.jsx)(`path`,{pathLength:`1`,strokeDasharray:`1`,style:{strokeDashoffset:1},ref:t(n,`path`)}),(0,R.jsx)(`circle`,{className:`co-halo`,r:`6`,ref:t(n,`halo`)}),(0,R.jsx)(`circle`,{className:`co-anchor`,r:`3.6`,ref:t(n,`ring`)}),(0,R.jsx)(`circle`,{className:`co-core`,r:`1.5`,ref:t(n,`core`)})]},e.id))}),qn.map((e,n)=>(0,R.jsxs)(`div`,{className:`co${e.variant===`node`?` co--node`:``}`,"data-side":e.side,"data-accent":e.accent,style:{visibility:`hidden`},ref:t(n,`label`),children:[e.code?(0,R.jsx)(`span`,{className:`co__code`,children:e.code}):null,(0,R.jsx)(`span`,{className:`co__label`,children:e.label}),e.text?(0,R.jsx)(`span`,{className:`co__text`,children:e.text}):null,e.meta?(0,R.jsx)(`span`,{className:`co__meta`,children:e.meta}):null]},e.id))]})}var Dr=`/app`;function Or(e){let t=()=>{window.location.href=Dr};if(!e){t();return}O.timeline().to(e,{opacity:1,duration:.44,ease:`power2.in`}).add(t).to(e,{opacity:0,duration:1.1,ease:`power2.out`},`+=0.35`)}var kr=[.952,.994];function Ar(){let e=(0,A.useRef)(),t=(0,A.useRef)(),n=(0,A.useRef)(),r=(0,A.useRef)();return(0,A.useEffect)(()=>{let r=0,i={a:-1,live:-1},a=()=>{r=requestAnimationFrame(a);let o=Me(kr[0],kr[1],j.p);Math.abs(o-i.a)>.002&&(i.a=o,e.current.style.opacity=o.toFixed(3),t.current.style.transform=`translate3d(0, ${((1-o)*26).toFixed(2)}px, 0)`);let s=+(o>.62);s!==i.live&&(i.live=s,e.current.dataset.live=String(s),e.current.setAttribute(`aria-hidden`,s?`false`:`true`),n.current.tabIndex=s?0:-1)};return r=requestAnimationFrame(a),()=>cancelAnimationFrame(r)},[]),(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`div`,{className:`cta`,ref:e,"data-live":`0`,"aria-hidden":`true`,children:(0,R.jsxs)(`div`,{className:`cta__inner`,ref:t,children:[(0,R.jsx)(`p`,{className:`cta__word`,children:`KRISHIVEDA`}),(0,R.jsxs)(`div`,{className:`cta__lines`,children:[(0,R.jsx)(`span`,{children:`Understand.`}),(0,R.jsx)(`span`,{children:`Diagnose.`}),(0,R.jsx)(`span`,{children:`Grow.`})]}),(0,R.jsxs)(`a`,{className:`cta__btn`,href:Dr,ref:n,tabIndex:-1,onClick:e=>{e.preventDefault(),Or(r.current)},children:[(0,R.jsx)(`span`,{children:`Explore Krishiveda`}),(0,R.jsx)(`svg`,{width:`24`,height:`8`,viewBox:`0 0 24 8`,fill:`none`,"aria-hidden":`true`,children:(0,R.jsx)(`path`,{d:`M0 4h21M17.4 0.6 21 4l-3.6 3.4`,stroke:`currentColor`,strokeWidth:`1`,strokeLinecap:`square`})})]}),(0,R.jsx)(`span`,{className:`cta__note`,children:`Platform in build · this door opens at launch`})]})}),(0,R.jsx)(`div`,{className:`enterflash`,ref:r})]})}function jr(){try{let e=document.createElement(`canvas`);return!!(window.WebGLRenderingContext&&(e.getContext(`webgl2`)||e.getContext(`webgl`)||e.getContext(`experimental-webgl`)))}catch{return!1}}function Mr(){return typeof window<`u`&&window.matchMedia?window.matchMedia(`(prefers-reduced-motion: reduce)`).matches:!1}var Nr={high:{tier:`high`,dpr:[1,1.75],fieldBlades:380,nearBlades:48,dust:2400,soilMotes:1700,morph:9e3,dnaAmbient:4600,rootStrands:210,rootTubes:46,micro:44,nutrient:880,leafSegments:26,tubeRadial:7,post:{dof:!1,bloom:!0,ca:!0,bokehScale:3.4}},mid:{tier:`mid`,dpr:[1,1.4],fieldBlades:240,nearBlades:32,dust:1300,soilMotes:900,morph:5e3,dnaAmbient:2400,rootStrands:130,rootTubes:34,micro:26,nutrient:520,leafSegments:20,tubeRadial:6,post:{dof:!1,bloom:!0,ca:!1,bokehScale:2.2}},low:{tier:`low`,dpr:[.85,1.2],fieldBlades:120,nearBlades:18,dust:620,soilMotes:420,morph:2300,dnaAmbient:1100,rootStrands:70,rootTubes:24,micro:14,nutrient:260,leafSegments:15,tubeRadial:5,post:{dof:!1,bloom:!0,ca:!1,bokehScale:1.6}}};function Pr(){if(typeof window>`u`)return Nr.mid;let e=window.innerWidth,t=window.devicePixelRatio||1,n=navigator.hardwareConcurrency||4,r=navigator.deviceMemory||4,i=window.matchMedia&&window.matchMedia(`(hover: none) and (pointer: coarse)`).matches,a=`high`;i||e<860?a=`low`:(e<1500||n<=4||r<=4||t>2.5)&&(a=`mid`);let o={...Nr[a],isMobile:i||e<860};return Mr()&&(o.reducedMotion=!0,o.dust=Math.round(o.dust*.5),o.morph=Math.round(o.morph*.6)),o}function Fr(){return(0,R.jsx)(`div`,{className:`fallback`,children:(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`h1`,{children:`KRISHIVEDA`}),(0,R.jsx)(`p`,{children:`The digital doctor for every crop`}),(0,R.jsxs)(`a`,{className:`cta__btn`,href:Dr,children:[(0,R.jsx)(`span`,{children:`Explore Krishiveda`}),(0,R.jsx)(`svg`,{width:`24`,height:`8`,viewBox:`0 0 24 8`,fill:`none`,"aria-hidden":`true`,children:(0,R.jsx)(`path`,{d:`M0 4h21M17.4 0.6 21 4l-3.6 3.4`,stroke:`currentColor`,strokeWidth:`1`,strokeLinecap:`square`})})]})]})})}function Ir(){let e=(0,A.useMemo)(()=>jr(),[]),t=(0,A.useMemo)(()=>e?Pr():null,[e]),[n,r]=(0,A.useState)(!1),[i,a]=(0,A.useState)(!1),o=(0,A.useCallback)(()=>r(!0),[]),s=(0,A.useCallback)(()=>a(!0),[]);return(0,A.useEffect)(()=>{if(!e)return;Ye({reducedMotion:!!t.reducedMotion});let n=Ze();return n&&n.stop(),()=>Xe()},[e,t]),(0,A.useEffect)(()=>{if(!i)return;let e=Ze();e&&e.start()},[i]),e?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`div`,{className:`kv-stage`,children:(0,R.jsx)(yr,{profile:t,onReady:o})}),(0,R.jsx)(`div`,{id:`scroll-track`}),(0,R.jsx)(wr,{}),(0,R.jsx)(Er,{}),(0,R.jsx)(Sr,{ready:i}),(0,R.jsx)(`div`,{className:`kv-vignette`}),(0,R.jsx)(Ar,{}),(0,R.jsx)(`div`,{className:`kv-grain`}),(0,R.jsx)(br,{ready:n,onDone:s})]}):(0,R.jsx)(Fr,{})}(0,_e.createRoot)(document.getElementById(`root`)).render((0,R.jsx)(A.StrictMode,{children:(0,R.jsx)(Ir,{})}));