var Sm=Object.defineProperty;var xm=s=>{throw TypeError(s)};var Mm=(s,e,t)=>e in s?Sm(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var D=(s,e,t)=>Mm(s,typeof e!="symbol"?e+"":e,t);var Br=(s,e,t)=>e.has(s)?xm("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(s):e.set(s,t);function Tm(s,e){for(var t=0;t<e.length;t++){const n=e[t];if(typeof n!="string"&&!Array.isArray(n)){for(const i in n)if(i!=="default"&&!(i in s)){const r=Object.getOwnPropertyDescriptor(n,i);r&&Object.defineProperty(s,i,r.get?r:{enumerable:!0,get:()=>n[i]})}}}return Object.freeze(Object.defineProperty(s,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();function Ti(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function qd(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Vn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},fo={duration:.5,overwrite:!1,delay:0},_h,Zt,wt,Yn=1e8,yt=1/Yn,Zl=Math.PI*2,Em=Zl/4,Cm=0,$d=Math.sqrt,wm=Math.cos,Am=Math.sin,Yt=function(e){return typeof e=="string"},It=function(e){return typeof e=="function"},Di=function(e){return typeof e=="number"},vh=function(e){return typeof e>"u"},pi=function(e){return typeof e=="object"},Tn=function(e){return e!==!1},yh=function(){return typeof window<"u"},Io=function(e){return It(e)||Yt(e)},Xd=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},cn=Array.isArray,Rm=/random\([^)]+\)/g,Pm=/,\s*/g,su=/(?:-?\.?\d|\.)+/gi,jd=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,or=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,il=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Yd=/[+-]=-?[.\d]+/,km=/[^,'"\[\]\s]+/gi,Dm=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Rt,ai,ec,bh,Hn={},Ea={},Kd,Jd=function(e){return(Ea=vr(e,Hn))&&Rn},Sh=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},po=function(e,t){return!t&&console.warn(e)},Qd=function(e,t){return e&&(Hn[e]=t)&&Ea&&(Ea[e]=t)||Hn},mo=function(){return 0},Im={suppressEvents:!0,isStart:!0,kill:!1},oa={suppressEvents:!0,kill:!1},Lm={suppressEvents:!0},xh={},Zi=[],tc={},Zd,Fn={},sl={},ru=30,aa=[],Mh="",Th=function(e){var t=e[0],n,i;if(pi(t)||It(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=aa.length;i--&&!aa[i].targetTest(t););n=aa[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new xf(e[i],n)))||e.splice(i,1);return e},ks=function(e){return e._gsap||Th(Kn(e))[0]._gsap},ef=function(e,t,n){return(n=e[t])&&It(n)?e[t]():vh(n)&&e.getAttribute&&e.getAttribute(t)||n},En=function(e,t){return(e=e.split(",")).forEach(t)||e},Ut=function(e){return Math.round(e*1e5)/1e5||0},At=function(e){return Math.round(e*1e7)/1e7||0},cr=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},Um=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Ca=function(){var e=Zi.length,t=Zi.slice(0),n,i;for(tc={},Zi.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Eh=function(e){return!!(e._initted||e._startAt||e.add)},tf=function(e,t,n,i){Zi.length&&!Zt&&Ca(),e.render(t,n,!!(Zt&&t<0&&Eh(e))),Zi.length&&!Zt&&Ca()},nf=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(km).length<2?t:Yt(e)?e.trim():e},sf=function(e){return e},Gn=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Fm=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},vr=function(e,t){for(var n in t)e[n]=t[n];return e},ou=function s(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=pi(t[n])?s(e[n]||(e[n]={}),t[n]):t[n]);return e},wa=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},to=function(e){var t=e.parent||Rt,n=e.keyframes?Fm(cn(e.keyframes)):Gn;if(Tn(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Om=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},rf=function(e,t,n,i,r){var o=e[i],a;if(r)for(a=t[r];o&&o[r]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},Ga=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,o=t._next;r?r._next=o:e[n]===t&&(e[n]=o),o?o._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},ns=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Ds=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Nm=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},nc=function(e,t,n,i){return e._startAt&&(Zt?e._startAt.revert(oa):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},Bm=function s(e){return!e||e._ts&&s(e.parent)},au=function(e){return e._repeat?yr(e._tTime,e=e.duration()+e._rDelay)*e:0},yr=function(e,t){var n=Math.floor(e=At(e/t));return e&&n===e?n-1:n},Aa=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Wa=function(e){return e._end=At(e._start+(e._tDur/Math.abs(e._ts||e._rts||yt)||0))},qa=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=At(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Wa(e),n._dirty||Ds(n,e)),e},of=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Aa(e.rawTime(),t),(!t._dur||wo(0,t.totalDuration(),n)-t._tTime>yt)&&t.render(n,!0)),Ds(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-yt}},hi=function(e,t,n,i){return t.parent&&ns(t),t._start=At((Di(n)?n:!n&&Ra(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Rt?Xn(e,n,t):e._time)+t._delay),t._end=At(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),rf(e,t,"_first","_last",e._sort?"_start":0),Ra(t)||(e._recent=t),i||of(e,t),e._ts<0&&qa(e,e._tTime),e},af=function(e,t){return(Hn.ScrollTrigger||Sh("scrollTrigger",t))&&Hn.ScrollTrigger.create(t,e)},lf=function(e,t,n,i,r){if(wh(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!Zt&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Zd!==Nn.frame)return Zi.push(e),e._lazy=[r,i],1},zm=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},Ra=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},Vm=function(e,t,n,i){var r=e.ratio,o=t<0||!t&&(!e._start&&zm(e)&&!(!e._initted&&Ra(e))||(e._ts<0||e._dp._ts<0)&&!Ra(e))?0:1,a=e._rDelay,l=0,c,h,u;if(a&&e._repeat&&(l=wo(0,e._tDur,t),h=yr(l,a),e._yoyo&&h&1&&(o=1-o),h!==yr(e._tTime,a)&&(r=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==r||Zt||i||e._zTime===yt||!t&&e._zTime){if(!e._initted&&lf(e,t,i,n,l))return;for(u=e._zTime,e._zTime=t||(n?yt:0),n||(n=t&&!u),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&nc(e,t,n,!0),e._onUpdate&&!n&&Bn(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&Bn(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&ns(e,1),!n&&!Zt&&(Bn(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},Hm=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},br=function(e,t,n,i){var r=e._repeat,o=At(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=r?r<0?1e10:At(o*(r+1)+e._rDelay*r):o,a>0&&!i&&qa(e,e._tTime=e._tDur*a),e.parent&&Wa(e),n||Ds(e.parent,e),e},lu=function(e){return e instanceof Mn?Ds(e):br(e,e._dur)},Gm={_start:0,endTime:mo,totalDuration:mo},Xn=function s(e,t,n){var i=e.labels,r=e._recent||Gm,o=e.duration()>=Yn?r.endTime(!1):e._dur,a,l,c;return Yt(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(cn(n)?n[0]:n).totalDuration()),a>1?s(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},no=function(e,t,n){var i=Di(t[1]),r=(i?2:1)+(e<2?0:1),o=t[r],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Tn(l.vars.inherit)&&l.parent;o.immediateRender=Tn(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[r-1]}return new Bt(t[0],o,t[r+1])},as=function(e,t){return e||e===0?t(e):t},wo=function(e,t,n){return n<e?e:n>t?t:n},an=function(e,t){return!Yt(e)||!(t=Dm.exec(e))?"":t[1]},Wm=function(e,t,n){return as(n,function(i){return wo(e,t,i)})},ic=[].slice,cf=function(e,t){return e&&pi(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&pi(e[0]))&&!e.nodeType&&e!==ai},qm=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return Yt(i)&&!t||cf(i,1)?(r=n).push.apply(r,Kn(i)):n.push(i)})||n},Kn=function(e,t,n){return wt&&!t&&wt.selector?wt.selector(e):Yt(e)&&!n&&(ec||!Sr())?ic.call((t||bh).querySelectorAll(e),0):cn(e)?qm(e,n):cf(e)?ic.call(e,0):e?[e]:[]},sc=function(e){return e=Kn(e)[0]||po("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Kn(t,n.querySelectorAll?n:n===e?po("Invalid scope")||bh.createElement("div"):e)}},hf=function(e){return e.sort(function(){return .5-Math.random()})},uf=function(e){if(It(e))return e;var t=pi(e)?e:{each:e},n=Is(t.ease),i=t.from||0,r=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,h=i,u=i;return Yt(i)?h=u={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(h=i[0],u=i[1]),function(d,f,g){var _=(g||t).length,m=o[_],p,S,M,y,E,C,A,R,v;if(!m){if(v=t.grid==="auto"?0:(t.grid||[1,Yn])[1],!v){for(A=-Yn;A<(A=g[v++].getBoundingClientRect().left)&&v<_;);v<_&&v--}for(m=o[_]=[],p=l?Math.min(v,_)*h-.5:i%v,S=v===Yn?0:l?_*u/v-.5:i/v|0,A=0,R=Yn,C=0;C<_;C++)M=C%v-p,y=S-(C/v|0),m[C]=E=c?Math.abs(c==="y"?y:M):$d(M*M+y*y),E>A&&(A=E),E<R&&(R=E);i==="random"&&hf(m),m.max=A-R,m.min=R,m.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(v>_?_-1:c?c==="y"?_/v:v:Math.max(v,_/v))||0)*(i==="edges"?-1:1),m.b=_<0?r-_:r,m.u=an(t.amount||t.each)||0,n=n&&_<0?sg(n):n}return _=(m[d]-m.min)/m.max||0,At(m.b+(n?n(_):_)*m.v)+m.u}},rc=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=At(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(Di(n)?0:an(n))}},df=function(e,t){var n=cn(e),i,r;return!n&&pi(e)&&(i=n=e.radius||Yn,e.values?(e=Kn(e.values),(r=!Di(e[0]))&&(i*=i)):e=rc(e.increment)),as(t,n?It(e)?function(o){return r=e(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=Yn,h=0,u=e.length,d,f;u--;)r?(d=e[u].x-a,f=e[u].y-l,d=d*d+f*f):d=Math.abs(e[u]-a),d<c&&(c=d,h=u);return h=!i||c<=i?e[h]:o,r||h===o||Di(o)?h:h+an(o)}:rc(e))},ff=function(e,t,n,i){return as(cn(e)?!t:n===!0?!!(n=0):!i,function(){return cn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},$m=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,o){return o(r)},i)}},Xm=function(e,t){return function(n){return e(parseFloat(n))+(t||an(n))}},jm=function(e,t,n){return mf(e,t,0,1,n)},pf=function(e,t,n){return as(n,function(i){return e[~~t(i)]})},Ym=function s(e,t,n){var i=t-e;return cn(e)?pf(e,s(0,e.length),t):as(n,function(r){return(i+(r-e)%i)%i+e})},Km=function s(e,t,n){var i=t-e,r=i*2;return cn(e)?pf(e,s(0,e.length-1),t):as(n,function(o){return o=(r+(o-e)%r)%r||0,e+(o>i?r-o:o)})},go=function(e){return e.replace(Rm,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(Pm);return ff(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},mf=function(e,t,n,i,r){var o=t-e,a=i-n;return as(r,function(l){return n+((l-e)/o*a||0)})},Jm=function s(e,t,n,i){var r=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!r){var o=Yt(e),a={},l,c,h,u,d;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(cn(e)&&!cn(t)){for(h=[],u=e.length,d=u-2,c=1;c<u;c++)h.push(s(e[c-1],e[c]));u--,r=function(g){g*=u;var _=Math.min(d,~~g);return h[_](g-_)},n=t}else i||(e=vr(cn(e)?[]:{},e));if(!h){for(l in t)Ch.call(a,e,l,"get",t[l]);r=function(g){return Ph(g,a)||(o?e.p:e)}}}return as(n,r)},cu=function(e,t,n){var i=e.labels,r=Yn,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},Bn=function(e,t,n){var i=e.vars,r=i[t],o=wt,a=e._ctx,l,c,h;if(r)return l=i[t+"Params"],c=i.callbackScope||e,n&&Zi.length&&Ca(),a&&(wt=a),h=l?r.apply(c,l):r.call(c),wt=o,h},jr=function(e){return ns(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Zt),e.progress()<1&&Bn(e,"onInterrupt"),e},ar,gf=[],_f=function(e){if(e)if(e=!e.name&&e.default||e,yh()||e.headless){var t=e.name,n=It(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:mo,render:Ph,add:Ch,kill:pg,modifier:fg,rawVars:0},o={targetTest:0,get:0,getSetter:Rh,aliases:{},register:0};if(Sr(),e!==i){if(Fn[t])return;Gn(i,Gn(wa(e,r),o)),vr(i.prototype,vr(r,wa(e,o))),Fn[i.prop=t]=i,e.targetTest&&(aa.push(i),xh[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Qd(t,i),e.register&&e.register(Rn,i,Cn)}else gf.push(e)},St=255,Yr={aqua:[0,St,St],lime:[0,St,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,St],navy:[0,0,128],white:[St,St,St],olive:[128,128,0],yellow:[St,St,0],orange:[St,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[St,0,0],pink:[St,192,203],cyan:[0,St,St],transparent:[St,St,St,0]},rl=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*St+.5|0},vf=function(e,t,n){var i=e?Di(e)?[e>>16,e>>8&St,e&St]:0:Yr.black,r,o,a,l,c,h,u,d,f,g;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Yr[e])i=Yr[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+r+r+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&St,i&St,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&St,e&St]}else if(e.substr(0,3)==="hsl"){if(i=g=e.match(su),!t)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,o=h<=.5?h*(c+1):h+c-h*c,r=h*2-o,i.length>3&&(i[3]*=1),i[0]=rl(l+1/3,r,o),i[1]=rl(l,r,o),i[2]=rl(l-1/3,r,o);else if(~e.indexOf("="))return i=e.match(jd),n&&i.length<4&&(i[3]=1),i}else i=e.match(su)||Yr.transparent;i=i.map(Number)}return t&&!g&&(r=i[0]/St,o=i[1]/St,a=i[2]/St,u=Math.max(r,o,a),d=Math.min(r,o,a),h=(u+d)/2,u===d?l=c=0:(f=u-d,c=h>.5?f/(2-u-d):f/(u+d),l=u===r?(o-a)/f+(o<a?6:0):u===o?(a-r)/f+2:(r-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},yf=function(e){var t=[],n=[],i=-1;return e.split(es).forEach(function(r){var o=r.match(or)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},hu=function(e,t,n){var i="",r=(e+i).match(es),o=t?"hsla(":"rgba(",a=0,l,c,h,u;if(!r)return e;if(r=r.map(function(d){return(d=vf(d,t,1))&&o+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(h=yf(e),l=n.c,l.join(i)!==h.c.join(i)))for(c=e.replace(es,"1").split(or),u=c.length-1;a<u;a++)i+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!c)for(c=e.split(es),u=c.length-1;a<u;a++)i+=c[a]+r[a];return i+c[u]},es=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Yr)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),Qm=/hsl[a]?\(/,bf=function(e){var t=e.join(" "),n;if(es.lastIndex=0,es.test(t))return n=Qm.test(t),e[1]=hu(e[1],n),e[0]=hu(e[0],n,yf(e[1])),!0},_o,Nn=(function(){var s=Date.now,e=500,t=33,n=s(),i=n,r=1e3/240,o=r,a=[],l,c,h,u,d,f,g=function _(m){var p=s()-i,S=m===!0,M,y,E,C;if((p>e||p<0)&&(n+=p-t),i+=p,E=i-n,M=E-o,(M>0||S)&&(C=++u.frame,d=E-u.time*1e3,u.time=E=E/1e3,o+=M+(M>=r?0:r-M),y=1),S||(l=c(_)),y)for(f=0;f<a.length;f++)a[f](E,d,C,m)};return u={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){Kd&&(!ec&&yh()&&(ai=ec=window,bh=ai.document||{},Hn.gsap=Rn,(ai.gsapVersions||(ai.gsapVersions=[])).push(Rn.version),Jd(Ea||ai.GreenSockGlobals||!ai.gsap&&ai||{}),gf.forEach(_f)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(m){return setTimeout(m,o-u.time*1e3+1|0)},_o=1,g(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),_o=0,c=mo},lagSmoothing:function(m,p){e=m||1/0,t=Math.min(p||33,e)},fps:function(m){r=1e3/(m||240),o=u.time*1e3+r},add:function(m,p,S){var M=p?function(y,E,C,A){m(y,E,C,A),u.remove(M)}:m;return u.remove(m),a[S?"unshift":"push"](M),Sr(),M},remove:function(m,p){~(p=a.indexOf(m))&&a.splice(p,1)&&f>=p&&f--},_listeners:a},u})(),Sr=function(){return!_o&&Nn.wake()},ht={},Zm=/^[\d.\-M][\d.\-,\s]/,eg=/["']/g,tg=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,o=n.length,a,l,c;r<o;r++)l=n[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(eg,"").trim():+c,i=l.substr(a+1).trim();return t},ng=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},ig=function(e){var t=(e+"").split("("),n=ht[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[tg(t[1])]:ng(e).split(",").map(nf)):ht._CE&&Zm.test(e)?ht._CE("",e):n},sg=function(e){return function(t){return 1-e(1-t)}},Is=function(e,t){return e&&(It(e)?e:ht[e]||ig(e))||t},Ns=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},o;return En(e,function(a){ht[a]=Hn[a]=r,ht[o=a.toLowerCase()]=n;for(var l in r)ht[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ht[a+"."+l]=r[l]}),r},Sf=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},ol=function s(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),o=r/Zl*(Math.asin(1/i)||0),a=function(h){return h===1?1:i*Math.pow(2,-10*h)*Am((h-o)*r)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:Sf(a);return r=Zl/r,l.config=function(c,h){return s(e,c,h)},l},al=function s(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:Sf(n);return i.config=function(r){return s(e,r)},i};En("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;Ns(s+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});ht.Linear.easeNone=ht.none=ht.Linear.easeIn;Ns("Elastic",ol("in"),ol("out"),ol());(function(s,e){var t=1/e,n=2*t,i=2.5*t,r=function(a){return a<t?s*a*a:a<n?s*Math.pow(a-1.5/e,2)+.75:a<i?s*(a-=2.25/e)*a+.9375:s*Math.pow(a-2.625/e,2)+.984375};Ns("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);Ns("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});Ns("Circ",function(s){return-($d(1-s*s)-1)});Ns("Sine",function(s){return s===1?1:-wm(s*Em)+1});Ns("Back",al("in"),al("out"),al());ht.SteppedEase=ht.steps=Hn.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,o=1-yt;return function(a){return((i*wo(0,o,a)|0)+r)*n}}};fo.ease=ht["quad.out"];En("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return Mh+=s+","+s+"Params,"});var xf=function(e,t){this.id=Cm++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:ef,this.set=t?t.getSetter:Rh},vo=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,br(this,+t.duration,1,1),this.data=t.data,wt&&(this._ctx=wt,wt.data.push(this)),_o||Nn.wake()}var e=s.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,br(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Sr(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(qa(this,n),!r._dp||r.parent||of(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&hi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===yt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),tf(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+au(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+au(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?yr(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-yt?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?Aa(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-yt?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(wo(-Math.abs(this._delay),a,r),i!==!1),Wa(this),Nm(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Sr(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==yt,o;if(r)for(this._tTime-=yt,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+yt){r=!1;break}o=o._next}this.totalTime(i,r)}return this},e.startTime=function(n){if(arguments.length){this._start=At(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&hi(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Tn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Aa(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=Lm);var i=Zt;return Zt=n,Eh(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Zt=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,lu(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,lu(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Xn(this,n),Tn(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Tn(i)),this._dur||(this._zTime=-yt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-yt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-yt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-yt)},e.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this,r=i._prom;return new Promise(function(o){var a=It(n)?n:sf,l=function(){var h=i.then;i.then=null,r&&r(),It(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=h),o(a),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){jr(this)},s})();Gn(vo.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-yt,_prom:0,_ps:!1,_rts:1});var Mn=(function(s){qd(e,s);function e(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=Tn(n.sortChildren),Rt&&hi(n.parent||Rt,Ti(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&af(Ti(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,o){return no(0,arguments,this),this},t.from=function(i,r,o){return no(1,arguments,this),this},t.fromTo=function(i,r,o,a){return no(2,arguments,this),this},t.set=function(i,r,o){return r.duration=0,r.parent=this,to(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Bt(i,r,Xn(this,o),1),this},t.call=function(i,r,o){return hi(this,Bt.delayedCall(0,i,r),o)},t.staggerTo=function(i,r,o,a,l,c,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new Bt(i,o,Xn(this,l)),this},t.staggerFrom=function(i,r,o,a,l,c,h){return o.runBackwards=1,to(o).immediateRender=Tn(o.immediateRender),this.staggerTo(i,r,o,a,l,c,h)},t.staggerFromTo=function(i,r,o,a,l,c,h,u){return a.startAt=o,to(a).immediateRender=Tn(a.immediateRender),this.staggerTo(i,r,a,l,c,h,u)},t.render=function(i,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:At(i),u=this._zTime<0!=i<0&&(this._initted||!c),d,f,g,_,m,p,S,M,y,E,C,A;if(this!==Rt&&h>l&&i>=0&&(h=l),h!==this._tTime||o||u){if(a!==this._time&&c&&(h+=this._time-a,i+=this._time-a),d=h,y=this._start,M=this._ts,p=!M,u&&(c||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(C=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,r,o);if(d=At(h%m),h===l?(_=this._repeat,d=c):(E=At(h/m),_=~~E,_&&_===E&&(d=c,_--),d>c&&(d=c)),E=yr(this._tTime,m),!a&&this._tTime&&E!==_&&this._tTime-E*m-this._dur<=0&&(E=_),C&&_&1&&(d=c-d,A=1),_!==E&&!this._lock){var R=C&&E&1,v=R===(C&&_&1);if(_<E&&(R=!R),a=R?0:h%c?c:h,this._lock=1,this.render(a||(A?0:At(_*m)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&Bn(this,"onRepeat"),this.vars.repeatRefresh&&!A&&(this.invalidate()._lock=1,E=_),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,v&&(this._lock=2,a=R?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!A&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(S=Hm(this,At(a),At(d)),S&&(h-=d-(d=S._start))),this._tTime=h,this._time=d,this._act=!!M,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&h&&c&&!r&&!E&&(Bn(this,"onStart"),this._tTime!==h))return this;if(d>=a&&i>=0)for(f=this._first;f;){if(g=f._next,(f._act||d>=f._start)&&f._ts&&S!==f){if(f.parent!==this)return this.render(i,r,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,r,o),d!==this._time||!this._ts&&!p){S=0,g&&(h+=this._zTime=-yt);break}}f=g}else{f=this._last;for(var b=i<0?i:d;f;){if(g=f._prev,(f._act||b<=f._end)&&f._ts&&S!==f){if(f.parent!==this)return this.render(i,r,o);if(f.render(f._ts>0?(b-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(b-f._start)*f._ts,r,o||Zt&&Eh(f)),d!==this._time||!this._ts&&!p){S=0,g&&(h+=this._zTime=b?-yt:yt);break}}f=g}}if(S&&!r&&(this.pause(),S.render(d>=a?0:-yt)._zTime=d>=a?1:-1,this._ts))return this._start=y,Wa(this),this.render(i,r,o);this._onUpdate&&!r&&Bn(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(y===this._start||Math.abs(M)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&ns(this,1),!r&&!(i<0&&!a)&&(h||a||!l)&&(Bn(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var o=this;if(Di(r)||(r=Xn(this,r,i)),!(i instanceof vo)){if(cn(i))return i.forEach(function(a){return o.add(a,r)}),this;if(Yt(i))return this.addLabel(i,r);if(It(i))i=Bt.delayedCall(0,i);else return this}return this!==i?hi(this,i,r):this},t.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-Yn);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Bt?r&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},t.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},t.remove=function(i){return Yt(i)?this.removeLabel(i):It(i)?this.killTweensOf(i):(i.parent===this&&Ga(this,i),i===this._recent&&(this._recent=this._last),Ds(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=At(Nn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=Xn(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,o){var a=Bt.delayedCall(0,r||mo,o);return a.data="isPause",this._hasPause=1,hi(this,a,Xn(this,i))},t.removePause=function(i){var r=this._first;for(i=Xn(this,i);r;)r._start===i&&r.data==="isPause"&&ns(r),r=r._next},t.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)ji!==a[l]&&a[l].kill(i,r);return this},t.getTweensOf=function(i,r){for(var o=[],a=Kn(i),l=this._first,c=Di(r),h;l;)l instanceof Bt?Um(l._targets,a)&&(c?(!ji||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(h=l.getTweensOf(a,r)).length&&o.push.apply(o,h),l=l._next;return o},t.tweenTo=function(i,r){r=r||{};var o=this,a=Xn(o,i),l=r,c=l.startAt,h=l.onStart,u=l.onStartParams,d=l.immediateRender,f,g=Bt.to(o,Gn({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||yt,onStart:function(){if(o.pause(),!f){var m=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==m&&br(g,m,0,1).render(g._time,!0,!0),f=1}h&&h.apply(g,u||[])}},r));return d?g.render(0):g},t.tweenFromTo=function(i,r,o){return this.tweenTo(r,Gn({startAt:{time:Xn(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),cu(this,Xn(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),cu(this,Xn(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+yt)},t.shiftChildren=function(i,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=At(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=i);return Ds(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Ds(this)},t.totalDuration=function(i){var r=0,o=this,a=o._last,l=Yn,c,h,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(u=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,hi(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(r-=h,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=At(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;br(o,o===Rt&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(Rt._ts&&(tf(Rt,Aa(i,Rt)),Zd=Nn.frame),Nn.frame>=ru){ru+=Vn.autoSleep||120;var r=Rt._first;if((!r||!r._ts)&&Vn.autoSleep&&Nn._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||Nn.sleep()}}},e})(vo);Gn(Mn.prototype,{_lock:0,_hasPause:0,_forcing:0});var rg=function(e,t,n,i,r,o,a){var l=new Cn(this._pt,e,t,0,1,wf,null,r),c=0,h=0,u,d,f,g,_,m,p,S;for(l.b=n,l.e=i,n+="",i+="",(p=~i.indexOf("random("))&&(i=go(i)),o&&(S=[n,i],o(S,e,t),n=S[0],i=S[1]),d=n.match(il)||[];u=il.exec(i);)g=u[0],_=i.substring(c,u.index),f?f=(f+1)%5:_.substr(-5)==="rgba("&&(f=1),g!==d[h++]&&(m=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:_||h===1?_:",",s:m,c:g.charAt(1)==="="?cr(m,g)-m:parseFloat(g)-m,m:f&&f<4?Math.round:0},c=il.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(Yd.test(i)||p)&&(l.e=0),this._pt=l,l},Ch=function(e,t,n,i,r,o,a,l,c,h){It(i)&&(i=i(r||0,e,o));var u=e[t],d=n!=="get"?n:It(u)?c?e[t.indexOf("set")||!It(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():u,f=It(u)?c?hg:Ef:Ah,g;if(Yt(i)&&(~i.indexOf("random(")&&(i=go(i)),i.charAt(1)==="="&&(g=cr(d,i)+(an(d)||0),(g||g===0)&&(i=g))),!h||d!==i||oc)return!isNaN(d*i)&&i!==""?(g=new Cn(this._pt,e,t,+d||0,i-(d||0),typeof u=="boolean"?dg:Cf,0,f),c&&(g.fp=c),a&&g.modifier(a,this,e),this._pt=g):(!u&&!(t in e)&&Sh(t,i),rg.call(this,e,t,d,i,f,l||Vn.stringFilter,c))},og=function(e,t,n,i,r){if(It(e)&&(e=io(e,r,t,n,i)),!pi(e)||e.style&&e.nodeType||cn(e)||Xd(e))return Yt(e)?io(e,r,t,n,i):e;var o={},a;for(a in e)o[a]=io(e[a],r,t,n,i);return o},Mf=function(e,t,n,i,r,o){var a,l,c,h;if(Fn[e]&&(a=new Fn[e]).init(r,a.rawVars?t[e]:og(t[e],i,r,o,n),n,i,o)!==!1&&(n._pt=l=new Cn(n._pt,r,e,0,1,a.render,a,0,a.priority),n!==ar))for(c=n._ptLookup[n._targets.indexOf(r)],h=a._props.length;h--;)c[a._props[h]]=l;return a},ji,oc,wh=function s(e,t,n){var i=e.vars,r=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,u=i.yoyoEase,d=i.keyframes,f=i.autoRevert,g=e._dur,_=e._startAt,m=e._targets,p=e.parent,S=p&&p.data==="nested"?p.vars.targets:m,M=e._overwrite==="auto"&&!_h,y=e.timeline,E=i.easeReverse||u,C,A,R,v,b,P,B,O,H,ee,$,J,X;if(y&&(!d||!r)&&(r="none"),e._ease=Is(r,fo.ease),e._rEase=E&&(Is(E)||e._ease),e._from=!y&&!!i.runBackwards,e._from&&(e.ratio=1),!y||d&&!i.stagger){if(O=m[0]?ks(m[0]).harness:0,J=O&&i[O.prop],C=wa(i,xh),_&&(_._zTime<0&&_.progress(1),t<0&&h&&a&&!f?_.render(-1,!0):_.revert(h&&g?oa:Im),_._lazy=0),o){if(ns(e._startAt=Bt.set(m,Gn({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!_&&Tn(l),startAt:null,delay:0,onUpdate:c&&function(){return Bn(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Zt||!a&&!f)&&e._startAt.revert(oa),a&&g&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(h&&g&&!_){if(t&&(a=!1),R=Gn({overwrite:!1,data:"isFromStart",lazy:a&&!_&&Tn(l),immediateRender:a,stagger:0,parent:p},C),J&&(R[O.prop]=J),ns(e._startAt=Bt.set(m,R)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Zt?e._startAt.revert(oa):e._startAt.render(-1,!0)),e._zTime=t,!a)s(e._startAt,yt,yt);else if(!t)return}for(e._pt=e._ptCache=0,l=g&&Tn(l)||l&&!g,A=0;A<m.length;A++){if(b=m[A],B=b._gsap||Th(m)[A]._gsap,e._ptLookup[A]=ee={},tc[B.id]&&Zi.length&&Ca(),$=S===m?A:S.indexOf(b),O&&(H=new O).init(b,J||C,e,$,S)!==!1&&(e._pt=v=new Cn(e._pt,b,H.name,0,1,H.render,H,0,H.priority),H._props.forEach(function(ue){ee[ue]=v}),H.priority&&(P=1)),!O||J)for(R in C)Fn[R]&&(H=Mf(R,C,e,$,b,S))?H.priority&&(P=1):ee[R]=v=Ch.call(e,b,R,"get",C[R],$,S,0,i.stringFilter);e._op&&e._op[A]&&e.kill(b,e._op[A]),M&&e._pt&&(ji=e,Rt.killTweensOf(b,ee,e.globalTime(t)),X=!e.parent,ji=0),e._pt&&l&&(tc[B.id]=1)}P&&Af(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!X,d&&t<=0&&y.render(Yn,!0,!0)},ag=function(e,t,n,i,r,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],h,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(h=d[f][t],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==t&&h.fp!==t;)h=h._next;if(!h)return oc=1,e.vars[t]="+=0",wh(e,a),oc=0,l?po(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(f=c.length;f--;)u=c[f],h=u._pt||u,h.s=(i||i===0)&&!r?i:h.s+(i||0)+o*h.c,h.c=n-h.s,u.e&&(u.e=Ut(n)+an(u.e)),u.b&&(u.b=h.s+an(u.b))},lg=function(e,t){var n=e[0]?ks(e[0]).harness:0,i=n&&n.aliases,r,o,a,l;if(!i)return t;r=vr({},t);for(o in i)if(o in r)for(l=i[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},cg=function(e,t,n,i){var r=t.ease||i||"power1.inOut",o,a;if(cn(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:r})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:r})},io=function(e,t,n,i,r){return It(e)?e.call(t,n,i,r):Yt(e)&&~e.indexOf("random(")?go(e):e},Pa=Mh+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Tf={};En(Pa+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return Tf[s]=1});Pa=Pa.split(",");var Bt=(function(s){qd(e,s);function e(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:to(i))||this;var l=a.vars,c=l.duration,h=l.delay,u=l.immediateRender,d=l.stagger,f=l.overwrite,g=l.keyframes,_=l.defaults,m=l.scrollTrigger,p=i.parent||Rt,S=(cn(n)||Xd(n)?Di(n[0]):"length"in i)?[n]:Kn(n),M,y,E,C,A,R,v,b;if(a._targets=S.length?Th(S):po("GSAP target "+n+" not found. https://gsap.com",!Vn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,g||d||Io(c)||Io(h)){i=a.vars;var P=i.easeReverse||i.yoyoEase;if(M=a.timeline=new Mn({data:"nested",defaults:_||{},targets:p&&p.data==="nested"?p.vars.targets:S}),M.kill(),M.parent=M._dp=Ti(a),M._start=0,d||Io(c)||Io(h)){if(C=S.length,v=d&&uf(d),pi(d))for(A in d)~Pa.indexOf(A)&&(b||(b={}),b[A]=d[A]);for(y=0;y<C;y++)E=wa(i,Tf),E.stagger=0,P&&(E.easeReverse=P),b&&vr(E,b),R=S[y],E.duration=+io(c,Ti(a),y,R,S),E.delay=(+io(h,Ti(a),y,R,S)||0)-a._delay,!d&&C===1&&E.delay&&(a._delay=h=E.delay,a._start+=h,E.delay=0),M.to(R,E,v?v(y,R,S):0),M._ease=ht.none;M.duration()?c=h=0:a.timeline=0}else if(g){to(Gn(M.vars.defaults,{ease:"none"})),M._ease=Is(g.ease||i.ease||"none");var B=0,O,H,ee;if(cn(g))g.forEach(function($){return M.to(S,$,">")}),M.duration();else{E={};for(A in g)A==="ease"||A==="easeEach"||cg(A,g[A],E,g.easeEach);for(A in E)for(O=E[A].sort(function($,J){return $.t-J.t}),B=0,y=0;y<O.length;y++)H=O[y],ee={ease:H.e,duration:(H.t-(y?O[y-1].t:0))/100*c},ee[A]=H.v,M.to(S,ee,B),B+=ee.duration;M.duration()<c&&M.to({},{duration:c-M.duration()})}}c||a.duration(c=M.duration())}else a.timeline=0;return f===!0&&!_h&&(ji=Ti(a),Rt.killTweensOf(S),ji=0),hi(p,Ti(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(u||!c&&!g&&a._start===At(p._time)&&Tn(u)&&Bm(Ti(a))&&p.data!=="nested")&&(a._tTime=-yt,a.render(Math.max(0,-h)||0)),m&&af(Ti(a),m),a}var t=e.prototype;return t.render=function(i,r,o){var a=this._time,l=this._tDur,c=this._dur,h=i<0,u=i>l-yt&&!h?l:i<yt?0:i,d,f,g,_,m,p,S,M;if(!c)Vm(this,i,r,o);else if(u!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=u,M=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(_*100+i,r,o);if(d=At(u%_),u===l?(g=this._repeat,d=c):(m=At(u/_),g=~~m,g&&g===m?(d=c,g--):d>c&&(d=c)),p=this._yoyo&&g&1,p&&(d=c-d),m=yr(this._tTime,_),d===a&&!o&&this._initted&&g===m)return this._tTime=u,this;g!==m&&this.vars.repeatRefresh&&!p&&!this._lock&&d!==_&&this._initted&&(this._lock=o=1,this.render(At(_*g),!0).invalidate()._lock=0)}if(!this._initted){if(lf(this,h?i:d,o,r,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==m))return this;if(c!==this._dur)return this.render(i,r,o)}if(this._rEase){var y=d<a;if(y!==this._inv){var E=y?a:c-a;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=E?(y?-1:1)/E:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=S=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=S=this._ease(d/c);if(this._from&&(this.ratio=S=1-S),this._tTime=u,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&u&&!r&&!m&&(Bn(this,"onStart"),this._tTime!==u))return this;for(f=this._pt;f;)f.r(S,f.d),f=f._next;M&&M.render(i<0?i:M._dur*M._ease(d/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(h&&nc(this,i,r,o),Bn(this,"onUpdate")),this._repeat&&g!==m&&this.vars.onRepeat&&!r&&this.parent&&Bn(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&nc(this,i,!0,!0),(i||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&ns(this,1),!r&&!(h&&!a)&&(u||a||p)&&(Bn(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,o,a,l){_o||Nn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||wh(this,c),h=this._ease(c/this._dur),ag(this,i,r,o,a,h,c,l)?this.resetTo(i,r,o,a,1):(qa(this,0),this.parent||rf(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?jr(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Zt),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,ji&&ji.vars.overwrite!==!0)._first||jr(this),this.parent&&o!==this.timeline.totalDuration()&&br(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Kn(i):a,c=this._ptLookup,h=this._pt,u,d,f,g,_,m,p;if((!r||r==="all")&&Om(a,l))return r==="all"&&(this._pt=0),jr(this);for(u=this._op=this._op||[],r!=="all"&&(Yt(r)&&(_={},En(r,function(S){return _[S]=1}),r=_),r=lg(a,r)),p=a.length;p--;)if(~l.indexOf(a[p])){d=c[p],r==="all"?(u[p]=r,g=d,f={}):(f=u[p]=u[p]||{},g=r);for(_ in g)m=d&&d[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&Ga(this,m,"_pt"),delete d[_]),f!=="all"&&(f[_]=1)}return this._initted&&!this._pt&&h&&jr(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return no(1,arguments)},e.delayedCall=function(i,r,o,a){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,r,o){return no(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,o){return Rt.killTweensOf(i,r,o)},e})(vo);Gn(Bt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});En("staggerTo,staggerFrom,staggerFromTo",function(s){Bt[s]=function(){var e=new Mn,t=ic.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});var Ah=function(e,t,n){return e[t]=n},Ef=function(e,t,n){return e[t](n)},hg=function(e,t,n,i){return e[t](i.fp,n)},ug=function(e,t,n){return e.setAttribute(t,n)},Rh=function(e,t){return It(e[t])?Ef:vh(e[t])&&e.setAttribute?ug:Ah},Cf=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},dg=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},wf=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},Ph=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},fg=function(e,t,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(e,t,n),r=o},pg=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?Ga(this,t,"_pt"):t.dep||(n=1),t=i;return!n},mg=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Af=function(e){for(var t=e._pt,n,i,r,o;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=r},Cn=(function(){function s(t,n,i,r,o,a,l,c,h){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||Cf,this.d=l||this,this.set=c||Ah,this.pr=h||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=mg,this.m=n,this.mt=r,this.tween=i},s})();En(Mh+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return xh[s]=1});Hn.TweenMax=Hn.TweenLite=Bt;Hn.TimelineLite=Hn.TimelineMax=Mn;Rt=new Mn({sortChildren:!1,defaults:fo,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Vn.stringFilter=bf;var Ls=[],la={},gg=[],uu=0,_g=0,ll=function(e){return(la[e]||gg).map(function(t){return t()})},yo=function(){var e=Date.now(),t=[];e-uu>2&&(ll("matchMediaInit"),Ls.forEach(function(n){var i=n.queries,r=n.conditions,o,a,l,c;for(a in i)o=ai.matchMedia(i[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),ll("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),uu=e,ll("matchMedia"))},Rf=(function(){function s(t,n){this.selector=n&&sc(n),this.data=[],this._r=[],this.isReverted=!1,this.id=_g++,t&&this.add(t)}var e=s.prototype;return e.add=function(n,i,r){It(n)&&(r=i,i=n,n=It);var o=this,a=function(){var c=wt,h=o.selector,u;return c&&c!==o&&c.data.push(o),r&&(o.selector=sc(r)),wt=o,u=i.apply(o,arguments),It(u)&&o._r.push(u),wt=c,o.selector=h,o.isReverted=!1,u};return o.last=a,n===It?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=wt;wt=null,n(this),wt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof Bt&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof Mn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Bt)&&c.revert&&c.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=Ls.length;o--;)Ls[o].id===this.id&&Ls.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(yo):a.removeEventListener("change",yo)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},s})(),vg=(function(){function s(t){this.contexts=[],this.scope=t,wt&&wt.data.push(this)}var e=s.prototype;return e.add=function(n,i,r){pi(n)||(n={matches:n});var o=new Rf(0,r||this.scope),a=o.conditions={},l,c,h;wt&&!o.selector&&(o.selector=wt.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?h=1:(l=ai.matchMedia(n[c]),l&&(Ls.indexOf(o)<0&&Ls.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(yo):l.addEventListener("change",yo),(o._mqs||(o._mqs=[])).push(l)));return h&&i(o,function(u){return o.add(null,u)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),ka={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return _f(i)})},timeline:function(e){return new Mn(e)},getTweensOf:function(e,t){return Rt.getTweensOf(e,t)},getProperty:function(e,t,n,i){Yt(e)&&(e=Kn(e)[0]);var r=ks(e||{}).get,o=n?sf:nf;return n==="native"&&(n=""),e&&(t?o((Fn[t]&&Fn[t].get||r)(e,t,n,i)):function(a,l,c){return o((Fn[a]&&Fn[a].get||r)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=Kn(e),e.length>1){var i=e.map(function(h){return Rn.quickSetter(h,t,n)}),r=i.length;return function(h){for(var u=r;u--;)i[u](h)}}e=e[0]||{};var o=Fn[t],a=ks(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(h){var u=new o;ar._pt=0,u.init(e,n?h+n:h,ar,0,[e]),u.render(1,u),ar._pt&&Ph(1,ar)}:a.set(e,l);return o?c:function(h){return c(e,l,n?h+n:h,a,1)}},quickTo:function(e,t,n){var i,r=Rn.to(e,Gn((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,h){return r.resetTo(t,l,c,h)};return o.tween=r,o},isTweening:function(e){return Rt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Is(e.ease,fo.ease)),ou(fo,e||{})},config:function(e){return ou(Vn,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!Fn[a]&&!Hn[a]&&po(t+" effect requires "+a+" plugin.")}),sl[t]=function(a,l,c){return n(Kn(a),Gn(l||{},r),c)},o&&(Mn.prototype[t]=function(a,l,c){return this.add(sl[t](a,pi(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){ht[e]=Is(t)},parseEase:function(e,t){return arguments.length?Is(e,t):ht},getById:function(e){return Rt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Mn(e),i,r;for(n.smoothChildTiming=Tn(e.smoothChildTiming),Rt.remove(n),n._dp=0,n._time=n._tTime=Rt._time,i=Rt._first;i;)r=i._next,(t||!(!i._dur&&i instanceof Bt&&i.vars.onComplete===i._targets[0]))&&hi(n,i,i._start-i._delay),i=r;return hi(Rt,n,0),n},context:function(e,t){return e?new Rf(e,t):wt},matchMedia:function(e){return new vg(e)},matchMediaRefresh:function(){return Ls.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||yo()},addEventListener:function(e,t){var n=la[e]||(la[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=la[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:Ym,wrapYoyo:Km,distribute:uf,random:ff,snap:df,normalize:jm,getUnit:an,clamp:Wm,splitColor:vf,toArray:Kn,selector:sc,mapRange:mf,pipe:$m,unitize:Xm,interpolate:Jm,shuffle:hf},install:Jd,effects:sl,ticker:Nn,updateRoot:Mn.updateRoot,plugins:Fn,globalTimeline:Rt,core:{PropTween:Cn,globals:Qd,Tween:Bt,Timeline:Mn,Animation:vo,getCache:ks,_removeLinkedListItem:Ga,reverting:function(){return Zt},context:function(e){return e&&wt&&(wt.data.push(e),e._ctx=wt),wt},suppressOverwrites:function(e){return _h=e}}};En("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return ka[s]=Bt[s]});Nn.add(Mn.updateRoot);ar=ka.to({},{duration:0});var yg=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},bg=function(e,t){var n=e._targets,i,r,o;for(i in t)for(r=n.length;r--;)o=e._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=yg(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[r],i))},cl=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(a){var l,c;if(Yt(r)&&(l={},En(r,function(h){return l[h]=1}),r=l),t){l={};for(c in r)l[c]=t(r[c]);r=l}bg(a,r)}}}},Rn=ka.registerPlugin({name:"attr",init:function(e,t,n,i,r){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)Zt?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},cl("roundProps",rc),cl("modifiers"),cl("snap",df))||ka;Bt.version=Mn.version=Rn.version="3.15.1";Kd=1;yh()&&Sr();ht.Power0;ht.Power1;ht.Power2;ht.Power3;ht.Power4;ht.Linear;ht.Quad;ht.Cubic;ht.Quart;ht.Quint;ht.Strong;ht.Elastic;ht.Back;ht.SteppedEase;ht.Bounce;ht.Sine;ht.Expo;ht.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var du,Yi,hr,kh,As,fu,Dh,Sg=function(){return typeof window<"u"},Ii={},bs=180/Math.PI,ur=Math.PI/180,Ws=Math.atan2,pu=1e8,Ih=/([A-Z])/g,xg=/(left|right|width|margin|padding|x)/i,Mg=/[\s,\(]\S/,di={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},ac=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Tg=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Eg=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Cg=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},wg=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Pf=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},kf=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Ag=function(e,t,n){return e.style[t]=n},Rg=function(e,t,n){return e.style.setProperty(t,n)},Pg=function(e,t,n){return e._gsap[t]=n},kg=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},Dg=function(e,t,n,i,r){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},Ig=function(e,t,n,i,r){var o=e._gsap;o[t]=n,o.renderTransform(r,o)},Pt="transform",wn=Pt+"Origin",Lg=function s(e,t){var n=this,i=this.target,r=i.style,o=i._gsap;if(e in Ii&&r){if(this.tfm=this.tfm||{},e!=="transform")e=di[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=Ei(i,a)}):this.tfm[e]=o.x?o[e]:Ei(i,e),e===wn&&(this.tfm.zOrigin=o.zOrigin);else return di.transform.split(",").forEach(function(a){return s.call(n,a,t)});if(this.props.indexOf(Pt)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(wn,t,"")),e=Pt}(r||t)&&this.props.push(e,t,r[e])},Df=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Ug=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,o;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(Ih,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=Dh(),(!r||!r.isStart)&&!n[Pt]&&(Df(n),i.zOrigin&&n[wn]&&(n[wn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},If=function(e,t){var n={target:e,props:[],revert:Ug,save:Lg};return e._gsap||Rn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},Lf,lc=function(e,t){var n=Yi.createElementNS?Yi.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Yi.createElement(e);return n&&n.style?n:Yi.createElement(e)},zn=function s(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Ih,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&s(e,xr(t)||t,1)||""},mu="O,Moz,ms,Ms,Webkit".split(","),xr=function(e,t,n){var i=t||As,r=i.style,o=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(mu[o]+e in r););return o<0?null:(o===3?"ms":o>=0?mu[o]:"")+e},cc=function(){Sg()&&window.document&&(du=window,Yi=du.document,hr=Yi.documentElement,As=lc("div")||{style:{}},lc("div"),Pt=xr(Pt),wn=Pt+"Origin",As.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Lf=!!xr("perspective"),Dh=Rn.core.reverting,kh=1)},gu=function(e){var t=e.ownerSVGElement,n=lc("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),r;i.style.display="block",n.appendChild(i),hr.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),hr.removeChild(n),r},_u=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Uf=function(e){var t,n;try{t=e.getBBox()}catch{t=gu(e),n=1}return t&&(t.width||t.height)||n||(t=gu(e)),t&&!t.width&&!t.x&&!t.y?{x:+_u(e,["x","cx","x1"])||0,y:+_u(e,["y","cy","y1"])||0,width:0,height:0}:t},Ff=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Uf(e))},is=function(e,t){if(t){var n=e.style,i;t in Ii&&t!==wn&&(t=Pt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Ih,"-$1").toLowerCase())):n.removeAttribute(t)}},Ki=function(e,t,n,i,r,o){var a=new Cn(e._pt,t,n,0,1,o?kf:Pf);return e._pt=a,a.b=i,a.e=r,e._props.push(n),a},vu={deg:1,rad:1,turn:1},Fg={grid:1,flex:1},ss=function s(e,t,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=As.style,l=xg.test(t),c=e.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,d=i==="px",f=i==="%",g,_,m,p;if(i===o||!r||vu[i]||vu[o])return r;if(o!=="px"&&!d&&(r=s(e,t,n,"px")),p=e.getCTM&&Ff(e),(f||o==="%")&&(Ii[t]||~t.indexOf("adius")))return g=p?e.getBBox()[l?"width":"height"]:e[h],Ut(f?r/g*u:r/100*g);if(a[l?"width":"height"]=u+(d?o:i),_=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,p&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===Yi||!_.appendChild)&&(_=Yi.body),m=_._gsap,m&&f&&m.width&&l&&m.time===Nn.time&&!m.uncache)return Ut(r/m.width*u);if(f&&(t==="height"||t==="width")){var S=e.style[t];e.style[t]=u+i,g=e[h],S?e.style[t]=S:is(e,t)}else(f||o==="%")&&!Fg[zn(_,"display")]&&(a.position=zn(e,"position")),_===e&&(a.position="static"),_.appendChild(As),g=As[h],_.removeChild(As),a.position="absolute";return l&&f&&(m=ks(_),m.time=Nn.time,m.width=_[h]),Ut(d?g*r/u:g&&r?u/g*r:0)},Ei=function(e,t,n,i){var r;return kh||cc(),t in di&&t!=="transform"&&(t=di[t],~t.indexOf(",")&&(t=t.split(",")[0])),Ii[t]&&t!=="transform"?(r=So(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:Ia(zn(e,wn))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=Da[t]&&Da[t](e,t,n)||zn(e,t)||ef(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?ss(e,t,r,n)+n:r},Og=function(e,t,n,i){if(!n||n==="none"){var r=xr(t,e,1),o=r&&zn(e,r,1);o&&o!==n?(t=r,n=o):t==="borderColor"&&(n=zn(e,"borderTopColor"))}var a=new Cn(this._pt,e.style,t,0,1,wf),l=0,c=0,h,u,d,f,g,_,m,p,S,M,y,E;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=zn(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=e.style[t],e.style[t]=i,i=zn(e,t)||i,_?e.style[t]=_:is(e,t)),h=[n,i],bf(h),n=h[0],i=h[1],d=n.match(or)||[],E=i.match(or)||[],E.length){for(;u=or.exec(i);)m=u[0],S=i.substring(l,u.index),g?g=(g+1)%5:(S.substr(-5)==="rgba("||S.substr(-5)==="hsla(")&&(g=1),m!==(_=d[c++]||"")&&(f=parseFloat(_)||0,y=_.substr((f+"").length),m.charAt(1)==="="&&(m=cr(f,m)+y),p=parseFloat(m),M=m.substr((p+"").length),l=or.lastIndex-M.length,M||(M=M||Vn.units[t]||y,l===i.length&&(i+=M,a.e+=M)),y!==M&&(f=ss(e,t,_,M)||0),a._pt={_next:a._pt,p:S||c===1?S:",",s:f,c:p-f,m:g&&g<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?kf:Pf;return Yd.test(i)&&(a.e=0),this._pt=a,a},yu={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Ng=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=yu[n]||n,t[1]=yu[i]||i,t.join(" ")},Bg=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,o=n._gsap,a,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],Ii[a]&&(l=1,a=a==="transformOrigin"?wn:Pt),is(n,a);l&&(is(n,Pt),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",So(n,1),o.uncache=1,Df(i)))}},Da={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var o=e._pt=new Cn(e._pt,t,n,0,0,Bg);return o.u=i,o.pr=-10,o.tween=r,e._props.push(n),1}}},bo=[1,0,0,1,0,0],Of={},Nf=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},bu=function(e){var t=zn(e,Pt);return Nf(t)?bo:t.substr(7).match(jd).map(Ut)},Lh=function(e,t){var n=e._gsap||ks(e),i=e.style,r=bu(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?bo:r):(r===bo&&!e.offsetParent&&e!==hr&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,hr.appendChild(e)),r=bu(e),l?i.display=l:is(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):hr.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},hc=function(e,t,n,i,r,o){var a=e._gsap,l=r||Lh(e,!0),c=a.xOrigin||0,h=a.yOrigin||0,u=a.xOffset||0,d=a.yOffset||0,f=l[0],g=l[1],_=l[2],m=l[3],p=l[4],S=l[5],M=t.split(" "),y=parseFloat(M[0])||0,E=parseFloat(M[1])||0,C,A,R,v;n?l!==bo&&(A=f*m-g*_)&&(R=y*(m/A)+E*(-_/A)+(_*S-m*p)/A,v=y*(-g/A)+E*(f/A)-(f*S-g*p)/A,y=R,E=v):(C=Uf(e),y=C.x+(~M[0].indexOf("%")?y/100*C.width:y),E=C.y+(~(M[1]||M[0]).indexOf("%")?E/100*C.height:E)),i||i!==!1&&a.smooth?(p=y-c,S=E-h,a.xOffset=u+(p*f+S*_)-p,a.yOffset=d+(p*g+S*m)-S):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=E,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[wn]="0px 0px",o&&(Ki(o,a,"xOrigin",c,y),Ki(o,a,"yOrigin",h,E),Ki(o,a,"xOffset",u,a.xOffset),Ki(o,a,"yOffset",d,a.yOffset)),e.setAttribute("data-svg-origin",y+" "+E)},So=function(e,t){var n=e._gsap||new xf(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=zn(e,wn)||"0",h,u,d,f,g,_,m,p,S,M,y,E,C,A,R,v,b,P,B,O,H,ee,$,J,X,ue,fe,Me,Be,it,Q,re;return h=u=d=_=m=p=S=M=y=0,f=g=1,n.svg=!!(e.getCTM&&Ff(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Pt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Pt]!=="none"?l[Pt]:"")),i.scale=i.rotate=i.translate="none"),A=Lh(e,n.svg),n.svg&&(n.uncache?(X=e.getBBox(),c=n.xOrigin-X.x+"px "+(n.yOrigin-X.y)+"px",J=""):J=!t&&e.getAttribute("data-svg-origin"),hc(e,J||c,!!J||n.originIsAbsolute,n.smooth!==!1,A)),E=n.xOrigin||0,C=n.yOrigin||0,A!==bo&&(P=A[0],B=A[1],O=A[2],H=A[3],h=ee=A[4],u=$=A[5],A.length===6?(f=Math.sqrt(P*P+B*B),g=Math.sqrt(H*H+O*O),_=P||B?Ws(B,P)*bs:0,S=O||H?Ws(O,H)*bs+_:0,S&&(g*=Math.abs(Math.cos(S*ur))),n.svg&&(h-=E-(E*P+C*O),u-=C-(E*B+C*H))):(re=A[6],it=A[7],fe=A[8],Me=A[9],Be=A[10],Q=A[11],h=A[12],u=A[13],d=A[14],R=Ws(re,Be),m=R*bs,R&&(v=Math.cos(-R),b=Math.sin(-R),J=ee*v+fe*b,X=$*v+Me*b,ue=re*v+Be*b,fe=ee*-b+fe*v,Me=$*-b+Me*v,Be=re*-b+Be*v,Q=it*-b+Q*v,ee=J,$=X,re=ue),R=Ws(-O,Be),p=R*bs,R&&(v=Math.cos(-R),b=Math.sin(-R),J=P*v-fe*b,X=B*v-Me*b,ue=O*v-Be*b,Q=H*b+Q*v,P=J,B=X,O=ue),R=Ws(B,P),_=R*bs,R&&(v=Math.cos(R),b=Math.sin(R),J=P*v+B*b,X=ee*v+$*b,B=B*v-P*b,$=$*v-ee*b,P=J,ee=X),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,p=180-p),f=Ut(Math.sqrt(P*P+B*B+O*O)),g=Ut(Math.sqrt($*$+re*re)),R=Ws(ee,$),S=Math.abs(R)>2e-4?R*bs:0,y=Q?1/(Q<0?-Q:Q):0),n.svg&&(J=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!Nf(zn(e,Pt)),J&&e.setAttribute("transform",J))),Math.abs(S)>90&&Math.abs(S)<270&&(r?(f*=-1,S+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,S+=S<=0?180:-180)),t=t||n.uncache,n.x=h-((n.xPercent=h&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-h)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=u-((n.yPercent=u&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=Ut(f),n.scaleY=Ut(g),n.rotation=Ut(_)+a,n.rotationX=Ut(m)+a,n.rotationY=Ut(p)+a,n.skewX=S+a,n.skewY=M+a,n.transformPerspective=y+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[wn]=Ia(c)),n.xOffset=n.yOffset=0,n.force3D=Vn.force3D,n.renderTransform=n.svg?Vg:Lf?Bf:zg,n.uncache=0,n},Ia=function(e){return(e=e.split(" "))[0]+" "+e[1]},hl=function(e,t,n){var i=an(t);return Ut(parseFloat(t)+parseFloat(ss(e,"x",n+"px",i)))+i},zg=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Bf(e,t)},us="0deg",zr="0px",ds=") ",Bf=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,g=n.scaleX,_=n.scaleY,m=n.transformPerspective,p=n.force3D,S=n.target,M=n.zOrigin,y="",E=p==="auto"&&e&&e!==1||p===!0;if(M&&(u!==us||h!==us)){var C=parseFloat(h)*ur,A=Math.sin(C),R=Math.cos(C),v;C=parseFloat(u)*ur,v=Math.cos(C),o=hl(S,o,A*v*-M),a=hl(S,a,-Math.sin(C)*-M),l=hl(S,l,R*v*-M+M)}m!==zr&&(y+="perspective("+m+ds),(i||r)&&(y+="translate("+i+"%, "+r+"%) "),(E||o!==zr||a!==zr||l!==zr)&&(y+=l!==zr||E?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+ds),c!==us&&(y+="rotate("+c+ds),h!==us&&(y+="rotateY("+h+ds),u!==us&&(y+="rotateX("+u+ds),(d!==us||f!==us)&&(y+="skew("+d+", "+f+ds),(g!==1||_!==1)&&(y+="scale("+g+", "+_+ds),S.style[Pt]=y||"translate(0, 0)"},Vg=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,g=n.xOrigin,_=n.yOrigin,m=n.xOffset,p=n.yOffset,S=n.forceCSS,M=parseFloat(o),y=parseFloat(a),E,C,A,R,v;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=ur,c*=ur,E=Math.cos(l)*u,C=Math.sin(l)*u,A=Math.sin(l-c)*-d,R=Math.cos(l-c)*d,c&&(h*=ur,v=Math.tan(c-h),v=Math.sqrt(1+v*v),A*=v,R*=v,h&&(v=Math.tan(h),v=Math.sqrt(1+v*v),E*=v,C*=v)),E=Ut(E),C=Ut(C),A=Ut(A),R=Ut(R)):(E=u,R=d,C=A=0),(M&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(M=ss(f,"x",o,"px"),y=ss(f,"y",a,"px")),(g||_||m||p)&&(M=Ut(M+g-(g*E+_*A)+m),y=Ut(y+_-(g*C+_*R)+p)),(i||r)&&(v=f.getBBox(),M=Ut(M+i/100*v.width),y=Ut(y+r/100*v.height)),v="matrix("+E+","+C+","+A+","+R+","+M+","+y+")",f.setAttribute("transform",v),S&&(f.style[Pt]=v)},Hg=function(e,t,n,i,r){var o=360,a=Yt(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?bs:1),c=l-i,h=i+c+"deg",u,d;return a&&(u=r.split("_")[1],u==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),u==="cw"&&c<0?c=(c+o*pu)%o-~~(c/o)*o:u==="ccw"&&c>0&&(c=(c-o*pu)%o-~~(c/o)*o)),e._pt=d=new Cn(e._pt,t,n,i,c,Tg),d.e=h,d.u="deg",e._props.push(n),d},Su=function(e,t){for(var n in t)e[n]=t[n];return e},Gg=function(e,t,n){var i=Su({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,u,d,f,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Pt]=t,a=So(n,1),is(n,Pt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Pt],o[Pt]=t,a=So(n,1),o[Pt]=c);for(l in Ii)c=i[l],h=a[l],c!==h&&r.indexOf(l)<0&&(f=an(c),g=an(h),u=f!==g?ss(n,l,c,g):parseFloat(c),d=parseFloat(h),e._pt=new Cn(e._pt,a,l,u,d-u,ac),e._pt.u=g||0,e._props.push(l));Su(a,i)};En("padding,margin,Width,Radius",function(s,e){var t="Top",n="Right",i="Bottom",r="Left",o=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(a){return e<2?s+a:"border"+a+s});Da[e>1?"border"+s:s]=function(a,l,c,h,u){var d,f;if(arguments.length<4)return d=o.map(function(g){return Ei(a,g,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(h+"").split(" "),f={},o.forEach(function(g,_){return f[g]=d[_]=d[_]||d[(_-1)/2|0]}),a.init(l,f,u)}});var zf={name:"css",register:cc,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var o=this._props,a=e.style,l=n.vars.startAt,c,h,u,d,f,g,_,m,p,S,M,y,E,C,A,R,v;kh||cc(),this.styles=this.styles||If(e),R=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(h=t[_],!(Fn[_]&&Mf(_,t,n,i,e,r)))){if(f=typeof h,g=Da[_],f==="function"&&(h=h.call(n,i,e,r),f=typeof h),f==="string"&&~h.indexOf("random(")&&(h=go(h)),g)g(this,e,_,h,n)&&(A=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),h+="",es.lastIndex=0,es.test(c)||(m=an(c),p=an(h),p?m!==p&&(c=ss(e,_,c,p)+p):m&&(h+=m)),this.add(a,"setProperty",c,h,i,r,0,0,_),o.push(_),R.push(_,0,a[_]);else if(f!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,e,r):l[_],Yt(c)&&~c.indexOf("random(")&&(c=go(c)),an(c+"")||c==="auto"||(c+=Vn.units[_]||an(Ei(e,_))||""),(c+"").charAt(1)==="="&&(c=Ei(e,_))):c=Ei(e,_),d=parseFloat(c),S=f==="string"&&h.charAt(1)==="="&&h.substr(0,2),S&&(h=h.substr(2)),u=parseFloat(h),_ in di&&(_==="autoAlpha"&&(d===1&&Ei(e,"visibility")==="hidden"&&u&&(d=0),R.push("visibility",0,a.visibility),Ki(this,a,"visibility",d?"inherit":"hidden",u?"inherit":"hidden",!u)),_!=="scale"&&_!=="transform"&&(_=di[_],~_.indexOf(",")&&(_=_.split(",")[0]))),M=_ in Ii,M){if(this.styles.save(_),v=h,f==="string"&&h.substring(0,6)==="var(--"){if(h=zn(e,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var b=e.style.perspective;e.style.perspective=h,h=zn(e,"perspective"),b?e.style.perspective=b:is(e,"perspective")}u=parseFloat(h)}if(y||(E=e._gsap,E.renderTransform&&!t.parseTransform||So(e,t.parseTransform),C=t.smoothOrigin!==!1&&E.smooth,y=this._pt=new Cn(this._pt,a,Pt,0,1,E.renderTransform,E,0,-1),y.dep=1),_==="scale")this._pt=new Cn(this._pt,E,"scaleY",E.scaleY,(S?cr(E.scaleY,S+u):u)-E.scaleY||0,ac),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){R.push(wn,0,a[wn]),h=Ng(h),E.svg?hc(e,h,0,C,0,this):(p=parseFloat(h.split(" ")[2])||0,p!==E.zOrigin&&Ki(this,E,"zOrigin",E.zOrigin,p),Ki(this,a,_,Ia(c),Ia(h)));continue}else if(_==="svgOrigin"){hc(e,h,1,C,0,this);continue}else if(_ in Of){Hg(this,E,_,d,S?cr(d,S+h):h);continue}else if(_==="smoothOrigin"){Ki(this,E,"smooth",E.smooth,h);continue}else if(_==="force3D"){E[_]=h;continue}else if(_==="transform"){Gg(this,h,e);continue}}else _ in a||(_=xr(_)||_);if(M||(u||u===0)&&(d||d===0)&&!Mg.test(h)&&_ in a)m=(c+"").substr((d+"").length),u||(u=0),p=an(h)||(_ in Vn.units?Vn.units[_]:m),m!==p&&(d=ss(e,_,c,p)),this._pt=new Cn(this._pt,M?E:a,_,d,(S?cr(d,S+u):u)-d,!M&&(p==="px"||_==="zIndex")&&t.autoRound!==!1?wg:ac),this._pt.u=p||0,M&&v!==h?(this._pt.b=c,this._pt.e=v,this._pt.r=Cg):m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=Eg);else if(_ in a)Og.call(this,e,_,c,S?S+h:h);else if(_ in e)this.add(e,_,c||e[_],S?S+h:h,i,r);else if(_!=="parseTransform"){Sh(_,h);continue}M||(_ in a?R.push(_,0,a[_]):typeof e[_]=="function"?R.push(_,2,e[_]()):R.push(_,1,c||e[_])),o.push(_)}}A&&Af(this)},render:function(e,t){if(t.tween._time||!Dh())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Ei,aliases:di,getSetter:function(e,t,n){var i=di[t];return i&&i.indexOf(",")<0&&(t=i),t in Ii&&t!==wn&&(e._gsap.x||Ei(e,"x"))?n&&fu===n?t==="scale"?kg:Pg:(fu=n||{})&&(t==="scale"?Dg:Ig):e.style&&!vh(e.style[t])?Ag:~t.indexOf("-")?Rg:Rh(e,t)},core:{_removeProperty:is,_getMatrix:Lh}};Rn.utils.checkPrefix=xr;Rn.core.getStyleSaver=If;(function(s,e,t,n){var i=En(s+","+e+","+t,function(r){Ii[r]=1});En(e,function(r){Vn.units[r]="deg",Of[r]=1}),di[i[13]]=s+","+e,En(n,function(r){var o=r.split(":");di[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");En("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){Vn.units[s]="px"});Rn.registerPlugin(zf);var Ce=Rn.registerPlugin(zf)||Rn;Ce.core.Tween;function Wg(s){return s!==null?{comment:s,variations:[]}:{variations:[]}}function qg(s,e,t,n,i){const r={move:s,variations:i};return e&&(r.suffix=e),t&&(r.nag=t),n!==null&&(r.comment=n),r}function $g(...s){const[e,...t]=s;let n=e;for(const i of t)i!==null&&(n.variations=[i,...i.variations],i.variations=[],n=i);return e}function Xg(s,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){const n=t.variations[0];if(!n){t.comment=e.marker.comment;break}t=n}}return{headers:s,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function jg(s,e){function t(){this.constructor=s}t.prototype=e.prototype,s.prototype=new t}function Mr(s,e,t,n){var i=Error.call(this,s);return Object.setPrototypeOf&&Object.setPrototypeOf(i,Mr.prototype),i.expected=e,i.found=t,i.location=n,i.name="SyntaxError",i}jg(Mr,Error);function ul(s,e,t){return t=t||" ",s.length>e?s:(e-=s.length,t+=t.repeat(e),s+t.slice(0,e))}Mr.prototype.format=function(s){var e="Error: "+this.message;if(this.location){var t=null,n;for(n=0;n<s.length;n++)if(s[n].source===this.location.source){t=s[n].text.split(/\r\n|\n|\r/g);break}var i=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(i):i,o=this.location.source+":"+r.line+":"+r.column;if(t){var a=this.location.end,l=ul("",r.line.toString().length," "),c=t[i.line-1],h=i.line===a.line?a.column:c.length+1,u=h-i.column||1;e+=`
 --> `+o+`
`+l+` |
`+r.line+" | "+c+`
`+l+" | "+ul("",i.column-1," ")+ul("",u,"^")}else e+=`
 at `+o}return e};Mr.buildMessage=function(s,e){var t={literal:function(c){return'"'+i(c.text)+'"'},class:function(c){var h=c.parts.map(function(u){return Array.isArray(u)?r(u[0])+"-"+r(u[1]):r(u)});return"["+(c.inverted?"^":"")+h.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function i(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+n(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+n(h)})}function r(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+n(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+n(h)})}function o(c){return t[c.type](c)}function a(c){var h=c.map(o),u,d;if(h.sort(),h.length>0){for(u=1,d=1;u<h.length;u++)h[u-1]!==h[u]&&(h[d]=h[u],d++);h.length=d}switch(h.length){case 1:return h[0];case 2:return h[0]+" or "+h[1];default:return h.slice(0,-1).join(", ")+", or "+h[h.length-1]}}function l(c){return c?'"'+i(c)+'"':"end of input"}return"Expected "+a(s)+" but "+l(e)+" found."};function Yg(s,e){e=e!==void 0?e:{};var t={},n=e.grammarSource,i={pgn:ko},r=ko,o="[",a='"',l="]",c=".",h="O-O-O",u="O-O",d="0-0-0",f="0-0",g="$",_="{",m="}",p=";",S="(",M=")",y="1-0",E="0-1",C="1/2-1/2",A="*",R=/^[a-zA-Z]/,v=/^[^"]/,b=/^[0-9]/,P=/^[.]/,B=/^[a-zA-Z1-8\-=]/,O=/^[+#]/,H=/^[!?]/,ee=/^[^}]/,$=/^[^\r\n]/,J=/^[ \t\r\n]/,X=un("tag pair"),ue=Lt("[",!1),fe=Lt('"',!1),Me=Lt("]",!1),Be=un("tag name"),it=Pn([["a","z"],["A","Z"]],!1,!1),Q=un("tag value"),re=Pn(['"'],!0,!1),we=un("move number"),de=Pn([["0","9"]],!1,!1),De=Lt(".",!1),ze=Pn(["."],!1,!1),Ue=un("standard algebraic notation"),gt=Lt("O-O-O",!1),_t=Lt("O-O",!1),st=Lt("0-0-0",!1),k=Lt("0-0",!1),Kt=Pn([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),Ze=Pn(["+","#"],!1,!1),rt=un("suffix annotation"),ke=Pn(["!","?"],!1,!1),dt=un("NAG"),Te=Lt("$",!1),w=un("brace comment"),x=Lt("{",!1),V=Pn(["}"],!0,!1),te=Lt("}",!1),ie=un("rest of line comment"),Z=Lt(";",!1),Ae=Pn(["\r",`
`],!0,!1),pe=un("variation"),_e=Lt("(",!1),lt=Lt(")",!1),ae=un("game termination marker"),Se=Lt("1-0",!1),Ne=Lt("0-1",!1),Ve=Lt("1/2-1/2",!1),xe=Lt("*",!1),ot=un("whitespace"),Xe=Pn([" ","	","\r",`
`],!1,!1),ft=function(L,G){return Xg(L,G)},I=function(L){return Object.fromEntries(L)},he=function(L,G){return[L,G]},K=function(L,G){return{root:L,marker:G}},ne=function(L,G){return $g(Wg(L),...G.flat())},ye=function(L,G,z,le,se){return qg(L,G,z,le,se)},ve=function(L){return L},Qe=function(L){return L.replace(/[\r\n]+/g," ")},Tt=function(L){return L.trim()},Wt=function(L){return L},pt=function(L,G){return{result:L,comment:G}},W=e.peg$currPos|0,en=[{line:1,column:1}],bn=W,ls=e.peg$maxFailExpected||[],ce=e.peg$silentFails|0,_i;if(e.startRule){if(!(e.startRule in i))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');r=i[e.startRule]}function Lt(L,G){return{type:"literal",text:L,ignoreCase:G}}function Pn(L,G,z){return{type:"class",parts:L,inverted:G,ignoreCase:z}}function Hs(){return{type:"end"}}function un(L){return{type:"other",description:L}}function cs(L){var G=en[L],z;if(G)return G;if(L>=en.length)z=en.length-1;else for(z=L;!en[--z];);for(G=en[z],G={line:G.line,column:G.column};z<L;)s.charCodeAt(z)===10?(G.line++,G.column=1):G.column++,z++;return en[L]=G,G}function Or(L,G,z){var le=cs(L),se=cs(G),$e={source:n,start:{offset:L,line:le.line,column:le.column},end:{offset:G,line:se.line,column:se.column}};return $e}function Ie(L){W<bn||(W>bn&&(bn=W,ls=[]),ls.push(L))}function Qa(L,G,z){return new Mr(Mr.buildMessage(L,G),L,G,z)}function ko(){var L,G,z;return L=W,G=Za(),z=T(),L=ft(G,z),L}function Za(){var L,G,z;for(L=W,G=[],z=Do();z!==t;)G.push(z),z=Do();return z=He(),L=I(G),L}function Do(){var L,G,z,le,se,$e,at;return ce++,L=W,He(),s.charCodeAt(W)===91?(G=o,W++):(G=t,ce===0&&Ie(ue)),G!==t?(He(),z=el(),z!==t?(He(),s.charCodeAt(W)===34?(le=a,W++):(le=t,ce===0&&Ie(fe)),le!==t?(se=tl(),s.charCodeAt(W)===34?($e=a,W++):($e=t,ce===0&&Ie(fe)),$e!==t?(He(),s.charCodeAt(W)===93?(at=l,W++):(at=t,ce===0&&Ie(Me)),at!==t?L=he(z,se):(W=L,L=t)):(W=L,L=t)):(W=L,L=t)):(W=L,L=t)):(W=L,L=t),ce--,L===t&&ce===0&&Ie(X),L}function el(){var L,G,z;if(ce++,L=W,G=[],z=s.charAt(W),R.test(z)?W++:(z=t,ce===0&&Ie(it)),z!==t)for(;z!==t;)G.push(z),z=s.charAt(W),R.test(z)?W++:(z=t,ce===0&&Ie(it));else G=t;return G!==t?L=s.substring(L,W):L=G,ce--,L===t&&(G=t,ce===0&&Ie(Be)),L}function tl(){var L,G,z;for(ce++,L=W,G=[],z=s.charAt(W),v.test(z)?W++:(z=t,ce===0&&Ie(re));z!==t;)G.push(z),z=s.charAt(W),v.test(z)?W++:(z=t,ce===0&&Ie(re));return L=s.substring(L,W),ce--,G=t,ce===0&&Ie(Q),L}function T(){var L,G,z;return L=W,G=U(),He(),z=Fe(),z===t&&(z=null),He(),L=K(G,z),L}function U(){var L,G,z,le;for(L=W,G=be(),G===t&&(G=null),z=[],le=q();le!==t;)z.push(le),le=q();return L=ne(G,z),L}function q(){var L,G,z,le,se,$e,at,tn;if(L=W,He(),j(),He(),G=F(),G!==t){for(z=oe(),z===t&&(z=null),le=[],se=me();se!==t;)le.push(se),se=me();for(se=He(),$e=be(),$e===t&&($e=null),at=[],tn=qe();tn!==t;)at.push(tn),tn=qe();L=ye(G,z,le,$e,at)}else W=L,L=t;return L}function j(){var L,G,z,le,se,$e;for(ce++,L=W,G=[],z=s.charAt(W),b.test(z)?W++:(z=t,ce===0&&Ie(de));z!==t;)G.push(z),z=s.charAt(W),b.test(z)?W++:(z=t,ce===0&&Ie(de));if(s.charCodeAt(W)===46?(z=c,W++):(z=t,ce===0&&Ie(De)),z!==t){for(le=He(),se=[],$e=s.charAt(W),P.test($e)?W++:($e=t,ce===0&&Ie(ze));$e!==t;)se.push($e),$e=s.charAt(W),P.test($e)?W++:($e=t,ce===0&&Ie(ze));G=[G,z,le,se],L=G}else W=L,L=t;return ce--,L===t&&(G=t,ce===0&&Ie(we)),L}function F(){var L,G,z,le,se,$e;if(ce++,L=W,G=W,s.substr(W,5)===h?(z=h,W+=5):(z=t,ce===0&&Ie(gt)),z===t&&(s.substr(W,3)===u?(z=u,W+=3):(z=t,ce===0&&Ie(_t)),z===t&&(s.substr(W,5)===d?(z=d,W+=5):(z=t,ce===0&&Ie(st)),z===t&&(s.substr(W,3)===f?(z=f,W+=3):(z=t,ce===0&&Ie(k)),z===t))))if(z=W,le=s.charAt(W),R.test(le)?W++:(le=t,ce===0&&Ie(it)),le!==t){if(se=[],$e=s.charAt(W),B.test($e)?W++:($e=t,ce===0&&Ie(Kt)),$e!==t)for(;$e!==t;)se.push($e),$e=s.charAt(W),B.test($e)?W++:($e=t,ce===0&&Ie(Kt));else se=t;se!==t?(le=[le,se],z=le):(W=z,z=t)}else W=z,z=t;return z!==t?(le=s.charAt(W),O.test(le)?W++:(le=t,ce===0&&Ie(Ze)),le===t&&(le=null),z=[z,le],G=z):(W=G,G=t),G!==t?L=s.substring(L,W):L=G,ce--,L===t&&(G=t,ce===0&&Ie(Ue)),L}function oe(){var L,G,z;for(ce++,L=W,G=[],z=s.charAt(W),H.test(z)?W++:(z=t,ce===0&&Ie(ke));z!==t;)G.push(z),G.length>=2?z=t:(z=s.charAt(W),H.test(z)?W++:(z=t,ce===0&&Ie(ke)));return G.length<1?(W=L,L=t):L=G,ce--,L===t&&(G=t,ce===0&&Ie(rt)),L}function me(){var L,G,z,le,se;if(ce++,L=W,He(),s.charCodeAt(W)===36?(G=g,W++):(G=t,ce===0&&Ie(Te)),G!==t){if(z=W,le=[],se=s.charAt(W),b.test(se)?W++:(se=t,ce===0&&Ie(de)),se!==t)for(;se!==t;)le.push(se),se=s.charAt(W),b.test(se)?W++:(se=t,ce===0&&Ie(de));else le=t;le!==t?z=s.substring(z,W):z=le,z!==t?L=ve(z):(W=L,L=t)}else W=L,L=t;return ce--,L===t&&ce===0&&Ie(dt),L}function be(){var L;return L=Ee(),L===t&&(L=We()),L}function Ee(){var L,G,z,le,se;if(ce++,L=W,s.charCodeAt(W)===123?(G=_,W++):(G=t,ce===0&&Ie(x)),G!==t){for(z=W,le=[],se=s.charAt(W),ee.test(se)?W++:(se=t,ce===0&&Ie(V));se!==t;)le.push(se),se=s.charAt(W),ee.test(se)?W++:(se=t,ce===0&&Ie(V));z=s.substring(z,W),s.charCodeAt(W)===125?(le=m,W++):(le=t,ce===0&&Ie(te)),le!==t?L=Qe(z):(W=L,L=t)}else W=L,L=t;return ce--,L===t&&(G=t,ce===0&&Ie(w)),L}function We(){var L,G,z,le,se;if(ce++,L=W,s.charCodeAt(W)===59?(G=p,W++):(G=t,ce===0&&Ie(Z)),G!==t){for(z=W,le=[],se=s.charAt(W),$.test(se)?W++:(se=t,ce===0&&Ie(Ae));se!==t;)le.push(se),se=s.charAt(W),$.test(se)?W++:(se=t,ce===0&&Ie(Ae));z=s.substring(z,W),L=Tt(z)}else W=L,L=t;return ce--,L===t&&(G=t,ce===0&&Ie(ie)),L}function qe(){var L,G,z,le;return ce++,L=W,He(),s.charCodeAt(W)===40?(G=S,W++):(G=t,ce===0&&Ie(_e)),G!==t?(z=U(),z!==t?(He(),s.charCodeAt(W)===41?(le=M,W++):(le=t,ce===0&&Ie(lt)),le!==t?L=Wt(z):(W=L,L=t)):(W=L,L=t)):(W=L,L=t),ce--,L===t&&ce===0&&Ie(pe),L}function Fe(){var L,G,z;return ce++,L=W,s.substr(W,3)===y?(G=y,W+=3):(G=t,ce===0&&Ie(Se)),G===t&&(s.substr(W,3)===E?(G=E,W+=3):(G=t,ce===0&&Ie(Ne)),G===t&&(s.substr(W,7)===C?(G=C,W+=7):(G=t,ce===0&&Ie(Ve)),G===t&&(s.charCodeAt(W)===42?(G=A,W++):(G=t,ce===0&&Ie(xe))))),G!==t?(He(),z=be(),z===t&&(z=null),L=pt(G,z)):(W=L,L=t),ce--,L===t&&(G=t,ce===0&&Ie(ae)),L}function He(){var L,G;for(ce++,L=[],G=s.charAt(W),J.test(G)?W++:(G=t,ce===0&&Ie(Xe));G!==t;)L.push(G),G=s.charAt(W),J.test(G)?W++:(G=t,ce===0&&Ie(Xe));return ce--,G=t,ce===0&&Ie(ot),L}if(_i=r(),e.peg$library)return{peg$result:_i,peg$currPos:W,peg$FAILED:t,peg$maxFailExpected:ls,peg$maxFailPos:bn};if(_i!==t&&W===s.length)return _i;throw _i!==t&&W<s.length&&Ie(Hs()),Qa(ls,bn<s.length?s.charAt(bn):null,bn<s.length?Or(bn,bn+1):Or(bn,bn))}/**
 * @license
 * Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are met:
 *
 * 1. Redistributions of source code must retain the above copyright notice,
 *    this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright notice,
 *    this list of conditions and the following disclaimer in the documentation
 *    and/or other materials provided with the distribution.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
 * POSSIBILITY OF SUCH DAMAGE.
 */const ca=0xffffffffffffffffn;function dl(s,e){return(s<<e|s>>64n-e)&0xffffffffffffffffn}function xu(s,e){return s*e&ca}function Kg(s){return function(){let e=BigInt(s&ca),t=BigInt(s>>64n&ca);const n=xu(dl(xu(e,5n),7n),9n);return t^=e,e=(dl(e,24n)^t^t<<16n)&ca,t=dl(t,37n),s=t<<64n|e,n}}const $a=Kg(0xa187eb39cdcaed8f31c4b365b102e01en),Jg=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>$a()))),Qg=Array.from({length:8},()=>$a()),Zg=Array.from({length:16},()=>$a()),fl=$a(),rn="w",Un="b",Ot="p",uc="n",ha="b",Kr="r",qi="q",zt="k",pl="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";class Lo{constructor(e,t){D(this,"color");D(this,"from");D(this,"to");D(this,"piece");D(this,"captured");D(this,"promotion");D(this,"flags");D(this,"san");D(this,"lan");D(this,"before");D(this,"after");const{color:n,piece:i,from:r,to:o,flags:a,captured:l,promotion:c}=t,h=Xt(r),u=Xt(o);this.color=n,this.piece=i,this.from=h,this.to=u,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=h+u,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(const d in Ye)Ye[d]&a&&(this.flags+=fs[d]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(fs.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(fs.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(fs.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(fs.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(fs.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(fs.BIG_PAWN)>-1}}const Jt=-1,fs={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"},Ye={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},dc={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},e0={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},t0={...dc,...e0},Ge={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},ml={b:[16,32,17,15],w:[-16,-32,-17,-15]},Mu={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},n0=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],i0=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],s0={p:1,n:2,b:4,r:8,q:16,k:32},r0="pnbrqkPNBRQK",Tu=[uc,ha,Kr,qi],o0=7,a0=6,l0=1,c0=0,Uo={[zt]:Ye.KSIDE_CASTLE,[qi]:Ye.QSIDE_CASTLE},Fi={w:[{square:Ge.a1,flag:Ye.QSIDE_CASTLE},{square:Ge.h1,flag:Ye.KSIDE_CASTLE}],b:[{square:Ge.a8,flag:Ye.QSIDE_CASTLE},{square:Ge.h8,flag:Ye.KSIDE_CASTLE}]},h0={b:l0,w:a0},gl="--";function Us(s){return s>>4}function xo(s){return s&15}function Vf(s){return"0123456789".indexOf(s)!==-1}function Xt(s){const e=xo(s),t=Us(s);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function Vr(s){return s===rn?Un:rn}function u0(s){const e=s.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};const t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};const n=parseInt(e[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};const i=e[0].split("/");if(i.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let o=0;o<i.length;o++){let a=0,l=!1;for(let c=0;c<i[o].length;c++)if(Vf(i[o][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};a+=parseInt(i[o][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(i[o][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};a+=1,l=!1}if(a!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};const r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(const{color:o,regex:a}of r){if(!a.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${o} king`};if((e[0].match(a)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${o} kings`}}return Array.from(i[0]+i[7]).some(o=>o.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function d0(s,e){const t=s.from,n=s.to,i=s.piece;let r=0,o=0,a=0;for(let l=0,c=e.length;l<c;l++){const h=e[l].from,u=e[l].to,d=e[l].piece;i===d&&t!==h&&n===u&&(r++,Us(t)===Us(h)&&o++,xo(t)===xo(h)&&a++)}return r>0?o>0&&a>0?Xt(t):a>0?Xt(t).charAt(1):Xt(t).charAt(0):""}function Oi(s,e,t,n,i,r=void 0,o=Ye.NORMAL){const a=Us(n);if(i===Ot&&(a===o0||a===c0))for(let l=0;l<Tu.length;l++){const c=Tu[l];s.push({color:e,from:t,to:n,piece:i,captured:r,promotion:c,flags:o|Ye.PROMOTION})}else s.push({color:e,from:t,to:n,piece:i,captured:r,flags:o})}function Eu(s){let e=s.charAt(0);return e>="a"&&e<="h"?s.match(/[a-h]\d.*[a-h]\d/)?void 0:Ot:(e=e.toLowerCase(),e==="o"?zt:e)}function _l(s){return s.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}class Uh{constructor(e=pl,{skipValidation:t=!1}={}){D(this,"_board",new Array(128));D(this,"_turn",rn);D(this,"_header",{});D(this,"_kings",{w:Jt,b:Jt});D(this,"_epSquare",-1);D(this,"_halfMoves",0);D(this,"_moveNumber",0);D(this,"_history",[]);D(this,"_comments",{});D(this,"_castling",{w:0,b:0});D(this,"_hash",0n);D(this,"_positionCount",new Map);this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:Jt,b:Jt},this._turn=rn,this._castling={w:0,b:0},this._epSquare=Jt,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...t0},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let i=e.split(/\s+/);if(i.length>=2&&i.length<6){const a=["-","-","0","1"];e=i.concat(a.slice(-(6-i.length))).join(" ")}if(i=e.split(/\s+/),!t){const{ok:a,error:l}=u0(e);if(!a)throw new Error(l)}const r=i[0];let o=0;this.clear({preserveHeaders:n});for(let a=0;a<r.length;a++){const l=r.charAt(a);if(l==="/")o+=8;else if(Vf(l))o+=parseInt(l,10);else{const c=l<"a"?rn:Un;this._put({type:l.toLowerCase(),color:c},Xt(o)),o++}}this._turn=i[1],i[2].indexOf("K")>-1&&(this._castling.w|=Ye.KSIDE_CASTLE),i[2].indexOf("Q")>-1&&(this._castling.w|=Ye.QSIDE_CASTLE),i[2].indexOf("k")>-1&&(this._castling.b|=Ye.KSIDE_CASTLE),i[2].indexOf("q")>-1&&(this._castling.b|=Ye.QSIDE_CASTLE),this._epSquare=i[3]==="-"?Jt:Ge[i[3]],this._halfMoves=parseInt(i[4],10),this._moveNumber=parseInt(i[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){var o,a;let t=0,n="";for(let l=Ge.a8;l<=Ge.h1;l++){if(this._board[l]){t>0&&(n+=t,t=0);const{color:c,type:h}=this._board[l];n+=c===rn?h.toUpperCase():h.toLowerCase()}else t++;l+1&136&&(t>0&&(n+=t),l!==Ge.h1&&(n+="/"),t=0,l+=8)}let i="";this._castling[rn]&Ye.KSIDE_CASTLE&&(i+="K"),this._castling[rn]&Ye.QSIDE_CASTLE&&(i+="Q"),this._castling[Un]&Ye.KSIDE_CASTLE&&(i+="k"),this._castling[Un]&Ye.QSIDE_CASTLE&&(i+="q"),i=i||"-";let r="-";if(this._epSquare!==Jt)if(e)r=Xt(this._epSquare);else{const l=this._epSquare+(this._turn===rn?16:-16),c=[l+1,l-1];for(const h of c){if(h&136)continue;const u=this._turn;if(((o=this._board[h])==null?void 0:o.color)===u&&((a=this._board[h])==null?void 0:a.type)===Ot){this._makeMove({color:u,from:h,to:this._epSquare,piece:Ot,captured:Ot,flags:Ye.EP_CAPTURE});const d=!this._isKingAttacked(u);if(this._undoMove(),d){r=Xt(this._epSquare);break}}}}return[n,this._turn,i,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;const{color:t,type:n}=this._board[e],i={w:0,b:1}[t],r={p:0,n:1,b:2,r:3,q:4,k:5}[n];return Jg[i][r][e]}_epKey(){return this._epSquare===Jt?0n:Qg[this._epSquare&7]}_castlingKey(){const e=this._castling.w>>5|this._castling.b>>3;return Zg[e]}_computeHash(){let e=0n;for(let t=Ge.a8;t<=Ge.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=fl),e}_updateSetup(e){this._history.length>0||(e!==pl?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(pl)}get(e){return this._board[Ge[e]]}findPiece(e){var n;const t=[];for(let i=Ge.a8;i<=Ge.h1;i++){if(i&136){i+=7;continue}!this._board[i]||((n=this._board[i])==null?void 0:n.color)!==e.color||this._board[i].color===e.color&&this._board[i].type===e.type&&t.push(Xt(i))}return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(r0.indexOf(e.toLowerCase())===-1||!(n in Ge))return!1;const i=Ge[n];if(e==zt&&!(this._kings[t]==Jt||this._kings[t]==i))return!1;const r=this._board[i];return r&&r.type===zt&&(this._kings[r.color]=Jt),this._set(i,{type:e,color:t}),e===zt&&(this._kings[t]=i),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){const t=this.get(e);return this._clear(Ge[e]),t&&t.type===zt&&(this._kings[t.color]=Jt),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){var n,i,r,o,a,l,c,h,u,d,f,g;this._hash^=this._castlingKey();const e=((n=this._board[Ge.e1])==null?void 0:n.type)===zt&&((i=this._board[Ge.e1])==null?void 0:i.color)===rn,t=((r=this._board[Ge.e8])==null?void 0:r.type)===zt&&((o=this._board[Ge.e8])==null?void 0:o.color)===Un;(!e||((a=this._board[Ge.a1])==null?void 0:a.type)!==Kr||((l=this._board[Ge.a1])==null?void 0:l.color)!==rn)&&(this._castling.w&=-65),(!e||((c=this._board[Ge.h1])==null?void 0:c.type)!==Kr||((h=this._board[Ge.h1])==null?void 0:h.color)!==rn)&&(this._castling.w&=-33),(!t||((u=this._board[Ge.a8])==null?void 0:u.type)!==Kr||((d=this._board[Ge.a8])==null?void 0:d.color)!==Un)&&(this._castling.b&=-65),(!t||((f=this._board[Ge.h8])==null?void 0:f.type)!==Kr||((g=this._board[Ge.h8])==null?void 0:g.color)!==Un)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){var r,o;if(this._epSquare===Jt)return;const e=this._epSquare+(this._turn===rn?-16:16),t=this._epSquare+(this._turn===rn?16:-16),n=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||((r=this._board[t])==null?void 0:r.color)!==Vr(this._turn)||((o=this._board[t])==null?void 0:o.type)!==Ot){this._hash^=this._epKey(),this._epSquare=Jt;return}const i=a=>{var l,c;return!(a&136)&&((l=this._board[a])==null?void 0:l.color)===this._turn&&((c=this._board[a])==null?void 0:c.type)===Ot};n.some(i)||(this._hash^=this._epKey(),this._epSquare=Jt)}_attacked(e,t,n){const i=[];for(let r=Ge.a8;r<=Ge.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==e)continue;const o=this._board[r],a=r-t;if(a===0)continue;const l=a+119;if(n0[l]&s0[o.type]){if(o.type===Ot){if(a>0&&o.color===rn||a<=0&&o.color===Un)if(n)i.push(Xt(r));else return!0;continue}if(o.type==="n"||o.type==="k")if(n){i.push(Xt(r));continue}else return!0;const c=i0[l];let h=r+c,u=!1;for(;h!==t;){if(this._board[h]!=null){u=!0;break}h+=c}if(!u)if(n){i.push(Xt(r));continue}else return!0}}return n?i:!1}attackers(e,t){return t?this._attacked(t,Ge[e],!0):this._attacked(this._turn,Ge[e],!0)}_isKingAttacked(e){const t=this._kings[e];return t===-1?!1:this._attacked(Vr(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,Ge[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){const e={b:0,n:0,r:0,q:0,k:0,p:0},t=[];let n=0,i=0;for(let r=Ge.a8;r<=Ge.h1;r++){if(i=(i+1)%2,r&136){r+=7;continue}const o=this._board[r];o&&(e[o.type]=o.type in e?e[o.type]+1:1,o.type===ha&&t.push(i),n++)}if(n===2)return!0;if(n===3&&(e[ha]===1||e[uc]===1))return!0;if(n===e[ha]+2){let r=0;const o=t.length;for(let a=0;a<o;a++)r+=t[a];if(r===0||r===o)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){const i=this._moves({square:t,piece:n});return e?i.map(r=>new Lo(this,r)):i.map(r=>this._moveToSan(r,i))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){var f;const i=n?n.toLowerCase():void 0,r=t==null?void 0:t.toLowerCase(),o=[],a=this._turn,l=Vr(a);let c=Ge.a8,h=Ge.h1,u=!1;if(i)if(i in Ge)c=h=Ge[i],u=!0;else return[];for(let g=c;g<=h;g++){if(g&136){g+=7;continue}if(!this._board[g]||this._board[g].color===l)continue;const{type:_}=this._board[g];let m;if(_===Ot){if(r&&r!==_)continue;m=g+ml[a][0],this._board[m]||(Oi(o,a,g,m,Ot),m=g+ml[a][1],h0[a]===Us(g)&&!this._board[m]&&Oi(o,a,g,m,Ot,void 0,Ye.BIG_PAWN));for(let p=2;p<4;p++)m=g+ml[a][p],!(m&136)&&(((f=this._board[m])==null?void 0:f.color)===l?Oi(o,a,g,m,Ot,this._board[m].type,Ye.CAPTURE):m===this._epSquare&&Oi(o,a,g,m,Ot,Ot,Ye.EP_CAPTURE))}else{if(r&&r!==_)continue;for(let p=0,S=Mu[_].length;p<S;p++){const M=Mu[_][p];for(m=g;m+=M,!(m&136);){if(!this._board[m])Oi(o,a,g,m,_);else{if(this._board[m].color===a)break;Oi(o,a,g,m,_,this._board[m].type,Ye.CAPTURE);break}if(_===uc||_===zt)break}}}}if((r===void 0||r===zt)&&(!u||h===this._kings[a])){if(this._castling[a]&Ye.KSIDE_CASTLE){const g=this._kings[a],_=g+2;!this._board[g+1]&&!this._board[_]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,g+1)&&!this._attacked(l,_)&&Oi(o,a,this._kings[a],_,zt,void 0,Ye.KSIDE_CASTLE)}if(this._castling[a]&Ye.QSIDE_CASTLE){const g=this._kings[a],_=g-2;!this._board[g-1]&&!this._board[g-2]&&!this._board[g-3]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,g-1)&&!this._attacked(l,_)&&Oi(o,a,this._kings[a],_,zt,void 0,Ye.QSIDE_CASTLE)}}if(!e||this._kings[a]===-1)return o;const d=[];for(let g=0,_=o.length;g<_;g++)this._makeMove(o[g]),this._isKingAttacked(a)||d.push(o[g]),this._undoMove();return d}move(e,{strict:t=!1}={}){let n=null;if(typeof e=="string")n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(gl,t);else if(typeof e=="object"){const r=this._moves();for(let o=0,a=r.length;o<a;o++)if(e.from===Xt(r[o].from)&&e.to===Xt(r[o].to)&&(!("promotion"in r[o])||e.promotion===r[o].promotion)){n=r[o];break}}if(!n)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&Ye.NULL_MOVE)throw new Error("Null move not allowed when in check");const i=new Lo(this,n);return this._makeMove(n),this._incPositionCount(),i}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){var i,r,o,a;const t=this._turn,n=Vr(t);if(this._push(e),e.flags&Ye.NULL_MOVE){t===Un&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=Jt;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&Ye.EP_CAPTURE&&(this._turn===Un?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===zt){if(this._kings[t]=e.to,e.flags&Ye.KSIDE_CASTLE){const l=e.to-1,c=e.to+1;this._movePiece(c,l)}else if(e.flags&Ye.QSIDE_CASTLE){const l=e.to+1,c=e.to-2;this._movePiece(c,l)}this._castling[t]=0}if(this._castling[t]){for(let l=0,c=Fi[t].length;l<c;l++)if(e.from===Fi[t][l].square&&this._castling[t]&Fi[t][l].flag){this._castling[t]^=Fi[t][l].flag;break}}if(this._castling[n]){for(let l=0,c=Fi[n].length;l<c;l++)if(e.to===Fi[n][l].square&&this._castling[n]&Fi[n][l].flag){this._castling[n]^=Fi[n][l].flag;break}}if(this._hash^=this._castlingKey(),e.flags&Ye.BIG_PAWN){let l;t===Un?l=e.to-16:l=e.to+16,!(e.to-1&136)&&((i=this._board[e.to-1])==null?void 0:i.type)===Ot&&((r=this._board[e.to-1])==null?void 0:r.color)===n||!(e.to+1&136)&&((o=this._board[e.to+1])==null?void 0:o.type)===Ot&&((a=this._board[e.to+1])==null?void 0:a.color)===n?(this._epSquare=l,this._hash^=this._epKey()):this._epSquare=Jt}else this._epSquare=Jt;e.piece===Ot?this._halfMoves=0:e.flags&(Ye.CAPTURE|Ye.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===Un&&this._moveNumber++,this._turn=n,this._hash^=fl}undo(){const e=this._hash,t=this._undoMove();if(t){const n=new Lo(this,t);return this._decPositionCount(e),n}return null}_undoMove(){const e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();const t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=fl;const n=this._turn,i=Vr(n);if(t.flags&Ye.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured)if(t.flags&Ye.EP_CAPTURE){let r;n===Un?r=t.to-16:r=t.to+16,this._set(r,{type:Ot,color:i})}else this._set(t.to,{type:t.captured,color:i});if(t.flags&(Ye.KSIDE_CASTLE|Ye.QSIDE_CASTLE)){let r,o;t.flags&Ye.KSIDE_CASTLE?(r=t.to+1,o=t.to-1):(r=t.to-2,o=t.to+1),this._movePiece(o,r)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){const n=[];let i=!1;for(const d in this._header)this._header[d]&&n.push(`[${d} "${this._header[d]}"]`+e),i=!0;i&&this._history.length&&n.push(e);const r=d=>{const f=this._comments[this.fen()];if(typeof f<"u"){const g=d.length>0?" ":"";d=`${d}${g}{${f}}`}return d},o=[];for(;this._history.length>0;)o.push(this._undoMove());const a=[];let l="";for(o.length===0&&a.push(r(""));o.length>0;){l=r(l);const d=o.pop();if(!d)break;if(!this._history.length&&d.color==="b"){const f=`${this._moveNumber}. ...`;l=l?`${l} ${f}`:f}else d.color==="w"&&(l.length&&a.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(d,this._moves({legal:!0})),this._makeMove(d)}if(l.length&&a.push(r(l)),a.push(this._header.Result||"*"),t===0)return n.join("")+a.join(" ");const c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},h=function(d,f){for(const g of f.split(" "))if(g){if(d+g.length>t){for(;c();)d--;n.push(e),d=0}n.push(g),d+=g.length,n.push(" "),d++}return c()&&d--,d};let u=0;for(let d=0;d<a.length;d++){if(u+a[d].length>t&&a[d].includes("{")){u=h(u,a[d]);continue}u+a[d].length>t&&d!==0?(n[n.length-1]===" "&&n.pop(),n.push(e),u=0):d!==0&&(n.push(" "),u++),n.push(a[d]),u+=a[d].length}return n.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??dc[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=dc[e]||null,!0):!1}getHeaders(){const e={};for(const[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,"g"),`
`));const i=Yg(e);this.reset();const r=i.headers;let o="";for(const c in r)c.toLowerCase()==="fen"&&(o=r[c]),this.header(c,r[c]);if(!t)o&&this.load(o,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let a=i.root;for(;a;){if(a.move){const c=this._moveFromSan(a.move,t);if(c==null)throw new Error(`Invalid move in PGN: ${a.move}`);this._makeMove(c),this._incPositionCount()}a.comment!==void 0&&(this._comments[this.fen()]=a.comment),a=a.variations[0]}const l=i.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(e,t){let n="";if(e.flags&Ye.KSIDE_CASTLE)n="O-O";else if(e.flags&Ye.QSIDE_CASTLE)n="O-O-O";else{if(e.flags&Ye.NULL_MOVE)return gl;if(e.piece!==Ot){const i=d0(e,t);n+=e.piece.toUpperCase()+i}e.flags&(Ye.CAPTURE|Ye.EP_CAPTURE)&&(e.piece===Ot&&(n+=Xt(e.from)[0]),n+="x"),n+=Xt(e.to),e.promotion&&(n+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(e,t=!1){let n=_l(e);if(t||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==gl)return{color:this._turn,from:0,to:0,piece:"k",flags:Ye.NULL_MOVE};let i=Eu(n),r=this._moves({legal:!0,piece:i});for(let d=0,f=r.length;d<f;d++)if(n===_l(this._moveToSan(r[d],r)))return r[d];if(t)return null;let o,a,l,c,h,u=!1;if(a=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),a?(o=a[1],l=a[2],c=a[3],h=a[4],l.length==1&&(u=!0)):(a=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),a&&(o=a[1],l=a[2],c=a[3],h=a[4],l.length==1&&(u=!0))),i=Eu(n),r=this._moves({legal:!0,piece:o||i}),!c)return null;for(let d=0,f=r.length;d<f;d++)if(l){if((!o||o.toLowerCase()==r[d].piece)&&Ge[l]==r[d].from&&Ge[c]==r[d].to&&(!h||h.toLowerCase()==r[d].promotion))return r[d];if(u){const g=Xt(r[d].from);if((!o||o.toLowerCase()==r[d].piece)&&Ge[c]==r[d].to&&(l==g[0]||l==g[1])&&(!h||h.toLowerCase()==r[d].promotion))return r[d]}}else if(n===_l(this._moveToSan(r[d],r)).replace("x",""))return r[d];return null}ascii(){let e=`   +------------------------+
`;for(let t=Ge.a8;t<=Ge.h1;t++){if(xo(t)===0&&(e+=" "+"87654321"[Us(t)]+" |"),this._board[t]){const n=this._board[t].type,r=this._board[t].color===rn?n.toUpperCase():n.toLowerCase();e+=" "+r+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){const t=this._moves({legal:!1});let n=0;const i=this._turn;for(let r=0,o=t.length;r<o;r++)this._makeMove(t[r]),this._isKingAttacked(i)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){const e=[];let t=[];for(let n=Ge.a8;n<=Ge.h1;n++)this._board[n]==null?t.push(null):t.push({square:Xt(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in Ge){const t=Ge[e];return(Us(t)+xo(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){const t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){const i=t.pop();if(!i)break;e?n.push(new Lo(this,i)):n.push(this._moveToSan(i,this._moves())),this._makeMove(i)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){const t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){const e=[],t={},n=i=>{i in this._comments&&(t[i]=this._comments[i])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){const i=e.pop();if(!i)break;this._makeMove(i),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){const e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{const t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(const i of[zt,qi])t[i]!==void 0&&(t[i]?this._castling[e]|=Uo[i]:this._castling[e]&=~Uo[i]);this._updateCastlingRights();const n=this.getCastlingRights(e);return(t[zt]===void 0||t[zt]===n[zt])&&(t[qi]===void 0||t[qi]===n[qi])}getCastlingRights(e){return{[zt]:(this._castling[e]&Uo[zt])!==0,[qi]:(this._castling[e]&Uo[qi])!==0}}moveNumber(){return this._moveNumber}}const Cu="chess2_web_settings_v2",f0="chess2_web_settings_v1",p0=new Set(["dual_form","manga_ink","cursed_crystal","classic"]),m0=new Set(["drama","snappy"]),g0=new Set(["high","balanced","low"]);class _0{constructor(){D(this,"state",{language:"en",pacing:"drama",intelligenceAge:28,playerColor:"w",pieceSkin:"dual_form",qualityPreset:"high",musicEnabled:!0,sfxEnabled:!0,narratorEnabled:!1,unlockedPlays:[]});D(this,"listeners",new Set);D(this,"unlockListeners",new Set);this.load()}get(){return{...this.state,unlockedPlays:[...this.state.unlockedPlays]}}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}onUnlock(e){return this.unlockListeners.add(e),()=>this.unlockListeners.delete(e)}pickText(e,t){return this.state.language==="jp"?t:e}getDurationScale(){return this.state.pacing==="snappy"?.56:1}setLanguage(e){this.update({language:e})}toggleLanguage(){this.setLanguage(this.state.language==="en"?"jp":"en")}setPacing(e){this.update({pacing:e})}togglePacing(){this.setPacing(this.state.pacing==="drama"?"snappy":"drama")}setIntelligenceAge(e){const t=Math.max(5,Math.min(99,Math.round(e)));this.update({intelligenceAge:t})}getIntelligenceTierLabel(){const e=this.state.intelligenceAge;return e<=12?this.pickText(`${e} yo (Beginner)`,`${e}歳 (入門)`):e<=25?this.pickText(`${e} yo (Casual)`,`${e}歳 (カジュアル)`):e<=55?this.pickText(`${e} yo (Tactical)`,`${e}歳 (タクティカル)`):e<=85?this.pickText(`${e} yo (Master)`,`${e}歳 (マスター)`):this.pickText(`${e} yo (Grandmaster Apex)`,`${e}歳 (極・グランドマスター)`)}setPlayerColor(e){this.update({playerColor:e})}setPieceSkin(e){this.update({pieceSkin:e})}setQualityPreset(e){this.update({qualityPreset:e})}setMusicEnabled(e){this.update({musicEnabled:e})}setSfxEnabled(e){this.update({sfxEnabled:e})}setNarratorEnabled(e){this.update({narratorEnabled:e})}unlockPlay(e){if(!e||this.state.unlockedPlays.includes(e))return!1;this.state.unlockedPlays=[...this.state.unlockedPlays,e],this.save(),this.emit();for(const t of this.unlockListeners)t(e);return!0}isPlayUnlocked(e){return this.state.unlockedPlays.includes(e)}update(e){this.state={...this.state,...e},this.save(),this.emit()}emit(){const e=this.get();for(const t of this.listeners)t(e)}save(){try{localStorage.setItem(Cu,JSON.stringify(this.state))}catch{}}load(){try{const e=localStorage.getItem(Cu);if(!e){const o=localStorage.getItem(f0);if(o){const a=JSON.parse(o);Array.isArray(a.unlockedPlays)&&(this.state.unlockedPlays=a.unlockedPlays.map(String))}return}const t=JSON.parse(e),n=t.pieceSkin&&p0.has(t.pieceSkin)?t.pieceSkin:"dual_form",i=t.pacing&&m0.has(t.pacing)?t.pacing:"drama",r=t.qualityPreset&&g0.has(t.qualityPreset)?t.qualityPreset:"high";this.state={...this.state,...t,pieceSkin:n,pacing:i,qualityPreset:r,intelligenceAge:Math.max(5,Math.min(99,Number(t.intelligenceAge??28))),unlockedPlays:Array.isArray(t.unlockedPlays)?t.unlockedPlays.map(String):[]}}catch{}}}const Y=new _0;class v0{constructor(){D(this,"ctx",null);D(this,"bgmEl",null);D(this,"bgmBaseVol",.42);D(this,"bgmTargetVol",.42);D(this,"ducked",!1);D(this,"unlocked",!1);D(this,"fadeTimer",null);D(this,"narratorAudio",null);Y.subscribe(e=>{this.bgmEl&&(e.musicEnabled?this.unlocked&&this.bgmEl.paused&&this.bgmEl.play().catch(()=>{}):this.bgmEl.pause())})}unlock(){if(this.unlocked=!0,!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),Y.get().musicEnabled&&this.bgmEl&&this.bgmEl.paused&&this.bgmEl.play().catch(()=>{})}playOpeningBgm(e=!1){this.bgmEl||(this.bgmEl=new Audio("./audio/opening_theme.mp3"),this.bgmEl.loop=!0,this.bgmEl.volume=this.bgmBaseVol),e&&(this.bgmEl.currentTime=0),this.setBgmDucked(!1),Y.get().musicEnabled&&this.bgmEl.play().catch(()=>{})}setBgmDucked(e){this.ducked=e,this.bgmTargetVol=e?.14:this.bgmBaseVol,this.bgmEl&&(this.fadeTimer!==null&&window.clearInterval(this.fadeTimer),this.fadeTimer=window.setInterval(()=>{if(!this.bgmEl)return;const t=this.bgmTargetVol-this.bgmEl.volume;Math.abs(t)<.02?(this.bgmEl.volume=this.bgmTargetVol,this.fadeTimer!==null&&(window.clearInterval(this.fadeTimer),this.fadeTimer=null)):this.bgmEl.volume=Math.max(0,Math.min(1,this.bgmEl.volume+t*.25))},30))}isDucked(){return this.ducked}playNarratorCue(e="narrator_gong"){if(Y.get().narratorEnabled){if(e!=="narrator_gong")try{this.narratorAudio&&this.narratorAudio.pause();const t=new Audio(`./audio/${e}.mp3`);t.volume=.85,this.narratorAudio=t,t.play().catch(()=>{this.playSfx("narrator_gong")});return}catch{}this.playSfx("narrator_gong")}}playVoiceBlip(e,t){if(!Y.get().sfxEnabled||e==="narrator"&&!Y.get().narratorEnabled)return;const n=this.ensureContext();if(!n)return;const i={p:480,n:420,b:375,r:255,q:455,k:295,narrator:165},r=t==="b"?.88:1,o=(i[e]??380)*r*(.95+Math.random()*.1),a=n.currentTime,l=n.createOscillator(),c=n.createGain();l.type=e==="narrator"||t==="b"?"triangle":"sine",l.frequency.setValueAtTime(o,a),c.gain.setValueAtTime(.08,a),c.gain.exponentialRampToValueAtTime(.001,a+.055),l.connect(c),c.connect(n.destination),l.start(a),l.stop(a+.06)}playSfx(e,t=1){if(!Y.get().sfxEnabled)return;const n=this.ensureContext();if(!n)return;const i=n.currentTime;switch(e){case"wood_tap":this.tone(n,i,230*t,150,.08,.25,"triangle"),this.noiseBurst(n,i,.03,.14,1800);break;case"marble_select":this.tone(n,i,540*t,760,.06,.18,"sine");break;case"sub_bass_drop":this.tone(n,i,118,34,.45,.48,"sawtooth",260);break;case"sword_draw":this.tone(n,i,1650*t,3200,.22,.14,"sawtooth"),this.noiseBurst(n,i,.22,.18,4200);break;case"katana_shing":this.tone(n,i,2650*t,4200,.35,.2,"sine"),this.tone(n,i,4120*t,6e3,.28,.12,"triangle"),this.noiseBurst(n,i,.08,.24,5200);break;case"impact_boom":this.tone(n,i,165,40,.38,.5,"sine"),this.noiseBurst(n,i,.14,.36,950);break;case"check_heartbeat":this.tone(n,i,62,42,.16,.46,"sine"),this.tone(n,i+.21,56,38,.18,.38,"sine");break;case"glass_shatter":this.tone(n,i,3200,2100,.32,.18,"triangle"),this.tone(n,i+.04,4700,3100,.28,.14,"sine"),this.noiseBurst(n,i,.3,.28,6e3);break;case"stone_rumble":this.tone(n,i,75,45,.48,.36,"triangle"),this.noiseBurst(n,i,.46,.26,420);break;case"lightning_surge":this.tone(n,i,220*t,580,.32,.2,"sawtooth",1600),this.noiseBurst(n,i,.28,.22,3600);break;case"narrator_gong":this.tone(n,i,110,98,.78,.34,"triangle"),this.tone(n,i,165,162,.65,.18,"sine");break;case"resonance_riser":this.tone(n,i,180*t,880,.62,.24,"sawtooth",2400),this.tone(n,i+.08,360*t,1320,.54,.16,"sine"),this.noiseBurst(n,i,.55,.16,3200);break;case"ultimate_impact":this.tone(n,i,140,28,.72,.56,"sawtooth",320),this.tone(n,i,440,110,.45,.32,"triangle"),this.noiseBurst(n,i,.36,.42,1600);break;case"sunset_chime":this.tone(n,i,523.25*t,523.25,1.35,.22,"sine"),this.tone(n,i,659.25*t,659.25,1.25,.16,"sine"),this.tone(n,i,783.99*t,783.99,1.15,.14,"triangle"),this.tone(n,i+.06,1174.66*t,1174.66,1,.1,"sine");break;case"rain_wind":this.noiseBurst(n,i,.95,.16,1100),this.tone(n,i,95,72,.85,.12,"sine");break;case"steam_roar":this.noiseBurst(n,i,.52,.28,2100),this.tone(n,i,92,62,.48,.28,"sawtooth",420);break;case"beam_fire":this.tone(n,i,920*t,280,.48,.24,"sawtooth",2600),this.tone(n,i,1440*t,1880,.42,.18,"sine"),this.noiseBurst(n,i,.32,.2,4800);break;case"gravity_warp":this.tone(n,i,280,46,.58,.36,"sine"),this.tone(n,i,140,32,.62,.24,"triangle");break}}ensureContext(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}tone(e,t,n,i,r,o,a,l){const c=e.createOscillator(),h=e.createGain();if(c.type=a,c.frequency.setValueAtTime(Math.max(20,n),t),c.frequency.exponentialRampToValueAtTime(Math.max(20,i),t+r),h.gain.setValueAtTime(o,t),h.gain.exponentialRampToValueAtTime(.001,t+r),l){const u=e.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(l,t),c.connect(u),u.connect(h)}else c.connect(h);h.connect(e.destination),c.start(t),c.stop(t+r+.02)}noiseBurst(e,t,n,i,r){const o=Math.max(1,Math.floor(e.sampleRate*n)),a=e.createBuffer(1,o,e.sampleRate),l=a.getChannelData(0);for(let d=0;d<o;d++)l[d]=(Math.random()*2-1)*Math.exp(-d/o*3.5);const c=e.createBufferSource();c.buffer=a;const h=e.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(r,t);const u=e.createGain();u.gain.setValueAtTime(i,t),u.gain.exponentialRampToValueAtTime(.001,t+n),c.connect(h),h.connect(u),u.connect(e.destination),c.start(t)}}const Le=new v0;/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fh="174",y0=0,wu=1,b0=2,Hf=1,S0=2,Mi=3,rs=0,An=1,jn=2,Ai=0,dr=1,Rs=2,Au=3,Ru=4,x0=5,Ts=100,M0=101,T0=102,E0=103,C0=104,w0=200,A0=201,R0=202,P0=203,fc=204,pc=205,k0=206,D0=207,I0=208,L0=209,U0=210,F0=211,O0=212,N0=213,B0=214,mc=0,gc=1,_c=2,Tr=3,vc=4,yc=5,bc=6,Sc=7,Gf=0,z0=1,V0=2,Ri=0,Wf=1,qf=2,$f=3,La=4,Xf=5,jf=6,Yf=7,Kf=300,Er=301,Cr=302,xc=303,Mc=304,Xa=306,Tc=1e3,Ps=1001,Ec=1002,ii=1003,H0=1004,Fo=1005,ti=1006,vl=1007,Ji=1008,Li=1009,Jf=1010,Qf=1011,Mo=1012,Oh=1013,Os=1014,Ci=1015,Pi=1016,Nh=1017,Bh=1018,wr=1020,Zf=35902,ep=1021,tp=1022,ni=1023,np=1024,ip=1025,fr=1026,Ar=1027,sp=1028,zh=1029,rp=1030,Vh=1031,Hh=1033,ua=33776,da=33777,fa=33778,pa=33779,Cc=35840,wc=35841,Ac=35842,Rc=35843,Pc=36196,kc=37492,Dc=37496,Ic=37808,Lc=37809,Uc=37810,Fc=37811,Oc=37812,Nc=37813,Bc=37814,zc=37815,Vc=37816,Hc=37817,Gc=37818,Wc=37819,qc=37820,$c=37821,ma=36492,Xc=36494,jc=36495,op=36283,Yc=36284,Kc=36285,Jc=36286,G0=3200,W0=3201,ap=0,q0=1,Xi="",gn="srgb",Rr="srgb-linear",Ua="linear",vt="srgb",qs=7680,Pu=519,$0=512,X0=513,j0=514,lp=515,Y0=516,K0=517,J0=518,Q0=519,ku=35044,Du="300 es",wi=2e3,Fa=2001;class Ir{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Iu=1234567;const so=Math.PI/180,Pr=180/Math.PI;function Lr(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[s&255]+nn[s>>8&255]+nn[s>>16&255]+nn[s>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function ct(s,e,t){return Math.max(e,Math.min(t,s))}function Gh(s,e){return(s%e+e)%e}function Z0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function e_(s,e,t){return s!==e?(t-s)/(e-s):0}function ro(s,e,t){return(1-t)*s+t*e}function t_(s,e,t,n){return ro(s,e,1-Math.exp(-t*n))}function n_(s,e=1){return e-Math.abs(Gh(s,e*2)-e)}function i_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function s_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function r_(s,e){return s+Math.floor(Math.random()*(e-s+1))}function o_(s,e){return s+Math.random()*(e-s)}function a_(s){return s*(.5-Math.random())}function l_(s){s!==void 0&&(Iu=s);let e=Iu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function c_(s){return s*so}function h_(s){return s*Pr}function u_(s){return(s&s-1)===0&&s!==0}function d_(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function f_(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function p_(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function rr(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function fn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const $t={DEG2RAD:so,RAD2DEG:Pr,generateUUID:Lr,clamp:ct,euclideanModulo:Gh,mapLinear:Z0,inverseLerp:e_,lerp:ro,damp:t_,pingpong:n_,smoothstep:i_,smootherstep:s_,randInt:r_,randFloat:o_,randFloatSpread:a_,seededRandom:l_,degToRad:c_,radToDeg:h_,isPowerOfTwo:u_,ceilPowerOfTwo:d_,floorPowerOfTwo:f_,setQuaternionFromProperEuler:p_,normalize:fn,denormalize:rr};class Je{constructor(e=0,t=0){Je.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class tt{constructor(e,t,n,i,r,o,a,l,c){tt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],S=i[1],M=i[4],y=i[7],E=i[2],C=i[5],A=i[8];return r[0]=o*_+a*S+l*E,r[3]=o*m+a*M+l*C,r[6]=o*p+a*y+l*A,r[1]=c*_+h*S+u*E,r[4]=c*m+h*M+u*C,r[7]=c*p+h*y+u*A,r[2]=d*_+f*S+g*E,r[5]=d*m+f*M+g*C,r[8]=d*p+f*y+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(a*n-i*o)*_,e[3]=d*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(yl.makeScale(e,t)),this}rotate(e){return this.premultiply(yl.makeRotation(-e)),this}translate(e,t){return this.premultiply(yl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const yl=new tt;function cp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Oa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function m_(){const s=Oa("canvas");return s.style.display="block",s}const Lu={};function Ss(s){s in Lu||(Lu[s]=!0,console.warn(s))}function g_(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function __(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function v_(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Uu=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fu=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function y_(){const s={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(i.r=ki(i.r),i.g=ki(i.g),i.b=ki(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(i.r=pr(i.r),i.g=pr(i.g),i.b=pr(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xi?Ua:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Rr]:{primaries:e,whitePoint:n,transfer:Ua,toXYZ:Uu,fromXYZ:Fu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Uu,fromXYZ:Fu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),s}const ut=y_();function ki(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function pr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let $s;class b_{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{$s===void 0&&($s=Oa("canvas")),$s.width=e.width,$s.height=e.height;const n=$s.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=$s}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Oa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ki(t[n]/255)*255):t[n]=ki(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let S_=0;class Wh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:S_++}),this.uuid=Lr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(bl(i[o].image)):r.push(bl(i[o]))}else r=bl(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function bl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?b_.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let x_=0;class _n extends Ir{constructor(e=_n.DEFAULT_IMAGE,t=_n.DEFAULT_MAPPING,n=Ps,i=Ps,r=ti,o=Ji,a=ni,l=Li,c=_n.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x_++}),this.uuid=Lr(),this.name="",this.source=new Wh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tc:e.x=e.x-Math.floor(e.x);break;case Ps:e.x=e.x<0?0:1;break;case Ec:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tc:e.y=e.y-Math.floor(e.y);break;case Ps:e.y=e.y<0?0:1;break;case Ec:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Kf;_n.DEFAULT_ANISOTROPY=1;class Dt{constructor(e=0,t=0,n=0,i=1){Dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,y=(f+1)/2,E=(p+1)/2,C=(h+d)/4,A=(u+_)/4,R=(g+m)/4;return M>y&&M>E?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=C/n,r=A/n):y>E?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=C/i,r=R/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=A/r,i=R/r),this.set(n,i,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class M_ extends Ir{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new _n(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Wh(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class si extends M_{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class hp extends _n{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ii,this.minFilter=ii,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class T_ extends _n{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ii,this.minFilter=ii,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ao{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*_,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const E=Math.sqrt(M),C=Math.atan2(E,p*S);m=Math.sin(m*C)/E,a=Math.sin(a*C)/E}const y=a*S;if(l=l*m+d*y,c=c*m+f*y,h=h*m+g*y,u=u*m+_*y,m===1-a){const E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,n=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ou.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ou.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sl.copy(this).projectOnVector(e),this.sub(Sl)}reflect(e){return this.sub(Sl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sl=new N,Ou=new Ao;class Ro{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oo.copy(n.boundingBox)),Oo.applyMatrix4(e.matrixWorld),this.union(Oo)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hr),No.subVectors(this.max,Hr),Xs.subVectors(e.a,Hr),js.subVectors(e.b,Hr),Ys.subVectors(e.c,Hr),Ni.subVectors(js,Xs),Bi.subVectors(Ys,js),ps.subVectors(Xs,Ys);let t=[0,-Ni.z,Ni.y,0,-Bi.z,Bi.y,0,-ps.z,ps.y,Ni.z,0,-Ni.x,Bi.z,0,-Bi.x,ps.z,0,-ps.x,-Ni.y,Ni.x,0,-Bi.y,Bi.x,0,-ps.y,ps.x,0];return!xl(t,Xs,js,Ys,No)||(t=[1,0,0,0,1,0,0,0,1],!xl(t,Xs,js,Ys,No))?!1:(Bo.crossVectors(Ni,Bi),t=[Bo.x,Bo.y,Bo.z],xl(t,Xs,js,Ys,No))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const vi=[new N,new N,new N,new N,new N,new N,new N,new N],Jn=new N,Oo=new Ro,Xs=new N,js=new N,Ys=new N,Ni=new N,Bi=new N,ps=new N,Hr=new N,No=new N,Bo=new N,ms=new N;function xl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ms.fromArray(s,r);const a=i.x*Math.abs(ms.x)+i.y*Math.abs(ms.y)+i.z*Math.abs(ms.z),l=e.dot(ms),c=t.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const E_=new Ro,Gr=new N,Ml=new N;class qh{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):E_.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);const t=Gr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Gr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(Ml)),this.expandByPoint(Gr.copy(e.center).sub(Ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const yi=new N,Tl=new N,zo=new N,zi=new N,El=new N,Vo=new N,Cl=new N;class up{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Tl.copy(e).add(t).multiplyScalar(.5),zo.copy(t).sub(e).normalize(),zi.copy(this.origin).sub(Tl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(zo),a=zi.dot(this.direction),l=-zi.dot(zo),c=zi.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Tl).addScaledVector(zo,d),f}intersectSphere(e,t){yi.subVectors(e.center,this.origin);const n=yi.dot(this.direction),i=yi.dot(yi)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,i,r){El.subVectors(t,e),Vo.subVectors(n,e),Cl.crossVectors(El,Vo);let o=this.direction.dot(Cl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zi.subVectors(this.origin,e);const l=a*this.direction.dot(Vo.crossVectors(zi,Vo));if(l<0)return null;const c=a*this.direction.dot(El.cross(zi));if(c<0||l+c>o)return null;const h=-a*zi.dot(Cl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class kt{constructor(e,t,n,i,r,o,a,l,c,h,u,d,f,g,_,m){kt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,d,f,g,_,m)}set(e,t,n,i,r,o,a,l,c,h,u,d,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),o=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*h,f=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*h,f=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){const d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(C_,e,w_)}lookAt(e,t,n){const i=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Vi.crossVectors(n,Dn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Vi.crossVectors(n,Dn)),Vi.normalize(),Ho.crossVectors(Dn,Vi),i[0]=Vi.x,i[4]=Ho.x,i[8]=Dn.x,i[1]=Vi.y,i[5]=Ho.y,i[9]=Dn.y,i[2]=Vi.z,i[6]=Ho.z,i[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],S=n[3],M=n[7],y=n[11],E=n[15],C=i[0],A=i[4],R=i[8],v=i[12],b=i[1],P=i[5],B=i[9],O=i[13],H=i[2],ee=i[6],$=i[10],J=i[14],X=i[3],ue=i[7],fe=i[11],Me=i[15];return r[0]=o*C+a*b+l*H+c*X,r[4]=o*A+a*P+l*ee+c*ue,r[8]=o*R+a*B+l*$+c*fe,r[12]=o*v+a*O+l*J+c*Me,r[1]=h*C+u*b+d*H+f*X,r[5]=h*A+u*P+d*ee+f*ue,r[9]=h*R+u*B+d*$+f*fe,r[13]=h*v+u*O+d*J+f*Me,r[2]=g*C+_*b+m*H+p*X,r[6]=g*A+_*P+m*ee+p*ue,r[10]=g*R+_*B+m*$+p*fe,r[14]=g*v+_*O+m*J+p*Me,r[3]=S*C+M*b+y*H+E*X,r[7]=S*A+M*P+y*ee+E*ue,r[11]=S*R+M*B+y*$+E*fe,r[15]=S*v+M*O+y*J+E*Me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+_*(+t*l*f-t*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+m*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-i*a*h-t*l*u+t*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],S=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,M=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,y=h*_*c-g*u*c+g*a*f-o*_*f-h*a*p+o*u*p,E=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,C=t*S+n*M+i*y+r*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/C;return e[0]=S*A,e[1]=(_*d*r-u*m*r-_*i*f+n*m*f+u*i*p-n*d*p)*A,e[2]=(a*m*r-_*l*r+_*i*c-n*m*c-a*i*p+n*l*p)*A,e[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*A,e[4]=M*A,e[5]=(h*m*r-g*d*r+g*i*f-t*m*f-h*i*p+t*d*p)*A,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*p-t*l*p)*A,e[7]=(o*d*r-h*l*r+h*i*c-t*d*c-o*i*f+t*l*f)*A,e[8]=y*A,e[9]=(g*u*r-h*_*r-g*n*f+t*_*f+h*n*p-t*u*p)*A,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*A,e[12]=E*A,e[13]=(h*_*i-g*u*i+g*n*d-t*_*d-h*n*m+t*u*m)*A,e[14]=(g*a*i-o*_*i-g*n*l+t*_*l+o*n*m-t*a*m)*A,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*d+t*a*d)*A,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,S=l*c,M=l*h,y=l*u,E=n.x,C=n.y,A=n.z;return i[0]=(1-(_+p))*E,i[1]=(f+y)*E,i[2]=(g-M)*E,i[3]=0,i[4]=(f-y)*C,i[5]=(1-(d+p))*C,i[6]=(m+S)*C,i[7]=0,i[8]=(g+M)*A,i[9]=(m-S)*A,i[10]=(1-(d+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Ks.set(i[0],i[1],i[2]).length();const o=Ks.set(i[4],i[5],i[6]).length(),a=Ks.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Qn.copy(this);const c=1/r,h=1/o,u=1/a;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,t.setFromRotationMatrix(Qn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=wi){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,g;if(a===wi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Fa)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=wi){const l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-r),d=(t+e)*c,f=(n+i)*h;let g,_;if(a===wi)g=(o+r)*u,_=-2*u;else if(a===Fa)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ks=new N,Qn=new kt,C_=new N(0,0,0),w_=new N(1,1,1),Vi=new N,Ho=new N,Dn=new N,Nu=new kt,Bu=new Ao;class mi{constructor(e=0,t=0,n=0,i=mi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bu.setFromEuler(this),this.setFromQuaternion(Bu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mi.DEFAULT_ORDER="XYZ";class $h{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let A_=0;const zu=new N,Js=new Ao,bi=new kt,Go=new N,Wr=new N,R_=new N,P_=new Ao,Vu=new N(1,0,0),Hu=new N(0,1,0),Gu=new N(0,0,1),Wu={type:"added"},k_={type:"removed"},Qs={type:"childadded",child:null},wl={type:"childremoved",child:null};class Vt extends Ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A_++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vt.DEFAULT_UP.clone();const e=new N,t=new mi,n=new Ao,i=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new kt},normalMatrix:{value:new tt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=Vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $h,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.multiply(Js),this}rotateOnWorldAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.premultiply(Js),this}rotateX(e){return this.rotateOnAxis(Vu,e)}rotateY(e){return this.rotateOnAxis(Hu,e)}rotateZ(e){return this.rotateOnAxis(Gu,e)}translateOnAxis(e,t){return zu.copy(e).applyQuaternion(this.quaternion),this.position.add(zu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vu,e)}translateY(e){return this.translateOnAxis(Hu,e)}translateZ(e){return this.translateOnAxis(Gu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Go.copy(e):Go.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Wr,Go,this.up):bi.lookAt(Go,Wr,this.up),this.quaternion.setFromRotationMatrix(bi),i&&(bi.extractRotation(i.matrixWorld),Js.setFromRotationMatrix(bi),this.quaternion.premultiply(Js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wu),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(k_),wl.child=e,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wu),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,R_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,P_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Vt.DEFAULT_UP=new N(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zn=new N,Si=new N,Al=new N,xi=new N,Zs=new N,er=new N,qu=new N,Rl=new N,Pl=new N,kl=new N,Dl=new Dt,Il=new Dt,Ll=new Dt;class ei{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Zn.subVectors(e,t),i.cross(Zn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Zn.subVectors(i,t),Si.subVectors(n,t),Al.subVectors(e,t);const o=Zn.dot(Zn),a=Zn.dot(Si),l=Zn.dot(Al),c=Si.dot(Si),h=Si.dot(Al),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(o,xi.y),l.addScaledVector(a,xi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Dl.setScalar(0),Il.setScalar(0),Ll.setScalar(0),Dl.fromBufferAttribute(e,t),Il.fromBufferAttribute(e,n),Ll.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Dl,r.x),o.addScaledVector(Il,r.y),o.addScaledVector(Ll,r.z),o}static isFrontFacing(e,t,n,i){return Zn.subVectors(n,t),Si.subVectors(e,t),Zn.cross(Si).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Zn.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ei.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ei.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return ei.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return ei.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ei.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Zs.subVectors(i,n),er.subVectors(r,n),Rl.subVectors(e,n);const l=Zs.dot(Rl),c=er.dot(Rl);if(l<=0&&c<=0)return t.copy(n);Pl.subVectors(e,i);const h=Zs.dot(Pl),u=er.dot(Pl);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Zs,o);kl.subVectors(e,r);const f=Zs.dot(kl),g=er.dot(kl);if(g>=0&&f<=g)return t.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(er,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return qu.subVectors(r,i),a=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(qu,a);const p=1/(m+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(Zs,o).addScaledVector(er,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Wo={h:0,s:0,l:0};function Ul(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Pe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ut.workingColorSpace){if(e=Gh(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ul(o,r,e+1/3),this.g=Ul(o,r,e),this.b=Ul(o,r,e-1/3)}return ut.toWorkingColorSpace(this,i),this}setStyle(e,t=gn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){const n=dp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return ut.fromWorkingColorSpace(sn.copy(this),e),Math.round(ct(sn.r*255,0,255))*65536+Math.round(ct(sn.g*255,0,255))*256+Math.round(ct(sn.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.fromWorkingColorSpace(sn.copy(this),t);const n=sn.r,i=sn.g,r=sn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.fromWorkingColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=gn){ut.fromWorkingColorSpace(sn.copy(this),e);const t=sn.r,n=sn.g,i=sn.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(Wo);const n=ro(Hi.h,Wo.h,t),i=ro(Hi.s,Wo.s,t),r=ro(Hi.l,Wo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new Pe;Pe.NAMES=dp;let D_=0;class Po extends Ir{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D_++}),this.uuid=Lr(),this.name="",this.type="Material",this.blending=dr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fc,this.blendDst=pc,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qs,this.stencilZFail=qs,this.stencilZPass=qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==dr&&(n.blending=this.blending),this.side!==rs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fc&&(n.blendSrc=this.blendSrc),this.blendDst!==pc&&(n.blendDst=this.blendDst),this.blendEquation!==Ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Tr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class mn extends Po{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Gf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ft=new N,qo=new Je;let I_=0;class fi{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:I_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ku,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qo.fromBufferAttribute(this,t),qo.applyMatrix3(e),this.setXY(t,qo.x,qo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=rr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=fn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=rr(t,this.array)),t}setX(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=rr(t,this.array)),t}setY(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=rr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=rr(t,this.array)),t}setW(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),n=fn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),n=fn(n,this.array),i=fn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),n=fn(n,this.array),i=fn(i,this.array),r=fn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ku&&(e.usage=this.usage),e}}class fp extends fi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class pp extends fi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class vn extends fi{constructor(e,t,n){super(new Float32Array(e),t,n)}}let L_=0;const $n=new kt,Fl=new Vt,tr=new N,In=new Ro,qr=new Ro,qt=new N;class gi extends Ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L_++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cp(e)?pp:fp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,n){return $n.makeTranslation(e,t,n),this.applyMatrix4($n),this}scale(e,t,n){return $n.makeScale(e,t,n),this.applyMatrix4($n),this}lookAt(e){return Fl.lookAt(e),Fl.updateMatrix(),this.applyMatrix4(Fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vn(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ro);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qh);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];qr.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(In.min,qr.min),In.expandByPoint(qt),qt.addVectors(In.max,qr.max),In.expandByPoint(qt)):(In.expandByPoint(qr.min),In.expandByPoint(qr.max))}In.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)qt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(qt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qt.fromBufferAttribute(a,c),l&&(tr.fromBufferAttribute(e,c),qt.add(tr)),i=Math.max(i,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fi(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new N,l[R]=new N;const c=new N,h=new N,u=new N,d=new Je,f=new Je,g=new Je,_=new N,m=new N;function p(R,v,b){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,v),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[R].add(_),a[v].add(_),a[b].add(_),l[R].add(m),l[v].add(m),l[b].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,v=S.length;R<v;++R){const b=S[R],P=b.start,B=b.count;for(let O=P,H=P+B;O<H;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const M=new N,y=new N,E=new N,C=new N;function A(R){E.fromBufferAttribute(i,R),C.copy(E);const v=a[R];M.copy(v),M.sub(E.multiplyScalar(E.dot(v))).normalize(),y.crossVectors(C,v);const P=y.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,P)}for(let R=0,v=S.length;R<v;++R){const b=S[R],P=b.start,B=b.count;for(let O=P,H=P+B;O<H;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new fi(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new gi,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $u=new kt,gs=new up,$o=new qh,Xu=new N,Xo=new N,jo=new N,Yo=new N,Ol=new N,Ko=new N,ju=new N,Jo=new N;class xt extends Vt{constructor(e=new gi,t=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Ol.fromBufferAttribute(u,e),o?Ko.addScaledVector(Ol,h):Ko.addScaledVector(Ol.sub(t),h))}t.add(Ko)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!($o.containsPoint(gs.origin)===!1&&(gs.intersectSphere($o,Xu)===null||gs.origin.distanceToSquared(Xu)>(e.far-e.near)**2))&&($u.copy(r).invert(),gs.copy(e.ray).applyMatrix4($u),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=S,E=M;y<E;y+=3){const C=a.getX(y),A=a.getX(y+1),R=a.getX(y+2);i=Qo(this,p,e,n,c,h,u,C,A,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const S=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);i=Qo(this,o,e,n,c,h,u,S,M,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=S,E=M;y<E;y+=3){const C=y,A=y+1,R=y+2;i=Qo(this,p,e,n,c,h,u,C,A,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const S=m,M=m+1,y=m+2;i=Qo(this,o,e,n,c,h,u,S,M,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function U_(s,e,t,n,i,r,o,a){let l;if(e.side===An?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===rs,a),l===null)return null;Jo.copy(a),Jo.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Jo);return c<t.near||c>t.far?null:{distance:c,point:Jo.clone(),object:s}}function Qo(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Xo),s.getVertexPosition(l,jo),s.getVertexPosition(c,Yo);const h=U_(s,e,t,n,Xo,jo,Yo,ju);if(h){const u=new N;ei.getBarycoord(ju,Xo,jo,Yo,u),i&&(h.uv=ei.getInterpolatedAttribute(i,a,l,c,u,new Je)),r&&(h.uv1=ei.getInterpolatedAttribute(r,a,l,c,u,new Je)),o&&(h.normal=ei.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new N,materialIndex:0};ei.getNormal(Xo,jo,Yo,d.normal),h.face=d,h.barycoord=u}return h}class ri extends gi{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new vn(c,3)),this.setAttribute("normal",new vn(h,3)),this.setAttribute("uv",new vn(u,2));function g(_,m,p,S,M,y,E,C,A,R,v){const b=y/A,P=E/R,B=y/2,O=E/2,H=C/2,ee=A+1,$=R+1;let J=0,X=0;const ue=new N;for(let fe=0;fe<$;fe++){const Me=fe*P-O;for(let Be=0;Be<ee;Be++){const it=Be*b-B;ue[_]=it*S,ue[m]=Me*M,ue[p]=H,c.push(ue.x,ue.y,ue.z),ue[_]=0,ue[m]=0,ue[p]=C>0?1:-1,h.push(ue.x,ue.y,ue.z),u.push(Be/A),u.push(1-fe/R),J+=1}}for(let fe=0;fe<R;fe++)for(let Me=0;Me<A;Me++){const Be=d+Me+ee*fe,it=d+Me+ee*(fe+1),Q=d+(Me+1)+ee*(fe+1),re=d+(Me+1)+ee*fe;l.push(Be,it,re),l.push(it,Q,re),X+=6}a.addGroup(f,X,v),f+=X,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ri(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function kr(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function pn(s){const e={};for(let t=0;t<s.length;t++){const n=kr(s[t]);for(const i in n)e[i]=n[i]}return e}function F_(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function mp(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const To={clone:kr,merge:pn};var O_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ln extends Po{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=O_,this.fragmentShader=N_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=kr(e.uniforms),this.uniformsGroups=F_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class gp extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=wi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gi=new N,Yu=new Je,Ku=new Je;class On extends gp{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,Yu,Ku),t.subVectors(Ku,Yu)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(so*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const nr=-90,ir=1;class B_ extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new On(nr,ir,e,t);i.layers=this.layers,this.add(i);const r=new On(nr,ir,e,t);r.layers=this.layers,this.add(r);const o=new On(nr,ir,e,t);o.layers=this.layers,this.add(o);const a=new On(nr,ir,e,t);a.layers=this.layers,this.add(a);const l=new On(nr,ir,e,t);l.layers=this.layers,this.add(l);const c=new On(nr,ir,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===wi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class _p extends _n{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Er,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class z_ extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new _p(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ti}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ri(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:Ai});r.uniforms.tEquirect.value=t;const o=new xt(i,r),a=t.minFilter;return t.minFilter===Ji&&(t.minFilter=ti),new B_(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class li extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const V_={type:"move"};class Nl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(V_)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new li;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class H_ extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Bl=new N,G_=new N,W_=new tt;class $i{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Bl.subVectors(n,t).cross(G_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Bl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||W_.getNormalMatrix(e),i=this.coplanarPoint(Bl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _s=new qh,Zo=new N;class Xh{constructor(e=new $i,t=new $i,n=new $i,i=new $i,r=new $i,o=new $i){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wi){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],S=i[13],M=i[14],y=i[15];if(n[0].setComponents(l-r,d-c,m-f,y-p).normalize(),n[1].setComponents(l+r,d+c,m+f,y+p).normalize(),n[2].setComponents(l+o,d+h,m+g,y+S).normalize(),n[3].setComponents(l-o,d-h,m-g,y-S).normalize(),n[4].setComponents(l-a,d-u,m-_,y-M).normalize(),t===wi)n[5].setComponents(l+a,d+u,m+_,y+M).normalize();else if(t===Fa)n[5].setComponents(a,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){return _s.center.set(0,0,0),_s.radius=.7071067811865476,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Zo.x=i.normal.x>0?e.max.x:e.min.x,Zo.y=i.normal.y>0?e.max.y:e.min.y,Zo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class jh extends _n{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vp extends _n{constructor(e,t,n,i,r,o,a,l,c,h=fr){if(h!==fr&&h!==Ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===fr&&(n=Os),n===void 0&&h===Ar&&(n=wr),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ii,this.minFilter=l!==void 0?l:ii,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class mr extends gi{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;S(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new vn(u,3)),this.setAttribute("normal",new vn(d,3)),this.setAttribute("uv",new vn(f,2));function S(){const y=new N,E=new N;let C=0;const A=(t-e)/n;for(let R=0;R<=r;R++){const v=[],b=R/r,P=b*(t-e)+e;for(let B=0;B<=i;B++){const O=B/i,H=O*l+a,ee=Math.sin(H),$=Math.cos(H);E.x=P*ee,E.y=-b*n+m,E.z=P*$,u.push(E.x,E.y,E.z),y.set(ee,A,$).normalize(),d.push(y.x,y.y,y.z),f.push(O,1-b),v.push(g++)}_.push(v)}for(let R=0;R<i;R++)for(let v=0;v<r;v++){const b=_[v][R],P=_[v+1][R],B=_[v+1][R+1],O=_[v][R+1];(e>0||v!==0)&&(h.push(b,P,O),C+=3),(t>0||v!==r-1)&&(h.push(P,B,O),C+=3)}c.addGroup(p,C,0),p+=C}function M(y){const E=g,C=new Je,A=new N;let R=0;const v=y===!0?e:t,b=y===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;const P=g;for(let B=0;B<=i;B++){const H=B/i*l+a,ee=Math.cos(H),$=Math.sin(H);A.x=v*$,A.y=m*b,A.z=v*ee,u.push(A.x,A.y,A.z),d.push(0,b,0),C.x=ee*.5+.5,C.y=$*.5*b+.5,f.push(C.x,C.y),g++}for(let B=0;B<i;B++){const O=E+B,H=P+B;y===!0?h.push(H,H+1,O):h.push(H+1,H,O),R+=3}c.addGroup(p,R,y===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ui extends gi{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const S=p*d-o;for(let M=0;M<c;M++){const y=M*u-r;g.push(y,-S,0),_.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){const M=S+c*p,y=S+c*(p+1),E=S+1+c*(p+1),C=S+1+c*p;f.push(M,y,C),f.push(y,E,C)}this.setIndex(f),this.setAttribute("position",new vn(g,3)),this.setAttribute("normal",new vn(_,3)),this.setAttribute("uv",new vn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ui(e.width,e.height,e.widthSegments,e.heightSegments)}}class Na extends gi{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new N,u=new N,d=new N;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,S=(i+1)*f+g;o.push(_,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new vn(a,3)),this.setAttribute("normal",new vn(l,3)),this.setAttribute("uv",new vn(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Na(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class q_ extends ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Jr extends Po{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ap,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $_ extends Po{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=G0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class X_ extends Po{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Yh extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class j_ extends Yh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const zl=new kt,Ju=new N,Qu=new N;class yp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xh,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Ju.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ju),Qu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qu),t.updateMatrixWorld(),zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Y_ extends yp{constructor(){super(new On(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Pr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class K_ extends Yh{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Y_}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Kh extends gp{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class J_ extends yp{constructor(){super(new Kh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zu extends Yh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new J_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Q_ extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class Z_{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ed(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=ed();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function ed(){return performance.now()}const td=new kt;class ev{constructor(e,t,n=0,i=1/0){this.ray=new up(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new $h,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return td.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(td),this}intersectObject(e,t=!0,n=[]){return Qc(e,this,n,t),n.sort(nd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Qc(e[i],this,n,t);return n.sort(nd),n}}function nd(s,e){return s.distance-e.distance}function Qc(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)Qc(r[o],e,t,!0)}}function id(s,e,t,n){const i=tv(n);switch(t){case ep:return s*e;case np:return s*e;case ip:return s*e*2;case sp:return s*e/i.components*i.byteLength;case zh:return s*e/i.components*i.byteLength;case rp:return s*e*2/i.components*i.byteLength;case Vh:return s*e*2/i.components*i.byteLength;case tp:return s*e*3/i.components*i.byteLength;case ni:return s*e*4/i.components*i.byteLength;case Hh:return s*e*4/i.components*i.byteLength;case ua:case da:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case fa:case pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case wc:case Rc:return Math.max(s,16)*Math.max(e,8)/4;case Cc:case Ac:return Math.max(s,8)*Math.max(e,8)/2;case Pc:case kc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Dc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case zc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Vc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case qc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case $c:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ma:case Xc:case jc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case op:case Yc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Kc:case Jc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tv(s){switch(s){case Li:case Jf:return{byteLength:1,components:1};case Mo:case Qf:case Pi:return{byteLength:2,components:1};case Nh:case Bh:return{byteLength:2,components:4};case Os:case Oh:case Ci:return{byteLength:4,components:1};case Zf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function bp(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function nv(s){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var iv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sv=`#ifdef USE_ALPHAHASH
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
#endif`,rv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ov=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,av=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cv=`#ifdef USE_AOMAP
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
#endif`,hv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uv=`#ifdef USE_BATCHING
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
#endif`,dv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gv=`#ifdef USE_IRIDESCENCE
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
#endif`,_v=`#ifdef USE_BUMPMAP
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
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ev=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cv=`#define PI 3.141592653589793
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
} // validated`,wv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Av=`vec3 transformedNormal = objectNormal;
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
#endif`,Rv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Iv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Uv=`#ifdef USE_ENVMAP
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
#endif`,Fv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ov=`#ifdef USE_ENVMAP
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
#endif`,Nv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bv=`#ifdef USE_ENVMAP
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
#endif`,zv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wv=`#ifdef USE_GRADIENTMAP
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
}`,qv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$v=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jv=`uniform bool receiveShadow;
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
#endif`,Yv=`#ifdef USE_ENVMAP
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
#endif`,Kv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ey=`PhysicalMaterial material;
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
#endif`,ty=`struct PhysicalMaterial {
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
}`,ny=`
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
#endif`,iy=`#if defined( RE_IndirectDiffuse )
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
#endif`,sy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ry=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ay=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ly=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dy=`#if defined( USE_POINTS_UV )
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
#endif`,fy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,py=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,my=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_y=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vy=`#ifdef USE_MORPHTARGETS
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
#endif`,yy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,by=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,My=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ty=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ey=`#ifdef USE_NORMALMAP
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
#endif`,Cy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ay=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ry=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Py=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ky=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Iy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ly=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Oy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,By=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vy=`float getShadowMask() {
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
}`,Hy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gy=`#ifdef USE_SKINNING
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
#endif`,Wy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qy=`#ifdef USE_SKINNING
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
#endif`,$y=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ky=`#ifdef USE_TRANSMISSION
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
#endif`,Jy=`#ifdef USE_TRANSMISSION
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
#endif`,Qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ib=`uniform sampler2D t2D;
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
}`,sb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ab=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lb=`#include <common>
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
}`,cb=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,hb=`#define DISTANCE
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
}`,ub=`#define DISTANCE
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
}`,db=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pb=`uniform float scale;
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
}`,mb=`uniform vec3 diffuse;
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
}`,gb=`#include <common>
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
}`,_b=`uniform vec3 diffuse;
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
}`,vb=`#define LAMBERT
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
}`,yb=`#define LAMBERT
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
}`,bb=`#define MATCAP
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
}`,Sb=`#define MATCAP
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
}`,xb=`#define NORMAL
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
}`,Mb=`#define NORMAL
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
}`,Tb=`#define PHONG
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
}`,Eb=`#define PHONG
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
}`,Cb=`#define STANDARD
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
}`,wb=`#define STANDARD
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
}`,Ab=`#define TOON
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
}`,Rb=`#define TOON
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
}`,Pb=`uniform float size;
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
}`,kb=`uniform vec3 diffuse;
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
}`,Db=`#include <common>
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
}`,Ib=`uniform vec3 color;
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
}`,Lb=`uniform float rotation;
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
}`,Ub=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:iv,alphahash_pars_fragment:sv,alphamap_fragment:rv,alphamap_pars_fragment:ov,alphatest_fragment:av,alphatest_pars_fragment:lv,aomap_fragment:cv,aomap_pars_fragment:hv,batching_pars_vertex:uv,batching_vertex:dv,begin_vertex:fv,beginnormal_vertex:pv,bsdfs:mv,iridescence_fragment:gv,bumpmap_pars_fragment:_v,clipping_planes_fragment:vv,clipping_planes_pars_fragment:yv,clipping_planes_pars_vertex:bv,clipping_planes_vertex:Sv,color_fragment:xv,color_pars_fragment:Mv,color_pars_vertex:Tv,color_vertex:Ev,common:Cv,cube_uv_reflection_fragment:wv,defaultnormal_vertex:Av,displacementmap_pars_vertex:Rv,displacementmap_vertex:Pv,emissivemap_fragment:kv,emissivemap_pars_fragment:Dv,colorspace_fragment:Iv,colorspace_pars_fragment:Lv,envmap_fragment:Uv,envmap_common_pars_fragment:Fv,envmap_pars_fragment:Ov,envmap_pars_vertex:Nv,envmap_physical_pars_fragment:Yv,envmap_vertex:Bv,fog_vertex:zv,fog_pars_vertex:Vv,fog_fragment:Hv,fog_pars_fragment:Gv,gradientmap_pars_fragment:Wv,lightmap_pars_fragment:qv,lights_lambert_fragment:$v,lights_lambert_pars_fragment:Xv,lights_pars_begin:jv,lights_toon_fragment:Kv,lights_toon_pars_fragment:Jv,lights_phong_fragment:Qv,lights_phong_pars_fragment:Zv,lights_physical_fragment:ey,lights_physical_pars_fragment:ty,lights_fragment_begin:ny,lights_fragment_maps:iy,lights_fragment_end:sy,logdepthbuf_fragment:ry,logdepthbuf_pars_fragment:oy,logdepthbuf_pars_vertex:ay,logdepthbuf_vertex:ly,map_fragment:cy,map_pars_fragment:hy,map_particle_fragment:uy,map_particle_pars_fragment:dy,metalnessmap_fragment:fy,metalnessmap_pars_fragment:py,morphinstance_vertex:my,morphcolor_vertex:gy,morphnormal_vertex:_y,morphtarget_pars_vertex:vy,morphtarget_vertex:yy,normal_fragment_begin:by,normal_fragment_maps:Sy,normal_pars_fragment:xy,normal_pars_vertex:My,normal_vertex:Ty,normalmap_pars_fragment:Ey,clearcoat_normal_fragment_begin:Cy,clearcoat_normal_fragment_maps:wy,clearcoat_pars_fragment:Ay,iridescence_pars_fragment:Ry,opaque_fragment:Py,packing:ky,premultiplied_alpha_fragment:Dy,project_vertex:Iy,dithering_fragment:Ly,dithering_pars_fragment:Uy,roughnessmap_fragment:Fy,roughnessmap_pars_fragment:Oy,shadowmap_pars_fragment:Ny,shadowmap_pars_vertex:By,shadowmap_vertex:zy,shadowmask_pars_fragment:Vy,skinbase_vertex:Hy,skinning_pars_vertex:Gy,skinning_vertex:Wy,skinnormal_vertex:qy,specularmap_fragment:$y,specularmap_pars_fragment:Xy,tonemapping_fragment:jy,tonemapping_pars_fragment:Yy,transmission_fragment:Ky,transmission_pars_fragment:Jy,uv_pars_fragment:Qy,uv_pars_vertex:Zy,uv_vertex:eb,worldpos_vertex:tb,background_vert:nb,background_frag:ib,backgroundCube_vert:sb,backgroundCube_frag:rb,cube_vert:ob,cube_frag:ab,depth_vert:lb,depth_frag:cb,distanceRGBA_vert:hb,distanceRGBA_frag:ub,equirect_vert:db,equirect_frag:fb,linedashed_vert:pb,linedashed_frag:mb,meshbasic_vert:gb,meshbasic_frag:_b,meshlambert_vert:vb,meshlambert_frag:yb,meshmatcap_vert:bb,meshmatcap_frag:Sb,meshnormal_vert:xb,meshnormal_frag:Mb,meshphong_vert:Tb,meshphong_frag:Eb,meshphysical_vert:Cb,meshphysical_frag:wb,meshtoon_vert:Ab,meshtoon_frag:Rb,points_vert:Pb,points_frag:kb,shadow_vert:Db,shadow_frag:Ib,sprite_vert:Lb,sprite_frag:Ub},ge={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},ci={basic:{uniforms:pn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:pn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Pe(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:pn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:pn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:pn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Pe(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:pn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:pn([ge.points,ge.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:pn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:pn([ge.common,ge.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:pn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:pn([ge.sprite,ge.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:pn([ge.common,ge.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:pn([ge.lights,ge.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};ci.physical={uniforms:pn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const ea={r:0,b:0,g:0},vs=new mi,Fb=new kt;function Ob(s,e,t,n,i,r,o){const a=new Pe(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function _(M){let y=!1;const E=g(M);E===null?p(a,l):E&&E.isColor&&(p(E,1),y=!0);const C=s.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(M,y){const E=g(y);E&&(E.isCubeTexture||E.mapping===Xa)?(h===void 0&&(h=new xt(new ri(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:kr(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),vs.copy(y.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fb.makeRotationFromEuler(vs)),h.material.toneMapped=ut.getTransfer(E.colorSpace)!==vt,(u!==E||d!==E.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new xt(new ui(2,2),new ln({name:"BackgroundMaterial",uniforms:kr(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ut.getTransfer(E.colorSpace)!==vt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,f=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,y){M.getRGB(ea,mp(s)),n.buffers.color.setClear(ea.r,ea.g,ea.b,y,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:_,addToRenderList:m,dispose:S}}function Nb(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(b,P,B,O,H){let ee=!1;const $=u(O,B,P);r!==$&&(r=$,c(r.object)),ee=f(b,O,B,H),ee&&g(b,O,B,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(ee||o)&&(o=!1,y(b,P,B,O),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,P,B){const O=B.wireframe===!0;let H=n[b.id];H===void 0&&(H={},n[b.id]=H);let ee=H[P.id];ee===void 0&&(ee={},H[P.id]=ee);let $=ee[O];return $===void 0&&($=d(l()),ee[O]=$),$}function d(b){const P=[],B=[],O=[];for(let H=0;H<t;H++)P[H]=0,B[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:O,object:b,attributes:{},index:null}}function f(b,P,B,O){const H=r.attributes,ee=P.attributes;let $=0;const J=B.getAttributes();for(const X in J)if(J[X].location>=0){const fe=H[X];let Me=ee[X];if(Me===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(Me=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(Me=b.instanceColor)),fe===void 0||fe.attribute!==Me||Me&&fe.data!==Me.data)return!0;$++}return r.attributesNum!==$||r.index!==O}function g(b,P,B,O){const H={},ee=P.attributes;let $=0;const J=B.getAttributes();for(const X in J)if(J[X].location>=0){let fe=ee[X];fe===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(fe=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(fe=b.instanceColor));const Me={};Me.attribute=fe,fe&&fe.data&&(Me.data=fe.data),H[X]=Me,$++}r.attributes=H,r.attributesNum=$,r.index=O}function _(){const b=r.newAttributes;for(let P=0,B=b.length;P<B;P++)b[P]=0}function m(b){p(b,0)}function p(b,P){const B=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;B[b]=1,O[b]===0&&(s.enableVertexAttribArray(b),O[b]=1),H[b]!==P&&(s.vertexAttribDivisor(b,P),H[b]=P)}function S(){const b=r.newAttributes,P=r.enabledAttributes;for(let B=0,O=P.length;B<O;B++)P[B]!==b[B]&&(s.disableVertexAttribArray(B),P[B]=0)}function M(b,P,B,O,H,ee,$){$===!0?s.vertexAttribIPointer(b,P,B,H,ee):s.vertexAttribPointer(b,P,B,O,H,ee)}function y(b,P,B,O){_();const H=O.attributes,ee=B.getAttributes(),$=P.defaultAttributeValues;for(const J in ee){const X=ee[J];if(X.location>=0){let ue=H[J];if(ue===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(ue=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(ue=b.instanceColor)),ue!==void 0){const fe=ue.normalized,Me=ue.itemSize,Be=e.get(ue);if(Be===void 0)continue;const it=Be.buffer,Q=Be.type,re=Be.bytesPerElement,we=Q===s.INT||Q===s.UNSIGNED_INT||ue.gpuType===Oh;if(ue.isInterleavedBufferAttribute){const de=ue.data,De=de.stride,ze=ue.offset;if(de.isInstancedInterleavedBuffer){for(let Ue=0;Ue<X.locationSize;Ue++)p(X.location+Ue,de.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ue=0;Ue<X.locationSize;Ue++)m(X.location+Ue);s.bindBuffer(s.ARRAY_BUFFER,it);for(let Ue=0;Ue<X.locationSize;Ue++)M(X.location+Ue,Me/X.locationSize,Q,fe,De*re,(ze+Me/X.locationSize*Ue)*re,we)}else{if(ue.isInstancedBufferAttribute){for(let de=0;de<X.locationSize;de++)p(X.location+de,ue.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let de=0;de<X.locationSize;de++)m(X.location+de);s.bindBuffer(s.ARRAY_BUFFER,it);for(let de=0;de<X.locationSize;de++)M(X.location+de,Me/X.locationSize,Q,fe,Me*re,Me/X.locationSize*de*re,we)}}else if($!==void 0){const fe=$[J];if(fe!==void 0)switch(fe.length){case 2:s.vertexAttrib2fv(X.location,fe);break;case 3:s.vertexAttrib3fv(X.location,fe);break;case 4:s.vertexAttrib4fv(X.location,fe);break;default:s.vertexAttrib1fv(X.location,fe)}}}}S()}function E(){R();for(const b in n){const P=n[b];for(const B in P){const O=P[B];for(const H in O)h(O[H].object),delete O[H];delete P[B]}delete n[b]}}function C(b){if(n[b.id]===void 0)return;const P=n[b.id];for(const B in P){const O=P[B];for(const H in O)h(O[H].object),delete O[H];delete P[B]}delete n[b.id]}function A(b){for(const P in n){const B=n[P];if(B[b.id]===void 0)continue;const O=B[b.id];for(const H in O)h(O[H].object),delete O[H];delete B[b.id]}}function R(){v(),o=!0,r!==i&&(r=i,c(r.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:v,dispose:E,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function Bb(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function zb(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==ni&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const R=A===Pi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Li&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ci&&!R)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,C=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:E,maxSamples:C}}function Vb(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new $i,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const S=r?0:n,M=S*4;let y=p.clippingState||null;l.value=y,y=h(g,d,M,f);for(let E=0;E!==M;++E)y[E]=t[E];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=f;M!==_;++M,y+=4)o.copy(u[M]).applyMatrix4(S,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Hb(s){let e=new WeakMap;function t(o,a){return a===xc?o.mapping=Er:a===Mc&&(o.mapping=Cr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===xc||a===Mc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new z_(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const lr=4,sd=[.125,.215,.35,.446,.526,.582],Es=20,Vl=new Kh,rd=new Pe;let Hl=null,Gl=0,Wl=0,ql=!1;const xs=(1+Math.sqrt(5))/2,sr=1/xs,od=[new N(-xs,sr,0),new N(xs,sr,0),new N(-sr,0,xs),new N(sr,0,xs),new N(0,xs,-sr),new N(0,xs,sr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Gb=new N;class ad{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=Gb}=r;Hl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Hl,Gl,Wl),this._renderer.xr.enabled=ql,e.scissorTest=!1,ta(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Er||e.mapping===Cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ti,minFilter:ti,generateMipmaps:!1,type:Pi,format:ni,colorSpace:Rr,depthBuffer:!1},i=ld(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ld(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wb(r)),this._blurMaterial=qb(r,e,t)}return i}_compileMaterial(e){const t=new xt(this._lodPlanes[0],e);this._renderer.compile(t,Vl)}_sceneToCubeUV(e,t,n,i,r){const l=new On(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(rd),u.toneMapping=Ri,u.autoClear=!1;const g=new mn({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1}),_=new xt(new ri,g);let m=!1;const p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(rd),m=!0);for(let S=0;S<6;S++){const M=S%3;M===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):M===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));const y=this._cubeSize;ta(i,M*y,S>2?y:0,y,y),u.setRenderTarget(i),m&&u.render(_,l),u.render(e,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Er||e.mapping===Cr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=hd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cd());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new xt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;ta(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Vl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=od[(i-r-1)%od.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new xt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Es-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Es;m>Es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Es}`);const p=[];let S=0;for(let A=0;A<Es;++A){const R=A/_,v=Math.exp(-R*R/2);p.push(v),A===0?S+=v:A<m&&(S+=2*v)}for(let A=0;A<p.length;A++)p[A]=p[A]/S;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const y=this._sizeLods[i],E=3*y*(i>M-lr?i-M+lr:0),C=4*(this._cubeSize-y);ta(t,E,C,3*y,2*y),l.setRenderTarget(t),l.render(u,Vl)}}function Wb(s){const e=[],t=[],n=[];let i=s;const r=s-lr+1+sd.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>s-lr?l=sd[o-s+lr-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,S=new Float32Array(_*g*f),M=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let C=0;C<f;C++){const A=C%3*2/3-1,R=C>2?0:-1,v=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];S.set(v,_*g*C),M.set(d,m*g*C);const b=[C,C,C,C,C,C];y.set(b,p*g*C)}const E=new gi;E.setAttribute("position",new fi(S,_)),E.setAttribute("uv",new fi(M,m)),E.setAttribute("faceIndex",new fi(y,p)),e.push(E),i>lr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ld(s,e,t){const n=new si(s,e,t);return n.texture.mapping=Xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ta(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function qb(s,e,t){const n=new Float32Array(Es),i=new N(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function cd(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function hd(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Jh(){return`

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
	`}function $b(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===xc||l===Mc,h=l===Er||l===Cr;if(c||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ad(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new ad(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Xb(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Ss("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function jb(s,e,t,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],s.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const S=f.array;_=f.version;for(let M=0,y=S.length;M<y;M+=3){const E=S[M+0],C=S[M+1],A=S[M+2];d.push(E,C,C,A,A,E)}}else if(g!==void 0){const S=g.array;_=g.version;for(let M=0,y=S.length/3-1;M<y;M+=3){const E=M+0,C=M+1,A=M+2;d.push(E,C,C,A,A,E)}}else return;const m=new(cp(d)?pp:fp)(d,1);m.version=_;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Yb(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*_[S];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Kb(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Jb(s,e,t){const n=new WeakMap,i=new Dt;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let v=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let M=0;f===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let y=a.attributes.position.count*M,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const C=new Float32Array(y*E*4*u),A=new hp(C,y,E,u);A.type=Ci,A.needsUpdate=!0;const R=M*4;for(let b=0;b<u;b++){const P=m[b],B=p[b],O=S[b],H=y*E*4*b;for(let ee=0;ee<P.count;ee++){const $=ee*R;f===!0&&(i.fromBufferAttribute(P,ee),C[H+$+0]=i.x,C[H+$+1]=i.y,C[H+$+2]=i.z,C[H+$+3]=0),g===!0&&(i.fromBufferAttribute(B,ee),C[H+$+4]=i.x,C[H+$+5]=i.y,C[H+$+6]=i.z,C[H+$+7]=0),_===!0&&(i.fromBufferAttribute(O,ee),C[H+$+8]=i.x,C[H+$+9]=i.y,C[H+$+10]=i.z,C[H+$+11]=O.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new Je(y,E)},n.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Qb(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const Sp=new _n,ud=new vp(1,1),xp=new hp,Mp=new T_,Tp=new _p,dd=[],fd=[],pd=new Float32Array(16),md=new Float32Array(9),gd=new Float32Array(4);function Ur(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=dd[i];if(r===void 0&&(r=new Float32Array(i),dd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Ht(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Gt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ja(s,e){let t=fd[e];t===void 0&&(t=new Int32Array(e),fd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Zb(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function eS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;s.uniform2fv(this.addr,e),Gt(t,e)}}function tS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;s.uniform3fv(this.addr,e),Gt(t,e)}}function nS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;s.uniform4fv(this.addr,e),Gt(t,e)}}function iS(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;gd.set(n),s.uniformMatrix2fv(this.addr,!1,gd),Gt(t,n)}}function sS(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;md.set(n),s.uniformMatrix3fv(this.addr,!1,md),Gt(t,n)}}function rS(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;pd.set(n),s.uniformMatrix4fv(this.addr,!1,pd),Gt(t,n)}}function oS(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function aS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;s.uniform2iv(this.addr,e),Gt(t,e)}}function lS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;s.uniform3iv(this.addr,e),Gt(t,e)}}function cS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;s.uniform4iv(this.addr,e),Gt(t,e)}}function hS(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function uS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;s.uniform2uiv(this.addr,e),Gt(t,e)}}function dS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;s.uniform3uiv(this.addr,e),Gt(t,e)}}function fS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;s.uniform4uiv(this.addr,e),Gt(t,e)}}function pS(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(ud.compareFunction=lp,r=ud):r=Sp,t.setTexture2D(e||r,i)}function mS(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Mp,i)}function gS(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Tp,i)}function _S(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||xp,i)}function vS(s){switch(s){case 5126:return Zb;case 35664:return eS;case 35665:return tS;case 35666:return nS;case 35674:return iS;case 35675:return sS;case 35676:return rS;case 5124:case 35670:return oS;case 35667:case 35671:return aS;case 35668:case 35672:return lS;case 35669:case 35673:return cS;case 5125:return hS;case 36294:return uS;case 36295:return dS;case 36296:return fS;case 35678:case 36198:case 36298:case 36306:case 35682:return pS;case 35679:case 36299:case 36307:return mS;case 35680:case 36300:case 36308:case 36293:return gS;case 36289:case 36303:case 36311:case 36292:return _S}}function yS(s,e){s.uniform1fv(this.addr,e)}function bS(s,e){const t=Ur(e,this.size,2);s.uniform2fv(this.addr,t)}function SS(s,e){const t=Ur(e,this.size,3);s.uniform3fv(this.addr,t)}function xS(s,e){const t=Ur(e,this.size,4);s.uniform4fv(this.addr,t)}function MS(s,e){const t=Ur(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function TS(s,e){const t=Ur(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ES(s,e){const t=Ur(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function CS(s,e){s.uniform1iv(this.addr,e)}function wS(s,e){s.uniform2iv(this.addr,e)}function AS(s,e){s.uniform3iv(this.addr,e)}function RS(s,e){s.uniform4iv(this.addr,e)}function PS(s,e){s.uniform1uiv(this.addr,e)}function kS(s,e){s.uniform2uiv(this.addr,e)}function DS(s,e){s.uniform3uiv(this.addr,e)}function IS(s,e){s.uniform4uiv(this.addr,e)}function LS(s,e,t){const n=this.cache,i=e.length,r=ja(t,i);Ht(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Sp,r[o])}function US(s,e,t){const n=this.cache,i=e.length,r=ja(t,i);Ht(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Mp,r[o])}function FS(s,e,t){const n=this.cache,i=e.length,r=ja(t,i);Ht(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Tp,r[o])}function OS(s,e,t){const n=this.cache,i=e.length,r=ja(t,i);Ht(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||xp,r[o])}function NS(s){switch(s){case 5126:return yS;case 35664:return bS;case 35665:return SS;case 35666:return xS;case 35674:return MS;case 35675:return TS;case 35676:return ES;case 5124:case 35670:return CS;case 35667:case 35671:return wS;case 35668:case 35672:return AS;case 35669:case 35673:return RS;case 5125:return PS;case 36294:return kS;case 36295:return DS;case 36296:return IS;case 35678:case 36198:case 36298:case 36306:case 35682:return LS;case 35679:case 36299:case 36307:return US;case 35680:case 36300:case 36308:case 36293:return FS;case 36289:case 36303:case 36311:case 36292:return OS}}class BS{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vS(t.type)}}class zS{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=NS(t.type)}}class VS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const $l=/(\w+)(\])?(\[|\.)?/g;function _d(s,e){s.seq.push(e),s.map[e.id]=e}function HS(s,e,t){const n=s.name,i=n.length;for($l.lastIndex=0;;){const r=$l.exec(n),o=$l.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){_d(t,c===void 0?new BS(a,s,e):new zS(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new VS(a),_d(t,u)),t=u}}}class ga{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);HS(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function vd(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const GS=37297;let WS=0;function qS(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const yd=new tt;function $S(s){ut._getMatrix(yd,ut.workingColorSpace,s);const e=`mat3( ${yd.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(s)){case Ua:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function bd(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+qS(s.getShaderSource(e),o)}else return i}function XS(s,e){const t=$S(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function jS(s,e){let t;switch(e){case Wf:t="Linear";break;case qf:t="Reinhard";break;case $f:t="Cineon";break;case La:t="ACESFilmic";break;case jf:t="AgX";break;case Yf:t="Neutral";break;case Xf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const na=new N;function YS(){ut.getLuminanceCoefficients(na);const s=na.x.toFixed(4),e=na.y.toFixed(4),t=na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function KS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function JS(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function QS(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Qr(s){return s!==""}function Sd(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ZS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(s){return s.replace(ZS,tx)}const ex=new Map;function tx(s,e){let t=nt[e];if(t===void 0){const n=ex.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Zc(t)}const nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Md(s){return s.replace(nx,ix)}function ix(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Td(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function sx(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Hf?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===S0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Mi&&(e="SHADOWMAP_TYPE_VSM"),e}function rx(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Er:case Cr:e="ENVMAP_TYPE_CUBE";break;case Xa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ox(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Cr:e="ENVMAP_MODE_REFRACTION";break}return e}function ax(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Gf:e="ENVMAP_BLENDING_MULTIPLY";break;case z0:e="ENVMAP_BLENDING_MIX";break;case V0:e="ENVMAP_BLENDING_ADD";break}return e}function lx(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function cx(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=sx(t),c=rx(t),h=ox(t),u=ax(t),d=lx(t),f=KS(t),g=JS(r),_=i.createProgram();let m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qr).join(`
`),p.length>0&&(p+=`
`)):(m=[Td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),p=[Td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ri?"#define TONE_MAPPING":"",t.toneMapping!==Ri?nt.tonemapping_pars_fragment:"",t.toneMapping!==Ri?jS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,XS("linearToOutputTexel",t.outputColorSpace),YS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qr).join(`
`)),o=Zc(o),o=Sd(o,t),o=xd(o,t),a=Zc(a),a=Sd(a,t),a=xd(a,t),o=Md(o),a=Md(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=S+m+o,y=S+p+a,E=vd(i,i.VERTEX_SHADER,M),C=vd(i,i.FRAGMENT_SHADER,y);i.attachShader(_,E),i.attachShader(_,C),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(P){if(s.debug.checkShaderErrors){const B=i.getProgramInfoLog(_).trim(),O=i.getShaderInfoLog(E).trim(),H=i.getShaderInfoLog(C).trim();let ee=!0,$=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(ee=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,E,C);else{const J=bd(i,E,"vertex"),X=bd(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+J+`
`+X)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(O===""||H==="")&&($=!1);$&&(P.diagnostics={runnable:ee,programLog:B,vertexShader:{log:O,prefix:m},fragmentShader:{log:H,prefix:p}})}i.deleteShader(E),i.deleteShader(C),R=new ga(i,_),v=QS(i,_)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let v;this.getAttributes=function(){return v===void 0&&A(this),v};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(_,GS)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=WS++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=C,this}let hx=0;class ux{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new dx(e),t.set(e,n)),n}}class dx{constructor(e){this.id=hx++,this.code=e,this.usedTimes=0}}function fx(s,e,t,n,i,r,o){const a=new $h,l=new ux,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,b,P,B,O){const H=B.fog,ee=O.geometry,$=v.isMeshStandardMaterial?B.environment:null,J=(v.isMeshStandardMaterial?t:e).get(v.envMap||$),X=J&&J.mapping===Xa?J.image.height:null,ue=g[v.type];v.precision!==null&&(f=i.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));const fe=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Me=fe!==void 0?fe.length:0;let Be=0;ee.morphAttributes.position!==void 0&&(Be=1),ee.morphAttributes.normal!==void 0&&(Be=2),ee.morphAttributes.color!==void 0&&(Be=3);let it,Q,re,we;if(ue){const pt=ci[ue];it=pt.vertexShader,Q=pt.fragmentShader}else it=v.vertexShader,Q=v.fragmentShader,l.update(v),re=l.getVertexShaderID(v),we=l.getFragmentShaderID(v);const de=s.getRenderTarget(),De=s.state.buffers.depth.getReversed(),ze=O.isInstancedMesh===!0,Ue=O.isBatchedMesh===!0,gt=!!v.map,_t=!!v.matcap,st=!!J,k=!!v.aoMap,Kt=!!v.lightMap,Ze=!!v.bumpMap,rt=!!v.normalMap,ke=!!v.displacementMap,dt=!!v.emissiveMap,Te=!!v.metalnessMap,w=!!v.roughnessMap,x=v.anisotropy>0,V=v.clearcoat>0,te=v.dispersion>0,ie=v.iridescence>0,Z=v.sheen>0,Ae=v.transmission>0,pe=x&&!!v.anisotropyMap,_e=V&&!!v.clearcoatMap,lt=V&&!!v.clearcoatNormalMap,ae=V&&!!v.clearcoatRoughnessMap,Se=ie&&!!v.iridescenceMap,Ne=ie&&!!v.iridescenceThicknessMap,Ve=Z&&!!v.sheenColorMap,xe=Z&&!!v.sheenRoughnessMap,ot=!!v.specularMap,Xe=!!v.specularColorMap,ft=!!v.specularIntensityMap,I=Ae&&!!v.transmissionMap,he=Ae&&!!v.thicknessMap,K=!!v.gradientMap,ne=!!v.alphaMap,ye=v.alphaTest>0,ve=!!v.alphaHash,Qe=!!v.extensions;let Tt=Ri;v.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Tt=s.toneMapping);const Wt={shaderID:ue,shaderType:v.type,shaderName:v.name,vertexShader:it,fragmentShader:Q,defines:v.defines,customVertexShaderID:re,customFragmentShaderID:we,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:Ue,batchingColor:Ue&&O._colorsTexture!==null,instancing:ze,instancingColor:ze&&O.instanceColor!==null,instancingMorph:ze&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:de===null?s.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Rr,alphaToCoverage:!!v.alphaToCoverage,map:gt,matcap:_t,envMap:st,envMapMode:st&&J.mapping,envMapCubeUVHeight:X,aoMap:k,lightMap:Kt,bumpMap:Ze,normalMap:rt,displacementMap:d&&ke,emissiveMap:dt,normalMapObjectSpace:rt&&v.normalMapType===q0,normalMapTangentSpace:rt&&v.normalMapType===ap,metalnessMap:Te,roughnessMap:w,anisotropy:x,anisotropyMap:pe,clearcoat:V,clearcoatMap:_e,clearcoatNormalMap:lt,clearcoatRoughnessMap:ae,dispersion:te,iridescence:ie,iridescenceMap:Se,iridescenceThicknessMap:Ne,sheen:Z,sheenColorMap:Ve,sheenRoughnessMap:xe,specularMap:ot,specularColorMap:Xe,specularIntensityMap:ft,transmission:Ae,transmissionMap:I,thicknessMap:he,gradientMap:K,opaque:v.transparent===!1&&v.blending===dr&&v.alphaToCoverage===!1,alphaMap:ne,alphaTest:ye,alphaHash:ve,combine:v.combine,mapUv:gt&&_(v.map.channel),aoMapUv:k&&_(v.aoMap.channel),lightMapUv:Kt&&_(v.lightMap.channel),bumpMapUv:Ze&&_(v.bumpMap.channel),normalMapUv:rt&&_(v.normalMap.channel),displacementMapUv:ke&&_(v.displacementMap.channel),emissiveMapUv:dt&&_(v.emissiveMap.channel),metalnessMapUv:Te&&_(v.metalnessMap.channel),roughnessMapUv:w&&_(v.roughnessMap.channel),anisotropyMapUv:pe&&_(v.anisotropyMap.channel),clearcoatMapUv:_e&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:lt&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:xe&&_(v.sheenRoughnessMap.channel),specularMapUv:ot&&_(v.specularMap.channel),specularColorMapUv:Xe&&_(v.specularColorMap.channel),specularIntensityMapUv:ft&&_(v.specularIntensityMap.channel),transmissionMapUv:I&&_(v.transmissionMap.channel),thicknessMapUv:he&&_(v.thicknessMap.channel),alphaMapUv:ne&&_(v.alphaMap.channel),vertexTangents:!!ee.attributes.tangent&&(rt||x),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!ee.attributes.uv&&(gt||ne),fog:!!H,useFog:v.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:De,skinning:O.isSkinnedMesh===!0,morphTargets:ee.morphAttributes.position!==void 0,morphNormals:ee.morphAttributes.normal!==void 0,morphColors:ee.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Be,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Tt,decodeVideoTexture:gt&&v.map.isVideoTexture===!0&&ut.getTransfer(v.map.colorSpace)===vt,decodeVideoTextureEmissive:dt&&v.emissiveMap.isVideoTexture===!0&&ut.getTransfer(v.emissiveMap.colorSpace)===vt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===jn,flipSided:v.side===An,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Qe&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&v.extensions.multiDraw===!0||Ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Wt.vertexUv1s=c.has(1),Wt.vertexUv2s=c.has(2),Wt.vertexUv3s=c.has(3),c.clear(),Wt}function p(v){const b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(const P in v.defines)b.push(P),b.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(S(b,v),M(b,v),b.push(s.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function S(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function M(v,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),v.push(a.mask)}function y(v){const b=g[v.type];let P;if(b){const B=ci[b];P=To.clone(B.uniforms)}else P=v.uniforms;return P}function E(v,b){let P;for(let B=0,O=h.length;B<O;B++){const H=h[B];if(H.cacheKey===b){P=H,++P.usedTimes;break}}return P===void 0&&(P=new cx(s,b,v,r),h.push(P)),P}function C(v){if(--v.usedTimes===0){const b=h.indexOf(v);h[b]=h[h.length-1],h.pop(),v.destroy()}}function A(v){l.remove(v)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:E,releaseProgram:C,releaseShaderCache:A,programs:h,dispose:R}}function px(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function mx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Ed(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Cd(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,g,_,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||mx),n.length>1&&n.sort(d||Ed),i.length>1&&i.sort(d||Ed)}function h(){for(let u=e,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function gx(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Cd,s.set(n,[o])):i>=r.length?(o=new Cd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function _x(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Pe};break;case"SpotLight":t={position:new N,direction:new N,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new N,halfWidth:new N,halfHeight:new N};break}return s[e.id]=t,t}}}function vx(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let yx=0;function bx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Sx(s){const e=new _x,t=vx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);const i=new N,r=new kt,o=new kt;function a(c){let h=0,u=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,S=0,M=0,y=0,E=0,C=0,A=0;c.sort(bx);for(let v=0,b=c.length;v<b;v++){const P=c[v],B=P.color,O=P.intensity,H=P.distance,ee=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=B.r*O,u+=B.g*O,d+=B.b*O;else if(P.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(P.sh.coefficients[$],O);A++}else if(P.isDirectionalLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const J=P.shadow,X=t.get(P);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=ee,n.directionalShadowMatrix[f]=P.shadow.matrix,S++}n.directional[f]=$,f++}else if(P.isSpotLight){const $=e.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(B).multiplyScalar(O),$.distance=H,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,n.spot[_]=$;const J=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,J.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[_]=J.matrix,P.castShadow){const X=t.get(P);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=ee,y++}_++}else if(P.isRectAreaLight){const $=e.get(P);$.color.copy(B).multiplyScalar(O),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=$,m++}else if(P.isPointLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){const J=P.shadow,X=t.get(P);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,X.shadowCameraNear=J.camera.near,X.shadowCameraFar=J.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=ee,n.pointShadowMatrix[g]=P.shadow.matrix,M++}n.point[g]=$,g++}else if(P.isHemisphereLight){const $=e.get(P);$.skyColor.copy(P.color).multiplyScalar(O),$.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[p]=$,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==S||R.numPointShadows!==M||R.numSpotShadows!==y||R.numSpotMaps!==E||R.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+E-C,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,R.directionalLength=f,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=S,R.numPointShadows=M,R.numSpotShadows=y,R.numSpotMaps=E,R.numLightProbes=A,n.version=yx++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const M=c[p];if(M.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(M.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function wd(s){const e=new Sx(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function xx(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new wd(s),e.set(i,[a])):r>=o.length?(a=new wd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tx=`uniform sampler2D shadow_pass;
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
}`;function Ex(s,e,t){let n=new Xh;const i=new Je,r=new Je,o=new Dt,a=new $_({depthPacking:W0}),l=new X_,c={},h=t.maxTextureSize,u={[rs]:An,[An]:rs,[jn]:jn},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:Mx,fragmentShader:Tx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new gi;g.setAttribute("position",new fi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new xt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hf;let p=this.type;this.render=function(C,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const v=s.getRenderTarget(),b=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),B=s.state;B.setBlending(Ai),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const O=p!==Mi&&this.type===Mi,H=p===Mi&&this.type!==Mi;for(let ee=0,$=C.length;ee<$;ee++){const J=C[ee],X=J.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const ue=X.getFrameExtents();if(i.multiply(ue),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ue.x),i.x=r.x*ue.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ue.y),i.y=r.y*ue.y,X.mapSize.y=r.y)),X.map===null||O===!0||H===!0){const Me=this.type!==Mi?{minFilter:ii,magFilter:ii}:{};X.map!==null&&X.map.dispose(),X.map=new si(i.x,i.y,Me),X.map.texture.name=J.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();const fe=X.getViewportCount();for(let Me=0;Me<fe;Me++){const Be=X.getViewport(Me);o.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),B.viewport(o),X.updateMatrices(J,Me),n=X.getFrustum(),y(A,R,X.camera,J,this.type)}X.isPointLightShadow!==!0&&this.type===Mi&&S(X,R),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(v,b,P)};function S(C,A){const R=e.update(_);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new si(i.x,i.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(A,null,R,d,_,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(A,null,R,f,_,null)}function M(C,A,R,v){let b=null;const P=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)b=P;else if(b=R.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const B=b.uuid,O=A.uuid;let H=c[B];H===void 0&&(H={},c[B]=H);let ee=H[O];ee===void 0&&(ee=b.clone(),H[O]=ee,A.addEventListener("dispose",E)),b=ee}if(b.visible=A.visible,b.wireframe=A.wireframe,v===Mi?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const B=s.properties.get(b);B.light=R}return b}function y(C,A,R,v,b){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===Mi)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);const O=e.update(C),H=C.material;if(Array.isArray(H)){const ee=O.groups;for(let $=0,J=ee.length;$<J;$++){const X=ee[$],ue=H[X.materialIndex];if(ue&&ue.visible){const fe=M(C,ue,v,b);C.onBeforeShadow(s,C,A,R,O,fe,X),s.renderBufferDirect(R,null,O,fe,C,X),C.onAfterShadow(s,C,A,R,O,fe,X)}}}else if(H.visible){const ee=M(C,H,v,b);C.onBeforeShadow(s,C,A,R,O,ee,null),s.renderBufferDirect(R,null,O,ee,C,null),C.onAfterShadow(s,C,A,R,O,ee,null)}}const B=C.children;for(let O=0,H=B.length;O<H;O++)y(B[O],A,R,v,b)}function E(C){C.target.removeEventListener("dispose",E);for(const R in c){const v=c[R],b=C.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}const Cx={[mc]:gc,[_c]:bc,[vc]:Sc,[Tr]:yc,[gc]:mc,[bc]:_c,[Sc]:vc,[yc]:Tr};function wx(s,e){function t(){let I=!1;const he=new Dt;let K=null;const ne=new Dt(0,0,0,0);return{setMask:function(ye){K!==ye&&!I&&(s.colorMask(ye,ye,ye,ye),K=ye)},setLocked:function(ye){I=ye},setClear:function(ye,ve,Qe,Tt,Wt){Wt===!0&&(ye*=Tt,ve*=Tt,Qe*=Tt),he.set(ye,ve,Qe,Tt),ne.equals(he)===!1&&(s.clearColor(ye,ve,Qe,Tt),ne.copy(he))},reset:function(){I=!1,K=null,ne.set(-1,0,0,0)}}}function n(){let I=!1,he=!1,K=null,ne=null,ye=null;return{setReversed:function(ve){if(he!==ve){const Qe=e.get("EXT_clip_control");he?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT);const Tt=ye;ye=null,this.setClear(Tt)}he=ve},getReversed:function(){return he},setTest:function(ve){ve?de(s.DEPTH_TEST):De(s.DEPTH_TEST)},setMask:function(ve){K!==ve&&!I&&(s.depthMask(ve),K=ve)},setFunc:function(ve){if(he&&(ve=Cx[ve]),ne!==ve){switch(ve){case mc:s.depthFunc(s.NEVER);break;case gc:s.depthFunc(s.ALWAYS);break;case _c:s.depthFunc(s.LESS);break;case Tr:s.depthFunc(s.LEQUAL);break;case vc:s.depthFunc(s.EQUAL);break;case yc:s.depthFunc(s.GEQUAL);break;case bc:s.depthFunc(s.GREATER);break;case Sc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ne=ve}},setLocked:function(ve){I=ve},setClear:function(ve){ye!==ve&&(he&&(ve=1-ve),s.clearDepth(ve),ye=ve)},reset:function(){I=!1,K=null,ne=null,ye=null,he=!1}}}function i(){let I=!1,he=null,K=null,ne=null,ye=null,ve=null,Qe=null,Tt=null,Wt=null;return{setTest:function(pt){I||(pt?de(s.STENCIL_TEST):De(s.STENCIL_TEST))},setMask:function(pt){he!==pt&&!I&&(s.stencilMask(pt),he=pt)},setFunc:function(pt,W,en){(K!==pt||ne!==W||ye!==en)&&(s.stencilFunc(pt,W,en),K=pt,ne=W,ye=en)},setOp:function(pt,W,en){(ve!==pt||Qe!==W||Tt!==en)&&(s.stencilOp(pt,W,en),ve=pt,Qe=W,Tt=en)},setLocked:function(pt){I=pt},setClear:function(pt){Wt!==pt&&(s.clearStencil(pt),Wt=pt)},reset:function(){I=!1,he=null,K=null,ne=null,ye=null,ve=null,Qe=null,Tt=null,Wt=null}}}const r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,M=null,y=null,E=null,C=null,A=new Pe(0,0,0),R=0,v=!1,b=null,P=null,B=null,O=null,H=null;const ee=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,J=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),$=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),$=J>=2);let ue=null,fe={};const Me=s.getParameter(s.SCISSOR_BOX),Be=s.getParameter(s.VIEWPORT),it=new Dt().fromArray(Me),Q=new Dt().fromArray(Be);function re(I,he,K,ne){const ye=new Uint8Array(4),ve=s.createTexture();s.bindTexture(I,ve),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Qe=0;Qe<K;Qe++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(he,0,s.RGBA,1,1,ne,0,s.RGBA,s.UNSIGNED_BYTE,ye):s.texImage2D(he+Qe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ye);return ve}const we={};we[s.TEXTURE_2D]=re(s.TEXTURE_2D,s.TEXTURE_2D,1),we[s.TEXTURE_CUBE_MAP]=re(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[s.TEXTURE_2D_ARRAY]=re(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),we[s.TEXTURE_3D]=re(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(s.DEPTH_TEST),o.setFunc(Tr),Ze(!1),rt(wu),de(s.CULL_FACE),k(Ai);function de(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function De(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function ze(I,he){return u[I]!==he?(s.bindFramebuffer(I,he),u[I]=he,I===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=he),I===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=he),!0):!1}function Ue(I,he){let K=f,ne=!1;if(I){K=d.get(he),K===void 0&&(K=[],d.set(he,K));const ye=I.textures;if(K.length!==ye.length||K[0]!==s.COLOR_ATTACHMENT0){for(let ve=0,Qe=ye.length;ve<Qe;ve++)K[ve]=s.COLOR_ATTACHMENT0+ve;K.length=ye.length,ne=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,ne=!0);ne&&s.drawBuffers(K)}function gt(I){return g!==I?(s.useProgram(I),g=I,!0):!1}const _t={[Ts]:s.FUNC_ADD,[M0]:s.FUNC_SUBTRACT,[T0]:s.FUNC_REVERSE_SUBTRACT};_t[E0]=s.MIN,_t[C0]=s.MAX;const st={[w0]:s.ZERO,[A0]:s.ONE,[R0]:s.SRC_COLOR,[fc]:s.SRC_ALPHA,[U0]:s.SRC_ALPHA_SATURATE,[I0]:s.DST_COLOR,[k0]:s.DST_ALPHA,[P0]:s.ONE_MINUS_SRC_COLOR,[pc]:s.ONE_MINUS_SRC_ALPHA,[L0]:s.ONE_MINUS_DST_COLOR,[D0]:s.ONE_MINUS_DST_ALPHA,[F0]:s.CONSTANT_COLOR,[O0]:s.ONE_MINUS_CONSTANT_COLOR,[N0]:s.CONSTANT_ALPHA,[B0]:s.ONE_MINUS_CONSTANT_ALPHA};function k(I,he,K,ne,ye,ve,Qe,Tt,Wt,pt){if(I===Ai){_===!0&&(De(s.BLEND),_=!1);return}if(_===!1&&(de(s.BLEND),_=!0),I!==x0){if(I!==m||pt!==v){if((p!==Ts||y!==Ts)&&(s.blendEquation(s.FUNC_ADD),p=Ts,y=Ts),pt)switch(I){case dr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Rs:s.blendFunc(s.ONE,s.ONE);break;case Au:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ru:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case dr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Rs:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Au:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ru:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}S=null,M=null,E=null,C=null,A.set(0,0,0),R=0,m=I,v=pt}return}ye=ye||he,ve=ve||K,Qe=Qe||ne,(he!==p||ye!==y)&&(s.blendEquationSeparate(_t[he],_t[ye]),p=he,y=ye),(K!==S||ne!==M||ve!==E||Qe!==C)&&(s.blendFuncSeparate(st[K],st[ne],st[ve],st[Qe]),S=K,M=ne,E=ve,C=Qe),(Tt.equals(A)===!1||Wt!==R)&&(s.blendColor(Tt.r,Tt.g,Tt.b,Wt),A.copy(Tt),R=Wt),m=I,v=!1}function Kt(I,he){I.side===jn?De(s.CULL_FACE):de(s.CULL_FACE);let K=I.side===An;he&&(K=!K),Ze(K),I.blending===dr&&I.transparent===!1?k(Ai):k(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);const ne=I.stencilWrite;a.setTest(ne),ne&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),dt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?de(s.SAMPLE_ALPHA_TO_COVERAGE):De(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(I){b!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),b=I)}function rt(I){I!==y0?(de(s.CULL_FACE),I!==P&&(I===wu?s.cullFace(s.BACK):I===b0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):De(s.CULL_FACE),P=I}function ke(I){I!==B&&($&&s.lineWidth(I),B=I)}function dt(I,he,K){I?(de(s.POLYGON_OFFSET_FILL),(O!==he||H!==K)&&(s.polygonOffset(he,K),O=he,H=K)):De(s.POLYGON_OFFSET_FILL)}function Te(I){I?de(s.SCISSOR_TEST):De(s.SCISSOR_TEST)}function w(I){I===void 0&&(I=s.TEXTURE0+ee-1),ue!==I&&(s.activeTexture(I),ue=I)}function x(I,he,K){K===void 0&&(ue===null?K=s.TEXTURE0+ee-1:K=ue);let ne=fe[K];ne===void 0&&(ne={type:void 0,texture:void 0},fe[K]=ne),(ne.type!==I||ne.texture!==he)&&(ue!==K&&(s.activeTexture(K),ue=K),s.bindTexture(I,he||we[I]),ne.type=I,ne.texture=he)}function V(){const I=fe[ue];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function te(){try{s.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ie(){try{s.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Z(){try{s.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ae(){try{s.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function pe(){try{s.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function _e(){try{s.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function lt(){try{s.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ae(){try{s.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Se(){try{s.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ne(){try{s.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ve(I){it.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),it.copy(I))}function xe(I){Q.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),Q.copy(I))}function ot(I,he){let K=c.get(he);K===void 0&&(K=new WeakMap,c.set(he,K));let ne=K.get(I);ne===void 0&&(ne=s.getUniformBlockIndex(he,I.name),K.set(I,ne))}function Xe(I,he){const ne=c.get(he).get(I);l.get(he)!==ne&&(s.uniformBlockBinding(he,ne,I.__bindingPointIndex),l.set(he,ne))}function ft(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ue=null,fe={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,M=null,y=null,E=null,C=null,A=new Pe(0,0,0),R=0,v=!1,b=null,P=null,B=null,O=null,H=null,it.set(0,0,s.canvas.width,s.canvas.height),Q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:De,bindFramebuffer:ze,drawBuffers:Ue,useProgram:gt,setBlending:k,setMaterial:Kt,setFlipSided:Ze,setCullFace:rt,setLineWidth:ke,setPolygonOffset:dt,setScissorTest:Te,activeTexture:w,bindTexture:x,unbindTexture:V,compressedTexImage2D:te,compressedTexImage3D:ie,texImage2D:Se,texImage3D:Ne,updateUBOMapping:ot,uniformBlockBinding:Xe,texStorage2D:lt,texStorage3D:ae,texSubImage2D:Z,texSubImage3D:Ae,compressedTexSubImage2D:pe,compressedTexSubImage3D:_e,scissor:Ve,viewport:xe,reset:ft}}function Ax(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Je,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return f?new OffscreenCanvas(w,x):Oa("canvas")}function _(w,x,V){let te=1;const ie=Te(w);if((ie.width>V||ie.height>V)&&(te=V/Math.max(ie.width,ie.height)),te<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const Z=Math.floor(te*ie.width),Ae=Math.floor(te*ie.height);u===void 0&&(u=g(Z,Ae));const pe=x?g(Z,Ae):u;return pe.width=Z,pe.height=Ae,pe.getContext("2d").drawImage(w,0,0,Z,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Z+"x"+Ae+")."),pe}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){s.generateMipmap(w)}function S(w){return w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?s.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(w,x,V,te,ie=!1){if(w!==null){if(s[w]!==void 0)return s[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Z=x;if(x===s.RED&&(V===s.FLOAT&&(Z=s.R32F),V===s.HALF_FLOAT&&(Z=s.R16F),V===s.UNSIGNED_BYTE&&(Z=s.R8)),x===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(Z=s.R8UI),V===s.UNSIGNED_SHORT&&(Z=s.R16UI),V===s.UNSIGNED_INT&&(Z=s.R32UI),V===s.BYTE&&(Z=s.R8I),V===s.SHORT&&(Z=s.R16I),V===s.INT&&(Z=s.R32I)),x===s.RG&&(V===s.FLOAT&&(Z=s.RG32F),V===s.HALF_FLOAT&&(Z=s.RG16F),V===s.UNSIGNED_BYTE&&(Z=s.RG8)),x===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(Z=s.RG8UI),V===s.UNSIGNED_SHORT&&(Z=s.RG16UI),V===s.UNSIGNED_INT&&(Z=s.RG32UI),V===s.BYTE&&(Z=s.RG8I),V===s.SHORT&&(Z=s.RG16I),V===s.INT&&(Z=s.RG32I)),x===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),V===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),V===s.UNSIGNED_INT&&(Z=s.RGB32UI),V===s.BYTE&&(Z=s.RGB8I),V===s.SHORT&&(Z=s.RGB16I),V===s.INT&&(Z=s.RGB32I)),x===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),V===s.UNSIGNED_INT&&(Z=s.RGBA32UI),V===s.BYTE&&(Z=s.RGBA8I),V===s.SHORT&&(Z=s.RGBA16I),V===s.INT&&(Z=s.RGBA32I)),x===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),x===s.RGBA){const Ae=ie?Ua:ut.getTransfer(te);V===s.FLOAT&&(Z=s.RGBA32F),V===s.HALF_FLOAT&&(Z=s.RGBA16F),V===s.UNSIGNED_BYTE&&(Z=Ae===vt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(w,x){let V;return w?x===null||x===Os||x===wr?V=s.DEPTH24_STENCIL8:x===Ci?V=s.DEPTH32F_STENCIL8:x===Mo&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Os||x===wr?V=s.DEPTH_COMPONENT24:x===Ci?V=s.DEPTH_COMPONENT32F:x===Mo&&(V=s.DEPTH_COMPONENT16),V}function E(w,x){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==ii&&w.minFilter!==ti?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function C(w){const x=w.target;x.removeEventListener("dispose",C),R(x),x.isVideoTexture&&h.delete(x)}function A(w){const x=w.target;x.removeEventListener("dispose",A),b(x)}function R(w){const x=n.get(w);if(x.__webglInit===void 0)return;const V=w.source,te=d.get(V);if(te){const ie=te[x.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&v(w),Object.keys(te).length===0&&d.delete(V)}n.remove(w)}function v(w){const x=n.get(w);s.deleteTexture(x.__webglTexture);const V=w.source,te=d.get(V);delete te[x.__cacheKey],o.memory.textures--}function b(w){const x=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(x.__webglFramebuffer[te]))for(let ie=0;ie<x.__webglFramebuffer[te].length;ie++)s.deleteFramebuffer(x.__webglFramebuffer[te][ie]);else s.deleteFramebuffer(x.__webglFramebuffer[te]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[te])}else{if(Array.isArray(x.__webglFramebuffer))for(let te=0;te<x.__webglFramebuffer.length;te++)s.deleteFramebuffer(x.__webglFramebuffer[te]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let te=0;te<x.__webglColorRenderbuffer.length;te++)x.__webglColorRenderbuffer[te]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[te]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const V=w.textures;for(let te=0,ie=V.length;te<ie;te++){const Z=n.get(V[te]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(V[te])}n.remove(w)}let P=0;function B(){P=0}function O(){const w=P;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),P+=1,w}function H(w){const x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function ee(w,x){const V=n.get(w);if(w.isVideoTexture&&ke(w),w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){const te=w.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(V,w,x);return}}t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+x)}function $(w,x){const V=n.get(w);if(w.version>0&&V.__version!==w.version){Q(V,w,x);return}t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+x)}function J(w,x){const V=n.get(w);if(w.version>0&&V.__version!==w.version){Q(V,w,x);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+x)}function X(w,x){const V=n.get(w);if(w.version>0&&V.__version!==w.version){re(V,w,x);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+x)}const ue={[Tc]:s.REPEAT,[Ps]:s.CLAMP_TO_EDGE,[Ec]:s.MIRRORED_REPEAT},fe={[ii]:s.NEAREST,[H0]:s.NEAREST_MIPMAP_NEAREST,[Fo]:s.NEAREST_MIPMAP_LINEAR,[ti]:s.LINEAR,[vl]:s.LINEAR_MIPMAP_NEAREST,[Ji]:s.LINEAR_MIPMAP_LINEAR},Me={[$0]:s.NEVER,[Q0]:s.ALWAYS,[X0]:s.LESS,[lp]:s.LEQUAL,[j0]:s.EQUAL,[J0]:s.GEQUAL,[Y0]:s.GREATER,[K0]:s.NOTEQUAL};function Be(w,x){if(x.type===Ci&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===ti||x.magFilter===vl||x.magFilter===Fo||x.magFilter===Ji||x.minFilter===ti||x.minFilter===vl||x.minFilter===Fo||x.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(w,s.TEXTURE_WRAP_S,ue[x.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,ue[x.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,ue[x.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,fe[x.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,fe[x.minFilter]),x.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,Me[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ii||x.minFilter!==Fo&&x.minFilter!==Ji||x.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");s.texParameterf(w,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function it(w,x){let V=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",C));const te=x.source;let ie=d.get(te);ie===void 0&&(ie={},d.set(te,ie));const Z=H(x);if(Z!==w.__cacheKey){ie[Z]===void 0&&(ie[Z]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ie[Z].usedTimes++;const Ae=ie[w.__cacheKey];Ae!==void 0&&(ie[w.__cacheKey].usedTimes--,Ae.usedTimes===0&&v(x)),w.__cacheKey=Z,w.__webglTexture=ie[Z].texture}return V}function Q(w,x,V){let te=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(te=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(te=s.TEXTURE_3D);const ie=it(w,x),Z=x.source;t.bindTexture(te,w.__webglTexture,s.TEXTURE0+V);const Ae=n.get(Z);if(Z.version!==Ae.__version||ie===!0){t.activeTexture(s.TEXTURE0+V);const pe=ut.getPrimaries(ut.workingColorSpace),_e=x.colorSpace===Xi?null:ut.getPrimaries(x.colorSpace),lt=x.colorSpace===Xi||pe===_e?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let ae=_(x.image,!1,i.maxTextureSize);ae=dt(x,ae);const Se=r.convert(x.format,x.colorSpace),Ne=r.convert(x.type);let Ve=M(x.internalFormat,Se,Ne,x.colorSpace,x.isVideoTexture);Be(te,x);let xe;const ot=x.mipmaps,Xe=x.isVideoTexture!==!0,ft=Ae.__version===void 0||ie===!0,I=Z.dataReady,he=E(x,ae);if(x.isDepthTexture)Ve=y(x.format===Ar,x.type),ft&&(Xe?t.texStorage2D(s.TEXTURE_2D,1,Ve,ae.width,ae.height):t.texImage2D(s.TEXTURE_2D,0,Ve,ae.width,ae.height,0,Se,Ne,null));else if(x.isDataTexture)if(ot.length>0){Xe&&ft&&t.texStorage2D(s.TEXTURE_2D,he,Ve,ot[0].width,ot[0].height);for(let K=0,ne=ot.length;K<ne;K++)xe=ot[K],Xe?I&&t.texSubImage2D(s.TEXTURE_2D,K,0,0,xe.width,xe.height,Se,Ne,xe.data):t.texImage2D(s.TEXTURE_2D,K,Ve,xe.width,xe.height,0,Se,Ne,xe.data);x.generateMipmaps=!1}else Xe?(ft&&t.texStorage2D(s.TEXTURE_2D,he,Ve,ae.width,ae.height),I&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ae.width,ae.height,Se,Ne,ae.data)):t.texImage2D(s.TEXTURE_2D,0,Ve,ae.width,ae.height,0,Se,Ne,ae.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Xe&&ft&&t.texStorage3D(s.TEXTURE_2D_ARRAY,he,Ve,ot[0].width,ot[0].height,ae.depth);for(let K=0,ne=ot.length;K<ne;K++)if(xe=ot[K],x.format!==ni)if(Se!==null)if(Xe){if(I)if(x.layerUpdates.size>0){const ye=id(xe.width,xe.height,x.format,x.type);for(const ve of x.layerUpdates){const Qe=xe.data.subarray(ve*ye/xe.data.BYTES_PER_ELEMENT,(ve+1)*ye/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,ve,xe.width,xe.height,1,Se,Qe)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,xe.width,xe.height,ae.depth,Se,xe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,Ve,xe.width,xe.height,ae.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?I&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,xe.width,xe.height,ae.depth,Se,Ne,xe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,K,Ve,xe.width,xe.height,ae.depth,0,Se,Ne,xe.data)}else{Xe&&ft&&t.texStorage2D(s.TEXTURE_2D,he,Ve,ot[0].width,ot[0].height);for(let K=0,ne=ot.length;K<ne;K++)xe=ot[K],x.format!==ni?Se!==null?Xe?I&&t.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,xe.width,xe.height,Se,xe.data):t.compressedTexImage2D(s.TEXTURE_2D,K,Ve,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?I&&t.texSubImage2D(s.TEXTURE_2D,K,0,0,xe.width,xe.height,Se,Ne,xe.data):t.texImage2D(s.TEXTURE_2D,K,Ve,xe.width,xe.height,0,Se,Ne,xe.data)}else if(x.isDataArrayTexture)if(Xe){if(ft&&t.texStorage3D(s.TEXTURE_2D_ARRAY,he,Ve,ae.width,ae.height,ae.depth),I)if(x.layerUpdates.size>0){const K=id(ae.width,ae.height,x.format,x.type);for(const ne of x.layerUpdates){const ye=ae.data.subarray(ne*K/ae.data.BYTES_PER_ELEMENT,(ne+1)*K/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ne,ae.width,ae.height,1,Se,Ne,ye)}x.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Se,Ne,ae.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ve,ae.width,ae.height,ae.depth,0,Se,Ne,ae.data);else if(x.isData3DTexture)Xe?(ft&&t.texStorage3D(s.TEXTURE_3D,he,Ve,ae.width,ae.height,ae.depth),I&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Se,Ne,ae.data)):t.texImage3D(s.TEXTURE_3D,0,Ve,ae.width,ae.height,ae.depth,0,Se,Ne,ae.data);else if(x.isFramebufferTexture){if(ft)if(Xe)t.texStorage2D(s.TEXTURE_2D,he,Ve,ae.width,ae.height);else{let K=ae.width,ne=ae.height;for(let ye=0;ye<he;ye++)t.texImage2D(s.TEXTURE_2D,ye,Ve,K,ne,0,Se,Ne,null),K>>=1,ne>>=1}}else if(ot.length>0){if(Xe&&ft){const K=Te(ot[0]);t.texStorage2D(s.TEXTURE_2D,he,Ve,K.width,K.height)}for(let K=0,ne=ot.length;K<ne;K++)xe=ot[K],Xe?I&&t.texSubImage2D(s.TEXTURE_2D,K,0,0,Se,Ne,xe):t.texImage2D(s.TEXTURE_2D,K,Ve,Se,Ne,xe);x.generateMipmaps=!1}else if(Xe){if(ft){const K=Te(ae);t.texStorage2D(s.TEXTURE_2D,he,Ve,K.width,K.height)}I&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Se,Ne,ae)}else t.texImage2D(s.TEXTURE_2D,0,Ve,Se,Ne,ae);m(x)&&p(te),Ae.__version=Z.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function re(w,x,V){if(x.image.length!==6)return;const te=it(w,x),ie=x.source;t.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+V);const Z=n.get(ie);if(ie.version!==Z.__version||te===!0){t.activeTexture(s.TEXTURE0+V);const Ae=ut.getPrimaries(ut.workingColorSpace),pe=x.colorSpace===Xi?null:ut.getPrimaries(x.colorSpace),_e=x.colorSpace===Xi||Ae===pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const lt=x.isCompressedTexture||x.image[0].isCompressedTexture,ae=x.image[0]&&x.image[0].isDataTexture,Se=[];for(let ne=0;ne<6;ne++)!lt&&!ae?Se[ne]=_(x.image[ne],!0,i.maxCubemapSize):Se[ne]=ae?x.image[ne].image:x.image[ne],Se[ne]=dt(x,Se[ne]);const Ne=Se[0],Ve=r.convert(x.format,x.colorSpace),xe=r.convert(x.type),ot=M(x.internalFormat,Ve,xe,x.colorSpace),Xe=x.isVideoTexture!==!0,ft=Z.__version===void 0||te===!0,I=ie.dataReady;let he=E(x,Ne);Be(s.TEXTURE_CUBE_MAP,x);let K;if(lt){Xe&&ft&&t.texStorage2D(s.TEXTURE_CUBE_MAP,he,ot,Ne.width,Ne.height);for(let ne=0;ne<6;ne++){K=Se[ne].mipmaps;for(let ye=0;ye<K.length;ye++){const ve=K[ye];x.format!==ni?Ve!==null?Xe?I&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ye,0,0,ve.width,ve.height,Ve,ve.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ye,ot,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?I&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ye,0,0,ve.width,ve.height,Ve,xe,ve.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ye,ot,ve.width,ve.height,0,Ve,xe,ve.data)}}}else{if(K=x.mipmaps,Xe&&ft){K.length>0&&he++;const ne=Te(Se[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,he,ot,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ae){Xe?I&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Se[ne].width,Se[ne].height,Ve,xe,Se[ne].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ot,Se[ne].width,Se[ne].height,0,Ve,xe,Se[ne].data);for(let ye=0;ye<K.length;ye++){const Qe=K[ye].image[ne].image;Xe?I&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ye+1,0,0,Qe.width,Qe.height,Ve,xe,Qe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ye+1,ot,Qe.width,Qe.height,0,Ve,xe,Qe.data)}}else{Xe?I&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ve,xe,Se[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ot,Ve,xe,Se[ne]);for(let ye=0;ye<K.length;ye++){const ve=K[ye];Xe?I&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ye+1,0,0,Ve,xe,ve.image[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ye+1,ot,Ve,xe,ve.image[ne])}}}m(x)&&p(s.TEXTURE_CUBE_MAP),Z.__version=ie.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function we(w,x,V,te,ie,Z){const Ae=r.convert(V.format,V.colorSpace),pe=r.convert(V.type),_e=M(V.internalFormat,Ae,pe,V.colorSpace),lt=n.get(x),ae=n.get(V);if(ae.__renderTarget=x,!lt.__hasExternalTextures){const Se=Math.max(1,x.width>>Z),Ne=Math.max(1,x.height>>Z);ie===s.TEXTURE_3D||ie===s.TEXTURE_2D_ARRAY?t.texImage3D(ie,Z,_e,Se,Ne,x.depth,0,Ae,pe,null):t.texImage2D(ie,Z,_e,Se,Ne,0,Ae,pe,null)}t.bindFramebuffer(s.FRAMEBUFFER,w),rt(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,te,ie,ae.__webglTexture,0,Ze(x)):(ie===s.TEXTURE_2D||ie>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,te,ie,ae.__webglTexture,Z),t.bindFramebuffer(s.FRAMEBUFFER,null)}function de(w,x,V){if(s.bindRenderbuffer(s.RENDERBUFFER,w),x.depthBuffer){const te=x.depthTexture,ie=te&&te.isDepthTexture?te.type:null,Z=y(x.stencilBuffer,ie),Ae=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=Ze(x);rt(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pe,Z,x.width,x.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,pe,Z,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,Z,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ae,s.RENDERBUFFER,w)}else{const te=x.textures;for(let ie=0;ie<te.length;ie++){const Z=te[ie],Ae=r.convert(Z.format,Z.colorSpace),pe=r.convert(Z.type),_e=M(Z.internalFormat,Ae,pe,Z.colorSpace),lt=Ze(x);V&&rt(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,_e,x.width,x.height):rt(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,_e,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,_e,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function De(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=n.get(x.depthTexture);te.__renderTarget=x,(!te.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),ee(x.depthTexture,0);const ie=te.__webglTexture,Z=Ze(x);if(x.depthTexture.format===fr)rt(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ie,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ie,0);else if(x.depthTexture.format===Ar)rt(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ie,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function ze(w){const x=n.get(w),V=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){const te=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),te){const ie=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,te.removeEventListener("dispose",ie)};te.addEventListener("dispose",ie),x.__depthDisposeCallback=ie}x.__boundDepthTexture=te}if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");De(x.__webglFramebuffer,w)}else if(V){x.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[te]),x.__webglDepthbuffer[te]===void 0)x.__webglDepthbuffer[te]=s.createRenderbuffer(),de(x.__webglDepthbuffer[te],w,!1);else{const ie=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer[te];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),de(x.__webglDepthbuffer,w,!1);else{const te=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,ie)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ue(w,x,V){const te=n.get(w);x!==void 0&&we(te.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&ze(w)}function gt(w){const x=w.texture,V=n.get(w),te=n.get(x);w.addEventListener("dispose",A);const ie=w.textures,Z=w.isWebGLCubeRenderTarget===!0,Ae=ie.length>1;if(Ae||(te.__webglTexture===void 0&&(te.__webglTexture=s.createTexture()),te.__version=x.version,o.memory.textures++),Z){V.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(x.mipmaps&&x.mipmaps.length>0){V.__webglFramebuffer[pe]=[];for(let _e=0;_e<x.mipmaps.length;_e++)V.__webglFramebuffer[pe][_e]=s.createFramebuffer()}else V.__webglFramebuffer[pe]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){V.__webglFramebuffer=[];for(let pe=0;pe<x.mipmaps.length;pe++)V.__webglFramebuffer[pe]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(Ae)for(let pe=0,_e=ie.length;pe<_e;pe++){const lt=n.get(ie[pe]);lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture(),o.memory.textures++)}if(w.samples>0&&rt(w)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let pe=0;pe<ie.length;pe++){const _e=ie[pe];V.__webglColorRenderbuffer[pe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[pe]);const lt=r.convert(_e.format,_e.colorSpace),ae=r.convert(_e.type),Se=M(_e.internalFormat,lt,ae,_e.colorSpace,w.isXRRenderTarget===!0),Ne=Ze(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne,Se,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,V.__webglColorRenderbuffer[pe])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),de(V.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture),Be(s.TEXTURE_CUBE_MAP,x);for(let pe=0;pe<6;pe++)if(x.mipmaps&&x.mipmaps.length>0)for(let _e=0;_e<x.mipmaps.length;_e++)we(V.__webglFramebuffer[pe][_e],w,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,_e);else we(V.__webglFramebuffer[pe],w,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(x)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let pe=0,_e=ie.length;pe<_e;pe++){const lt=ie[pe],ae=n.get(lt);t.bindTexture(s.TEXTURE_2D,ae.__webglTexture),Be(s.TEXTURE_2D,lt),we(V.__webglFramebuffer,w,lt,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,0),m(lt)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let pe=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(pe=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(pe,te.__webglTexture),Be(pe,x),x.mipmaps&&x.mipmaps.length>0)for(let _e=0;_e<x.mipmaps.length;_e++)we(V.__webglFramebuffer[_e],w,x,s.COLOR_ATTACHMENT0,pe,_e);else we(V.__webglFramebuffer,w,x,s.COLOR_ATTACHMENT0,pe,0);m(x)&&p(pe),t.unbindTexture()}w.depthBuffer&&ze(w)}function _t(w){const x=w.textures;for(let V=0,te=x.length;V<te;V++){const ie=x[V];if(m(ie)){const Z=S(w),Ae=n.get(ie).__webglTexture;t.bindTexture(Z,Ae),p(Z),t.unbindTexture()}}}const st=[],k=[];function Kt(w){if(w.samples>0){if(rt(w)===!1){const x=w.textures,V=w.width,te=w.height;let ie=s.COLOR_BUFFER_BIT;const Z=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=n.get(w),pe=x.length>1;if(pe)for(let _e=0;_e<x.length;_e++)t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let _e=0;_e<x.length;_e++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ie|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ie|=s.STENCIL_BUFFER_BIT)),pe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[_e]);const lt=n.get(x[_e]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,lt,0)}s.blitFramebuffer(0,0,V,te,0,0,V,te,ie,s.NEAREST),l===!0&&(st.length=0,k.length=0,st.push(s.COLOR_ATTACHMENT0+_e),w.depthBuffer&&w.resolveDepthBuffer===!1&&(st.push(Z),k.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,k)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),pe)for(let _e=0;_e<x.length;_e++){t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[_e]);const lt=n.get(x[_e]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.TEXTURE_2D,lt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const x=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function Ze(w){return Math.min(i.maxSamples,w.samples)}function rt(w){const x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ke(w){const x=o.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function dt(w,x){const V=w.colorSpace,te=w.format,ie=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||V!==Rr&&V!==Xi&&(ut.getTransfer(V)===vt?(te!==ni||ie!==Li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),x}function Te(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=B,this.setTexture2D=ee,this.setTexture2DArray=$,this.setTexture3D=J,this.setTextureCube=X,this.rebindTextures=Ue,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=we,this.useMultisampledRTT=rt}function Rx(s,e){function t(n,i=Xi){let r;const o=ut.getTransfer(i);if(n===Li)return s.UNSIGNED_BYTE;if(n===Nh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Bh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Zf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Jf)return s.BYTE;if(n===Qf)return s.SHORT;if(n===Mo)return s.UNSIGNED_SHORT;if(n===Oh)return s.INT;if(n===Os)return s.UNSIGNED_INT;if(n===Ci)return s.FLOAT;if(n===Pi)return s.HALF_FLOAT;if(n===ep)return s.ALPHA;if(n===tp)return s.RGB;if(n===ni)return s.RGBA;if(n===np)return s.LUMINANCE;if(n===ip)return s.LUMINANCE_ALPHA;if(n===fr)return s.DEPTH_COMPONENT;if(n===Ar)return s.DEPTH_STENCIL;if(n===sp)return s.RED;if(n===zh)return s.RED_INTEGER;if(n===rp)return s.RG;if(n===Vh)return s.RG_INTEGER;if(n===Hh)return s.RGBA_INTEGER;if(n===ua||n===da||n===fa||n===pa)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cc||n===wc||n===Ac||n===Rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pc||n===kc||n===Dc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pc||n===kc)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ic||n===Lc||n===Uc||n===Fc||n===Oc||n===Nc||n===Bc||n===zc||n===Vc||n===Hc||n===Gc||n===Wc||n===qc||n===$c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ic)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$c)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ma||n===Xc||n===jc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ma)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===op||n===Yc||n===Kc||n===Jc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ma)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Px=`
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

}`;class Dx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new _n,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ln({vertexShader:Px,fragmentShader:kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ix extends Ir{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=new Dx,m=t.getContextAttributes();let p=null,S=null;const M=[],y=[],E=new Je;let C=null;const A=new On;A.viewport=new Dt;const R=new On;R.viewport=new Dt;const v=[A,R],b=new Q_;let P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let re=M[Q];return re===void 0&&(re=new Nl,M[Q]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Q){let re=M[Q];return re===void 0&&(re=new Nl,M[Q]=re),re.getGripSpace()},this.getHand=function(Q){let re=M[Q];return re===void 0&&(re=new Nl,M[Q]=re),re.getHandSpace()};function O(Q){const re=y.indexOf(Q.inputSource);if(re===-1)return;const we=M[re];we!==void 0&&(we.update(Q.inputSource,Q.frame,c||o),we.dispatchEvent({type:Q.type,data:Q.inputSource}))}function H(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",ee);for(let Q=0;Q<M.length;Q++){const re=y[Q];re!==null&&(y[Q]=null,M[Q].disconnect(re))}P=null,B=null,_.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,S=null,it.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",H),i.addEventListener("inputsourceschange",ee),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,de=null,De=null;m.depth&&(De=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=m.stencil?Ar:fr,de=m.stencil?wr:Os);const ze={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(ze),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new si(d.textureWidth,d.textureHeight,{format:ni,type:Li,depthTexture:new vp(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const we={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,we),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new si(f.framebufferWidth,f.framebufferHeight,{format:ni,type:Li,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),it.setContext(i),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ee(Q){for(let re=0;re<Q.removed.length;re++){const we=Q.removed[re],de=y.indexOf(we);de>=0&&(y[de]=null,M[de].disconnect(we))}for(let re=0;re<Q.added.length;re++){const we=Q.added[re];let de=y.indexOf(we);if(de===-1){for(let ze=0;ze<M.length;ze++)if(ze>=y.length){y.push(we),de=ze;break}else if(y[ze]===null){y[ze]=we,de=ze;break}if(de===-1)break}const De=M[de];De&&De.connect(we)}}const $=new N,J=new N;function X(Q,re,we){$.setFromMatrixPosition(re.matrixWorld),J.setFromMatrixPosition(we.matrixWorld);const de=$.distanceTo(J),De=re.projectionMatrix.elements,ze=we.projectionMatrix.elements,Ue=De[14]/(De[10]-1),gt=De[14]/(De[10]+1),_t=(De[9]+1)/De[5],st=(De[9]-1)/De[5],k=(De[8]-1)/De[0],Kt=(ze[8]+1)/ze[0],Ze=Ue*k,rt=Ue*Kt,ke=de/(-k+Kt),dt=ke*-k;if(re.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(dt),Q.translateZ(ke),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),De[10]===-1)Q.projectionMatrix.copy(re.projectionMatrix),Q.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const Te=Ue+ke,w=gt+ke,x=Ze-dt,V=rt+(de-dt),te=_t*gt/w*Te,ie=st*gt/w*Te;Q.projectionMatrix.makePerspective(x,V,te,ie,Te,w),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ue(Q,re){re===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(re.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let re=Q.near,we=Q.far;_.texture!==null&&(_.depthNear>0&&(re=_.depthNear),_.depthFar>0&&(we=_.depthFar)),b.near=R.near=A.near=re,b.far=R.far=A.far=we,(P!==b.near||B!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),P=b.near,B=b.far),A.layers.mask=Q.layers.mask|2,R.layers.mask=Q.layers.mask|4,b.layers.mask=A.layers.mask|R.layers.mask;const de=Q.parent,De=b.cameras;ue(b,de);for(let ze=0;ze<De.length;ze++)ue(De[ze],de);De.length===2?X(b,A,R):b.projectionMatrix.copy(A.projectionMatrix),fe(Q,b,de)};function fe(Q,re,we){we===null?Q.matrix.copy(re.matrixWorld):(Q.matrix.copy(we.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(re.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(re.projectionMatrix),Q.projectionMatrixInverse.copy(re.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Pr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let Me=null;function Be(Q,re){if(h=re.getViewerPose(c||o),g=re,h!==null){const we=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let de=!1;we.length!==b.cameras.length&&(b.cameras.length=0,de=!0);for(let Ue=0;Ue<we.length;Ue++){const gt=we[Ue];let _t=null;if(f!==null)_t=f.getViewport(gt);else{const k=u.getViewSubImage(d,gt);_t=k.viewport,Ue===0&&(e.setRenderTargetTextures(S,k.colorTexture,d.ignoreDepthValues?void 0:k.depthStencilTexture),e.setRenderTarget(S))}let st=v[Ue];st===void 0&&(st=new On,st.layers.enable(Ue),st.viewport=new Dt,v[Ue]=st),st.matrix.fromArray(gt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(gt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(_t.x,_t.y,_t.width,_t.height),Ue===0&&(b.matrix.copy(st.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),de===!0&&b.cameras.push(st)}const De=i.enabledFeatures;if(De&&De.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const Ue=u.getDepthInformation(we[0]);Ue&&Ue.isValid&&Ue.texture&&_.init(e,Ue,i.renderState)}}for(let we=0;we<M.length;we++){const de=y[we],De=M[we];de!==null&&De!==void 0&&De.update(de,re,c||o)}Me&&Me(Q,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}const it=new bp;it.setAnimationLoop(Be),this.setAnimationLoop=function(Q){Me=Q},this.dispose=function(){}}}const ys=new mi,Lx=new kt;function Ux(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,mp(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,S,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===An&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===An&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=e.get(p),M=S.envMap,y=S.envMapRotation;M&&(m.envMap.value=M,ys.copy(y),ys.x*=-1,ys.y*=-1,ys.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),m.envMapRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(ys)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===An&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Fx(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){const y=M.program;n.uniformBlockBinding(S,y)}function c(S,M){let y=i[S.id];y===void 0&&(g(S),y=h(S),i[S.id]=y,S.addEventListener("dispose",m));const E=M.program;n.updateUBOMapping(S,E);const C=e.render.frame;r[S.id]!==C&&(d(S),r[S.id]=C)}function h(S){const M=u();S.__bindingPointIndex=M;const y=s.createBuffer(),E=S.__size,C=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,E,C),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,y),y}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const M=i[S.id],y=S.uniforms,E=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let C=0,A=y.length;C<A;C++){const R=Array.isArray(y[C])?y[C]:[y[C]];for(let v=0,b=R.length;v<b;v++){const P=R[v];if(f(P,C,v,E)===!0){const B=P.__offset,O=Array.isArray(P.value)?P.value:[P.value];let H=0;for(let ee=0;ee<O.length;ee++){const $=O[ee],J=_($);typeof $=="number"||typeof $=="boolean"?(P.__data[0]=$,s.bufferSubData(s.UNIFORM_BUFFER,B+H,P.__data)):$.isMatrix3?(P.__data[0]=$.elements[0],P.__data[1]=$.elements[1],P.__data[2]=$.elements[2],P.__data[3]=0,P.__data[4]=$.elements[3],P.__data[5]=$.elements[4],P.__data[6]=$.elements[5],P.__data[7]=0,P.__data[8]=$.elements[6],P.__data[9]=$.elements[7],P.__data[10]=$.elements[8],P.__data[11]=0):($.toArray(P.__data,H),H+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(S,M,y,E){const C=S.value,A=M+"_"+y;if(E[A]===void 0)return typeof C=="number"||typeof C=="boolean"?E[A]=C:E[A]=C.clone(),!0;{const R=E[A];if(typeof C=="number"||typeof C=="boolean"){if(R!==C)return E[A]=C,!0}else if(R.equals(C)===!1)return R.copy(C),!0}return!1}function g(S){const M=S.uniforms;let y=0;const E=16;for(let A=0,R=M.length;A<R;A++){const v=Array.isArray(M[A])?M[A]:[M[A]];for(let b=0,P=v.length;b<P;b++){const B=v[b],O=Array.isArray(B.value)?B.value:[B.value];for(let H=0,ee=O.length;H<ee;H++){const $=O[H],J=_($),X=y%E,ue=X%J.boundary,fe=X+ue;y+=ue,fe!==0&&E-fe<J.storage&&(y+=E-fe),B.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=J.storage}}}const C=y%E;return C>0&&(y+=E-C),S.__size=y,S.__cache={},this}function _(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function m(S){const M=S.target;M.removeEventListener("dispose",m);const y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function p(){for(const S in i)s.deleteBuffer(i[S]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}class Ox{constructor(e={}){const{canvas:t=m_(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const S=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gn,this.toneMapping=Ri,this.toneMappingExposure=1;const y=this;let E=!1,C=0,A=0,R=null,v=-1,b=null;const P=new Dt,B=new Dt;let O=null;const H=new Pe(0);let ee=0,$=t.width,J=t.height,X=1,ue=null,fe=null;const Me=new Dt(0,0,$,J),Be=new Dt(0,0,$,J);let it=!1;const Q=new Xh;let re=!1,we=!1;this.transmissionResolutionScale=1;const de=new kt,De=new kt,ze=new N,Ue=new Dt,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _t=!1;function st(){return R===null?X:1}let k=n;function Kt(T,U){return t.getContext(T,U)}try{const T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Fh}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",ve,!1),k===null){const U="webgl2";if(k=Kt(U,T),k===null)throw Kt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ze,rt,ke,dt,Te,w,x,V,te,ie,Z,Ae,pe,_e,lt,ae,Se,Ne,Ve,xe,ot,Xe,ft,I;function he(){Ze=new Xb(k),Ze.init(),Xe=new Rx(k,Ze),rt=new zb(k,Ze,e,Xe),ke=new wx(k,Ze),rt.reverseDepthBuffer&&d&&ke.buffers.depth.setReversed(!0),dt=new Kb(k),Te=new px,w=new Ax(k,Ze,ke,Te,rt,Xe,dt),x=new Hb(y),V=new $b(y),te=new nv(k),ft=new Nb(k,te),ie=new jb(k,te,dt,ft),Z=new Qb(k,ie,te,dt),Ve=new Jb(k,rt,w),ae=new Vb(Te),Ae=new fx(y,x,V,Ze,rt,ft,ae),pe=new Ux(y,Te),_e=new gx,lt=new xx(Ze),Ne=new Ob(y,x,V,ke,Z,f,l),Se=new Ex(y,Z,rt),I=new Fx(k,dt,rt,ke),xe=new Bb(k,Ze,dt),ot=new Yb(k,Ze,dt),dt.programs=Ae.programs,y.capabilities=rt,y.extensions=Ze,y.properties=Te,y.renderLists=_e,y.shadowMap=Se,y.state=ke,y.info=dt}he();const K=new Ix(y,k);this.xr=K,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const T=Ze.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Ze.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize($,J,!1))},this.getSize=function(T){return T.set($,J)},this.setSize=function(T,U,q=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=T,J=U,t.width=Math.floor(T*X),t.height=Math.floor(U*X),q===!0&&(t.style.width=T+"px",t.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set($*X,J*X).floor()},this.setDrawingBufferSize=function(T,U,q){$=T,J=U,X=q,t.width=Math.floor(T*q),t.height=Math.floor(U*q),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(Me)},this.setViewport=function(T,U,q,j){T.isVector4?Me.set(T.x,T.y,T.z,T.w):Me.set(T,U,q,j),ke.viewport(P.copy(Me).multiplyScalar(X).round())},this.getScissor=function(T){return T.copy(Be)},this.setScissor=function(T,U,q,j){T.isVector4?Be.set(T.x,T.y,T.z,T.w):Be.set(T,U,q,j),ke.scissor(B.copy(Be).multiplyScalar(X).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(T){ke.setScissorTest(it=T)},this.setOpaqueSort=function(T){ue=T},this.setTransparentSort=function(T){fe=T},this.getClearColor=function(T){return T.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,q=!0){let j=0;if(T){let F=!1;if(R!==null){const oe=R.texture.format;F=oe===Hh||oe===Vh||oe===zh}if(F){const oe=R.texture.type,me=oe===Li||oe===Os||oe===Mo||oe===wr||oe===Nh||oe===Bh,be=Ne.getClearColor(),Ee=Ne.getClearAlpha(),We=be.r,qe=be.g,Fe=be.b;me?(g[0]=We,g[1]=qe,g[2]=Fe,g[3]=Ee,k.clearBufferuiv(k.COLOR,0,g)):(_[0]=We,_[1]=qe,_[2]=Fe,_[3]=Ee,k.clearBufferiv(k.COLOR,0,_))}else j|=k.COLOR_BUFFER_BIT}U&&(j|=k.DEPTH_BUFFER_BIT),q&&(j|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Ne.dispose(),_e.dispose(),lt.dispose(),Te.dispose(),x.dispose(),V.dispose(),Z.dispose(),ft.dispose(),I.dispose(),Ae.dispose(),K.dispose(),K.removeEventListener("sessionstart",bn),K.removeEventListener("sessionend",ls),ce.stop()};function ne(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const T=dt.autoReset,U=Se.enabled,q=Se.autoUpdate,j=Se.needsUpdate,F=Se.type;he(),dt.autoReset=T,Se.enabled=U,Se.autoUpdate=q,Se.needsUpdate=j,Se.type=F}function ve(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Qe(T){const U=T.target;U.removeEventListener("dispose",Qe),Tt(U)}function Tt(T){Wt(T),Te.remove(T)}function Wt(T){const U=Te.get(T).programs;U!==void 0&&(U.forEach(function(q){Ae.releaseProgram(q)}),T.isShaderMaterial&&Ae.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,q,j,F,oe){U===null&&(U=gt);const me=F.isMesh&&F.matrixWorld.determinant()<0,be=Qa(T,U,q,j,F);ke.setMaterial(j,me);let Ee=q.index,We=1;if(j.wireframe===!0){if(Ee=ie.getWireframeAttribute(q),Ee===void 0)return;We=2}const qe=q.drawRange,Fe=q.attributes.position;let He=qe.start*We,L=(qe.start+qe.count)*We;oe!==null&&(He=Math.max(He,oe.start*We),L=Math.min(L,(oe.start+oe.count)*We)),Ee!==null?(He=Math.max(He,0),L=Math.min(L,Ee.count)):Fe!=null&&(He=Math.max(He,0),L=Math.min(L,Fe.count));const G=L-He;if(G<0||G===1/0)return;ft.setup(F,j,be,q,Ee);let z,le=xe;if(Ee!==null&&(z=te.get(Ee),le=ot,le.setIndex(z)),F.isMesh)j.wireframe===!0?(ke.setLineWidth(j.wireframeLinewidth*st()),le.setMode(k.LINES)):le.setMode(k.TRIANGLES);else if(F.isLine){let se=j.linewidth;se===void 0&&(se=1),ke.setLineWidth(se*st()),F.isLineSegments?le.setMode(k.LINES):F.isLineLoop?le.setMode(k.LINE_LOOP):le.setMode(k.LINE_STRIP)}else F.isPoints?le.setMode(k.POINTS):F.isSprite&&le.setMode(k.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),le.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ze.get("WEBGL_multi_draw"))le.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const se=F._multiDrawStarts,$e=F._multiDrawCounts,at=F._multiDrawCount,tn=Ee?te.get(Ee).bytesPerElement:1,Gs=Te.get(j).currentProgram.getUniforms();for(let kn=0;kn<at;kn++)Gs.setValue(k,"_gl_DrawID",kn),le.render(se[kn]/tn,$e[kn])}else if(F.isInstancedMesh)le.renderInstances(He,G,F.count);else if(q.isInstancedBufferGeometry){const se=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,$e=Math.min(q.instanceCount,se);le.renderInstances(He,G,$e)}else le.render(He,G)};function pt(T,U,q){T.transparent===!0&&T.side===jn&&T.forceSinglePass===!1?(T.side=An,T.needsUpdate=!0,cs(T,U,q),T.side=rs,T.needsUpdate=!0,cs(T,U,q),T.side=jn):cs(T,U,q)}this.compile=function(T,U,q=null){q===null&&(q=T),p=lt.get(q),p.init(U),M.push(p),q.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),T!==q&&T.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const j=new Set;return T.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const oe=F.material;if(oe)if(Array.isArray(oe))for(let me=0;me<oe.length;me++){const be=oe[me];pt(be,q,F),j.add(be)}else pt(oe,q,F),j.add(oe)}),p=M.pop(),j},this.compileAsync=function(T,U,q=null){const j=this.compile(T,U,q);return new Promise(F=>{function oe(){if(j.forEach(function(me){Te.get(me).currentProgram.isReady()&&j.delete(me)}),j.size===0){F(T);return}setTimeout(oe,10)}Ze.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let W=null;function en(T){W&&W(T)}function bn(){ce.stop()}function ls(){ce.start()}const ce=new bp;ce.setAnimationLoop(en),typeof self<"u"&&ce.setContext(self),this.setAnimationLoop=function(T){W=T,K.setAnimationLoop(T),T===null?ce.stop():ce.start()},K.addEventListener("sessionstart",bn),K.addEventListener("sessionend",ls),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(U),U=K.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,U,R),p=lt.get(T,M.length),p.init(U),M.push(p),De.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Q.setFromProjectionMatrix(De),we=this.localClippingEnabled,re=ae.init(this.clippingPlanes,we),m=_e.get(T,S.length),m.init(),S.push(m),K.enabled===!0&&K.isPresenting===!0){const oe=y.xr.getDepthSensingMesh();oe!==null&&_i(oe,U,-1/0,y.sortObjects)}_i(T,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ue,fe),_t=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,_t&&Ne.addToRenderList(m,T),this.info.render.frame++,re===!0&&ae.beginShadows();const q=p.state.shadowsArray;Se.render(q,T,U),re===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,F=m.transmissive;if(p.setupLights(),U.isArrayCamera){const oe=U.cameras;if(F.length>0)for(let me=0,be=oe.length;me<be;me++){const Ee=oe[me];Pn(j,F,T,Ee)}_t&&Ne.render(T);for(let me=0,be=oe.length;me<be;me++){const Ee=oe[me];Lt(m,T,Ee,Ee.viewport)}}else F.length>0&&Pn(j,F,T,U),_t&&Ne.render(T),Lt(m,T,U);R!==null&&A===0&&(w.updateMultisampleRenderTarget(R),w.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(y,T,U),ft.resetDefaultState(),v=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],re===!0&&ae.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function _i(T,U,q,j){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Q.intersectsSprite(T)){j&&Ue.setFromMatrixPosition(T.matrixWorld).applyMatrix4(De);const me=Z.update(T),be=T.material;be.visible&&m.push(T,me,be,q,Ue.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Q.intersectsObject(T))){const me=Z.update(T),be=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ue.copy(T.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Ue.copy(me.boundingSphere.center)),Ue.applyMatrix4(T.matrixWorld).applyMatrix4(De)),Array.isArray(be)){const Ee=me.groups;for(let We=0,qe=Ee.length;We<qe;We++){const Fe=Ee[We],He=be[Fe.materialIndex];He&&He.visible&&m.push(T,me,He,q,Ue.z,Fe)}}else be.visible&&m.push(T,me,be,q,Ue.z,null)}}const oe=T.children;for(let me=0,be=oe.length;me<be;me++)_i(oe[me],U,q,j)}function Lt(T,U,q,j){const F=T.opaque,oe=T.transmissive,me=T.transparent;p.setupLightsView(q),re===!0&&ae.setGlobalState(y.clippingPlanes,q),j&&ke.viewport(P.copy(j)),F.length>0&&Hs(F,U,q),oe.length>0&&Hs(oe,U,q),me.length>0&&Hs(me,U,q),ke.buffers.depth.setTest(!0),ke.buffers.depth.setMask(!0),ke.buffers.color.setMask(!0),ke.setPolygonOffset(!1)}function Pn(T,U,q,j){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new si(1,1,{generateMipmaps:!0,type:Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float")?Pi:Li,minFilter:Ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));const oe=p.state.transmissionRenderTarget[j.id],me=j.viewport||P;oe.setSize(me.z*y.transmissionResolutionScale,me.w*y.transmissionResolutionScale);const be=y.getRenderTarget();y.setRenderTarget(oe),y.getClearColor(H),ee=y.getClearAlpha(),ee<1&&y.setClearColor(16777215,.5),y.clear(),_t&&Ne.render(q);const Ee=y.toneMapping;y.toneMapping=Ri;const We=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),re===!0&&ae.setGlobalState(y.clippingPlanes,j),Hs(T,q,j),w.updateMultisampleRenderTarget(oe),w.updateRenderTargetMipmap(oe),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Fe=0,He=U.length;Fe<He;Fe++){const L=U[Fe],G=L.object,z=L.geometry,le=L.material,se=L.group;if(le.side===jn&&G.layers.test(j.layers)){const $e=le.side;le.side=An,le.needsUpdate=!0,un(G,q,j,z,le,se),le.side=$e,le.needsUpdate=!0,qe=!0}}qe===!0&&(w.updateMultisampleRenderTarget(oe),w.updateRenderTargetMipmap(oe))}y.setRenderTarget(be),y.setClearColor(H,ee),We!==void 0&&(j.viewport=We),y.toneMapping=Ee}function Hs(T,U,q){const j=U.isScene===!0?U.overrideMaterial:null;for(let F=0,oe=T.length;F<oe;F++){const me=T[F],be=me.object,Ee=me.geometry,We=j===null?me.material:j,qe=me.group;be.layers.test(q.layers)&&un(be,U,q,Ee,We,qe)}}function un(T,U,q,j,F,oe){T.onBeforeRender(y,U,q,j,F,oe),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),F.onBeforeRender(y,U,q,j,T,oe),F.transparent===!0&&F.side===jn&&F.forceSinglePass===!1?(F.side=An,F.needsUpdate=!0,y.renderBufferDirect(q,U,j,F,T,oe),F.side=rs,F.needsUpdate=!0,y.renderBufferDirect(q,U,j,F,T,oe),F.side=jn):y.renderBufferDirect(q,U,j,F,T,oe),T.onAfterRender(y,U,q,j,F,oe)}function cs(T,U,q){U.isScene!==!0&&(U=gt);const j=Te.get(T),F=p.state.lights,oe=p.state.shadowsArray,me=F.state.version,be=Ae.getParameters(T,F.state,oe,U,q),Ee=Ae.getProgramCacheKey(be);let We=j.programs;j.environment=T.isMeshStandardMaterial?U.environment:null,j.fog=U.fog,j.envMap=(T.isMeshStandardMaterial?V:x).get(T.envMap||j.environment),j.envMapRotation=j.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,We===void 0&&(T.addEventListener("dispose",Qe),We=new Map,j.programs=We);let qe=We.get(Ee);if(qe!==void 0){if(j.currentProgram===qe&&j.lightsStateVersion===me)return Ie(T,be),qe}else be.uniforms=Ae.getUniforms(T),T.onBeforeCompile(be,y),qe=Ae.acquireProgram(be,Ee),We.set(Ee,qe),j.uniforms=be.uniforms;const Fe=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Fe.clippingPlanes=ae.uniform),Ie(T,be),j.needsLights=Za(T),j.lightsStateVersion=me,j.needsLights&&(Fe.ambientLightColor.value=F.state.ambient,Fe.lightProbe.value=F.state.probe,Fe.directionalLights.value=F.state.directional,Fe.directionalLightShadows.value=F.state.directionalShadow,Fe.spotLights.value=F.state.spot,Fe.spotLightShadows.value=F.state.spotShadow,Fe.rectAreaLights.value=F.state.rectArea,Fe.ltc_1.value=F.state.rectAreaLTC1,Fe.ltc_2.value=F.state.rectAreaLTC2,Fe.pointLights.value=F.state.point,Fe.pointLightShadows.value=F.state.pointShadow,Fe.hemisphereLights.value=F.state.hemi,Fe.directionalShadowMap.value=F.state.directionalShadowMap,Fe.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Fe.spotShadowMap.value=F.state.spotShadowMap,Fe.spotLightMatrix.value=F.state.spotLightMatrix,Fe.spotLightMap.value=F.state.spotLightMap,Fe.pointShadowMap.value=F.state.pointShadowMap,Fe.pointShadowMatrix.value=F.state.pointShadowMatrix),j.currentProgram=qe,j.uniformsList=null,qe}function Or(T){if(T.uniformsList===null){const U=T.currentProgram.getUniforms();T.uniformsList=ga.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Ie(T,U){const q=Te.get(T);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function Qa(T,U,q,j,F){U.isScene!==!0&&(U=gt),w.resetTextureUnits();const oe=U.fog,me=j.isMeshStandardMaterial?U.environment:null,be=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Rr,Ee=(j.isMeshStandardMaterial?V:x).get(j.envMap||me),We=j.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,qe=!!q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Fe=!!q.morphAttributes.position,He=!!q.morphAttributes.normal,L=!!q.morphAttributes.color;let G=Ri;j.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(G=y.toneMapping);const z=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,le=z!==void 0?z.length:0,se=Te.get(j),$e=p.state.lights;if(re===!0&&(we===!0||T!==b)){const dn=T===b&&j.id===v;ae.setState(j,T,dn)}let at=!1;j.version===se.__version?(se.needsLights&&se.lightsStateVersion!==$e.state.version||se.outputColorSpace!==be||F.isBatchedMesh&&se.batching===!1||!F.isBatchedMesh&&se.batching===!0||F.isBatchedMesh&&se.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&se.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&se.instancing===!1||!F.isInstancedMesh&&se.instancing===!0||F.isSkinnedMesh&&se.skinning===!1||!F.isSkinnedMesh&&se.skinning===!0||F.isInstancedMesh&&se.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&se.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&se.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&se.instancingMorph===!1&&F.morphTexture!==null||se.envMap!==Ee||j.fog===!0&&se.fog!==oe||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==ae.numPlanes||se.numIntersection!==ae.numIntersection)||se.vertexAlphas!==We||se.vertexTangents!==qe||se.morphTargets!==Fe||se.morphNormals!==He||se.morphColors!==L||se.toneMapping!==G||se.morphTargetsCount!==le)&&(at=!0):(at=!0,se.__version=j.version);let tn=se.currentProgram;at===!0&&(tn=cs(j,U,F));let Gs=!1,kn=!1,Nr=!1;const Et=tn.getUniforms(),Wn=se.uniforms;if(ke.useProgram(tn.program)&&(Gs=!0,kn=!0,Nr=!0),j.id!==v&&(v=j.id,kn=!0),Gs||b!==T){ke.buffers.depth.getReversed()?(de.copy(T.projectionMatrix),__(de),v_(de),Et.setValue(k,"projectionMatrix",de)):Et.setValue(k,"projectionMatrix",T.projectionMatrix),Et.setValue(k,"viewMatrix",T.matrixWorldInverse);const Sn=Et.map.cameraPosition;Sn!==void 0&&Sn.setValue(k,ze.setFromMatrixPosition(T.matrixWorld)),rt.logarithmicDepthBuffer&&Et.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Et.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,kn=!0,Nr=!0)}if(F.isSkinnedMesh){Et.setOptional(k,F,"bindMatrix"),Et.setOptional(k,F,"bindMatrixInverse");const dn=F.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Et.setValue(k,"boneTexture",dn.boneTexture,w))}F.isBatchedMesh&&(Et.setOptional(k,F,"batchingTexture"),Et.setValue(k,"batchingTexture",F._matricesTexture,w),Et.setOptional(k,F,"batchingIdTexture"),Et.setValue(k,"batchingIdTexture",F._indirectTexture,w),Et.setOptional(k,F,"batchingColorTexture"),F._colorsTexture!==null&&Et.setValue(k,"batchingColorTexture",F._colorsTexture,w));const qn=q.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&Ve.update(F,q,tn),(kn||se.receiveShadow!==F.receiveShadow)&&(se.receiveShadow=F.receiveShadow,Et.setValue(k,"receiveShadow",F.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Wn.envMap.value=Ee,Wn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&U.environment!==null&&(Wn.envMapIntensity.value=U.environmentIntensity),kn&&(Et.setValue(k,"toneMappingExposure",y.toneMappingExposure),se.needsLights&&ko(Wn,Nr),oe&&j.fog===!0&&pe.refreshFogUniforms(Wn,oe),pe.refreshMaterialUniforms(Wn,j,X,J,p.state.transmissionRenderTarget[T.id]),ga.upload(k,Or(se),Wn,w)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ga.upload(k,Or(se),Wn,w),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Et.setValue(k,"center",F.center),Et.setValue(k,"modelViewMatrix",F.modelViewMatrix),Et.setValue(k,"normalMatrix",F.normalMatrix),Et.setValue(k,"modelMatrix",F.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const dn=j.uniformsGroups;for(let Sn=0,nl=dn.length;Sn<nl;Sn++){const hs=dn[Sn];I.update(hs,tn),I.bind(hs,tn)}}return tn}function ko(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Za(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,U,q){Te.get(T.texture).__webglTexture=U,Te.get(T.depthTexture).__webglTexture=q;const j=Te.get(T);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=q===void 0,j.__autoAllocateDepthBuffer||Ze.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,U){const q=Te.get(T);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0};const Do=k.createFramebuffer();this.setRenderTarget=function(T,U=0,q=0){R=T,C=U,A=q;let j=!0,F=null,oe=!1,me=!1;if(T){const Ee=Te.get(T);if(Ee.__useDefaultFramebuffer!==void 0)ke.bindFramebuffer(k.FRAMEBUFFER,null),j=!1;else if(Ee.__webglFramebuffer===void 0)w.setupRenderTarget(T);else if(Ee.__hasExternalTextures)w.rebindTextures(T,Te.get(T.texture).__webglTexture,Te.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Fe=T.depthTexture;if(Ee.__boundDepthTexture!==Fe){if(Fe!==null&&Te.has(Fe)&&(T.width!==Fe.image.width||T.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(T)}}const We=T.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(me=!0);const qe=Te.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(qe[U])?F=qe[U][q]:F=qe[U],oe=!0):T.samples>0&&w.useMultisampledRTT(T)===!1?F=Te.get(T).__webglMultisampledFramebuffer:Array.isArray(qe)?F=qe[q]:F=qe,P.copy(T.viewport),B.copy(T.scissor),O=T.scissorTest}else P.copy(Me).multiplyScalar(X).floor(),B.copy(Be).multiplyScalar(X).floor(),O=it;if(q!==0&&(F=Do),ke.bindFramebuffer(k.FRAMEBUFFER,F)&&j&&ke.drawBuffers(T,F),ke.viewport(P),ke.scissor(B),ke.setScissorTest(O),oe){const Ee=Te.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ee.__webglTexture,q)}else if(me){const Ee=Te.get(T.texture),We=U;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ee.__webglTexture,q,We)}else if(T!==null&&q!==0){const Ee=Te.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ee.__webglTexture,q)}v=-1},this.readRenderTargetPixels=function(T,U,q,j,F,oe,me){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Te.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&me!==void 0&&(be=be[me]),be){ke.bindFramebuffer(k.FRAMEBUFFER,be);try{const Ee=T.texture,We=Ee.format,qe=Ee.type;if(!rt.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-j&&q>=0&&q<=T.height-F&&k.readPixels(U,q,j,F,Xe.convert(We),Xe.convert(qe),oe)}finally{const Ee=R!==null?Te.get(R).__webglFramebuffer:null;ke.bindFramebuffer(k.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(T,U,q,j,F,oe,me){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Te.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&me!==void 0&&(be=be[me]),be){const Ee=T.texture,We=Ee.format,qe=Ee.type;if(!rt.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=T.width-j&&q>=0&&q<=T.height-F){ke.bindFramebuffer(k.FRAMEBUFFER,be);const Fe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Fe),k.bufferData(k.PIXEL_PACK_BUFFER,oe.byteLength,k.STREAM_READ),k.readPixels(U,q,j,F,Xe.convert(We),Xe.convert(qe),0);const He=R!==null?Te.get(R).__webglFramebuffer:null;ke.bindFramebuffer(k.FRAMEBUFFER,He);const L=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await g_(k,L,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Fe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,oe),k.deleteBuffer(Fe),k.deleteSync(L),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,U=null,q=0){T.isTexture!==!0&&(Ss("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,T=arguments[1]);const j=Math.pow(2,-q),F=Math.floor(T.image.width*j),oe=Math.floor(T.image.height*j),me=U!==null?U.x:0,be=U!==null?U.y:0;w.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,q,0,0,me,be,F,oe),ke.unbindTexture()};const el=k.createFramebuffer(),tl=k.createFramebuffer();this.copyTextureToTexture=function(T,U,q=null,j=null,F=0,oe=null){T.isTexture!==!0&&(Ss("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,T=arguments[1],U=arguments[2],oe=arguments[3]||0,q=null),oe===null&&(F!==0?(Ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=F,F=0):oe=0);let me,be,Ee,We,qe,Fe,He,L,G;const z=T.isCompressedTexture?T.mipmaps[oe]:T.image;if(q!==null)me=q.max.x-q.min.x,be=q.max.y-q.min.y,Ee=q.isBox3?q.max.z-q.min.z:1,We=q.min.x,qe=q.min.y,Fe=q.isBox3?q.min.z:0;else{const qn=Math.pow(2,-F);me=Math.floor(z.width*qn),be=Math.floor(z.height*qn),T.isDataArrayTexture?Ee=z.depth:T.isData3DTexture?Ee=Math.floor(z.depth*qn):Ee=1,We=0,qe=0,Fe=0}j!==null?(He=j.x,L=j.y,G=j.z):(He=0,L=0,G=0);const le=Xe.convert(U.format),se=Xe.convert(U.type);let $e;U.isData3DTexture?(w.setTexture3D(U,0),$e=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(w.setTexture2DArray(U,0),$e=k.TEXTURE_2D_ARRAY):(w.setTexture2D(U,0),$e=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);const at=k.getParameter(k.UNPACK_ROW_LENGTH),tn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Gs=k.getParameter(k.UNPACK_SKIP_PIXELS),kn=k.getParameter(k.UNPACK_SKIP_ROWS),Nr=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,z.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,z.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,We),k.pixelStorei(k.UNPACK_SKIP_ROWS,qe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Fe);const Et=T.isDataArrayTexture||T.isData3DTexture,Wn=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){const qn=Te.get(T),dn=Te.get(U),Sn=Te.get(qn.__renderTarget),nl=Te.get(dn.__renderTarget);ke.bindFramebuffer(k.READ_FRAMEBUFFER,Sn.__webglFramebuffer),ke.bindFramebuffer(k.DRAW_FRAMEBUFFER,nl.__webglFramebuffer);for(let hs=0;hs<Ee;hs++)Et&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Te.get(T).__webglTexture,F,Fe+hs),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Te.get(U).__webglTexture,oe,G+hs)),k.blitFramebuffer(We,qe,me,be,He,L,me,be,k.DEPTH_BUFFER_BIT,k.NEAREST);ke.bindFramebuffer(k.READ_FRAMEBUFFER,null),ke.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(F!==0||T.isRenderTargetTexture||Te.has(T)){const qn=Te.get(T),dn=Te.get(U);ke.bindFramebuffer(k.READ_FRAMEBUFFER,el),ke.bindFramebuffer(k.DRAW_FRAMEBUFFER,tl);for(let Sn=0;Sn<Ee;Sn++)Et?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qn.__webglTexture,F,Fe+Sn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,qn.__webglTexture,F),Wn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,dn.__webglTexture,oe,G+Sn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,dn.__webglTexture,oe),F!==0?k.blitFramebuffer(We,qe,me,be,He,L,me,be,k.COLOR_BUFFER_BIT,k.NEAREST):Wn?k.copyTexSubImage3D($e,oe,He,L,G+Sn,We,qe,me,be):k.copyTexSubImage2D($e,oe,He,L,We,qe,me,be);ke.bindFramebuffer(k.READ_FRAMEBUFFER,null),ke.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Wn?T.isDataTexture||T.isData3DTexture?k.texSubImage3D($e,oe,He,L,G,me,be,Ee,le,se,z.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D($e,oe,He,L,G,me,be,Ee,le,z.data):k.texSubImage3D($e,oe,He,L,G,me,be,Ee,le,se,z):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,oe,He,L,me,be,le,se,z.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,oe,He,L,z.width,z.height,le,z.data):k.texSubImage2D(k.TEXTURE_2D,oe,He,L,me,be,le,se,z);k.pixelStorei(k.UNPACK_ROW_LENGTH,at),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,tn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Gs),k.pixelStorei(k.UNPACK_SKIP_ROWS,kn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Nr),oe===0&&U.generateMipmaps&&k.generateMipmap($e),ke.unbindTexture()},this.copyTextureToTexture3D=function(T,U,q=null,j=null,F=0){return T.isTexture!==!0&&(Ss("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,j=arguments[1]||null,T=arguments[2],U=arguments[3],F=arguments[4]||0),Ss('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,U,q,j,F)},this.initRenderTarget=function(T){Te.get(T).__webglFramebuffer===void 0&&w.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?w.setTextureCube(T,0):T.isData3DTexture?w.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?w.setTexture2DArray(T,0):w.setTexture2D(T,0),ke.unbindTexture()},this.resetState=function(){C=0,A=0,R=null,ke.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}const Ep={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Fr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Nx=new Kh(-1,1,1,-1,0,1);class Bx extends gi{constructor(){super(),this.setAttribute("position",new vn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vn([0,2,0,0,2,0],2))}}const zx=new Bx;class Qh{constructor(e){this._mesh=new xt(zx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Nx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Cp extends Fr{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof ln?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=To.clone(e.uniforms),this.material=new ln({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Qh(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ad extends Fr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class Vx extends Fr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Hx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Je);this._width=n.width,this._height=n.height,t=new si(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Cp(Ep),this.copyPass.material.blending=Ai,this.clock=new Z_}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ad!==void 0&&(o instanceof Ad?n=!0:o instanceof Vx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Je);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Gx extends Fr{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Pe}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}const Wx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Pe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Dr extends Fr{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Je(e.x,e.y):new Je(256,256),this.clearColor=new Pe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new si(r,o,{type:Pi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new si(r,o,{type:Pi});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new si(r,o,{type:Pi});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=Wx;this.highPassUniforms=To.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ln({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Je(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Ep;this.copyUniforms=To.clone(h.uniforms),this.blendMaterial=new ln({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Rs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Pe,this.oldClearAlpha=1,this.basic=new mn,this.fsQuad=new Qh(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Je(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Dr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Dr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new ln({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Je(.5,.5)},direction:{value:new Je(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new ln({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Dr.BlurDirectionX=new Je(1,0);Dr.BlurDirectionY=new Je(0,1);const qx={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class $x extends Fr{constructor(){super();const e=qx;this.uniforms=To.clone(e.uniforms),this.material=new q_({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Qh(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Wf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===qf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$f?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===La?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===jf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Yf?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Xf&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const ia=768,Rd=new Map;let sa=null;const Pd=new Map;let Xl=null;function Xx(s,e,t,n,i,r){const o=document.createElement("canvas");o.width=ia,o.height=ia;const a=o.getContext("2d");return a.clearRect(0,0,ia,ia),a.scale(3,3),t==="classic"?jx(a,s,e):(a.fillStyle="rgba(0, 0, 0, 0.44)",a.beginPath(),a.ellipse(128,238,70,12,0,0,Math.PI*2),a.fill(),eh(a,s,e,n,i,r)),o}function je(s,e,t,n,i=4.2){s.beginPath(),s.moveTo(e[0][0],e[0][1]);for(let r=1;r<e.length;r++)s.lineTo(e[r][0],e[r][1]);s.closePath(),s.fillStyle=t,s.fill(),s.lineWidth=i,s.strokeStyle=n,s.lineJoin="round",s.stroke()}function bt(s,e,t,n,i,r,o){s.strokeStyle=r,s.lineWidth=o,s.lineCap="round",s.beginPath(),s.moveTo(e,t),s.lineTo(n,i),s.stroke()}function jx(s,e,t){const n=t==="w",i=n?"#ffffff":"#3d5a8a",r=n?"#000000":"#d8e9ff",o=n?"#000000":"#273b5c",a=n?"#000000":"#d8e9ff",l=n?5.5:5.4,c=(h,u=i,d=r,f=l)=>{s.beginPath(),h(),s.fillStyle=u,s.fill(),s.lineWidth=f,s.strokeStyle=d,s.lineJoin="round",s.stroke()};switch(c(()=>s.rect(58,214,140,20),o,r,l),c(()=>s.rect(72,199,112,15),i,r,l),c(()=>s.rect(82,187,92,12),o,r,l),e){case"p":{c(()=>{s.moveTo(94,187),s.quadraticCurveTo(106,152,112,126),s.lineTo(144,126),s.quadraticCurveTo(150,152,162,187),s.closePath()}),c(()=>s.ellipse(128,124,28,7,0,0,Math.PI*2)),c(()=>s.arc(128,92,29,0,Math.PI*2));break}case"n":{c(()=>{s.moveTo(86,187),s.lineTo(98,134),s.lineTo(158,134),s.lineTo(170,187),s.closePath()}),c(()=>{s.moveTo(94,144),s.lineTo(84,94),s.lineTo(106,48),s.lineTo(124,38),s.lineTo(132,54),s.lineTo(168,66),s.lineTo(186,98),s.lineTo(172,118),s.lineTo(142,110),s.lineTo(156,144),s.closePath()});break}case"b":{c(()=>{s.moveTo(92,187),s.lineTo(108,128),s.lineTo(148,128),s.lineTo(164,187),s.closePath()}),c(()=>s.ellipse(128,128,28,7,0,0,Math.PI*2)),c(()=>s.ellipse(128,90,30,40,0,0,Math.PI*2)),c(()=>s.arc(128,42,10,0,Math.PI*2),a,r,l),s.strokeStyle=a,s.lineWidth=5,s.beginPath(),s.moveTo(120,74),s.lineTo(148,98),s.stroke();break}case"r":{c(()=>s.rect(88,102,80,85)),s.fillStyle=a,s.fillRect(122,122,12,44),c(()=>{s.moveTo(76,102),s.lineTo(76,60),s.lineTo(98,60),s.lineTo(98,76),s.lineTo(116,76),s.lineTo(116,60),s.lineTo(140,60),s.lineTo(140,76),s.lineTo(158,76),s.lineTo(158,60),s.lineTo(180,60),s.lineTo(180,102),s.closePath()});break}case"q":{c(()=>{s.moveTo(84,187),s.lineTo(104,114),s.lineTo(152,114),s.lineTo(172,187),s.closePath()}),c(()=>s.ellipse(128,114,30,7,0,0,Math.PI*2),a,r,l),c(()=>{s.moveTo(86,112),s.lineTo(66,56),s.lineTo(104,90),s.lineTo(128,40),s.lineTo(152,90),s.lineTo(190,56),s.lineTo(170,112),s.closePath()});for(const[h,u]of[[66,52],[128,36],[190,52]])c(()=>s.arc(h,u,6,0,Math.PI*2),a,r,l);break}case"k":{c(()=>{s.moveTo(82,187),s.lineTo(102,114),s.lineTo(154,114),s.lineTo(174,187),s.closePath()}),c(()=>s.ellipse(128,106,38,22,0,0,Math.PI*2)),s.fillStyle=a,s.fillRect(121,28,14,52),s.fillRect(101,44,54,14);break}}}function eh(s,e,t,n,i,r){const o=t==="w",a=o?"#dcd7cb":"#3b5482",l=o?"#a8a296":"#263859",c=o?"#ece8de":"#4f6ea3",h="#0d111a",u=o?"#141210":"#b8d2f4",d=o?"#38465a":"#c8e0ff",f=o?"#cfd6e2":"#c4daf7",g="#b81d34",_=s.createLinearGradient(50,30,200,230);switch(_.addColorStop(0,c),_.addColorStop(1,l),e){case"p":{if(n==="ascended"){je(s,[[44,226],[88,78],[168,78],[212,226],[160,208],[128,224],[96,208]],_,"#d6b356",3.8),je(s,[[102,86],[128,24],[154,86],[144,96],[112,96]],h,"#d6b356",3.4),s.strokeStyle="#d6b356",s.lineWidth=3,s.beginPath(),s.ellipse(128,28,28,7,0,0,Math.PI*2),s.stroke(),bt(s,160,146,234,40,u,9),bt(s,162,144,232,42,"#e8edf5",4),bt(s,96,146,22,44,u,9),bt(s,94,144,24,46,"#e8edf5",4);return}n==="awakened"?je(s,[[28,212],[84,96],[172,96],[224,206],[184,220],[152,182],[128,218],[102,182],[68,220]],l,u,3.6):je(s,[[48,216],[88,98],[168,98],[204,216],[166,202],[128,220],[92,202]],l,u,3.6),je(s,[[86,232],[106,164],[126,168],[106,232]],l,u,3.8),je(s,[[146,232],[134,164],[156,162],[176,232]],l,u,3.8),je(s,[[94,172],[90,96],[166,96],[162,172]],a,u,3.8),s.fillStyle=d,s.fillRect(94,148,68,10),i==="d"?je(s,[[54,112],[88,112],[88,166],[71,186],[54,166]],l,d,3.5):i==="c"&&(bt(s,84,148,34,178,u,7.5),bt(s,82,148,36,176,f,3.2)),r&&(s.fillStyle=g,s.fillRect(74,134,22,13),bt(s,76,140,32,168,g,7),bt(s,78,144,44,188,"#7a0f20",4.5)),je(s,[[100,98],[106,48],[128,32],[150,48],[156,98]],a,u,3.8),je(s,[[110,94],[114,56],[128,46],[142,56],[146,94]],h,u,2.5),je(s,[[96,102],[108,86],[148,86],[160,102],[128,112]],r?g:l,u,3.2),bt(s,162,146,228,54,u,10.5),bt(s,164,144,226,56,f,4.5);break}case"n":{je(s,[[46,230],[92,128],[164,128],[210,230],[172,228],[146,180],[128,212],[110,180],[84,228]],l,u,3.8),je(s,[[90,152],[102,88],[154,88],[166,152]],_,u,3.8),je(s,[[102,94],[128,32],[154,94]],h,d,3.6),je(s,[[96,100],[112,78],[144,78],[160,100]],l,u,3.2),bt(s,106,94,34,124,u,10),bt(s,108,94,38,122,d,4.5),bt(s,162,130,232,90,u,9.5),bt(s,164,130,230,92,f,4),bt(s,94,138,28,182,u,9.5),bt(s,92,138,30,180,f,4);break}case"b":{je(s,[[78,230],[104,82],[152,82],[178,230]],_,u,4),je(s,[[114,94],[128,104],[142,94],[138,228],[118,228]],d,u,2.5),je(s,[[98,92],[128,18],[158,92]],a,d,3.8),je(s,[[110,88],[128,38],[146,88]],h,u,2.5),bt(s,52,214,214,36,u,10),bt(s,56,210,210,40,d,4.5),je(s,[[210,22],[224,40],[210,58],[196,40]],f,u,3);break}case"r":{je(s,[[70,232],[70,164],[114,164],[114,232]],l,u,4),je(s,[[142,232],[142,164],[186,164],[186,232]],l,u,4),je(s,[[54,174],[54,82],[202,82],[202,174]],_,u,4.2),s.strokeStyle=d,s.lineWidth=4,s.strokeRect(98,98,60,62),je(s,[[30,134],[30,62],[88,62],[88,134]],c,u,4),je(s,[[168,134],[168,62],[226,62],[226,134]],c,u,4),je(s,[[98,90],[98,36],[158,36],[158,90]],c,u,4),je(s,[[106,82],[106,48],[150,48],[150,82]],h,u,2.5),je(s,[[18,196],[18,86],[74,86],[74,206],[46,220]],l,d,4);break}case"q":{je(s,[[40,232],[90,84],[166,84],[216,232],[164,218],[128,232],[92,218]],_,d,4),je(s,[[88,98],[76,54],[104,72],[152,72],[180,54],[168,98]],l,u,3.6),je(s,[[108,88],[112,48],[144,48],[148,88]],h,u,3),je(s,[[96,48],[86,18],[114,38],[128,10],[142,38],[170,18],[160,48]],"#caa242",u,3.2),bt(s,160,154,238,30,u,13),bt(s,162,152,236,32,f,6),bt(s,148,134,182,158,d,5.5);break}case"k":{je(s,[[48,232],[80,84],[176,84],[208,232]],l,u,4.2),je(s,[[82,84],[174,84],[168,104],[88,104]],o?"#c8c2b6":"#2e313f",u,3.2),je(s,[[92,224],[98,104],[158,104],[164,224]],_,d,3.5),je(s,[[106,88],[108,44],[148,44],[150,88]],h,u,3.2),je(s,[[100,46],[96,22],[116,36],[128,14],[140,36],[160,22],[156,46]],"#cfa848",u,3.2),bt(s,198,52,198,230,u,12.5),bt(s,198,56,198,226,f,6),s.fillStyle="#cfa848",s.strokeStyle=u,s.lineWidth=2.5,s.fillRect(172,90,52,10),s.strokeRect(172,90,52,10);break}}}function Yx(){if(sa)return sa;const s=800,e=440,t=document.createElement("canvas");t.width=s,t.height=e;const n=t.getContext("2d");n.fillStyle="#09090b",n.fillRect(0,0,s,e);const i=n.createLinearGradient(160,0,520,e);i.addColorStop(0,"rgba(255,255,255,0.22)"),i.addColorStop(.55,"rgba(255,255,255,0.08)"),i.addColorStop(1,"rgba(255,255,255,0.0)"),n.fillStyle=i,n.beginPath(),n.moveTo(110,0),n.lineTo(390,0),n.lineTo(640,e),n.lineTo(180,e),n.closePath(),n.fill(),n.strokeStyle="#55555a",n.lineWidth=2;for(let r=0;r<=6;r++){const o=310+r*22;n.beginPath(),n.moveTo(0,o),n.lineTo(s,o),n.stroke()}for(let r=-3;r<=10;r++)n.beginPath(),n.moveTo(s*.5+r*75,310),n.lineTo(s*.5+r*165,e),n.stroke();n.strokeStyle="rgba(240,240,242,0.34)",n.lineWidth=1.6;for(let r=0;r<85;r++){const o=r*47%s,a=r*89%(e-60),l=32+r%4*18;n.beginPath(),n.moveTo(o,a),n.lineTo(o-l*.35,a+l),n.stroke()}je(n,[[155,375],[220,215],[320,200],[360,365],[250,385]],"#18181c","#ededf0",3.5),je(n,[[235,222],[252,146],[308,140],[336,178],[324,224]],"#101014","#f4f4f6",3.5),je(n,[[274,216],[284,168],[322,166],[318,218]],"#050507","#ffffff",2),n.strokeStyle="#ffffff",n.lineWidth=2.6;for(const[r,o,a]of[[296,198,24],[304,204,30],[290,210,18]])n.beginPath(),n.moveTo(r,o),n.lineTo(r+5,o+a),n.stroke();n.fillStyle="#ffffff",n.beginPath(),n.arc(306,240,3,0,Math.PI*2),n.arc(316,254,2.5,0,Math.PI*2),n.fill(),je(n,[[275,248],[358,276],[350,302],[262,274]],"#e4e4e8","#0a0a0c",3),je(n,[[230,286],[330,326],[320,352],[218,314]],"#d8d8dc","#0a0a0c",3),je(n,[[328,338],[372,266],[492,278],[568,354],[430,376]],"#dcdce0","#0b0b0e",3.5),je(n,[[340,268],[362,216],[412,216],[422,268]],"#26262c","#f2f2f4",3.2),je(n,[[354,262],[368,228],[402,228],[402,262]],"#070709","#ffffff",2),je(n,[[392,290],[346,232],[334,240],[376,304]],"#f0f0f2","#09090c",2.8),bt(n,405,272,488,318,"#ffffff",9),bt(n,405,272,488,318,"#222228",4),bt(n,515,372,625,352,"#f0f0f2",7),bt(n,540,354,546,384,"#f0f0f2",5);for(let r=0;r<36;r++){const o=470+r*19%145,a=345-r*23%130,l=2+r%4*1.4;n.fillStyle=r%2===0?"#ffffff":"#8a8a92",n.fillRect(o,a,l,l)}return n.strokeStyle="#ffffff",n.lineWidth=4,n.strokeRect(8,8,s-16,e-16),sa=t.toDataURL(),sa}function Kx(s,e){const t=`${s}_${e}`,n=Pd.get(t);if(n)return n;const i=800,r=440,o=document.createElement("canvas");o.width=i,o.height=r;const a=o.getContext("2d");a.fillStyle="#14110d",a.fillRect(0,0,i,r);const l=a.createRadialGradient(i*.5,r*.45,30,i*.5,r*.45,360);l.addColorStop(0,"rgba(235, 212, 168, 0.25)"),l.addColorStop(1,"rgba(12, 10, 8, 0.95)"),a.fillStyle=l,a.fillRect(0,0,i,r),a.strokeStyle="rgba(240, 224, 190, 0.08)",a.lineWidth=1;for(let h=12;h<r;h+=8)a.beginPath(),a.moveTo(0,h),a.lineTo(i,h),a.stroke();a.save(),s===4?["p","n","b","r"].forEach((u,d)=>{a.save(),a.globalAlpha=.62,a.translate(115+d*130,60),a.scale(1.15,1.15),eh(a,u,"w","base","e",!1),a.restore()}):(a.translate(220,20),a.scale(1.4,1.4),eh(a,e,"w","awakened","e",!1)),a.restore(),a.strokeStyle="#e5cf9c",a.lineWidth=4,a.strokeRect(8,8,i-16,r-16);const c=o.toDataURL();return Pd.set(t,c),c}function oo(s,e,t="classic",n="base",i="e",r=!1){const c=`${s}_${e}_${t}_${t==="warrior"?n:"base"}_${t==="warrior"&&s==="p"?i:"x"}_${t==="warrior"&&s==="p"&&r?"1":"0"}`,h=Rd.get(c);if(h)return h;const u=Xx(s,e,t,n,i,r),d=new jh(u);return d.colorSpace=gn,d.anisotropy=8,d.minFilter=Ji,d.magFilter=ti,d.generateMipmaps=!0,d.needsUpdate=!0,Rd.set(c,d),d}function Jx(){if(Xl)return Xl;const s=1024,e=document.createElement("canvas");e.width=s,e.height=s;const t=e.getContext("2d"),n=s/2;t.clearRect(0,0,s,s),t.save(),t.translate(n,n);const i=t.createRadialGradient(0,0,90,0,0,480);i.addColorStop(0,"rgba(255, 238, 160, 0.35)"),i.addColorStop(.55,"rgba(158, 232, 255, 0.14)"),i.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=i,t.beginPath(),t.arc(0,0,480,0,Math.PI*2),t.fill();const r=(c,h,u)=>{t.strokeStyle=u,t.lineWidth=h,t.beginPath(),t.arc(0,0,c,0,Math.PI*2),t.stroke()};r(470,8,"#ffe488"),r(450,3,"#fff8dc"),r(402,5,"#ffe488"),r(384,2.5,"#9ee8ff"),r(220,4,"#ffe488"),r(132,3.5,"#fff8dc");for(let c=0;c<36;c++){const h=c/36*Math.PI*2,u=c%3===0?404:420;t.strokeStyle=c%3===0?"#fff8dc":"#ffe488",t.lineWidth=c%3===0?4:2,t.beginPath(),t.moveTo(Math.cos(h)*u,Math.sin(h)*u),t.lineTo(Math.cos(h)*448,Math.sin(h)*448),t.stroke(),c%3===1&&(t.save(),t.rotate(h),t.strokeStyle="#9ee8ff",t.lineWidth=2.4,t.beginPath(),t.moveTo(426,-12),t.lineTo(426,12),t.moveTo(416,0),t.lineTo(436,0),t.stroke(),t.restore())}const o=(c,h,u,d,f)=>{t.strokeStyle=f,t.lineWidth=d,t.beginPath();for(let g=0;g<=c;g++){const _=u+g/c*Math.PI*2,m=Math.cos(_)*h,p=Math.sin(_)*h;g===0?t.moveTo(m,p):t.lineTo(m,p)}t.stroke()};o(3,382,-Math.PI/2,5.5,"#ffe488"),o(3,382,Math.PI/2,5.5,"#fff8dc"),o(8,304,Math.PI/8,3.2,"#9ee8ff"),o(4,304,0,2.8,"rgba(255, 228, 136, 0.72)");const a=(c,h,u,d,f)=>{t.save(),t.translate(c,h),t.rotate(d),t.fillStyle=f,t.beginPath(),t.arc(0,0,u,0,Math.PI*2),t.fill(),t.globalCompositeOperation="destination-out",t.beginPath(),t.arc(u*.42,-u*.14,u*.82,0,Math.PI*2),t.fill(),t.restore()};for(let c=0;c<4;c++){const h=c*Math.PI/2,u=Math.cos(h)*326,d=Math.sin(h)*326;Qx(t,u,d,42,3,"#9ee8ff"),a(u,d,28,h+Math.PI*.25,"#ffe488")}a(0,0,88,-.35,"#fff8dc"),r(48,2.5,"rgba(158, 232, 255, 0.85)"),t.restore();const l=new jh(e);return l.colorSpace=gn,l.anisotropy=8,l.needsUpdate=!0,Xl=l,l}function Qx(s,e,t,n,i,r){s.strokeStyle=r,s.lineWidth=i,s.beginPath(),s.arc(e,t,n,0,Math.PI*2),s.stroke()}function Zx(){const s=["p","n","b","r","q","k"],e=["w","b"];for(const t of s)for(const n of e)oo(t,n,"classic","base","e",!1),oo(t,n,"warrior","base","e",!1)}const $r=["a","b","c","d","e","f","g","h"],eM={uniforms:{tDiffuse:{value:null},uTime:{value:0},uImpactFlash:{value:0},uInvertImpact:{value:0},uChromatic:{value:0},uSpeedLines:{value:0},uVignette:{value:0},uBlackout:{value:0},uCrimsonWash:{value:0},uSepia:{value:0},uSunsetGlow:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uImpactFlash;
    uniform float uInvertImpact;
    uniform float uChromatic;
    uniform float uSpeedLines;
    uniform float uVignette;
    uniform float uBlackout;
    uniform float uCrimsonWash;
    uniform float uSepia;
    uniform float uSunsetGlow;
    varying vec2 vUv;

    void main() {
      vec2 centered = vUv - vec2(0.5);
      float dist = length(centered);

      vec2 offset = centered * uChromatic * 0.030;
      float r = texture2D(tDiffuse, vUv + offset).r;
      float g = texture2D(tDiffuse, vUv).g;
      float b = texture2D(tDiffuse, vUv - offset).b;
      vec3 col = vec3(r, g, b);

      if (uImpactFlash > 0.001) {
        float luma = dot(col, vec3(0.299, 0.587, 0.114));
        float ink = step(0.38, luma);
        if (uInvertImpact > 0.5) ink = 1.0 - ink;
        col = mix(col, vec3(ink), uImpactFlash);
      }

      if (uSpeedLines > 0.001) {
        float angle = atan(centered.y, centered.x);
        float rays = sin(angle * 48.0 + uTime * 28.0) * 0.5 + 0.5;
        float sharp = smoothstep(0.76, 0.96, rays);
        float mask = smoothstep(0.20, 0.62, dist);
        col = mix(col, vec3(1.0), sharp * mask * uSpeedLines * 0.72);
      }

      if (uSepia > 0.001) {
        vec3 sep = vec3(
          dot(col, vec3(0.393, 0.769, 0.189)),
          dot(col, vec3(0.349, 0.686, 0.168)),
          dot(col, vec3(0.272, 0.534, 0.131))
        );
        col = mix(col, sep * vec3(1.05, 0.94, 0.78), uSepia);
      }

      if (uSunsetGlow > 0.001) {
        float sunMask = smoothstep(0.7, 0.0, dist);
        col += vec3(0.24, 0.12, 0.02) * sunMask * uSunsetGlow;
      }

      if (uCrimsonWash > 0.001) {
        col = mix(col, col * vec3(1.35, 0.28, 0.32) + vec3(0.10, 0.0, 0.01), uCrimsonWash);
      }

      float vig = smoothstep(0.30, 0.85, dist);
      col = mix(col, col * 0.14, vig * uVignette);
      col = mix(col, vec3(0.0), clamp(uBlackout, 0.0, 1.0));
      gl_FragColor = vec4(col, 1.0);
    }
  `},tM=`
  uniform float uTime;
  uniform float uPhase;
  uniform float uWindStrength;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    vec2 scale = vec2(
      length(modelMatrix[0].xyz),
      length(modelMatrix[1].xyz)
    );
    vec2 localPos = position.xy;
    float flutter = sin(uTime * 5.0 + uPhase + uv.y * 4.0) * 0.012 * uWindStrength * smoothstep(0.2, 0.95, uv.y);
    localPos.x += flutter;
    mvPos.xy += localPos * scale;
    gl_Position = projectionMatrix * mvPos;
  }
`,nM=`
  uniform sampler2D uMap;
  uniform float uTime;
  uniform vec3 uAuraColor;
  uniform float uAuraIntensity;
  uniform float uMadAura;
  uniform vec3 uMadAuraColor;
  uniform float uHitFlash;
  uniform float uAlpha;
  uniform float uDissolve;
  uniform vec3 uDissolveColor;
  uniform float uSkinMode; // 0=normal, 1=manga_ink, 2=cursed_crystal
  uniform float uRimBoost; // 0=off (neutral classic), >0=crisp silhouette rim separation during animations
  uniform vec3 uRimColor;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  void main() {
    vec4 tex = texture2D(uMap, vUv);
    float a = tex.a * uAlpha;
    vec3 col = tex.rgb;

    if (uSkinMode > 0.5 && uSkinMode < 1.5) {
      float lum = dot(col, vec3(0.299, 0.587, 0.114));
      col = vec3(step(0.45, lum));
    } else if (uSkinMode >= 1.5) {
      col = mix(col, uAuraColor * 1.1, 0.35);
    }

    // Crisp silhouette rim-separation shader during combat animations so Black pieces never blend into dark backgrounds
    if (uRimBoost > 0.01) {
      float rx = 0.016;
      float nb = 0.0;
      nb += texture2D(uMap, vUv + vec2(rx, 0.0)).a;
      nb += texture2D(uMap, vUv - vec2(rx, 0.0)).a;
      nb += texture2D(uMap, vUv + vec2(0.0, rx)).a;
      nb += texture2D(uMap, vUv - vec2(0.0, rx)).a;
      nb += texture2D(uMap, vUv + vec2(rx * 0.7, rx * 0.7)).a;
      nb += texture2D(uMap, vUv + vec2(-rx * 0.7, rx * 0.7)).a;
      nb += texture2D(uMap, vUv + vec2(rx * 0.7, -rx * 0.7)).a;
      nb += texture2D(uMap, vUv + vec2(-rx * 0.7, -rx * 0.7)).a;
      float rimEdge = clamp(nb * 0.25 - tex.a, 0.0, 1.0);
      float innerRim = clamp(tex.a - (nb / 8.0), 0.0, 1.0) * 2.2;
      col = mix(col, uRimColor, clamp(innerRim * uRimBoost * 0.65, 0.0, 0.85) * tex.a);
      col += uRimColor * rimEdge * uRimBoost;
      a = max(a, rimEdge * clamp(uRimBoost * 0.92, 0.0, 0.96) * uAlpha);
    }

    // Subtle rim aura ONLY when explicitly turned on (classic neutral pieces have 0.0!)
    if (uAuraIntensity > 0.01) {
      float px = 0.022;
      float edge = 0.0;
      edge += texture2D(uMap, vUv + vec2(px, 0.0)).a;
      edge += texture2D(uMap, vUv - vec2(px, 0.0)).a;
      edge += texture2D(uMap, vUv + vec2(0.0, px)).a;
      edge += texture2D(uMap, vUv - vec2(0.0, px)).a;
      float outline = clamp(edge * 0.5 - tex.a, 0.0, 1.0);
      float pulse = 0.8 + 0.2 * sin(uTime * 6.5);
      col += uAuraColor * outline * uAuraIntensity * pulse;
      a = max(a, outline * clamp(uAuraIntensity, 0.0, 0.78) * uAlpha);
    }

    // MAD AURA ON THE SPRITE: Sharp upward-roaring anime flames licking around silhouette!
    if (uMadAura > 0.01) {
      float r1 = 0.036;
      float r2 = 0.068;
      float n = sin(vUv.x * 36.0 + uTime * 11.0) * 0.5 + 0.5;
      float n2 = sin(vUv.x * 62.0 - uTime * 16.0 + vUv.y * 18.0) * 0.5 + 0.5;
      float upShift = (0.018 + 0.032 * n * n2) * smoothstep(0.05, 0.85, vUv.y);

      float s1 = 0.0;
      s1 += texture2D(uMap, vUv + vec2(r1, -upShift)).a;
      s1 += texture2D(uMap, vUv + vec2(-r1, -upShift)).a;
      s1 += texture2D(uMap, vUv + vec2(0.0, -r2 * (0.6 + n))).a;
      s1 += texture2D(uMap, vUv + vec2(r1 * 0.7, -r1 * 1.2)).a;
      s1 += texture2D(uMap, vUv + vec2(-r1 * 0.7, -r1 * 1.2)).a;

      float flameShell = clamp(s1 * 0.36 - tex.a, 0.0, 1.0);
      float crackle = smoothstep(0.22, 0.88, n * 0.6 + n2 * 0.4);
      float intensity = clamp(uMadAura, 0.0, 2.5);

      // Dark sinister inner rim + roaring outer flame tongue
      vec3 innerFlame = mix(vec3(0.04, 0.01, 0.02), uMadAuraColor * 1.85, crackle);
      col = mix(col, col * 0.78 + uMadAuraColor * 0.42 * crackle, clamp(intensity * 0.45, 0.0, 0.75) * tex.a);
      col += innerFlame * flameShell * intensity * 1.45;
      a = max(a, flameShell * clamp(intensity * 0.72, 0.0, 0.94) * uAlpha);
    }

    if (uDissolve > 0.001) {
      float n = hash21(floor(vUv * 42.0));
      float thresh = mix(vUv.y, n, 0.38);
      if (thresh < uDissolve) discard;
      float band = 1.0 - smoothstep(uDissolve, uDissolve + 0.14, thresh);
      col = mix(col, uDissolveColor * 1.8, band);
    }

    col = mix(col, vec3(1.0), clamp(uHitFlash, 0.0, 1.0));
    if (a < 0.08) discard;
    gl_FragColor = vec4(col, a);
  }
`;function Ba(s,e,t){if(s==="b"){const n=t.charCodeAt(0)-97,i=Number(t[1])-1,r=(n+i)%2===1;return new Pe(r?15122778:9323224)}return s==="r"?new Pe(15099172):s==="q"?new Pe(e==="w"?10179816:14230860):s==="k"?new Pe(14464072):new Pe(e==="w"?5420776:14233163)}class iM{constructor(e,t){D(this,"scene");D(this,"camera");D(this,"renderer");D(this,"vfxGroup",new li);D(this,"marksGroup",new li);D(this,"vectorGroup",new li);D(this,"composer");D(this,"bloomPass");D(this,"screenFxPass");D(this,"piecesGroup",new li);D(this,"highlightsGroup",new li);D(this,"raycaster",new ev);D(this,"boardPlane",new $i(new N(0,1,0),0));D(this,"sharedQuadGeo",new ui(.96,.96));D(this,"pieceMap",new Map);D(this,"hemiLight");D(this,"keyLight");D(this,"rimLight");D(this,"duelSpot");D(this,"targetBgColor",new Pe(1844019));D(this,"titleDemoOrbit",!1);D(this,"titleOrbitAngle",.25);D(this,"heroOrbitTarget",null);D(this,"heroOrbitAngle",0);D(this,"qualityPreset",Y.get().qualityPreset);D(this,"cameraTargetPos",new N(0,7.6,8.6));D(this,"cameraTargetLook",new N(0,0,.25));D(this,"cameraTargetFov",38);D(this,"cameraTargetRoll",0);D(this,"cameraLerpSpeed",6);D(this,"currentLook",new N(0,0,.25));D(this,"currentRoll",0);D(this,"shakeTime",0);D(this,"shakeDur",.01);D(this,"shakeIntensity",0);D(this,"inputEnabled",!1);D(this,"playerColor","w");D(this,"selectedSq",null);D(this,"legalForSelected",[]);D(this,"hoveredSq",null);D(this,"dragging",!1);D(this,"dragPiece",null);D(this,"dragStartClient",new Je);D(this,"dragMoved",!1);D(this,"lastFromSq",null);D(this,"lastToSq",null);D(this,"checkKingSq",null);D(this,"currentSkin",Y.get().pieceSkin);D(this,"callbacks");D(this,"animTime",0);D(this,"lastFrameMs",performance.now());var n;Zx(),this.callbacks=t,this.scene=new H_,this.scene.background=new Pe(1844019),this.camera=new On(38,window.innerWidth/window.innerHeight,.1,100),this.renderer=new Ox({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=La,this.renderer.toneMappingExposure=1,this.composer=new Hx(this.renderer),this.composer.addPass(new Gx(this.scene,this.camera)),this.bloomPass=new Dr(new Je(window.innerWidth,window.innerHeight),0,.28,.98),this.composer.addPass(this.bloomPass),this.screenFxPass=new Cp(eM),this.composer.addPass(this.screenFxPass),this.composer.addPass(new $x),this.setupLights(),this.buildBoardGeometry(),this.scene.add(this.piecesGroup),this.scene.add(this.highlightsGroup),this.scene.add(this.marksGroup),this.scene.add(this.vectorGroup),this.scene.add(this.vfxGroup),this.applyQualityPreset(Y.get().qualityPreset),this.setOrientation("w",!0),this.bindInput(e),window.addEventListener("resize",()=>this.onResize()),(n=window.visualViewport)==null||n.addEventListener("resize",()=>this.onResize()),window.addEventListener("orientationchange",()=>window.setTimeout(()=>this.onResize(),120)),Y.subscribe(i=>{if(this.applyQualityPreset(i.qualityPreset),i.pieceSkin!==this.currentSkin){this.currentSkin=i.pieceSkin;for(const r of this.pieceMap.values())this.refreshPieceMaterial(r)}}),this.onResize(),this.startLoop()}setupLights(){this.hemiLight=new j_(15660031,2501693,1.3),this.scene.add(this.hemiLight),this.keyLight=new Zu(16775405,1.45),this.keyLight.position.set(4.5,11,6),this.scene.add(this.keyLight),this.rimLight=new Zu(9484520,.6),this.rimLight.position.set(-4.5,6.5,-7.5),this.scene.add(this.rimLight),this.duelSpot=new K_(16773852,0,14,Math.PI*.24,.55,1),this.duelSpot.position.set(0,6.5,0),this.scene.add(this.duelSpot),this.scene.add(this.duelSpot.target)}buildBoardGeometry(){const e=new xt(new ri(8.75,.34,8.75),new Jr({color:2366228,roughness:.85,metalness:.05}));e.position.y=-.21,this.scene.add(e);const t=this.createCoordinateRimMesh();t.position.y=-.036,this.scene.add(t);const n=new xt(new ri(8.22,.36,8.22),new Jr({color:9862728,roughness:.65,metalness:.18}));n.position.y=-.2,this.scene.add(n);const i=new Jr({color:15789798,roughness:.9,metalness:0}),r=new Jr({color:6124434,roughness:.9,metalness:0}),o=new ri(.99,.12,.99);for(let a=0;a<8;a++)for(let l=0;l<8;l++){const c=`${$r[a]}${l+1}`,h=this.squareToWorld(c),u=new xt(o,(a+l)%2===1?i:r);u.position.set(h.x,-.06,h.z),this.scene.add(u)}}createCoordinateRimMesh(){const e=document.createElement("canvas");e.width=1024,e.height=1024;const t=e.getContext("2d");t.clearRect(0,0,1024,1024),t.fillStyle="#dbb764",t.font="bold 26px system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle";const n=44,r=(1024-n*2)/8;for(let c=0;c<8;c++){const h=n+r*(c+.5),u=1024-n-r*(c+.5);t.fillText($r[c].toUpperCase(),h,1006),t.fillText($r[c].toUpperCase(),h,18),t.fillText(String(c+1),18,u),t.fillText(String(c+1),1006,u)}const o=new jh(e);o.colorSpace=gn,o.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());const a=new mn({map:o,transparent:!0,opacity:.92}),l=new xt(new ui(8.7,8.7),a);return l.rotation.x=-Math.PI*.5,l}applyQualityPreset(e){this.qualityPreset=e;const t=window.devicePixelRatio||1;e==="low"?(this.renderer.setPixelRatio(Math.min(t,1.5)),this.bloomPass.enabled=!1):e==="balanced"?(this.renderer.setPixelRatio(Math.min(t,2)),this.bloomPass.enabled=this.bloomPass.strength>.01):(this.renderer.setPixelRatio(Math.min(t,3)),this.bloomPass.enabled=this.bloomPass.strength>.01),this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.onResize()}getViewportSize(){var n,i;const e=Math.max(1,((n=window.visualViewport)==null?void 0:n.width)??window.innerWidth),t=Math.max(1,((i=window.visualViewport)==null?void 0:i.height)??window.innerHeight);return{w:e,h:t}}getPortraitPullback(){const{w:e,h:t}=this.getViewportSize(),n=e/t;return n<.88?$t.clamp(.92/Math.max(n,.32),1.15,2.05):1}onResize(){const{w:e,h:t}=this.getViewportSize();this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(e,t),!this.titleDemoOrbit&&!this.heroOrbitTarget&&this.setOrientation(this.playerColor,!1)}squareToWorld(e){const t=$r.indexOf(e[0]),n=Number(e[1])-1;return new N(t-3.5,0,3.5-n)}worldToSquare(e){const t=Math.floor(e.x+4),n=Math.floor(4-e.z);return t<0||t>=8||n<0||n>=8?null:`${$r[t]}${n+1}`}setOrientation(e,t=!1){this.playerColor=e;const{w:n,h:i}=this.getViewportSize(),r=n/i,o=e==="w"?1:-1;if(r<1.1){const c=.425*o,h=4.92,u=Math.tan($t.degToRad(40*.5)),d=h/(u*Math.max(r,.32))+h*Math.abs(c),f=h*.905/(u*.78)+h*Math.abs(c),g=Math.max(d,f);this.cameraTargetPos.set(0,g*.905,g*c),this.cameraTargetLook.set(0,0,-.25*o),this.cameraTargetFov=40}else this.cameraTargetPos.set(0,10.6,6.2*o),this.cameraTargetLook.set(0,0,.15*o),this.cameraTargetFov=36;this.cameraTargetRoll=0,this.cameraLerpSpeed=6.5,t&&(this.camera.position.copy(this.cameraTargetPos),this.currentLook.copy(this.cameraTargetLook),this.camera.lookAt(this.currentLook),this.camera.fov=this.cameraTargetFov,this.camera.updateProjectionMatrix())}setTitleDemoOrbit(e){this.titleDemoOrbit=e,e||this.resetCameraToNeutral(7)}resetCameraToNeutral(e=6.5){this.heroOrbitTarget=null,this.setOrientation(this.playerColor,!1),this.cameraLerpSpeed=e}setHeroOrbit(e,t){if(!e){this.heroOrbitTarget=null;return}if(this.heroOrbitTarget=e.clone(),t!==void 0)this.heroOrbitAngle=t;else{const n=this.camera.position.x-e.x,i=this.camera.position.z-e.z;this.heroOrbitAngle=Math.atan2(n,i)}this.cameraLerpSpeed=5.2}whipPanTo(e,t=3.1,n=1.65,i=10,r=32,o=7.5){const a=this.playerColor==="w"?1:-1,l=this.getPortraitPullback(),c=(i>=0?1.1:-1.1)*l;this.cameraLerpSpeed=o,this.cameraTargetLook.set(e.x,.56,e.z),this.cameraTargetPos.set(e.x+c,n*Math.min(1.35,.8+l*.2),e.z+t*l*a),this.cameraTargetRoll=$t.degToRad(i),this.cameraTargetFov=r}pickClearSide(e,t){const n=this.playerColor==="w"?1:-1;let i=0,r=0;for(const o of this.pieceMap.values()){if(!o.root.visible)continue;const a=o.root.position,l=a.x-e.x,c=(a.z-e.z)*n;c>.1&&c<2.6&&Math.abs(l)<1.6&&(l<0?i++:r++)}return t>0&&r>i?-1:t<0&&i>r||t>=0?1:-1}isolateCutsceneActors(e){const t=new Set(e.filter(n=>n>=0));for(const n of this.pieceMap.values())n.root.visible=t.has(n.id)}restoreAllPiecesVisibility(e=[]){const t=new Set(e);for(const n of this.pieceMap.values())n.root.visible=!t.has(n.id)}diveToTile(e,t,n="ots",i=1){const r=this.pickClearSide(t,i),o=this.getPortraitPullback(),a=new N().subVectors(t,e);a.y=0,a.lengthSq()<.01&&a.set(0,0,this.playerColor==="w"?-1:1),a.normalize();const l=new N(-a.z,0,a.x).multiplyScalar(r);if(this.cameraLerpSpeed=6.5,n==="ots")this.cameraTargetLook.set(t.x,.62,t.z),this.cameraTargetPos.copy(e).addScaledVector(a,-1.75*o).addScaledVector(l,1.18*o),this.cameraTargetPos.y=1.16*Math.min(1.4,.8+o*.2),this.cameraTargetRoll=$t.degToRad(6*r),this.cameraTargetFov=31;else if(n==="low_front")this.cameraTargetLook.set(t.x,.64,t.z),this.cameraTargetPos.copy(t).addScaledVector(a,2.45*o).addScaledVector(l,.72*o),this.cameraTargetPos.y=.72*Math.min(1.4,.8+o*.2),this.cameraTargetRoll=$t.degToRad(-5*r),this.cameraTargetFov=29;else if(n==="sky_tilt")this.cameraTargetLook.set(t.x,1.25,t.z),this.cameraTargetPos.copy(t).addScaledVector(a,-2.15*o).addScaledVector(l,1.32*o),this.cameraTargetPos.y=.48*Math.min(1.4,.8+o*.2),this.cameraTargetRoll=$t.degToRad(8*r),this.cameraTargetFov=35;else{const c=new N().lerpVectors(e,t,.5);this.cameraTargetLook.set(c.x,.58,c.z),this.cameraTargetPos.copy(c).addScaledVector(l,2.7*o).addScaledVector(a,-.9*o),this.cameraTargetPos.y=1.05*Math.min(1.4,.8+o*.2),this.cameraTargetRoll=$t.degToRad(9*r),this.cameraTargetFov=32}}longLensBoardShot(e,t){const n=new N().subVectors(t,e);n.y=0,n.lengthSq()<.01&&n.set(0,0,-1),n.normalize();const i=new N(-n.z,0,n.x);this.cameraLerpSpeed=5.5,this.cameraTargetLook.set(t.x,.65,t.z),this.cameraTargetPos.copy(e).addScaledVector(n,-2.1).addScaledVector(i,.85),this.cameraTargetPos.y=1.02,this.cameraTargetRoll=0,this.cameraTargetFov=22}orbitAroundTarget(e,t,n=3.2,i=1.4,r=5,o=33){const a=this.getPortraitPullback(),l=n*a;this.cameraLerpSpeed=6,this.cameraTargetLook.set(e.x,.62,e.z),this.cameraTargetPos.set(e.x+Math.sin(t)*l,i*Math.min(1.35,.8+a*.2),e.z+Math.cos(t)*l),this.cameraTargetRoll=$t.degToRad(r),this.cameraTargetFov=o}zenithCraneUp(e){const t=this.getPortraitPullback();this.cameraLerpSpeed=2.6,this.cameraTargetLook.set(e.x*.4,.25,e.z*.4),this.cameraTargetPos.set(e.x*.3,10.4*Math.min(1.45,.85+t*.25),e.z*.3+(this.playerColor==="w"?4.8:-4.8)*t),this.cameraTargetRoll=0,this.cameraTargetFov=42}dialogueCloseup(e,t){const{w:n,h:i}=this.getViewportSize(),r=n/i,o=this.getPortraitPullback(),a=this.playerColor==="w"?1:-1,l=this.pickClearSide(e,t?1:-1),c=l*.72*Math.min(1.25,o);this.cameraLerpSpeed=7.2,this.cameraTargetLook.set(e.x,r<.85?.38:.62,e.z),this.cameraTargetPos.set(e.x+c,1.14*Math.min(1.35,.85+o*.2),e.z+2.15*o*a),this.cameraTargetRoll=$t.degToRad(l*4),this.cameraTargetFov=27}orbitShowcase(e,t=6.5,n=2.4,i=6,r=36){const o=this.getPortraitPullback(),a=t*o;this.cameraLerpSpeed=5.5,this.cameraTargetLook.set(0,.48,0),this.cameraTargetPos.set(Math.sin(e)*a,n*Math.min(1.35,.85+o*.2),Math.cos(e)*a),this.cameraTargetRoll=$t.degToRad(i),this.cameraTargetFov=r}setArenaMood(e,t){switch(t&&(this.duelSpot.position.set(t.x,6.2,t.z+1.2),this.duelSpot.target.position.copy(t)),e){case"duel":this.targetBgColor.setHex(1449259),this.hemiLight.intensity=.72,this.keyLight.color.setHex(14476528),this.keyLight.intensity=.85,this.duelSpot.color.setHex(16774368),this.duelSpot.intensity=42,this.bloomPass.strength=.08;break;case"vengeance":this.targetBgColor.setHex(1839643),this.hemiLight.intensity=.62,this.keyLight.color.setHex(11846876),this.keyLight.intensity=.72,this.duelSpot.color.setHex(16769250),this.duelSpot.intensity=48,this.bloomPass.strength=.14;break;case"sunset":this.targetBgColor.setHex(2824210),this.hemiLight.intensity=.85,this.keyLight.color.setHex(16757867),this.keyLight.intensity=1.65,this.duelSpot.color.setHex(16765578),this.duelSpot.intensity=28,this.bloomPass.strength=.14;break;case"twilight":this.targetBgColor.setHex(1644590),this.hemiLight.intensity=.75,this.keyLight.color.setHex(14469631),this.keyLight.intensity=1.05,this.duelSpot.color.setHex(16769704),this.duelSpot.intensity=24,this.bloomPass.strength=.1;break;case"crimson":this.targetBgColor.setHex(2493716),this.hemiLight.intensity=.62,this.keyLight.color.setHex(16753838),this.keyLight.intensity=.9,this.duelSpot.color.setHex(16730720),this.duelSpot.intensity=42,this.bloomPass.strength=.16;break;default:this.targetBgColor.setHex(1844019),this.hemiLight.intensity=1.3,this.keyLight.color.setHex(16775405),this.keyLight.intensity=1.2,this.duelSpot.intensity=0,this.bloomPass.strength=0,this.bloomPass.enabled=!1;return}this.bloomPass.enabled=this.qualityPreset!=="low"&&this.bloomPass.strength>.01}setPieceMadAura(e,t,n=16720444){e.mat.uniforms.uMadAura.value=t,e.mat.uniforms.uMadAuraColor.value.setHex(n),this.bloomPass.strength=t>.1?.14:0,this.bloomPass.enabled=this.qualityPreset!=="low"&&this.bloomPass.strength>.01}playBystanderRecoil(e,t=2.2){for(const n of this.pieceMap.values()){if(n.isAnimating)continue;const i=n.root.position.distanceTo(e);if(i>.25&&i<=t){const r=new N().subVectors(n.root.position,e);r.y=0,r.lengthSq()>.001&&(r.normalize().multiplyScalar((1-i/t)*.2),n.recoilOffset.copy(r))}}}spawnCheckmateVectors(e,t){this.clearCheckmateVectors();const n=this.squareToWorld(t).setY(.45),i=new mn({color:16719418,transparent:!0,opacity:.85});for(const r of e){const o=this.squareToWorld(r).setY(.45),a=o.distanceTo(n);if(a<.2)continue;const l=new xt(new mr(.028,.028,a,8),i);l.position.copy(o).lerp(n,.5),l.lookAt(n),l.rotateX(Math.PI*.5),this.vectorGroup.add(l)}}clearCheckmateVectors(){this.vectorGroup.clear()}clearBoardMarks(){this.marksGroup.clear()}shake(e=.24,t=.25){this.shakeIntensity=Math.max(this.shakeIntensity,e),this.shakeDur=Math.max(t,.01),this.shakeTime=this.shakeDur}triggerImpactFrame(e=.1,t=!1){this.screenFxPass.uniforms.uInvertImpact.value=t?1:0,this.screenFxPass.uniforms.uImpactFlash.value=1,window.setTimeout(()=>{this.screenFxPass.uniforms.uImpactFlash.value=0},e*1e3)}setChromatic(e){this.screenFxPass.uniforms.uChromatic.value=e}setSpeedLines(e){this.screenFxPass.uniforms.uSpeedLines.value=e}setVignette(e){this.screenFxPass.uniforms.uVignette.value=e}setCrimsonWash(e){this.screenFxPass.uniforms.uCrimsonWash.value=e}setSepia(e){this.screenFxPass.uniforms.uSepia.value=e}setSunsetGlow(e){this.screenFxPass.uniforms.uSunsetGlow.value=e}setBlackout(e){this.screenFxPass.uniforms.uBlackout.value=e}async fadeToBlack(e=.15){const t=this.screenFxPass.uniforms.uBlackout.value;await this.animateScalar(t,1,e,n=>{this.screenFxPass.uniforms.uBlackout.value=n})}async fadeFromBlack(e=.18){const t=this.screenFxPass.uniforms.uBlackout.value;await this.animateScalar(t,0,e,n=>{this.screenFxPass.uniforms.uBlackout.value=n})}clearScreenFx(){this.screenFxPass.uniforms.uImpactFlash.value=0,this.screenFxPass.uniforms.uChromatic.value=0,this.screenFxPass.uniforms.uSpeedLines.value=0,this.screenFxPass.uniforms.uVignette.value=0,this.screenFxPass.uniforms.uBlackout.value=0,this.screenFxPass.uniforms.uCrimsonWash.value=0,this.screenFxPass.uniforms.uSepia.value=0,this.screenFxPass.uniforms.uSunsetGlow.value=0}animateScalar(e,t,n,i){return new Promise(r=>{const o=performance.now(),a=()=>{const l=Math.min(1,(performance.now()-o)/Math.max(n*1e3,10));i(e+(t-e)*l),l<1?requestAnimationFrame(a):r()};requestAnimationFrame(a)})}syncFromPieces(e,t,n,i,r=!1){this.clearSelection(),r&&(this.marksGroup.clear(),this.clearCheckmateVectors(),this.lastFromSq=null,this.lastToSq=null,this.checkKingSq=null),this.piecesGroup.clear(),this.pieceMap.clear();for(const o of e){const a=this.createSpritePiece(o);a.root.position.copy(this.squareToWorld(o.square)),a.isDesperate=o.color==="w"?n:i,this.refreshPieceMaterial(a),this.piecesGroup.add(a.root),this.pieceMap.set(o.id,a)}this.rebuildHighlights()}createSpritePiece(e){const t=new li,n=Ba(e.type,e.color,e.square),i=new ln({vertexShader:tM,fragmentShader:nM,transparent:!0,depthWrite:!0,uniforms:{uMap:{value:oo(e.type,e.color,"classic","base",e.originFile,e.hasComradeScarf)},uTime:{value:0},uPhase:{value:e.id%17*.7},uWindStrength:{value:0},uAuraColor:{value:n},uAuraIntensity:{value:0},uMadAura:{value:0},uMadAuraColor:{value:new Pe(16720444)},uHitFlash:{value:0},uAlpha:{value:1},uDissolve:{value:0},uDissolveColor:{value:n.clone()},uSkinMode:{value:0},uRimBoost:{value:0},uRimColor:{value:new Pe(e.color==="b"?12115199:16770723)}}}),r=new xt(this.sharedQuadGeo,i);return r.position.y=.5,t.add(r),{id:e.id,type:e.type,color:e.color,square:e.square,originFile:e.originFile,form:"classic",tier:e.tier,hasComradeScarf:e.hasComradeScarf,killCount:e.killCount,root:t,quad:r,mat:i,isDesperate:!1,isHovered:!1,isSelected:!1,isAnimating:!1,recoilOffset:new N}}setPieceForm(e,t,n,i){const r=t==="warrior"&&this.currentSkin!=="classic";e.form=r?"warrior":"classic",n&&(e.tier=n),i!==void 0&&(e.hasComradeScarf=i),e.mat.uniforms.uMap.value=oo(e.type,e.color,e.form,e.tier,e.originFile,e.hasComradeScarf),this.refreshPieceMaterial(e)}replacePieceType(e,t,n){e.type=t,n&&(e.tier=n),e.mat.uniforms.uMap.value=oo(t,e.color,e.form,e.tier,e.originFile,e.hasComradeScarf),this.refreshPieceMaterial(e)}resetAllToClassic(){for(const e of this.pieceMap.values())this.setPieceMadAura(e,0),this.setPieceForm(e,"classic")}refreshPieceMaterial(e){const t=Ba(e.type,e.color,e.square);e.mat.uniforms.uAuraColor.value.copy(t);let n=0;if(this.currentSkin==="manga_ink"?n=1:this.currentSkin==="cursed_crystal"&&(n=2),e.mat.uniforms.uSkinMode.value=n,e.form==="classic"){e.mat.uniforms.uAuraIntensity.value=0,e.mat.uniforms.uWindStrength.value=0,e.mat.uniforms.uRimBoost.value=0;return}e.mat.uniforms.uAuraIntensity.value=0,e.mat.uniforms.uWindStrength.value=1.15,e.mat.uniforms.uRimBoost.value=e.color==="b"?1.05:.35,e.mat.uniforms.uRimColor.value.setHex(e.color==="b"?12115199:16770723)}getPieceById(e){return this.pieceMap.get(e)}getPieceAtSquare(e){for(const t of this.pieceMap.values())if(t.square===e)return t}removePieceById(e){const t=this.pieceMap.get(e);t&&(this.pieceMap.delete(e),this.piecesGroup.remove(t.root))}syncAllVisualAttributes(e,t,n,i){const r=new Map(e.map(o=>[o.id,o]));for(const o of this.pieceMap.values()){const a=r.get(o.id);a&&(o.type=a.type,o.square=a.square,o.killCount=a.killCount,o.tier=a.tier,o.hasComradeScarf=a.hasComradeScarf),o.isDesperate=o.color==="w"?n:i,this.setPieceMadAura(o,0),this.setPieceForm(o,"classic",o.tier,o.hasComradeScarf)}}setLastMoveSquares(e,t,n){this.lastFromSq=e,this.lastToSq=t,this.checkKingSq=n,this.rebuildHighlights()}addBoardMark(e,t,n=!1){const i=n?new ui(.92,.14):new ui(.84,.84),r=new mn({color:t,transparent:!0,opacity:n?.85:.48,side:jn}),o=new xt(i,r),a=this.squareToWorld(e);o.position.set(a.x,.012,a.z),o.rotation.x=-Math.PI*.5,n&&(o.rotation.z=.42),this.marksGroup.add(o)}clearSelection(){if(this.selectedSq){const e=this.getPieceAtSquare(this.selectedSq);e&&(e.isSelected=!1,this.refreshPieceMaterial(e))}this.selectedSq=null,this.legalForSelected=[],this.dragging=!1,this.dragPiece=null,this.rebuildHighlights()}bindInput(e){e.addEventListener("pointerdown",t=>{if(Le.unlock(),!this.inputEnabled)return;const n=this.raycastBoard(t.clientX,t.clientY);if(!n.sq){this.clearSelection();return}if(this.selectedSq){const r=this.legalForSelected.filter(o=>o.to===n.sq);if(r.length>0){this.commitMatches(r);return}}const i=this.callbacks.getPieceAt(n.sq);i&&i.color===this.playerColor?(this.selectSquare(n.sq),this.dragging=!0,this.dragPiece=this.getPieceAtSquare(n.sq)??null,this.dragStartClient.set(t.clientX,t.clientY),this.dragMoved=!1,Le.playSfx("marble_select")):this.clearSelection()}),window.addEventListener("pointermove",t=>{if(!this.inputEnabled)return;const n=this.raycastBoard(t.clientX,t.clientY);if(this.dragging&&this.dragPiece){Math.hypot(t.clientX-this.dragStartClient.x,t.clientY-this.dragStartClient.y)>8&&(this.dragMoved=!0),this.dragMoved&&n.world&&this.dragPiece.root.position.set($t.clamp(n.world.x,-4,4),.38,$t.clamp(n.world.z,-4,4));return}const i=n.sq;if(i!==this.hoveredSq){if(this.hoveredSq){const r=this.getPieceAtSquare(this.hoveredSq);r&&(r.isHovered=!1,this.refreshPieceMaterial(r))}if(this.hoveredSq=i,this.hoveredSq){const r=this.callbacks.getPieceAt(this.hoveredSq);if(r&&r.color===this.playerColor){const o=this.getPieceAtSquare(this.hoveredSq);o&&(o.isHovered=!0,this.refreshPieceMaterial(o))}}}}),window.addEventListener("pointerup",t=>{if(!this.dragging)return;const n=this.dragPiece,i=this.dragMoved,r=this.selectedSq;if(this.dragging=!1,this.dragPiece=null,this.dragMoved=!1,!i)return;const o=this.raycastBoard(t.clientX,t.clientY);if(o.sq){const a=this.legalForSelected.filter(l=>l.to===o.sq);if(a.length>0){n&&r&&n.root.position.copy(this.squareToWorld(r)),this.commitMatches(a);return}}n&&r&&n.root.position.copy(this.squareToWorld(r))}),window.addEventListener("pointercancel",()=>{if(!this.dragging)return;const t=this.dragPiece,n=this.selectedSq;this.dragging=!1,this.dragPiece=null,this.dragMoved=!1,t&&n&&t.root.position.copy(this.squareToWorld(n))})}raycastBoard(e,t){const n=this.renderer.domElement.getBoundingClientRect(),i=new Je((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1);this.raycaster.setFromCamera(i,this.camera);const r=new N;return this.raycaster.ray.intersectPlane(this.boardPlane,r)?{sq:this.worldToSquare(r),world:r}:{sq:null,world:null}}selectSquare(e){if(this.selectedSq){const n=this.getPieceAtSquare(this.selectedSq);n&&(n.isSelected=!1,this.refreshPieceMaterial(n))}this.selectedSq=e,this.legalForSelected=this.callbacks.getLegalMovesFrom(e);const t=this.getPieceAtSquare(e);t&&(t.isSelected=!0,this.refreshPieceMaterial(t)),this.rebuildHighlights()}commitMatches(e){this.clearSelection(),e.length>1&&e[0].isPromotion()?this.callbacks.onPromotionRequested(e):this.callbacks.onMoveSelected(e[0])}rebuildHighlights(){this.highlightsGroup.clear(),this.lastFromSq&&this.addOverlay(this.lastFromSq,15912e3,.28,.94),this.lastToSq&&this.addOverlay(this.lastToSq,15912e3,.42,.94),this.checkKingSq&&this.addOverlay(this.checkKingSq,15867438,.65,.96),this.selectedSq&&this.addOverlay(this.selectedSq,4248063,.5,.94);const e=new Set;for(const t of this.legalForSelected)e.has(t.to)||(e.add(t.to),t.isCapture()?this.addOverlay(t.to,16070733,.62,.86):this.addOverlay(t.to,4776191,.56,.34))}addOverlay(e,t,n,i){const r=this.squareToWorld(e),o=new xt(new ui(i,i),new mn({color:t,transparent:!0,opacity:n,side:jn}));o.rotation.x=-Math.PI*.5,o.position.set(r.x,.015,r.z),this.highlightsGroup.add(o)}startLoop(){const e=()=>{requestAnimationFrame(e);const t=performance.now(),n=(t-this.lastFrameMs)/1e3;this.lastFrameMs=t;const i=Math.min(n,.05);if(this.animTime+=i,this.screenFxPass.uniforms.uTime.value=this.animTime,this.scene.background instanceof Pe&&this.scene.background.lerp(this.targetBgColor,Math.min(1,i*4)),this.titleDemoOrbit){this.titleOrbitAngle+=i*.14,this.cameraLerpSpeed=3.2;const{w:h,h:u}=this.getViewportSize(),d=h/u,f=d<1.05?Math.max(1,5.2/(Math.tan($t.degToRad(18))*Math.max(d,.32)*11)):1;this.cameraTargetLook.set(0,.15,0),this.cameraTargetPos.set(Math.sin(this.titleOrbitAngle)*9.8*f,7.4*f,Math.cos(this.titleOrbitAngle)*9.8*f),this.cameraTargetRoll=0,this.cameraTargetFov=36}else if(this.heroOrbitTarget){this.heroOrbitAngle+=i*.44,this.cameraLerpSpeed=5.2;const h=this.getPortraitPullback(),u=2.65*h,d=1.08*Math.min(1.35,.85+h*.25);this.cameraTargetLook.set(this.heroOrbitTarget.x,this.heroOrbitTarget.y+.56,this.heroOrbitTarget.z),this.cameraTargetPos.set(this.heroOrbitTarget.x+Math.sin(this.heroOrbitAngle)*u,this.heroOrbitTarget.y+d,this.heroOrbitTarget.z+Math.cos(this.heroOrbitAngle)*u),this.cameraTargetRoll=$t.degToRad(3.5),this.cameraTargetFov=29}const r=Math.min(1,i*this.cameraLerpSpeed);this.camera.position.lerp(this.cameraTargetPos,r),this.currentLook.lerp(this.cameraTargetLook,r),this.currentRoll=$t.lerp(this.currentRoll,this.cameraTargetRoll,r),Math.abs(this.camera.fov-this.cameraTargetFov)>.05&&(this.camera.fov=$t.lerp(this.camera.fov,this.cameraTargetFov,r),this.camera.updateProjectionMatrix());const o=new N;if(this.shakeTime>0){this.shakeTime=Math.max(0,this.shakeTime-i);const h=this.shakeTime/this.shakeDur;o.set((Math.random()*2-1)*this.shakeIntensity*h,(Math.random()*2-1)*this.shakeIntensity*h,(Math.random()-.5)*this.shakeIntensity*h),this.shakeTime<=0&&(this.shakeIntensity=0)}const a=this.camera.position.clone();this.camera.position.add(o),this.camera.lookAt(this.currentLook.clone().addScaledVector(o,.3)),Math.abs(this.currentRoll)>.001&&this.camera.rotateZ(this.currentRoll);for(const h of this.pieceMap.values()){if(h.mat.uniforms.uTime.value=this.animTime,h.recoilOffset.lengthSq()>1e-4){h.recoilOffset.lerp(new N,Math.min(1,i*10));const p=this.squareToWorld(h.square);!h.isAnimating&&!this.dragging&&h.root.position.copy(p).add(h.recoilOffset)}if(h.isAnimating)continue;const u=h.form==="warrior",d=u?1.24:.96,f=u?Math.sin(this.animTime*2.6+h.id)*.015:0;let g=u?.58:.46,_=1+f*.5,m=1+f;h.isHovered&&(_=1.05,m=.96,g-=.02),h.isSelected&&(_=1.09,m=1.09,g+=.08),h.quad.scale.lerp(new N(_*d,m*d,1),Math.min(1,i*14)),h.quad.position.y=$t.lerp(h.quad.position.y,g,Math.min(1,i*14))}const l=this.screenFxPass.uniforms;this.bloomPass.enabled||l.uImpactFlash.value>.001||l.uChromatic.value>.001||l.uSpeedLines.value>.001||l.uVignette.value>.001||l.uBlackout.value>.001||l.uCrimsonWash.value>.001||l.uSepia.value>.001||l.uSunsetGlow.value>.001?(this.renderer.toneMapping=La,this.composer.render()):(this.renderer.toneMapping=Ri,this.renderer.render(this.scene,this.camera)),this.camera.position.copy(a)};requestAnimationFrame(e)}}const Wi={p:1,n:3,b:3,r:5,q:9,k:100},ao={p:"Pawn",n:"Knight",b:"Bishop",r:"Rook",q:"Queen",k:"King"},lo={p:"ポーン",n:"ナイト",b:"ビショップ",r:"ルーク",q:"クイーン",k:"キング"},sM={p:"Frontline Vanguard",n:"Shadow Shinobi",b:"Arcane Cantor",r:"Iron Bastion",q:"Calamity Monarch",k:"Burdened Sovereign"},rM={p:"不屈の前衛戦士",n:"影の忍・ナイト",b:"秘術の詠唱者",r:"鉄壁の巨兵",q:"災厄の女帝",k:"宿命の王"},_a=[{id:"giant_slayer",kanji:"下剋上",nameEn:"Giant Slayer Comeback",nameJp:"下剋上・限界突破",howEn:"Capture a stronger piece with a weaker piece (e.g., Pawn takes Queen/Rook/Bishop/Knight).",howJp:"格下の駒で格上の駒を取る（例：ポーンでクイーンやルークを討つ）。",loreEn:"Pushed to the brink of defeat, the underdog channels every ounce of willpower into a single fatal counter-strike.",loreJp:"敗北の瀬戸際で、弱者はすべての執念を一撃へと注ぎ込み、格上の強者を打ち砕く。"},{id:"castling",kanji:"大城壁",nameEn:"Castling: The Great Wall",nameJp:"キャスリング：大城壁",howEn:"Move your King two squares toward an unmoved Rook (O-O or O-O-O).",howJp:"キングを未移動のルーク側へ2マス動かす（O-O または O-O-O）。",loreEn:"An ancient stone fortress gate erupts between Sovereign and Fortress as they cross paths.",loreJp:"王と要塞が交差する瞬間、古の石造り城門が盤上に隆起し側面を封じる。"},{id:"en_passant",kanji:"特級捕獲",nameEn:"Google En Passant",nameJp:"アンパッサン一閃",howEn:"Capture an enemy Pawn immediately after it advances two squares past your Pawn.",howJp:"2マス前進して横をすり抜けた敵ポーンを、直後の手で斜めに捕獲する。",loreEn:"A lightning katana flash that cleaves the lingering shadow of the bypassed pawn.",loreJp:"すり抜けた敵の残影そのものを斬り裂く、電光石火の抜刀術。"},{id:"promotion",kanji:"覚醒昇格",nameEn:"Pawn Ascension",nameJp:"ポーン覚醒昇格",howEn:"March a Pawn all the way to the opposite back rank (Rank 8 or Rank 1).",howJp:"ポーンを相手陣の最奥ランク（8段目／1段目）まで到達させる。",loreEn:"Having crossed the entire battlefield, the foot soldier ascends in a pillar of golden lightning.",loreJp:"戦場のすべてを歩み切った前衛が、黄金の雷柱の中で新たな姿へと覚醒する。"},{id:"fork",kanji:"両取り",nameEn:"Lethal Fork Execution",nameJp:"両取り術式・フォーク",howEn:"Move a piece so it simultaneously attacks two or more high-value enemy pieces (or King + piece).",howJp:"1つの駒で敵の有力駒（または王と駒）を同時に2つ以上攻撃する。",loreEn:"Two throats locked by one trajectory—the opponent must choose which warrior to sacrifice.",loreJp:"一本の軌跡で二つの標的を同時に拘束し、相手に苦渋の選択を迫る。"},{id:"sovereign_duel",kanji:"頂上決戦",nameEn:"Equal Sovereign Duel",nameJp:"頂上決戦・同格激突",howEn:"Capture an enemy Queen with your Queen, or an enemy Rook with your Rook.",howJp:"クイーン同士、またはルーク同士の直接対決で敵を討つ。",loreEn:"Two opposing titans collide head-on in a high-contrast manga clash.",loreJp:"同格の二柱が正面から激突し、盤上の空気を引き裂く。"},{id:"queens_gambit",kanji:"女王の領域",nameEn:"Queen's Gambit Domain",nameJp:"クイーンズ・ギャンビット",howEn:"Play the opening sequence: 1. d4 d5 2. c4",howJp:"定跡手順を成立させる：1. d4 d5 2. c4",loreEn:"Offering the c-pawn as royal bait to seize absolute command of the central parliament.",loreJp:"cポーンを王家の誘餌として差し出し、中央の覇権を奪い取る古典の奥義。"},{id:"kings_gambit",kanji:"王の炎獄",nameEn:"King's Gambit Domain",nameJp:"キングズ・ギャンビット",howEn:"Play the opening sequence: 1. e4 e5 2. f4",howJp:"定跡手順を成立させる：1. e4 e5 2. f4",loreEn:"Igniting the f-file in a fearless romantic gambit—blood and fire from move two.",loreJp:"2手目にしてf筋へ炎を放つ、恐れ知らずの浪漫的ギャンビット。"},{id:"sicilian_open",kanji:"氷壁破砕",nameEn:"Sicilian Defense (Open)",nameJp:"シシリアン・ディフェンス",howEn:"Play the opening sequence: 1. e4 c5 2. Nf3 (any) 3. d4",howJp:"定跡手順を成立させる：1. e4 c5 2. Nf3 … 3. d4",loreEn:"Asymmetrical counter-warfare that shatters the c-file barrier into stormy chaos.",loreJp:"非対称の反撃戦術。c筋の壁を砕き、嵐のような乱戦へ引きずり込む。"},{id:"bongcloud",kanji:"ゴゴゴ",nameEn:"The Bongcloud (Menacing)",nameJp:"ボンクラウド（威圧）",howEn:"Play the legendary meme opening: 1. e4 e5 2. Ke2",howJp:"伝説の挑発定跡を打つ：1. e4 e5 2. Ke2",loreEn:"The King steps forward with zero fear and pure Ultra Instinct menace.",loreJp:"王自らが恐れなく前へ歩み出る、圧倒的威圧感の伝説的初手。"},{id:"fried_liver",kanji:"必殺照準",nameEn:"Fried Liver Attack",nameJp:"フライド・リバー・アタック",howEn:"Sacrifice the Knight on f7 (Nxf7) in the Two Knights opening!",howJp:"ナイトでf7へ突撃（Nxf7）を敢行する！",loreEn:"Target locked on f7. Dual blue-flame daggers tear open the enemy King's shelter.",loreJp:"f7へ完全照準。蒼炎の双剣が敵王の守りを根底から焼き切る。"},{id:"brilliant_move",kanji:"妙手 !!",nameEn:"Brilliant Move !!",nameJp:"妙手 !!",howEn:"Play an optimal sacrifice, Giant Slayer capture, or lethal fork evaluated as Brilliant (!!).",howJp:"犠牲・下剋上・両取りを含む最善級の一手（妙手 !!）を放つ。",loreEn:"A cyan celestial rune detonates beneath the piece as the engine evaluation shatters.",loreJp:"蒼穹のルーンがマスに刻まれ、形勢評価がガラスのように砕け散る。"},{id:"blunder",kanji:"大悪手 ??",nameEn:"Catastrophic Blunder ??",nameJp:"大悪手 ??",howEn:"Make a massive tactical mistake (??) that swings the board heavily against you.",howJp:"大きく形勢を損なう致命的な一手（大悪手 ??）を打ってしまう。",loreEn:"Crimson static tears across the screen as the Narrator announces a fatal opening.",loreJp:"深紅のノイズが走り、ナレーションが致命的な隙を告げる。"},{id:"checkmate",kanji:"詰み",nameEn:"Checkmate: The Final Curtain",nameJp:"詰み・終幕と砕けし王冠",howEn:"Trap the enemy King with zero legal escapes.",howJp:"敵キングの逃げ道をすべて封じ、チェックメイトを決める。",loreEn:"Crimson checkmate vectors lock every square as the defeated Sovereign offers a peaceful farewell.",loreJp:"真紅の死線が全退路を封鎖し、敗れた王は静かな別れを告げて光へと還る。"},{id:"vengeance_oath",kanji:"復讐誓約",nameEn:"Avenging a Fallen Comrade",nameJp:"亡き戦友の仇討ち",howEn:"Capture the enemy piece that slew an ally on the preceding turn or casualty square.",howJp:"直前の手で味方を討った敵駒、あるいは戦友が倒れたマスで敵を討つ。",loreEn:"Rain falls over the board as the survivor binds the fallen warrior’s crimson scarf and strikes in dual-aura fury.",loreJp:"盤上に雨が降り注ぎ、生き残った兵は戦友の紅きスカーフを腕に結んで二色の闘気を放つ。"},{id:"ultimate_art",kanji:"奥義覚醒",nameEn:"Sovereign Resonance Ultimate Art",nameJp:"王権共鳴・極限奥義",howEn:"Fill Sovereign Resonance to 100% or meet a class pinnacle trigger during a decisive capture.",howJp:"王権共鳴ゲージを最大まで高め、各兵種特有の決定的条件で捕獲を決める。",loreEn:"Time slows to 10% as the warrior unleashes a signature Limit-Break across the live 64-square battlefield.",loreJp:"時の流れが10%へ減速し、戦士は六十四マスの戦場で固有の極限奥義を解放する。"},{id:"duo_resonance",kanji:"連携共鳴",nameEn:"Duo Resonance Combo Art",nameJp:"二柱連携・共鳴奥義",howEn:"Strike with an aligned Queen/Bishop/Rook battery or counter-attack beside your newly Castled King/Rook.",howJp:"砲台連携（クイーン・ビショップ・ルーク）またはキャスリング直後の王・ルーク連携で反撃を決める。",loreEn:"Two allied warriors synchronize their Resonance into a devastating combined assault.",loreJp:"二人の戦士が共鳴を同調させ、盤面を貫く合体奥義を放つ。"}];function oM(s){const e=s.length;if(e===3){if(s[0]==="d4"&&s[1]==="d5"&&s[2]==="c4")return"queens_gambit";if(s[0]==="e4"&&s[1]==="e5"&&s[2]==="f4")return"kings_gambit";if(s[0]==="e4"&&s[1]==="e5"&&s[2]==="Ke2")return"bongcloud"}return e===5&&s[0]==="e4"&&s[1]==="c5"&&s[2]==="Nf3"&&s[4]==="d4"?"sicilian_open":e>=5&&s[e-1].startsWith("Nxf7")?"fried_liver":""}function wp(s){return _a.find(e=>e.id===s)}const Ln=["a","b","c","d","e","f","g","h"],aM=new Set(["d4","e4","d5","e5"]);class Ap{constructor(){D(this,"chess");D(this,"pieceIds",{});D(this,"pieceOriginFile",{});D(this,"movedPieceIds",new Set);D(this,"avengedPieceIds",new Set);D(this,"promotedPieceIds",new Set);D(this,"killerVictims",{});D(this,"capturedByWhite",[]);D(this,"capturedByBlack",[]);D(this,"sanHistory",[]);D(this,"tension",0);D(this,"resonance",{w:0,b:0});D(this,"lastCaptureSq",null);D(this,"lastCapturePly",-100);D(this,"plyCount",0);D(this,"kingCheckedCount",{w:0,b:0});D(this,"lastCastledPly",{w:-100,b:-100});D(this,"castledSide",{w:null,b:null});D(this,"lastMoveFrom",null);D(this,"lastMoveTo",null);D(this,"lastMoverPiece",null);D(this,"undoStack",[]);this.chess=new Uh,this.reset()}reset(){this.chess.reset(),this.pieceIds={},this.pieceOriginFile={},this.movedPieceIds.clear(),this.avengedPieceIds.clear(),this.promotedPieceIds.clear(),this.killerVictims={},this.capturedByWhite=[],this.capturedByBlack=[],this.sanHistory=[],this.tension=0,this.resonance={w:0,b:0},this.lastCaptureSq=null,this.lastCapturePly=-100,this.plyCount=0,this.kingCheckedCount={w:0,b:0},this.lastCastledPly={w:-100,b:-100},this.castledSide={w:null,b:null},this.lastMoveFrom=null,this.lastMoveTo=null,this.lastMoverPiece=null,this.undoStack=[];let e=1;const t=this.chess.board();for(let n=0;n<8;n++)for(let i=0;i<8;i++){const r=t[n][i];if(r){const o=e++;this.pieceIds[r.square]=o,this.pieceOriginFile[o]=r.square[0]}}}getFen(){return this.chess.fen()}getTurn(){return this.chess.turn()}getTension(){return this.tension}getResonance(e){return e?this.resonance[e]:Math.max(this.resonance.w,this.resonance.b)}getSanHistory(){return[...this.sanHistory]}computePieceTier(e,t,n,i){var c;const r=((c=this.killerVictims[e])==null?void 0:c.length)??0,o=this.isDesperate(n),a=this.resonance[n],l=Number(i[1]);if(t==="p")return(n==="w"?l>=5:l<=4)||r>=1||this.avengedPieceIds.has(e)?"awakened":"base";if(t==="q"){const h=this.getMaterialScore(n);return this.promotedPieceIds.has(e)||h<=9&&o?"ascended":r>=1||o||a>=80?"awakened":"base"}if(t==="k"){const h=this.getMaterialScore(n);return a>=95&&o?"ascended":o||this.kingCheckedCount[n]>=2||h<=12?"awakened":"base"}return r>=1||o||a>=75?"awakened":"base"}getVisualPieces(){var n;const e=[],t=this.chess.board();for(let i=0;i<8;i++)for(let r=0;r<8;r++){const o=t[i][r];if(o){const a=this.pieceIds[o.square]??-1,l=o.type,c=o.color;e.push({id:a,type:l,color:c,square:o.square,originFile:this.pieceOriginFile[a]??o.square[0],tier:this.computePieceTier(a,l,c,o.square),hasComradeScarf:this.avengedPieceIds.has(a),killCount:((n=this.killerVictims[a])==null?void 0:n.length)??0})}}return e}getPieceAt(e){var o;const t=this.chess.get(e);if(!t)return null;const n=this.pieceIds[e]??-1,i=t.type,r=t.color;return{id:n,type:i,color:r,square:e,originFile:this.pieceOriginFile[n]??e[0],tier:this.computePieceTier(n,i,r,e),hasComradeScarf:this.avengedPieceIds.has(n),killCount:((o=this.killerVictims[n])==null?void 0:o.length)??0}}getLegalMovesFrom(e){return this.chess.moves({square:e,verbose:!0})}getMaterialScore(e){let t=0;const n=this.chess.board();for(let i=0;i<8;i++)for(let r=0;r<8;r++){const o=n[i][r];o&&o.color===e&&o.type!=="k"&&(t+=Wi[o.type]??0)}return t}getMaterialDiff(){return this.getMaterialScore("w")-this.getMaterialScore("b")}isDesperate(e){const t=this.getMaterialScore(e);return this.getMaterialScore(e==="w"?"b":"w")-t>=5}findKingSquare(e){const t=this.chess.board();for(let n=0;n<8;n++)for(let i=0;i<8;i++){const r=t[n][i];if(r&&r.color===e&&r.type==="k")return r.square}return null}canUndo(){return this.undoStack.length>0}saveSnapshot(){const e={};for(const[t,n]of Object.entries(this.killerVictims))e[Number(t)]=[...n];this.undoStack.push({fen:this.chess.fen(),pieceIds:{...this.pieceIds},pieceOriginFile:{...this.pieceOriginFile},movedPieceIds:[...this.movedPieceIds],avengedPieceIds:[...this.avengedPieceIds],promotedPieceIds:[...this.promotedPieceIds],killerVictims:e,capturedByWhite:[...this.capturedByWhite],capturedByBlack:[...this.capturedByBlack],sanHistory:[...this.sanHistory],tension:this.tension,resonance:{...this.resonance},lastCaptureSq:this.lastCaptureSq,lastCapturePly:this.lastCapturePly,plyCount:this.plyCount,kingCheckedCount:{...this.kingCheckedCount},lastCastledPly:{...this.lastCastledPly},castledSide:{...this.castledSide},lastMoveFrom:this.lastMoveFrom,lastMoveTo:this.lastMoveTo,lastMoverPiece:this.lastMoverPiece}),this.undoStack.length>24&&this.undoStack.shift()}undo(){const e=this.undoStack.pop();return e?(this.chess.load(e.fen),this.pieceIds={...e.pieceIds},this.pieceOriginFile={...e.pieceOriginFile},this.movedPieceIds=new Set(e.movedPieceIds),this.avengedPieceIds=new Set(e.avengedPieceIds),this.promotedPieceIds=new Set(e.promotedPieceIds),this.killerVictims=e.killerVictims,this.capturedByWhite=e.capturedByWhite,this.capturedByBlack=e.capturedByBlack,this.sanHistory=e.sanHistory,this.tension=e.tension,this.resonance={...e.resonance},this.lastCaptureSq=e.lastCaptureSq,this.lastCapturePly=e.lastCapturePly,this.plyCount=e.plyCount,this.kingCheckedCount={...e.kingCheckedCount},this.lastCastledPly={...e.lastCastledPly},this.castledSide={...e.castledSide},this.lastMoveFrom=e.lastMoveFrom,this.lastMoveTo=e.lastMoveTo,this.lastMoverPiece=e.lastMoverPiece,!0):!1}applyMove(e,t,n){var Xe,ft;const i=this.chess.turn(),r=i==="w"?"b":"w",o=this.chess.inCheck(),a=this.plyCount<=1,l=this.lastCaptureSq,c=this.lastCapturePly,h=this.lastMoveFrom,u=this.lastMoveTo,d=this.pieceIds[e]??-1,f=d>=0&&!this.movedPieceIds.has(d),g=this.chess.get(t),_=this.pieceIds[t]??-1,m=g&&_>=0?this.computePieceTier(_,g.type,r,t):"base",p=this.findKingSquare(r);let S;try{S=this.chess.move({from:e,to:t,promotion:n})}catch{return null}d>=0&&this.movedPieceIds.add(d);const M=S.isEnPassant();let y=null,E=-1,C=null,A=m;M?(y=`${t[0]}${e[1]}`,E=this.pieceIds[y]??-1,C="p",E>=0&&(A=this.computePieceTier(E,"p",r,y)),delete this.pieceIds[y]):S.isCapture()&&(E=this.pieceIds[t]??-1,C=S.captured??(g==null?void 0:g.type)??null);const R=C==="p"&&p!==null&&this.chebyshevDist(t,p)<=1;delete this.pieceIds[e],this.pieceIds[t]=d;const v=S.isKingsideCastle(),b=S.isQueensideCastle();if(v){const I=e[1],he=`h${I}`,K=`f${I}`;this.pieceIds[K]=this.pieceIds[he],delete this.pieceIds[he],this.pieceIds[K]>=0&&this.movedPieceIds.add(this.pieceIds[K])}else if(b){const I=e[1],he=`a${I}`,K=`d${I}`;this.pieceIds[K]=this.pieceIds[he],delete this.pieceIds[he],this.pieceIds[K]>=0&&this.movedPieceIds.add(this.pieceIds[K])}this.plyCount+=1,this.sanHistory.push(S.san),(v||b)&&(this.lastCastledPly[i]=this.plyCount,this.castledSide[i]=v?"k":"q"),S.isPromotion()&&d>=0&&this.promotedPieceIds.add(d);const P=S.isCapture();let B=null,O=null;if(P&&C){if(i==="w"?this.capturedByWhite.push(C):this.capturedByBlack.push(C),E>=0&&((Xe=this.killerVictims[E])!=null&&Xe.length)){const I=this.killerVictims[E];B=I[I.length-1],O=t,delete this.killerVictims[E]}this.killerVictims[d]||(this.killerVictims[d]=[]),this.killerVictims[d].push(C),this.lastCaptureSq=t,this.lastCapturePly=this.plyCount}const H=P&&l===t&&this.plyCount-c<=2;if((B!==null||H)&&d>=0&&(this.avengedPieceIds.add(d),!B&&H)){const I=i==="w"?this.capturedByBlack:this.capturedByWhite;I.length>0&&(B=I[I.length-1],O=t)}const ee=i==="w"?[...this.capturedByBlack]:[...this.capturedByWhite],$=ee.length,J=S.piece,X=P&&C!==null&&Wi[J]<Wi[C],ue=P&&C===J&&(J==="q"||J==="r"),fe=this.chess.isAttacked(t,i),Me=this.chess.isAttacked(t,r),Be=fe&&Me&&!P,it=J==="r"&&Me&&!fe,Q=J==="q"&&Me&&!fe,re=J==="b"?this.detectBishopPin(t,i):!1,we=this.detectForkTargets(t,J,i),de=we.length>=2,De=this.chess.inCheck();De&&(this.kingCheckedCount[r]+=1);const ze=this.chess.isCheckmate();let Ue=!1,gt="";this.chess.isStalemate()?(Ue=!0,gt="stalemate"):this.chess.isThreefoldRepetition()?(Ue=!0,gt="repetition"):this.chess.isInsufficientMaterial()?(Ue=!0,gt="insufficient"):this.chess.isDraw()&&(Ue=!0,gt="50move");const _t=De?this.findKingSquare(r):null,st=ze&&_t?this.collectCheckmateVectorSquares(i,_t):[],k=this.isDesperate(i),Kt=this.isDesperate(r),Ze=this.chebyshevDist(e,t),rt=J==="p"&&Math.abs(Number(t[1])-Number(e[1]))===2?2:1,ke=J==="p"?this.pieceOriginFile[d]??e[0]:null;let dt="";this.plyCount===2&&h&&u&&(u==="e4"&&t==="e5"&&J==="p"?dt="classical_e":u==="d4"&&t==="d5"&&J==="p"?dt="stalwart_d":u==="e4"&&t==="c5"&&J==="p"&&(dt="sicilian_c"));let Te=2;aM.has(t)&&(Te+=5),P&&(Te+=10),X&&(Te+=15),De&&(Te+=15),S.isPromotion()&&(Te+=20),ze&&(Te=100),this.tension=Math.min(100,this.tension+Te);let w=10;const x=Number(t[1]);J==="p"&&(i==="w"&&x>=5||i==="b"&&x<=4)&&(w+=6),P&&(w+=18),X&&(w+=22),(B!==null||H)&&(w+=28),(it||Q)&&(w+=24),o&&(w+=18),(de||re)&&(w+=18),De&&(w+=18),(v||b)&&(w+=16),S.isPromotion()&&(w+=25),ze&&(w=100);const V=this.resonance[i];this.resonance[i]=Math.min(100,V+w);const te=S.promotion??J,ie=this.computePieceTier(d,te,i,t);let Z="",Ae=-1,pe=null;const _e=this.resonance[i]>=100,lt=ze||J==="p"&&(C==="q"||C==="r")||P&&B!==null;if(P||ze){const I=this.findBastionCounterPartner(t,J,i),he=this.findBatteryPartner(e,t,J,i);if(P&&I&&(_e||this.resonance[i]>=65))Z="combo_bastion_counter",Ae=I.id,pe=I.square;else if(P&&he&&this.resonance[i]>=80)Z="combo_twin_vector",Ae=he.id,pe=he.square;else if(_e||lt||J==="n"&&de||J==="b"&&Ze>=5&&P||J==="r"&&Ze>=5&&P)switch(J){case"p":(ze||C==="q"||C==="r"||B!==null||_e)&&(Z="pawn_willbreaker");break;case"n":(ze||de||_e)&&(Z="knight_phantom_eclipse");break;case"b":(ze||P&&Ze>=5||re||_e)&&(Z="bishop_astral_cannon");break;case"r":(ze||P&&Ze>=5||_e)&&(Z="rook_molten_impact");break;case"q":(ze||ue||de||_e)&&(Z="queen_void_cataclysm");break;case"k":(ze||P&&(ie!=="base"||this.resonance[i]>=80))&&(Z="king_emperors_judgement");break}}Z&&!ze&&(this.resonance[i]=0);const ae=oM(this.sanHistory),Se=this.evaluateMoveQuality({ptype:J,capturedType:C,isUnderdogCapture:X,isFork:de,isRookSacrifice:it,isQueenBait:Q,givesCheck:De,isCheckmate:ze,isPromotion:S.isPromotion(),attackedByEnemy:Me,defendedByAlly:fe}),Ne=((ft=this.killerVictims[d])==null?void 0:ft.length)??0,Ve=i==="w"?this.capturedByBlack.includes("q"):this.capturedByWhite.includes("q"),xe=i==="w"?this.capturedByWhite.includes("q"):this.capturedByBlack.includes("q"),ot=C?`${J}_vs_${C}`:"";return this.lastMoveFrom=e,this.lastMoveTo=t,this.lastMoverPiece=J,{move:S,san:S.san,moverId:d,capturedId:E,capturedType:C,fromSq:e,toSq:t,enPassantCapturedSq:y,isCastlingKingside:v,isCastlingQueenside:b,isEnPassant:M,isPromotion:S.isPromotion(),isCapture:P,isUnderdogCapture:X,isSovereignDuel:ue,isRevengeCapture:H,avengedAllyType:B,avengedAllySquare:O,fallenAlliesCount:$,fallenAlliesList:ee,isFork:de,forkedSquares:we,isBishopPin:re,isRookSacrifice:it,isQueenBait:Q,isEvadingCheck:o,isOpeningFirstMove:a,isFirstDeployment:f,pawnStepCount:rt,pawnOriginFile:ke,counterBanterId:dt,travelDistance:Ze,isProtectedMove:Be,givesCheck:De,isCheckmate:ze,isDraw:Ue,drawReason:gt,checkingKingSq:_t,checkmateVectorSquares:st,moverDesperate:k,defenderDesperate:Kt,tensionDelta:Te,newTension:this.tension,resonanceW:this.resonance.w,resonanceB:this.resonance.b,resonanceDelta:w,ultimateArtId:Z,duoPartnerId:Ae,duoPartnerSq:pe,moverTierAfter:ie,defenderTier:A,isKingProtectingPawnDeath:R,gambitId:ae,moveQuality:Se,materialDiff:this.getMaterialDiff(),variantIndex:this.plyCount%2,moverKillCount:Ne,allyQueenFallen:Ve,enemyQueenFallen:xe,kingCheckedCount:this.kingCheckedCount[i],rivalryKey:ot}}chebyshevDist(e,t){const n=Ln.indexOf(e[0]),i=Number(e[1])-1,r=Ln.indexOf(t[0]),o=Number(t[1])-1;return Math.max(Math.abs(r-n),Math.abs(o-i))}findBatteryPartner(e,t,n,i){if(n!=="q"&&n!=="b"&&n!=="r")return null;const r=Ln.indexOf(e[0]),o=Number(e[1])-1,a=Ln.indexOf(t[0]),l=Number(t[1])-1,c=Math.sign(a-r),h=Math.sign(l-o);if(c===0&&h===0)return null;const u=Math.abs(c)===1&&Math.abs(h)===1;let d=a-c,f=l-h;for(;d>=0&&d<8&&f>=0&&f<8;){const g=`${Ln[d]}${f+1}`;if(g!==t){const _=this.chess.get(g);if(_){if(_.color!==i)return null;const m=u&&(_.type==="q"||_.type==="b"),p=!u&&(_.type==="q"||_.type==="r");return m||p?{id:this.pieceIds[g]??-1,square:g}:null}}d-=c,f-=h}return null}findBastionCounterPartner(e,t,n){if(this.plyCount-this.lastCastledPly[n]>4||t!=="k"&&t!=="r")return null;const i=this.castledSide[n];if(!i)return null;const o=`${i==="k"?"g":"c"}${n==="w"?"1":"8"}`;if(this.chebyshevDist(e,o)>2)return null;const a=t==="k"?"r":"k",l=this.chess.board();for(let c=0;c<8;c++)for(let h=0;h<8;h++){const u=l[c][h];if(u&&u.color===n&&u.type===a&&this.chebyshevDist(u.square,e)<=2)return{id:this.pieceIds[u.square]??-1,square:u.square}}return null}collectCheckmateVectorSquares(e,t){const n=Ln.indexOf(t[0]),i=Number(t[1])-1,r=new Set([t]);for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++){const h=n+l,u=i+c;h>=0&&h<8&&u>=0&&u<8&&r.add(`${Ln[h]}${u+1}`)}const o=[],a=this.chess.board();for(let l=0;l<8;l++)for(let c=0;c<8;c++){const h=a[l][c];if(!h||h.color!==e)continue;this.squaresAttackedFrom(h.square,h.type,e).some(d=>r.has(d))&&o.push(h.square)}return o}evaluateMoveQuality(e){if(e.isCheckmate)return"brilliant";const t=Wi[e.ptype],n=e.capturedType?Wi[e.capturedType]:0;return e.isPromotion||e.isUnderdogCapture||e.isFork&&(!e.attackedByEnemy||e.defendedByAlly||n>=3)||(e.isRookSacrifice||e.isQueenBait)&&e.givesCheck?"brilliant":t>=3&&e.attackedByEnemy&&!e.defendedByAlly&&t-n>=2||t>=5&&e.attackedByEnemy&&n<3?"blunder":n>=3&&(!e.attackedByEnemy||e.defendedByAlly||n>=t)||e.givesCheck&&(!e.attackedByEnemy||e.defendedByAlly)?"excellent":""}detectBishopPin(e,t){const n=t==="w"?"b":"w",i=this.findKingSquare(n);if(!i)return!1;const r=Ln.indexOf(e[0]),o=Number(e[1])-1,a=Ln.indexOf(i[0]),l=Number(i[1])-1,c=a-r,h=l-o;if(Math.abs(c)!==Math.abs(h)||c===0)return!1;const u=c>0?1:-1,d=h>0?1:-1;let f=r+u,g=o+d,_=0,m=0;for(;f!==a||g!==l;){const p=`${Ln[f]}${g+1}`,S=this.chess.get(p);S&&(S.color===n?_++:m++),f+=u,g+=d}return _===1&&m===0}detectForkTargets(e,t,n){const i=n==="w"?"b":"w",r=Wi[t],o=this.squaresAttackedFrom(e,t,n),a=[];for(const l of o){const c=this.chess.get(l);if(c&&c.color===i){const h=Wi[c.type];(c.type==="k"||h>=3||h>r)&&a.push(l)}}return a}squaresAttackedFrom(e,t,n){const i=Ln.indexOf(e[0]),r=Number(e[1])-1,o=[],a=(c,h)=>{c>=0&&c<8&&h>=0&&h<8&&o.push(`${Ln[c]}${h+1}`)};if(t==="p"){const c=n==="w"?1:-1;return a(i-1,r+c),a(i+1,r+c),o}if(t==="n"){const c=[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]];for(const[h,u]of c)a(i+h,r+u);return o}if(t==="k"){for(let c=-1;c<=1;c++)for(let h=-1;h<=1;h++)(c!==0||h!==0)&&a(i+c,r+h);return o}const l=[];(t==="b"||t==="q")&&l.push([1,1],[1,-1],[-1,1],[-1,-1]),(t==="r"||t==="q")&&l.push([1,0],[-1,0],[0,1],[0,-1]);for(const[c,h]of l){let u=i+c,d=r+h;for(;u>=0&&u<8&&d>=0&&d<8;){const f=`${Ln[u]}${d+1}`;if(o.push(f),this.chess.get(f))break;u+=c,d+=h}}return o}}const th=new Map;function Rp(){th.clear()}function mt(s,e){if(e.length<=1)return e[0];let t=th.get(s)??[];const n=[];for(let o=0;o<e.length;o++)t.includes(o)||n.push(o);const i=n.length>0?n:e.map((o,a)=>a),r=i[Math.floor(Math.random()*i.length)];return t=[...t,r],t.length>=e.length&&(t=[r]),th.set(s,t),e[r]}function Ct(s,e,t,n,i){return{nameEn:ao[s],nameJp:lo[s],titleEn:n??sM[s],titleJp:i??rM[s],en:e,jp:t}}function kd(s,e){const t=e?e.toSq.toUpperCase():"";switch(s){case"brilliant":return{kanji:"妙手 !!",voiceClip:"narrator_brilliant",en:`BRILLIANT !! A fearless tactical stroke on ${t} shattered the evaluation.`,jp:`妙手！！${t}への恐れなき一手が、盤面の評価を根底から覆した。`};case"excellent":return{kanji:"好手 !",voiceClip:"narrator_excellent",en:`EXCELLENT ! Razor-sharp precision on ${t}—momentum just flipped.`,jp:`好手！${t}への鋭利な一撃——流れは完全に傾いた。`};case"blunder":return{kanji:"大悪手 ??",voiceClip:"narrator_blunder",en:`BLUNDER ?? A fatal lapse on ${t}—the door to ruin swung wide open.`,jp:`大悪手？？${t}での致命的な隙——破滅への扉が開かれた。`};case"checkmate":return{kanji:"詰み",voiceClip:"narrator_checkmate",en:"Checkmate. Every escape vector has been erased from reality.",jp:"詰み。すべての退路が現実から抹消された。"};default:return{kanji:"一閃",voiceClip:"narrator_gong",en:`Decisive strike on ${t}.`,jp:`${t}へ決定的打撃。`}}}function lM(s,e,t){const n=`${s}_vs_${e}`,i={p_vs_p:[{def:["You've got people waiting back home too, don't you?!","お前にも、故郷で待ってる奴がいるんだろう！？"],atk:["That's why I can't die here! Forgive me!","だからこそ、ここでは死ねないんだ！許せ！"]},{def:["Neither of us chose this war—yet only one leaves this square.","望んだ戦じゃなくとも、このマスを生き残るのは一人だけだ。"],atk:["Then give me everything you have, brother. I will carry on.","なら全力で来い、戦友。お前の分も背負って進む。"]},{def:["My boots are planted in this stone! Step no further!","この石畳から一歩も引かん！退け！"],atk:["I didn't march this far to stop before a mirror image!","自分の写し鏡ごときに止められるほど、俺の歩みは軽くない！"]}],p_vs_n:[{def:["You can't strike what you can't track, foot-soldier.","捉えられぬ影は斬れないぜ、歩兵さんよ。"],atk:["I don't need to track you—I only need you to land in front of me!","追う必要などない——俺の刃の前に降りてくればそれで終わりだ！"]},{def:["A vanguard swinging iron at mist? How desperate are you?","霧に鉄を振るうつもりか？随分と必死だな。"],atk:["Desperate enough to cut right through your shadow!","その霧ごと叩き斬るくらいには、覚悟が決まってるさ！"]},{def:["I leapt past your entire front line just to watch you panic.","前線を飛び越えてきたんだ、少しは驚いたらどうだ？"],atk:["You forgot the pawn right beside you! Don't blink!","真横にいた俺を見落としたな！瞬きするなよ！"]}],p_vs_b:[{def:["Insolent insect! You burn before the altar of fate!","不遜な虫けらめ！運命の祭壇の前で焼き尽くされよ！"],atk:["My King doesn't believe in fate—and neither do I!","俺の王は運命など信じない——俺もだ！！"]},{def:["I foresaw a hundred lines from this diagonal—none spare you.","この斜線から百の手を読んだ——お前の生還など存在せぬ。"],atk:["Then your prophecies missed the blade in your blind spot!","ならその予言は、死角の刃を見落としたようだな！"]},{def:["Keep your eyes down, soldier. Starlight was not meant for mud.","目を伏せろ、兵卒。泥に星光は眩しすぎる。"],atk:["Starlight shatters just fine when cold steel hits it!","星光だろうが、鉄で叩き割ればただのガラスだ！"]}],p_vs_r:[{def:["Insignificant! None breach the fortress!","無力なり！何人もこの要塞を破れぬ！"],atk:["Every wall has a foundation... and yours is cracked!","どんな城壁にも土台はある……そしてお前のはもう罅割れてる！"]},{def:["A short blade against a bastion of iron? Know your limits.","短剣で鉄の城塞に挑むか？身の程を知れ。"],atk:["Even a mountain collapses when a crack reaches the core!","巨岩だって、亀裂が炉心に届けば内側から崩れるんだ！"]},{def:["Stand clear or be ground to dust beneath my treads.","退かぬなら、履帯の下で塵に還るまでだ。"],atk:["Too slow! I'm already behind your shield!","遅すぎる！もう盾の後ろへ回り込んだぞ！"]}],p_vs_q:[{def:["Kneel, worm. Know your place on the board.","跪きなさい、虫けら。盤上での己の分を知ることね。"],atk:["I know my place... I'm the one who takes your crown!","俺の居場所は分かってる……お前の王冠を奪い取る男だ！！"]},{def:["A foot-soldier dares raise steel toward the Sovereign Empress?","一介の歩兵が、女帝に向けて刃を構えるつもり？"],atk:["You stepped onto an unguarded square—and that costs you everything!","護りのないマスに踏み込んだな——その慢心が命取りだ！"]},{def:["Do you have any idea how many pawns have crumbled beneath my shadow?","私の影の下で、どれだけのポーンが砕け散ったか知っているの？"],atk:["Every single one of them is swinging this blade with me!","その全員の想いが、今この一振りに宿っているんだ！！"]}],p_vs_k:[{def:["Even at the end, a pawn raises steel at the throne?","この期に及んで、歩兵が玉座へ刃を向けるか？"],atk:["For every soldier who died getting me here—fall, Sovereign!","ここまで導いてくれた全軍の代わりに——堕ちろ、王よ！"]}],n_vs_p:[{def:["Hold the line! Watch the shadows above!","戦線を保て！頭上の影を警戒しろ！"],atk:["Too late. By the time you looked up, the strike already landed.","遅い。見上げた瞬間には、もう斬り終えている。"]},{def:["I will not abandon this file without a fight!","一太刀も交えずこの列を明け渡すものか！"],atk:["Respectable grit—but a straight sword cannot parry an L-arc.","見上げた根性だ——だが真っ直ぐな剣では鉤の軌道は防げん。"]},{def:["Step into range and take this blade with you!","間合いに入ってみろ、道連れにしてやる！"],atk:["There is no straight line between us to catch.","お前の刃が届く直線など、最初から存在しない。"]}],n_vs_n:[{def:["Another shadow? Let us see whose blade cuts faster in the dark.","同業者か。闇の中でどちらの刃が速いか試そうぜ。"],atk:["You jumped one tempo too slow. This square is mine.","お前の跳躍は半拍遅い。このマスは貰うぞ。"]},{def:["Two phantoms crossing paths—only one shadow remains.","二人の影が交差する——残るのはどちらか一つだけだ。"],atk:["Watch your blind spot. Even shinobi forget to look behind.","死角に気をつけろ。忍とて背後は見落とす。"]},{def:["You traced my leap? Impressive... for a corpse.","俺の跳躍を読んだか？見事だ……死人にしてはな。"],atk:["Save the praise for the next board. Sleep.","賛辞は次の盤面で聞くよ。眠れ。"]}],n_vs_b:[{def:["Every shadow must yield before absolute illumination!","絶対の光輝の前では、あらゆる影も屈服する！"],atk:["Light only makes shadows deeper, holy man.","光が強いほど、影はもっと濃くなるんだぜ、聖職者さん。"]},{def:["Stay on your crooked angles—my prisms control the whole board.","歪んだ軌道で足掻くがいい——盤面は我が鏡が支配している。"],atk:["You stare down infinite diagonals and miss the knife right next to you.","無限の斜線ばかり見て、すぐ隣の刃に気づかないんだな。"]},{def:["Darkness cannot survive inside a sanctuary of starlight.","星光の聖域で、闇など生き残れるはずがない。"],atk:["Then why didn't your stars warn you I was right behind you?","じゃあ何故、星はお前の真後ろにいる俺を教えなかった？"]}],n_vs_r:[{def:["Stealth is useless against a fortress. Face the anvil!","城塞の前で隠密など無意味。鉄床を受けよ！"],atk:["All that armor only slows down your turn radius, big guy.","その重装甲じゃ、振り向く間に三回は斬れるぜ。"]},{def:["A knife cannot dent three inches of siege plate!","短剣風情で分厚い攻城装甲は傷一つつかん！"],atk:["Who hits the plate? I'm aiming straight for the joints.","誰が正面を叩くかよ。狙いは装甲の継ぎ目だ。"]},{def:["Come out of the mist and fight like a soldier!","霧から出て、正々堂々と勝負しろ！"],atk:["Honor is for pieces that move in straight lines.","正々堂々なんて、直線しか走れん奴の言葉だろ。"]}],n_vs_q:[{def:["A common assassin playing at regicide? How amusing.","暗殺者ごときが王妃に刃を向けるとは、滑稽ね。"],atk:["You're so used to ruling the board, you stopped watching the shadows!","盤上を支配することに慣れて、影への警戒を忘れましたね！"]},{def:["You dare approach my throne without an escort?","護衛も連れずに私の玉座へ踏み込むつもり？"],atk:["One clean angle is all it takes to bring down an Empress.","女帝を討つには、死角からの一太刀だけで十分です。"]},{def:["No trickery can pierce my gravity barrier.","小細工など、私の重力結界には届かないわ。"],atk:["Then try blocking a strike from inside your own shadow!","ならば、ご自身の影から突き上がる刃を防いでみてください！"]}],b_vs_p:[{def:["I will shield this rank even if your light burns me to ash!","光に焼かれようと、この列だけは死守する！"],atk:["A noble vow—yet futile against an unobstructed diagonal.","尊い誓いだ。だが開かれた斜線の前には無力。"]},{def:["Come down from your perch and face steel with steel!","遠くから撃つな、降りてきて剣で語れ！"],atk:["War is won through geometry, not brute pride.","戦を制するのは蛮勇ではない、理と射線だ。"]},{def:["My King will avenge every pawn lost on this file!","この列で散った兵の分は、陛下が必ず討つ！"],atk:["Then let your King gaze upon the heavens I command.","ならば我が司る天の理を、その王に見届けてもらおう。"]}],b_vs_n:[{def:["Too slow to track a phantom, Cantor!","詠唱者、影を捉えるには遅すぎるぜ！"],atk:["Your shadow finally landed upon a cursed square.","だがお前の影も、遂にこの射線上に降り立ったな。"]},{def:["My daggers will shatter that crystal staff before you chant!","詠唱が終わる前に、その杖を叩き折ってやる！"],atk:["The chant was already finished three turns ago.","詠唱なら、三手前にすでに完了している。"]},{def:["Let’s see your straight beams bend around an L-step!","真っ直ぐな光線で鉤跳びを止められるかな！"],atk:["You leaped straight into the convergence point.","お前自らが収束点へ跳び込んできたのだ。"]}],b_vs_b:[{def:["Opposite colors, equal conviction—only one creed endures.","異なる色の斜線、等しき信念——残る理は一つ。"],atk:["Let our refractions collide. Truth belongs to the victor.","交錯せよ、双つの光。勝利こそが真理だ。"]},{def:["You read the stars, yet failed to see this alignment.","星を読みながら、この交差線は見誤ったな。"],atk:["Or perhaps I chose to fall so another line might open.","あるいは、別の斜線を開くために散るを選んだまで。"]}],b_vs_r:[{def:["Hold the line! No sorcery pierces this iron!","戦線を保て！いかなる魔術もこの鋼鉄を貫けぬ！"],atk:["Even mountains erode before the heavens.","天の裁きの前では、山岳とて風化する。"]},{def:["Raise the shield! Let the light bounce off cold steel!","盾を構えろ！光ごとき鉄板で弾き返す！"],atk:["Concentrated starlight does not bounce—it bores straight through.","収束した星光は弾かれぬ。ただ貫き穿つのみ。"]},{def:["Fortress walls were built to outlast priests and scholars!","城壁とは、魔術師どもより長く生き残るために築かれたのだ！"],atk:["And yet every wall crumbles when the prism locks onto its heart.","されどプリズムが炉心を捉えた瞬間、鉄壁は砂となる。"]}],b_vs_q:[{def:["You mapped the stars... but I rule the void between them.","星々を測ったつもりでしょうが……私はその間の虚無を統べるのよ。"],atk:["I have mapped the stars—your reign ends here!","星辰の配置は読み切った——貴方の覇道はここで終わる！"]},{def:["A bishop striking the Empress? Have you lost your faith?","聖職者が女帝に牙を剥くの？信仰を捨てたのかしら。"],atk:["My faith demands I purge every calamity from this board.","盤上の災厄を祓うことこそ、我が揺るがぬ信仰だ。"]},{def:["Your diagonal leads straight into oblivion.","その斜線の先にあるのは、ただの虚無よ。"],atk:["Then watch the light pierce even your oblivion!","ならばその虚無すら穿つ一筋の星光を見届けよ！"]}],r_vs_p:[{def:["I won’t yield this square—even to a juggernaut!","相手が巨兵だろうと、このマスは譲らん！"],atk:["Brave, little soldier. Your King will remember your stand.","勇敢な兵よ。お前の王はその忠義を忘れまい。"]},{def:["One clean thrust is all I need to stop your march!","一突きでその進撃を止めてみせる！"],atk:["Steel bends before a hundred tons of momentum.","百トンの勢いの前では、いかなる剣も折れるのみ。"]},{def:["Come! Crush me if it buys my King another tempo!","来い！それで陛下に一手稼げるなら踏み潰すがいい！"],atk:["So be it. Out of the path!","ならば望み通り——道を開けろ！"]}],r_vs_n:[{def:["Wait—how did a fortress lock onto my landing square?!","待て——着地地点を要塞に読まれただと！？"],atk:["Run all you like across the shadows. Every file ends under my boot.","影を飛び回るがいい。すべての列は我が鉄靴の下に終わる。"]},{def:["Too heavy to catch me! Watch—","重すぎて俺は捕まらんよ！見ろ——"],atk:["Stop talking and face the shield wall.","減らず口を叩く前に、この鉄壁を受け止めろ。"]}],r_vs_b:[{def:["Your iron hull cannot outrun a beam of light!","鋼鉄の巨体で光条から逃げられると思うな！"],atk:["I do not run from light. I smash straight through the caster!","光から逃げはせぬ。術者ごと踏み砕くだけだ！"]},{def:["Stand back! The diagonal belongs to the sanctuary!","下がれ！この斜線は聖域の領域だ！"],atk:["Not anymore. The wall just rolled over your sanctuary.","もう終わりだ。要塞が聖域を押し潰したぞ。"]}],r_vs_r:[{def:["UNMOVABLE OBJECT!","不動の巨壁！！"],atk:["CLEAR THE TRACKS!","進路を空けろォ！！"]},{def:["Two iron bastions on one file—let us see whose hull breaks!","一列に二基の要塞——どちらの装甲が先に砕けるか！"],atk:["Full furnace pressure! Not one inch of retreat!","炉心全開！一寸たりとも退かぬ！"]},{def:["Shield to shield, steel to steel—stand your ground!","盾と盾、鋼鉄と鋼鉄——一歩も引くな！"],atk:["May the heavier iron stand when the dust clears!","煙が晴れた時、立っているのは俺の要塞だ！"]}],r_vs_q:[{def:["A magnificent wall. Now crumble.","見事な城壁ね。さあ、崩れ落ちなさい。"],atk:["You will not pass this square while my furnace burns!","この炉心が燃え尽きるまで、一マスたりとも通さん！"]},{def:["You dare bring siege iron against the sovereign Empress?","女帝を相手に鉄塊で押し切るつもり？"],atk:["My King ordered this line broken—and I obey only him!","陛下がこの戦線を砕けと命じた——それだけで十分だ！"]}],q_vs_p:[{def:["You may cut me down, Empress, but another vanguard takes my place!","私を斬っても、次の前衛が必ず後に続きます！"],atk:["Brave words for dust on the marble. Vanish.","大理石の塵にしては立派な台詞ね。消えなさい。"]},{def:["My comrades will carry our banner across the eighth rank!","仲間たちが必ず八段目へ旗を届ける！"],atk:["Not while I still reign over this board.","私がこの盤上を統べている限り、夢のまた夢よ。"]}],q_vs_n:[{def:["Tch—even shadows freeze inside your domain!","チッ……貴女の領域では影すら凍りつくのか！"],atk:["Did you truly think darkness could hide from me?","闇に隠れれば私から逃げられるとでも思ったの？"]},{def:["My clones—they’re all crushed at once?!","分身が——一撃で全部潰されただと！？"],atk:["Nine shadows or ninety, none survive absolute gravity.","九つの影だろうと九十だろうと、絶対の重力の前では無力よ。"]}],q_vs_b:[{def:["Your darkness blinds even the stars...!","貴女の闇は……星々すら覆い隠すのか……！"],atk:["Put away your prisms, Cantor. The sky belongs to me.","プリズムをしまいなさい、詠唱者。空は私のものよ。"]},{def:["I calculated every vector—except raw calamity!","あらゆる軌道を計算したはずが……災厄そのものは測れぬか！"],atk:["Numbers never bound a Queen.","計算式で女帝を縛れると思わないことね。"]}],q_vs_r:[{def:["Wait—my armor plates are tearing apart—!","馬鹿な——要塞装甲が引き千切られていく……！"],atk:["A fortress is only stone and iron. Watch it fold.","城塞などただの石と鉄。潰れる様を見せてあげる。"]},{def:["Even if this shield breaks, my King stands clear!","この盾が砕けようと、陛下への道は渡さん！"],atk:["Your King is next. Step aside.","貴方の王もすぐ後を追うわ。退きなさい。"]}],q_vs_q:[{def:["This board cannot support two sovereigns!","この盤上に二人の女帝は要らぬ！"],atk:["Then step down from my throne!","ならば私の玉座から降りなさい！"]},{def:["Show me how sharp your crown truly is, sister.","貴女の王冠がどれほど鋭いか、見せてごらんなさい。"],atk:["One clash will decide whose world remains standing.","この一合で、どちらの世界が生き残るか決まるわ。"]},{def:["I will not yield the center to an impostor!","偽物に中央を明け渡すつもりはないわ！"],atk:["Then shatter alongside your illusion of dominion!","ならその支配の幻想ごと、砕け散りなさい！"]}],k_vs_p:[{def:["Wait—the King himself marched out to meet me?!","待て——王自らが前線へ討って出てきたのか！？"],atk:["You stepped within reach of the crown. Know the weight of my blade.","王の間合いに踏み込んだな。我が大剣の重みを知れ。"]}],k_vs_n:[{def:["The King saw through my ambush?!","王に俺の奇襲を見抜かれただと！？"],atk:["A sovereign watches every corner of his kingdom, assassin.","王は王国の隅々まで見通している、暗殺者よ。"]}],k_vs_b:[{def:["A King daring to step across my firing lane?","王が自ら我が射線へ踏み込んでくるとは？"],atk:["No distance shields you once your sanctuary crumbles.","聖域が崩れれば、距離などお前を守らぬ。"]}],k_vs_r:[{def:["Even the Sovereign charges the bastion?!","王自ら要塞に斬り込んでくるのか！？"],atk:["No wall stands taller than the will of the Crown.","王冠の意志より高く聳える壁など存在せぬ。"]}],k_vs_q:[{def:["You dare cross blades with me yourself, King?!","王自ら私と剣を交えるつもりなの！？"],atk:["If my court fell for this throne, I will settle this with my own hands!","臣下がこの玉座のために散ったなら、私自らが決着をつける！"]}]},r={p:[{d2:["Why are you still pushing forward?! Your arms are shaking!","なぜまだ前へ進む！？腕が震えているぞ！"],a2:["Because everyone behind me is counting on one more step!","後ろの仲間たちが、あと一歩を俺に託しているからだ！"]},{d2:["Steel against steel—you really refuse to yield this tile?!","刃と刃が噛み合っても、まだこのマスを譲らぬつもりか！？"],a2:["Not until the eighth rank. Now drop your guard!","八段目に届くまで退くものか。その構えを崩させてもらう！"]}],n:[{d2:["You parried my first feint?! Not bad for a pawn of this court.","初撃のフェイントを捌いたか！？思ったよりやるな。"],a2:["I read the weight behind your boots. Your next step won't land!","お前の足音の重心は見切った。次の踏み込みは通さん！"]},{d2:["You think one clash means you can follow my speed?","一度剣を合わせた程度で、俺の速度に追いつけると思うなよ。"],a2:["I don't have to chase you when you're already in my reach!","追う必要などない——すでにお前は俺の間合いだ！"]}],b:[{d2:["Impossible—my warding prism cracked under close-range steel!","馬鹿な——間近の刃圧で聖域の結界に罅が入っただと！？"],a2:["Step out of your tower and taste real battle!","遠距離の理屈から降りて、近接の斬り合いを味わえ！"]},{d2:["Why force your way through light when every path is sealed?","光の奔流を突っ切ってまで、何のために踏み込む！"],a2:["To carve a road for my King with my own two hands!","我が王の道は、この両腕で切り拓くと決めたからだ！"]}],r:[{d2:["Your blade sparks off my shield! Do you feel how futile this is?!","俺の盾に刃が弾かれたぞ！無力さが身に染みたか！？"],a2:["Then I just slip past the edge of that shield and strike behind it!","なら、その盾の死角を潜り抜けて背後を斬るだけだ！"]},{d2:["A lesser warrior would have shattered on that collision!","並の兵なら今の衝撃で吹き飛んでいたぞ！"],a2:["I took the blow—and now I found the seam in your armor!","衝撃は受け切った——そして装甲の継ぎ目は見つけたぞ！"]}],q:[{d2:["You broke free of my pressure?! Who forged a blade with this much will?","私の重圧を振り払ったというの！？誰がこれほどの意志を鍛えたの？"],a2:["Everyone who marched and fell before me—now answer my steel!","俺の前で散った全員の覚悟だ——受けてみろ！！"]},{d2:["Enough! Even stubborn resolve cracks when the Empress strikes in earnest!","いい加減にしなさい！本気の女帝の一撃に、その意地が耐えられるかしら！"],a2:["Then hit me with everything—and watch me cut right through it!","全力で来い——そのすべてを俺が断ち切ってやる！"]}],k:[{d2:["Your blade is heavy... You carry the weight of your entire side.","重い一撃だ……背負っているものが違うようだな。"],a2:["Every step on this board means something to us. Now settle this!","盤上の一歩一歩に命が懸かっている。決着をつけよう！"]}]},o=i[n],a=r[e]??r.p,l=mt(`duel_clash_${e}`,a);if(o&&o.length>0){const c=mt(`duel_${n}`,o);return{opening:[{speaker:"defender",line:Ct(e,c.def[0],c.def[1])},{speaker:"attacker",line:Ct(s,c.atk[0],c.atk[1])}],clash:[{speaker:"defender",line:Ct(e,l.d2[0],l.d2[1])},{speaker:"attacker",line:Ct(s,l.a2[0],l.a2[1])}]}}return{opening:[{speaker:"defender",line:Ct(e,"Hold this ground! Not one step back!","このマスは渡さぬ！一歩も引くな！")},{speaker:"attacker",line:nh(s,"capture",t)}],clash:[{speaker:"defender",line:Ct(e,l.d2[0],l.d2[1])},{speaker:"attacker",line:Ct(s,l.a2[0],l.a2[1])}]}}function cM(s,e){if(s==="p"&&(e!=null&&e.isKingProtectingPawnDeath))return Ct("p","Sire... get behind me... I'm glad... it was me... instead of you...","陛下……お下がりください……俺で……よかった……");const t={p:[["I made it... five squares... Tell the others... keep pushing...","五マス目まで……辿り着いたぞ……みんなに伝えろ……進み続けろと……"],["One less sword for you to worry about, my King... I bought you... one more turn...","陛下の憂いを一つ減らせたな……あと一手分……稼ぎましたぞ……"],["My cloak is torn... my blade is spent... Go on without me...","外套も剣もボロボロだ……後は頼んだぞ……"],["Even a pawn... can stain a giant with blood... Make it count...","歩兵一人でも……巨人に傷は残せる……無駄にするなよ……"],["Look toward the eighth rank for me... I wanted to see the sunrise there...","俺の代わりに八段目を見てきてくれ……あそこの朝焼けを、見たかった……"]],n:[["Heh... didn’t see that angle coming. Guess I jumped... one square too far... Finish it, boss.","ヘヘッ……その角度は読めなかったぜ。一マス……跳びすぎたか……後は頼んだぜ、大将。"],["The path is clear now... Don't you dare waste... this gambit...","これで道は開いた……この捨て身……絶対に無駄にすんなよ……"],["Shadows fade when the blade stops... Tell the vanguard... keep moving.","刃が止まれば影も消える……前衛に伝えてくれ……歩みを止めるなと。"],["Not bad... caught me between steps... Leave the rest to the court.","悪くない……歩幅の間を突かれたか……後は任せたぜ。"]],b:[["I have already seen... the thirty-fourth move... Our victory... is guaranteed...","三十四手先までは……すでに見届けた……我らの勝利は……揺るがぬ……"],["The light does not perish... it merely refracts... into your blades...","光は滅びぬ……ただ屈折し……お前たちの刃へ宿るのみ……"],["My prisms break... yet the diagonal remains open for you...","プリズムは砕けても……開かれた斜線はお前たちのものだ……"],["Do not mourn a watcher of stars... Walk the path we charted.","星を見つめる者を悼むな……ただ描いた道を進め。"]],r:[["The wall... has fallen... My King... forgive... my weakness...","城壁が……崩れたか……陛下……不甲斐なさを……お許しください……"],["Gave my life... for positional advantage... Worth every... single... gear...","盤上の優位のために……命を捧げた……歯車一つに至るまで……本望だ……"],["Furnace cold... armor cracked... Yet the center holds. Advance!","炉心は冷え、装甲は砕けた……だが中央は守ったぞ。進め！"],["A fortress is built to break so the crown may endure...","要塞とは、王冠を残すために砕け散るものだ……"]],q:[["I cleared the path for you... Do not let my fall... be in vain... my love...","道は切り拓いたわ……私の敗北を……無駄にしないで……我が君……"],["You took the bait... Look at the board... You've already lost.","餌に食いついたわね……盤面をよく見なさい……貴方はもう、負けているのよ。"],["My crown fractures... Finish what we began across these sixty-four squares...","王冠が砕ける……六十四マスで始めたこの戦いを、終わらせて……"],["Even without an Empress... a true King still commands victory...","女帝が欠けようとも……真の王は勝利を掴み取るものよ……"]],k:[["You played brilliantly... Every move, a masterpiece of intent. My soldiers fought with honor... My kingdom rests in peace.","見事な対局だった……すべての手が意思の結晶だ。兵たちは誇り高く戦った……我が王国は安らかに眠る。"]]},n=mt(`eulogy_${s}`,t[s]);return Ct(s,n[0],n[1])}function hM(s){const e={n:[["You walk one square at a time in the mud and dare step into my saddle’s shadow? Know your rank, foot soldier.","泥の中を一歩ずつ這う歩兵が、騎士の影に踏み込むとはな。身の程を知れ。"],["A lowly pawn swinging wooden steel at a mounted knight? Don’t make my steed laugh before I cleave you.","木剣を振るう端役の歩兵が、騎馬騎士に挑むと？ 斬り伏せる前に馬が笑うぞ。"],["You cannot even leap a fence, pebble. Stay in the trench where pawns belong.","柵ひとつ跳び越せぬ石ころが。歩兵らしく塹壕に引っ込んでいろ。"]],b:[["Unblessed and nameless—you tread onto sacred diagonals with dirty boots. Kneel before absolution finds you.","祝福も名もなき者が、汚れた靴で聖なる斜線へ踏み込むな。裁きの前に跪け。"],["A pawn questioning scripture and rank? Your tiny silhouette isn’t even worth a prayer.","歩兵風情が教義と位階に逆らうか？ お前の小さな影など祈りの値打ちもない。"],["Return to the front rank, stray soul. The high spire does not bandy words with fodder.","前線へ戻れ、迷える魂よ。高き尖塔は捨て駒と語らうことはせぬ。"]],r:[["You’re throwing a pebble at a fortress wall, pawn. Step aside before the iron gate crushes you flat.","城壁に小石を投げるつもりか、歩兵。鉄門に押し潰される前に退け。"],["Nine ranks below me and no armor to speak of. Did someone forget to tell you how small you are?","俺より九階級も下で鎧すらまともでない。自分がどれほどちっぽけか、誰も教えなかったのか？"],["A single pawn rushing a tower bastion? I have weathered sieges harder than your entire existence.","たった一人の歩兵が要塞に突撃だと？ お前の生涯より重い攻城戦を幾度も耐えてきた。"]],q:[["A faceless little pawn lifting his chin to meet my gaze? How pitiful—do you truly think hunger equals strength?","名もなき小さな歩兵が私を見上げるとはね。哀れだこと――渇望が強さになるとでも思っているの？"],["You are a single step on a sixty-four-square stage, little piece. Vanish before you stain my hem.","お前は六十四マスの舞台のほんの一歩に過ぎない。私の裾を汚す前に消えなさい。"],["Even your allies count you as spare change. Why struggle when the Crown decides everything?","味方でさえお前を釣り銭ほどにしか見ていない。王冠が全てを決めるのに、なぜ足掻くの？"]],k:[["A lone foot soldier marching upon the throne itself? Know the gulf between crown and dust.","一介の歩兵が玉座そのものに刃を向けるか？ 王冠と塵の隔たりを知れ。"],["Thousands of pawns have marched before you and turned to ash at my feet. What makes you think you are different?","幾千もの歩兵が挑み、我が足元で灰となった。お前だけは違うとでも言うつもりか？"]]},t=mt(`backrow_insult_${s}`,e[s]);return Ct(s,t[0],t[1])}function Dd(s,e){const t={n:[["Yeah—I’m just a pawn! I can’t leap ranks or wear plated gold… so I’ll pour 100% of everything I’ve got into dragging you out of that saddle!","ああ――俺はただの歩兵だ！ 飛び跳ねることも黄金の鎧もない……だからこそ、俺の持てる全て、百パーセントを懸けてお前を鞍から引きずり下ろす！"],["Laugh at the mud on my boots all you want! Even if I’m only a pawn, I don’t hold back a single ounce—here comes everything I am, Knight!","靴の泥を笑いたければ笑え！ たとえ一介の歩兵でも一ミリも手は抜かない――俺の全てを受けてみろ、騎士！"]],b:[["You’re right, I’m only a pawn—no holy robes, no crooked path to hide behind! But I’ll give 100% of my soul right here and shatter that high throne of yours!","その通り、俺はただの歩兵――聖衣も斜めの逃げ道もない！ だがこの場に魂の百パーセントを叩き込み、その高慢な座を砕いてみせる！"],["Call me unblessed if it makes you feel tall! A pawn only walks straight ahead—and today I’m putting 100% into cutting straight through your dogma, Bishop!","祝福がないと呼びたければ呼べ！ 歩兵は真っ直ぐ前にしか進めない――今日この一撃に百パーセントを込め、お前の教義を斬り裂く！"]],r:[["Sure, I’m just a pawn up against a walking fortress! If one blow won’t crack your stone, I’ll burn 100% of my life into this single step until you fall!","確かに俺は動く要塞に挑むただの歩兵だ！ 一撃で岩が砕けないなら、お前が倒れるまでこの一歩に命の百パーセントを燃やし尽くす！"],["Nine ranks below you? Fine by me! Even a pebble breaks iron when a pawn gives everything he has—take all 100% of me, Rook!","九階級下だと？ 上等だ！ 歩兵が全てを懸ければ小石だって鉄を砕く――俺の百パーセントを喰らえ、ルーク！"]],q:[["Everyone knows I’m just the weakest piece on the board, Queen! No eight-way grace, no crown… just a pawn giving 100% of his heartbeat to bring you down!","盤上で俺が一番弱い駒だなんて百も承知だ、クイーン！ 八方の才も王冠もない……ただの歩兵が、鼓動の百パーセントを懸けてお前を討つ！"],["Spare change? Footnote? Let history write whatever it wants—because right now this pawn is putting 100% of everything he has on this blade!","釣り銭でも端役でも好きに書かせろ――今この瞬間、この歩兵は持てる力の百パーセントをこの刃に注ぎ込む！"]],k:[["I know I’m just a pawn standing in front of a King! I’ve got one square, one life, and no retreat—so watch what happens when a pawn gives 100%!","俺が王の前に立つただの歩兵だとは分かっている！ 一マス、一度きりの命、退路もない――歩兵が百パーセントを出した時どうなるか見せてやる！"],["Crown or dust—nobody reaches the eighth rank by bowing! Even as just a pawn, I’m throwing 100% of my entire existence at the throne right now!","王冠か塵か――跪いて八段目に辿り着く者などいない！ ただの歩兵として、今ここで存在の百パーセントを玉座へ叩きつける！"]]};if(e!==null){const i={p:"Pawn",n:"Knight",b:"Bishop",r:"Rook",q:"Queen",k:"King"},r={p:"歩兵の仲間",n:"騎士",b:"僧正",r:"城塞",q:"女王",k:"王"},o=i[e],a=r[e],l={n:[[`I’m just a pawn—yeah, I heard your laugh! You cut down our ${o}, didn’t you?! Carrying every promise they left behind, I’m giving 100% right here to unseat you!`,`ああ、俺はただの歩兵だ――お前の嘲笑は聞こえたぞ！ 俺たちの${a}を斬ったのはお前だな！ 託された約束を背負い、ここで百パーセントを懸けてお前を馬から引きずり下ろす！`],[`Remember the ${o} you trampled underfoot? A lowly pawn shouldn’t stand a chance against a Knight—so I’m burning 100% of both our lives into this strike!`,`踏みにじった${a}を覚えているか？ 卑しい歩兵が騎士に敵うはずがない――だからこそ二人分の命、百パーセントをこの一撃に燃やし尽くす！`]],b:[[`Call me just a pawn all you like—you took our ${o} with that cold blade! I’m pouring 100% of my grief and strength into tearing down your sanctuary!`,`ただの歩兵と呼びたければ呼べ――その冷たい刃で俺たちの${a}を奪ったな！ 悲しみも力も百パーセント注ぎ込んで、お前の聖域を引き裂いてやる！`],[`Our ${o} fell on these squares while you preached rank and grace. I’m only a pawn, but I’m putting 100% of their unfinished fight into finishing you!`,`お前が位階を説く裏で俺たちの${a}が散った。俺は一介の歩兵だが、あの人の果たせなかった戦いの百パーセントを背負ってお前を終わらせる！`]],r:[[`You crushed our ${o} behind those iron walls and thought nobody would answer! I’m just a pawn—and I’m throwing 100% of everything I’ve got through your armor!`,`鉄壁の陰で俺たちの${a}を押し潰し、誰も報復に来ないと思ったか！ 俺はただの歩兵だ――お前の鎧を貫くまで百パーセントの全てを叩き込む！`],[`Even if a pawn is a pebble against your tower, I still carry the ${o} you broke! 100% of my breath, 100% of their memory—watch this wall crack!`,`お前の塔に挑む小石でも、砕かれた${a}の想いを背負っている！ 俺の息の百パーセント、あの人の記憶の百パーセント――この壁が割れる様を見ろ！`]],q:[[`You struck down our ${o} like they were nothing at all! Sure, I’m just a pawn—not a Queen—so watch me give 100% of my soul to avenge them right now!`,`俺たちの${a}を何でもないように斬り捨てたな！ 確かに俺は女王じゃない、ただの歩兵だ――それでも弔いのために魂の百パーセントを今ここに懸ける！`],[`Look down on me if you dare! Because of the ${o} you took from us, this little pawn isn’t leaving a single drop in reserve—take 100% of everything we had!`,`見下せるものなら見下してみろ！ 奪われた${a}のため、この小さな歩兵は一滴も力を残さない――俺たちの百パーセントを全て受けろ！`]],k:[[`You claimed our ${o} from high upon that throne! I’m only a pawn, but every friend we lost walks behind me—here comes 100% of everything I have!`,`玉座の高みから俺たちの${a}を奪ったな！ 俺はただの歩兵だが、失った仲間たちが背後にいる――俺の百パーセントを全て喰らえ！`],[`A pawn isn’t supposed to touch a King—but you took our ${o}, and that vow won’t let me stop! I’m giving 100% of my life for theirs!`,`歩兵が王に触れてはならない――だがお前が${a}を奪ったからには止まれない！ あの人のために俺の命の百パーセントを捧げる！`]]},c=mt(`pawn_underdog_${s}_avenge`,l[s]);return Ct("p",c[0],c[1])}const n=mt(`pawn_underdog_${s}_duel`,t[s]);return Ct("p",n[0],n[1])}function uM(s){const e={n:[["Tch—what is with that pressure?! A foot soldier shouldn’t have a grip heavy enough to rattle my lance!","チッ……なんだこの圧は！？ 歩兵の握力で俺の槍が震えるはずがないだろうが！"],["He’s not flinching at all…! Wait—how is a pawn still standing inside my charging range?!","まるで怯んでいない……！ 待て、なぜ歩兵が俺の突撃圏内でまだ立っていられる！？"]],b:[["Impossible… this brilliance isn’t borrowed from any spire! A mere pawn burning that brightly?!","馬鹿な……この輝きはどの尖塔から借りたものでもない！ たかが歩兵がこれほど燃え上がるのか！？"],["My wards are cracking from a single wooden blade?! Stay back—what kind of resolve is that?!","結界が一本の木剣で軋んでいるだと！？ 下がれ――何という覚悟だ！？"]],r:[["Wait—the bastion is shaking?! How is one pawn shoving through a wall of iron?!","待て……要塞が揺れているだと！？ どうやって一人の歩兵が鉄壁を押し返してくる！？"],["I had him pinned flat a second ago! Where in hell did this pebble find that much weight?!","ほんの一瞬前まで完全に押し潰していたはずだ！ この石ころはどこからそれほどの重さを引き出した！？"]],q:[["That look in his eyes… he isn’t fighting to survive at all! Tsk—get away from me, pawn!","その目……生き延びるために戦っているんじゃない！ チッ――近づくな、歩兵！"],["A footnote shouldn’t be able to sever my tempo! Why won’t this little silhouette kneel?!","端役風情が私の間合いを斬れるはずがない！ なぜこの小さな影は跪かないの！？"]],k:[["What…?! That golden pressure is reaching the throne itself! Since when could a pawn carry a king’s weight?!","なに……！？ その金色の圧が玉座そのものに届いている！ いつから歩兵が王の重さを背負えるようになった！？"],["Impossible! One rank away from ashes, yet his blade weighs as much as an army!","あり得ぬ！ 灰になる寸前の歩兵が、一軍にも匹敵する重さの刃を振るうとは！"]]},t=mt(`backrow_shock_${s}`,e[s]);return Ct(s,t[0],t[1])}function dM(s,e,t){const n=ao[e],i=lo[e],r=ao[t],o=lo[t],a=ao[s],l=lo[s],c={p:[['"Stay behind my shield a second longer… don’t look at the blood on my cloak. Keep walking forward… for both of us…"',"「あと一秒だけ背後に隠れてくれ……マントの血は見なくていい。俺の分まで、どうか前へ……」"],['"I only ever had one square at a time to give… spend it well, my friend. Don’t let my step go to waste…"',"「俺には一歩ずつしか進めない命しかなかった……無駄にしないでくれ、友よ……」"]],n:[['"Sorry… my spurs cracked before I could clear the rank… Don’t hesitate when my shadow fades…!"',"「悪い……列を跳び越える前に鎧が砕けた……俺の影が消えても、迷うなよ……！」"],['"Take the blind spot I left wide open… ride faster than I ever could…"',"「俺がこじ開けた死角を貫け……俺よりずっと速く駆け抜けろ……」"]],b:[['"The bell is already quiet… yet the long diagonal stays yours. Walk in daylight where I could not…"',"「鐘はもう止んだ……それでも長い斜線は貴方のものだ。私が届かなかった光の中を歩んでくれ……」"]],r:[['"The gate is shattered… hold the line I died defending. Promise me you won’t let them pass…"',"「鉄門は砕けた……俺が命を懸けて守った戦線を頼む。奴らを通すなと約束してくれ……」"]],q:[['"Do not weep for this broken crown… live—every single one of you is worth more than my throne…"',"「砕けた王冠のために泣かないで……生きて、貴方たち一人一人がこの玉座より尊いのだから……」"]],k:[['"Hold your head high… the soul of this kingdom never belonged to my crown alone—it lives in you…"',"「顔を上げよ……この国の魂は王冠だけのものではない。お前たちの中に生きている……」"]]},h={r:[[`I built this iron body to save everyone behind me—so why couldn’t I save our ${n}?! Even a fortress breaks inside when the ones he swore to protect turn cold…`,`背後の仲間を全員救うためにこの鉄壁を築いたんだ……それなのに、なぜ俺たちの${i}を救えなかった！？ 護ると誓った者が冷たくなれば、要塞だって心が張り裂けるんだ……`,"Iron Tears","鉄壁の慟哭"],[`Every soul I’ve ever sheltered weighs on this shield. Forgive me, fallen ${n}… I cry for every single comrade I fail to reach in time.`,`今まで護り抜いたすべての命がこの盾に乗っている。許してくれ、倒れた${i}……俺は間に合わなかった仲間一人一人のために涙を流す。`,"Guardian’s Sorrow","守護者の涙"]],q:e==="p"?[['To the enemy you were "just a pawn"—but I love every single Pawn who marches under my banner! Every one of you gave everything for me… and I will tear the board apart for your name.',"敵には「ただの歩兵」に見えたのかもしれない――けれど私は、私の旗の下を歩む歩兵の一人一人を心から愛している！ 誰一人失われていい命などなかった……その名のために盤面を引き裂くわ。","Empress of Every Pawn","万兵を愛す女王"],["I remember every torn cloak, every bruised hand on the front rank. I loved that Pawn like my own heart—and now the one who snuffed that spark out answers to me.","前線で擦り切れた外套も、傷だらけの手も全部覚えている。あの子を自分の心臓のように愛していたのに……その灯火を消した罪、今ここで償わせるわ。","Beloved Vanguard","愛しき前衛へ"]]:[[`Every single piece in my court—from our proud ${n} to our smallest Pawn—carried my love into battle. Losing one tears half my soul clean out.`,`誇るべき${i}から最前線の歩兵まで、我が陣営のすべての駒は私の愛を背負って戦っていた。一人を失うだけで、私の魂は半分引き裂かれる。`,"Heart of the Sovereign","玉座の愛情"]],n:[[`I’m supposed to be the fastest piece on this board… why wasn’t I fast enough to help our ${n}?! One blink slower, and now only dust is left in my arms…`,`盤上で一番速いはずの俺が……なぜあの瞬間、${i}を助けに行くほど速く跳べなかった！？ たった一瞬遅れただけで、腕の中に残ったのは灰だけだ……`,"One Heartbeat Late","届かなかった疾風"],[`What good are lightning hooves if I’m never there when a friend calls for help? I swear on our ${n}’s name—my blade will never arrive late again.`,`友が助けを求めた瞬間に間に合わなきゃ、稲妻の脚など何の意味もない！ 倒れた${i}の名に誓う――二度と遅れはしない！`,"Regret of Steel","遅参の悔恨"]],k:[[`They shed the blood of our loyal ${n} beneath an empty sky… Hear me now—the heavens themselves remember every soul taken under my rule.`,`空虚な空の下で、忠義の${i}の血を流したな……聞くがいい――我が統治の下で奪われた命のすべてを、天そのものが記憶している。`,"Sovereign Mourning","王の哀悼と勅命"]],b:[[`Your prayer ended mid-breath, dear ${n}. Keep your hand in mine a moment longer—I shall carry your final blessing straight through their shadow.`,`貴方の祈りは息の途中で断たれてしまった、愛しき${i}。あと少しだけ手を握っていて――その最期の祝福を、奴らの影ごと貫いてみせます。`,"Unfinished Prayer","途切れた祈り"]],p:[[`I’m still holding onto the promise we made when we crossed the third rank, ${n}. Rest in peace—I’m taking back every step they stole from you.`,`三段目を越えた時に交わした約束、今もずっと握りしめているぞ、${i}。安らかに眠れ――お前から奪われた一歩を、俺が必ず取り返す。`,"Promise Kept","誓いを継ぐ者"]]},u={r:[[`${r}! Do you have any idea how many battles our ${n} survived just to protect someone behind them?! Why did you cut them down like dust?!`,`${o}！ 俺たちの${i}が誰かを護るために、どれだけの戦場を生き抜いてきたか知っているのか！？ なぜ塵みたいに斬り捨てた！！`]],q:[[`Look at me, ${r}! You struck down the ${n} I cherished—did you think a single life on my front line was worthless to the Queen?!`,`私を見なさい、${o}！ 私が心から愛した${i}を奪ったわね――私の前線の命が一つでも軽いとでも思ったの！？`]],n:[[`Don’t move, ${r}! I missed the leap to save our ${n} by half a second… so tell me why I shouldn’t carve your armor open for taking their life!`,`動くなよ、${o}！ 俺は半秒の差で${i}を助け損ねた……奴の命を奪ったお前をここで斬り裂かない理由があるなら言ってみろ！`]],k:[[`Answer to the sky, ${r}! You murdered our ${n} in cold blood—now look up and face the weight of the life you stole!`,`天に答えよ、${o}！ 我が${i}を冷酷に討った罪――今こそ天を仰ぎ、奪った命の重みを受けるがいい！`]],b:[[`You severed a sacred life when you took our ${n}, ${r}. Do you feel nothing at all for the soul left cooling on this tile?!`,`貴方は我らの${i}という尊い命を断ったのだ、${o}。このマスに冷たく横たわる魂を見て、何一つ感じないのか！？`]],p:[[`Hey, ${r}!! Our ${n} stood their ground for us until the very last heartbeat—why did you have to be the one to take their life?!`,`おい、${o}！！ 俺たちの${i}は最後の鼓動まで仲間を護って立ち続けたんだ――どうして奴の命を奪いやがった！！`]]},d={r:[['Tch—spare me your sobbing, iron wall! A clumsy Rook crying over every soldier he "saves" only breaks faster when grief clouds his shield!',"チッ……鉄の塊が泣き言を垂れるな！ 仲間一人救えずにメソメソ泣く鈍重なルークなど、感傷で盾が鈍るのがオチだ！"],[`Save everyone? What a laughable daydream, Rook! Your ${n} died because your heavy fortress couldn’t protect anyone—go cry in the rubble!`,`全員救うだと？ 笑わせる妄想だな、城塞！ お前の${i}が死んだのは、その重すぎる盾が誰一人護れなかったからだ――瓦礫の中で泣いていろ！`]],q:[[`Ha! A Queen weeping over a disposable piece like a ${n}? Weakness dressed in silk—on a real battlefield, sentiment is just dead weight!`,`ハッ！ ${i}程度の捨て駒ごときで女王が涙とはね！ 絹を纏った無能が――戦場で愛情などただの足枷に過ぎないんだよ！`],[`Every pawn matters? Don’t make me laugh, Empress! I cut down your beloved ${n} cleanly in one stroke, and now I’ll shatter your precious pride too!`,`歩兵一人まで大切だと？ 笑わせるな、女王！ お前の愛しい${i}とやらは一太刀で沈んだ――その甘い誇りごと今ここで砕いてやる！`]],n:[[`Then you should have ridden faster, slowpoke Knight! Crying "if only I were fast enough" won’t drag your ${n} back from the grave—you’re pathetic!`,`なら最初からもっと速く駆けてみせろ、遅漏の騎士！「間に合えば」と泣き言を言ったところで${i}は戻ってこない――惨めだな！`],[`Still blaming your own speed, Knight? You were too late to help your ${n}, and you’re already out of breath standing in front of me!`,`まだ自分の遅さを言い訳にするのか、騎士！ ${i}を助けるにも遅すぎたお前が、俺の前で息を切らして何ができる！`]],k:[[`Keep your theatrical sermon, King! Your fallen ${n} bled out while you watched from your gilded throne—nobody fears a cornered sovereign’s empty wrath!`,`芝居じみた説教は結構だ、王様！ 金の玉座から眺めている間に${i}は血を流して消えた――追い詰められた王の怒りなど誰も恐れぬ！`]],b:[[`Keep your hollow prayers to yourself, Cantor! Words never stopped a blade from claiming your ${n}, and they won’t save you now!`,`空虚な祈りは胸にしまっておけ、詠唱者！ 言葉ひとつで${i}を斬る刃が止まったか？ 今のお前も救えはしない！`]],p:[[`Quit whining over spilled ashes, stray Pawn! Your ${n} couldn’t survive one exchange with me—and neither will a weakling clinging to old promises!`,`灰になった仲間のことで喚くな、端役の歩兵！ ${i}は一合すら耐えられなかった――古い約束にしがみつく弱兵も同じ末路だ！`]]},f={r:[[`Mock my tears all you want, ${r}!! Every ally I swore to save beats inside this armor—feel the weight of all their lives crashing through you!!`,`この涙を笑いたければ笑え、${o}！！ 護ると誓ったすべての仲間の想いがこの鎧に宿っている――全員分の命の重みごと叩き潰してやる！！`,"Bastion of Tears","慟哭の鉄壁"]],q:[[`Call love weakness once more and you won’t even leave ash behind, ${r}!! Because I loved every single Pawn, their blades all strike through me right now!!`,`愛を弱さと呼んだその口ごと灰にしてやる、${o}！！ 一人一人の歩兵を愛したからこそ、全員の刃が今この私に宿っているのよ！！`,"Empress’s Wrath","慈愛と逆鱗の女王"]],n:[[`Watch my hooves burn the board, ${r}!! I wasn’t fast enough to save them—so I’ll surpass my own speed right now and cut you down before you blink!!`,`この蹄が盤面を焦がす様を見ろ、${o}！！ あの時助けられなかった分まで、今の俺は自分の限界を超えて瞬きすら許さずお前を斬る！！`,"Beyond Speed","後悔を断つ疾風"]],k:[[`Laugh while you still stand on this board, ${r}… Look above you. By every soul our ${n} died defending—I summon **DIVINE JUDGEMENT**!!`,`この盤上に立っていられる今のうちに笑っておけ、${o}……頭上を見よ。${i}が護り散ったすべての魂に懸けて——**神罰（ディヴァイン・ジャッジメント）**を下す！！`,"DIVINE JUDGEMENT","神罰・天穹裁定"]],b:[[`Then let heaven’s cold light answer your scorn, ${r}!! Every fallen soul lights this diagonal straight to your heart!!`,`ならばその侮蔑に冷厳なる天の光で応えよう、${o}！！ 散ったすべての魂がこの斜線からお前の心臓を射抜く！！`,"Sanctified Requiem","鎮魂の聖光"]],p:[[`Don’t you ever insult my fallen friend again, ${r}!! I promised ${n} I’d never back down—here comes everything we had!!`,`二度と俺の仲間を侮辱するな、${o}！！ ${i}に絶対に引かないと誓ったんだ――俺たちの全てを喰らえ！！`,"Avenging Vanguard","復讐の前衛"]]},g=mt(`vdye_${e}`,c[e]),_=mt(`vreflect_${s}_${e}`,h[s]),m=mt(`vconfront_${s}`,u[s]),p=mt(`vshun_${t}_${s}`,d[s]),S=mt(`vvow_${s}`,f[s]);return{dyingEn:g[0],dyingJp:g[1],reflection:Ct(s,_[0],_[1],_[2],_[3]),confrontation:Ct(s,m[0],m[1],`${a} Confronts`,`${l}の詰問`),killerShun:Ct(t,p[0],p[1],`${r}’s Scorn`,`${o}の冷笑`),avengerVow:Ct(s,S[0],S[1],S[2],S[3])}}function fM(s){const e=s.length>0?s:["p","n","b","r"],t=(n,i)=>e[n]??i;return{kingMonologue:Ct("k","Look how far you’ve walked, little soldier... through the mud, through the fire, through the shadows of giants. You were given no horse, no armor, no magic... only the order to march forward. Everyone who fell along the way... every brother and sister who shed blood on these tiles... their footsteps led you to this square. Do not look down. Lift your eyes. Go forth, my child... carry their dreams... and show this world what we are made of!","よくぞここまで歩み抜いたな、小さき兵士よ……泥を越え、炎を潜り、巨人の影を踏み越えて。馬も鎧も魔術も与えられず……ただ前へ進めという命だけを背負って。道半ばで散ったすべての戦友たちの足跡が、お前をこのマスへ導いたのだ。俯くな。顔を上げよ。行け、我が子よ……皆の夢を背負い……我らの魂の輝きを世界へ示せ！","Sovereign Sunset Oath","黄昏の玉座より"),flashbacks:[{type:t(0,"p"),en:"Rank 3 — Laughing beside the campfire, sharing a canteen before the first clash.",jp:"三段目——初戦の前夜、水筒を分け合い笑い合った前衛の友。"},{type:t(1,"n"),en:"The Knight who leapt into f3, flashing a quiet nod before vanishing into shadow.",jp:"f3へ飛び込み、静かな頷きを残して影へ消えた忍。"},{type:t(2,"b"),en:"The Bishop whose shattered prism blessed your brow with silent starlight.",jp:"砕け散るプリズムの中、額に静かな星光の祝福を授けた詠唱者。"},{type:t(3,"r"),en:"The Siege Rook who shielded you from oblivion, holding the line as armor collapsed.",jp:"絶望の一撃をその盾で受け止め、崩れゆく中で戦線を支えた巨兵。"},{type:"q",en:"All fallen allies stand behind you in translucent light, resting their hands upon your shoulders.",jp:"散りし全軍の魂が光の半円を描き、お前の肩に確かな信頼の手を置く。"}],queenRebirth:Ct("q","We made it, everyone. Now... let’s finish this.","辿り着いたよ、みんな。さあ……決着をつけよう。","Ascended Sovereign Queen","覚醒せし聖王妃")}}function pM(s){return{rookLine:Ct("r",s?"Across the whole kingdom if I have to! No blade, no storm, no army reaches you while I draw breath—I will ALWAYS be there for you!":"Stand behind me, my King! As long as a single stone of my armor still stands... I will ALWAYS be there for you!",s?"王国の端から端まで駆け抜けようとも！この命ある限り、刃も嵐も大軍も陛下には届かせぬ——私は必ずお傍にいます！":"お下がりください、陛下！この装甲の石片が一つでも残る限り……私は必ずあなたを護り抜きます！","Sworn Fortress Guardian","誓約の要塞守護者"),kingReply:Ct("k","I trust my life to you, old friend.","命を預けるぞ、古き友よ。")}}function mM(){const e=mt("check_parry",[["Not yet. You are out of position.","まだだ。貴様の陣形は甘すぎる。"],["A reckless check. The Crown does not bend so easily.","浅い王手だ。王冠はそう容易く傾かぬ。"],["Blocked. You will need far sharper steel to seal this throne.","防いだぞ。この玉座を封じるには、まだ刃が足りぬ。"],["I see your threat—and I reject it.","その脅威は見切った——退け。"],["Strike harder next time. My guard remains unbroken.","次はもっと鋭く来い。我が守りは揺るがぬ。"]]);return Ct("k",e[0],e[1])}function gM(){return Ct("k","So this is checkmate... My soldiers gave everything they had... and you surpassed us all. Rest well, my loyal warriors... The crown passes on.","これが詰みか……我が兵たちはすべてを尽くした……そしてお前が我らを超えたのだ。安らかに眠れ、忠義なる戦士たちよ……王冠は次代へ渡る。","The Shattered Crown","砕けし王冠")}function nh(s,e,t){const i=(t?_M(s,e,t):null)??vM(s,e);return Ct(s,i.en,i.jp)}function _M(s,e,t){if(e==="capture"||e==="underdog"||e==="revenge"){if(t.rivalryKey==="p_vs_q")return{en:"A crown means nothing to a vanguard who crawled through mud—FALL, QUEEN!",jp:"泥を這い上がった前衛に王冠など無意味——堕ちろ、クイーン！！"};if(s==="k"){if(t.allyQueenFallen)return{en:"You took my Queen... NOW FACE MY DIVINE JUDGMENT!!",jp:"よくも我が女王を……今こそ神聖なる裁きを受けよ！！"};if(t.kingCheckedCount>=2)return{en:"Enough checks! Kneel before the throne and FACE MY DIVINE JUDGMENT!!",jp:"王手遊びは終わりだ！玉座の前に跪き、神の裁きを受けよ！！"}}if(s==="p"&&t.moverKillCount>=2)return mt("veteran_pawn",[{en:"Two down and still standing. My wraps are soaked in battle—who’s next?!",jp:"すでに二人目だ。バンテージが戦意で滾ってる——次は誰だ！？"},{en:"Keep sending your officers. Every scar only sharpens my edge.",jp:"何度でも将を送り込んでこい。傷が増えるほど、俺の刃は冴える。"}])}return null}function vM(s,e){const t=`${s}_${e}`;switch(s){case"p":switch(e){case"en_passant":return mt(t,[{en:"Too slow. My blade cut your shadow the second you stepped past me.",jp:"遅い。俺の横をすり抜けた瞬間に、残影ごと斬られていたんだ。"},{en:"You tried to slip past the front line? Nobody walks behind a vanguard alive.",jp:"前線をすり抜けたつもりか？背を向けた瞬間が最期だ。"},{en:"One clean draw—your step ended before your boot hit the tile.",jp:"一閃で十分だ。お前の歩みは靴が着地する前に終わった。"}]);case"promotion":return{en:"The crawl through the mud is over. I claim my divinity!",jp:"泥の中を這う日々は終わりだ。俺は神格を掴む！"};case"check":return mt(t,[{en:"Even a foot soldier can put a blade to the King’s throat!",jp:"一介の歩兵でも、王の喉元に刃を突き立てられるんだ！"},{en:"Look at the pawn you ignored—my steel is at your chest!",jp:"見過ごした歩兵の刃が、今お前の胸元にあるぞ！"}]);default:return mt(t,[{en:"One step forward—and one enemy less on the board.",jp:"一歩前へ——そして敵を一人、盤上から消す。"},{en:"My wraps hold firm. Nobody outlasts the frontline vanguard!",jp:"バンテージは緩まぬ。前衛の執念を甘く見るな！"},{en:"I fought for every inch of this file. Now it is mine.",jp:"この列の一寸一寸を血で勝ち取った。ここは俺の戦場だ。"},{en:"Don’t look away—the blade comes straight through the center!",jp:"目を逸らすな——正面からぶち抜くぞ！"}])}case"n":switch(e){case"fork":return mt(t,[{en:"One foot in the grave, the other in the pyre. Choose.",jp:"片足は墓場、もう片足は業火。どちらか選べ。"},{en:"Two crowns caught on one trajectory. Save one and mourn the other.",jp:"一つの軌道に二つの標的。片方を救えば、片方は必ず落ちる。"},{en:"Both paths lead to a blade. Make your sacrifice.",jp:"どちらへ逃げても刃が待つ。犠牲を差し出せ。"}]);case"check":return mt(t,[{en:"Walls mean nothing to shadow! Your King is trapped in my angle!",jp:"壁など影には無意味！王はすでに死角の罠の中だ！"},{en:"A hidden strike straight over your guard—check!",jp:"護りの頭上を飛び越える暗襲——王手だ！"}]);default:return mt(t,[{en:"Two curved blades, zero straight lines—eclipse cross-slash.",jp:"双剣に直線は無い——日蝕十字斬。"},{en:"You guarded the open files and forgot the blind angle.",jp:"開かれた列ばかり固めて、死角を忘れたな。"},{en:"By the time you turn around, the duel is already over.",jp:"振り返った時には、もう決着はついている。"},{en:"One shadow step is all it takes to end a careless officer.",jp:"不用意な将を討つには、影の一歩だけで十分だ。"}])}case"b":switch(e){case"pin":return mt(t,[{en:"Move, and your sovereign dies where he stands.",jp:"動けば、貴様の王はその場で果てる。"},{en:"Every step you take exposes the King behind you. Stay still.",jp:"一歩でも動けば背後が晒される。そこに縫い留まっていろ。"},{en:"A line of absolute judgment binds you to that tile.",jp:"絶対の射線がお前をそのマスに縛り付けている。"}]);case"check":return mt(t,[{en:"From the furthest corner of the board, the diagonal locks onto the throne.",jp:"盤上の最果てより、斜線が玉座を貫いた。"},{en:"No wall can block a pure line of sight. Check.",jp:"開かれた視線を遮る壁はない。王手だ。"}]);default:return mt(t,[{en:"From across the sanctuary, judgment arrives in silence.",jp:"聖域の彼方より、静寂の中に審判が降る。"},{en:"Every diagonal is a scalpel. You stepped directly onto the edge.",jp:"すべての斜線は刃そのもの。お前自らがその切っ先に立ったのだ。"},{en:"Distance is merely an illusion before concentrated light.",jp:"収束した光に、距離など幻想に過ぎない。"}])}case"r":switch(e){case"rook_sacrifice":return mt(t,[{en:"Take it! Take everything I have—it only seals your doom!",jp:"くれてやる！俺のすべてを奪え——それが貴様の破滅だ！"},{en:"Smash this iron hull if you dare—you only open the road to your King!",jp:"この装甲を砕くがいい——その先に待っているのは貴様の王の破滅だ！"}]);case"check":return mt(t,[{en:"Open file breached! Heavy cannon aimed straight at the King!",jp:"縦列突破！重攻城砲、敵王へ照準！"},{en:"Nowhere left to hide along the back rank!",jp:"最奥の列に逃げ場など残っていないぞ！"}]);default:return mt(t,[{en:"Clear the line. Nothing halts the iron march.",jp:"進路を空けろ。鉄の進撃を止められるものはない。"},{en:"Stone shatters and shields bend when the bastion charges at full steam.",jp:"蒸気全開の要塞が突撃すれば、岩も盾も砕け散る。"},{en:"A hundred tons of steel coming down the open file!",jp:"百トンの鋼鉄が開かれた列を貫くぞ！"}])}case"q":switch(e){case"queen_bait":return mt(t,[{en:"Step closer if you dare. Every trap on this board is already set.",jp:"取れるものなら取ってみなさい。盤上の罠はすべて仕掛け終えたわ。"},{en:"You think I am exposed? Look closer at the squares behind me.",jp:"無防備に見えたかしら？私の背後のマスをよく見ることね。"}]);case"check":return mt(t,[{en:"Tremble. Every angle in my domain points straight at your King.",jp:"震えなさい。私の領域のすべてが、王の喉元を貫くわ。"},{en:"Your guard has shattered. Answer my blade, Sovereign.",jp:"守りは砕けたわ。私の刃に応えてみせなさい、王よ。"}]);default:return mt(t,[{en:"Bow your head. This entire board breathes at my command.",jp:"頭を垂れよ。この盤上すべてが私の意のままよ。"},{en:"Reality splits cleanly along the edge of my greatsword.",jp:"私の大剣が振るわれるたび、空間そのものが裂けるのよ。"},{en:"How fragile. Not even steel endures absolute dominion.",jp:"なんて脆いの。鋼鉄すら、絶対の支配には抗えないわ。"}])}case"k":switch(e){case"evade_check":return mt(t,[{en:"A sovereign does not flee. I am merely redrawing the border.",jp:"王は逃げぬ。ただ、国境線を引き直したに過ぎない。"},{en:"A shallow threat. The Crown steps aside and waits for its opening.",jp:"浅い狙いだ。玉座は静かに身を引いて反撃を待つ。"}]);default:return mt(t,[{en:"None survive the Emperor’s broadsword. Fall.",jp:"皇帝の大剣を凌げる者など無い。散れ。"},{en:"A true King fights beside his vanguard—behold the golden cleave!",jp:"真の王は前線に立つ——黄金の一閃を見よ！"},{en:"Hold the line. The Crown stands unbroken.",jp:"戦線を維持せよ。王冠は決して揺るがぬ。"}])}}}class yM{constructor(e,t){D(this,"board");D(this,"ui");D(this,"skipRequested",!1);D(this,"vengeanceFlashbacksUsed",0);D(this,"promotionFlashbackUsed",!1);D(this,"tempVfx",[]);this.board=e,this.ui=t}resetMatchCounters(){this.vengeanceFlashbacksUsed=0,this.promotionFlashbackUsed=!1}requestSkip(){this.skipRequested=!0,this.ui.skipDialogue()}waitSkippable(e){if(this.skipRequested||e<=.001)return Promise.resolve();const t=e*Y.getDurationScale()*1e3;return new Promise(n=>{const i=performance.now(),r=()=>{this.skipRequested||performance.now()-i>=t?n():requestAnimationFrame(r)};requestAnimationFrame(r)})}trackVfx(e){return this.board.vfxGroup.add(e),this.tempVfx.push(e),e}clearTrackedVfx(){for(const e of this.tempVfx)this.board.vfxGroup.remove(e);this.tempVfx=[]}async hitStopAndImpact(e,t=2){if(this.skipRequested)return;Ce.globalTimeline.timeScale(.03);const n=Math.max(.06,e/1e3/Math.max(1,t));for(let i=0;i<t&&!this.skipRequested;i++)this.board.triggerImpactFrame(n,i%2===1),await new Promise(r=>window.setTimeout(r,n*1e3));Ce.globalTimeline.timeScale(1)}async anticipationCoil(e,t,n=.45){if(!e||this.skipRequested)return;const i=e.root.position.clone(),r=i.clone().sub(t);r.y=0,r.lengthSq()>.001&&r.normalize().multiplyScalar(.18);const o=i.clone().add(r);await Ce.to(e.root.position,{x:o.x,z:o.z,duration:n*Y.getDurationScale(),ease:"power2.out"})}async playMoveSequence(e,t){this.skipRequested=!1;const n=e.move.piece,i=e.move.color,r=this.board.getPieceById(e.moverId),o=e.capturedId>=0?this.board.getPieceById(e.capturedId):void 0,a=this.board.squareToWorld(e.fromSq),l=this.board.squareToWorld(e.toSq),c=e.variantIndex;r&&(r.isAnimating=!0);const h=e.isCapture&&(e.avengedAllyType!==null||e.isRevengeCapture)&&this.vengeanceFlashbacksUsed<4&&!this.skipRequested,u=h||e.isCapture||e.isCastlingKingside||e.isCastlingQueenside||e.isEnPassant||e.isPromotion||e.givesCheck||e.isCheckmate||e.isFork||e.isBishopPin||e.isRookSacrifice||e.isQueenBait;try{if(!u){await this.playStandardTraversal(e,r,a,l,c);return}const d=[e.moverId,e.capturedId,e.duoPartnerId];if(e.isCastlingKingside||e.isCastlingQueenside){const f=e.fromSq[1],g=`${e.isCastlingKingside?"h":"a"}${f}`,_=this.board.getPieceAtSquare(g);_&&d.push(_.id)}if(e.isPromotion){const f=t.findKingSquare(i),g=f?this.board.getPieceAtSquare(f):void 0;g&&d.push(g.id)}if((e.givesCheck||e.isCheckmate)&&e.checkingKingSq){const f=this.board.getPieceAtSquare(e.checkingKingSq);f&&d.push(f.id);for(const g of e.checkmateVectorSquares){const _=this.board.getPieceAtSquare(g);_&&d.push(_.id)}}if(e.isFork)for(const f of e.forkedSquares){const g=this.board.getPieceAtSquare(f);g&&d.push(g.id)}this.board.isolateCutsceneActors(d),h?(this.vengeanceFlashbacksUsed++,await this.playAvengingComradeSequence(e,r,o,a,l)):e.isCastlingKingside||e.isCastlingQueenside?await this.playCastling(e,r,a,l,c):e.isEnPassant?await this.playEnPassant(e,r,o,a,l,c):e.isCapture?await this.playCombatMatrixDuel(e,r,o,a,l,c):await this.playStandardTraversal(e,r,a,l,c),this.board.setCrimsonWash(0),this.board.setSpeedLines(0),this.board.setChromatic(0),e.isPromotion&&r&&await this.playSunsetAscension(e,r,l),!e.isCheckmate&&!this.skipRequested&&(e.isFork?await this.playForkCallout(e,l):e.isBishopPin?(r&&this.board.setPieceForm(r,"warrior"),await this.showPieceDialogue("b",i,"pin",1.4,l,e)):e.isRookSacrifice?(r&&this.board.setPieceForm(r,"warrior"),await this.showPieceDialogue("r",i,"rook_sacrifice",1.4,l,e)):e.isQueenBait?(r&&this.board.setPieceForm(r,"warrior"),await this.showPieceDialogue("q",i,"queen_bait",1.4,l,e)):e.isEvadingCheck&&n==="k"&&(r&&this.board.setPieceForm(r,"warrior"),await this.showPieceDialogue("k",i,"evade_check",1.3,l,e))),!e.isCheckmate&&e.moveQuality&&!this.skipRequested&&Y.get().narratorEnabled&&await this.playMoveQualityEvent(e,l,c),e.isCheckmate?await this.playCheckmate(e,r,l):e.givesCheck&&await this.playCheckEvent(e,l,c),e.gambitId&&!this.skipRequested&&Y.get().narratorEnabled&&await this.playGambitCallout(e.gambitId,l,c),this.recordUnlocks(e,h)}finally{Ce.globalTimeline.timeScale(1),this.clearTrackedVfx(),this.finalizeVisualState(e,t,l)}}async playStandardTraversal(e,t,n,i,r){if(Le.playSfx("wood_tap"),!t||this.skipRequested)return;const o=e.move.piece,a=.28*Y.getDurationScale();await Ce.to(t.root.position,{x:i.x,z:i.z,duration:a,ease:r===0?"power2.out":"power1.inOut",onUpdate:()=>{const l=Math.min(1,t.root.position.distanceTo(n)/Math.max(.1,i.distanceTo(n)));t.root.position.y=Math.sin(l*Math.PI)*(o==="n"?1.1:.12)}}),t.root.position.y=0}async playAvengingComradeSequence(e,t,n,i,r){const o=e.move.color,a=e.move.piece,l=e.capturedType??"p",c=o==="w"?"b":"w",h=e.avengedAllyType??"p",u=o==="w"?1:-1,d=Ba(a,o,e.toSq),f=dM(a,h,l);if(Le.playSfx("rain_wind"),Le.playSfx("check_heartbeat"),await this.ui.showFlashback(h,o,f.dyingEn,f.dyingJp,3.5*Y.getDurationScale(),Yx()),this.skipRequested||(this.board.setArenaMood("vengeance",i),t&&(this.board.setPieceForm(t,"warrior","awakened",!0),t.isDesperate=!0),n&&this.board.setPieceForm(n,"warrior",e.defenderTier),this.board.dialogueCloseup(i,o==="w"),await this.waitSkippable(.35),await this.ui.showMonologue(a,o,f.reflection,1.95*Y.getDurationScale()),this.skipRequested)||(await this.ui.showMonologue(a,o,f.confrontation,1.8*Y.getDurationScale()),this.skipRequested)||(this.board.setArenaMood("vengeance",r),this.board.dialogueCloseup(r,c==="w"),await this.waitSkippable(.25),await this.ui.showMonologue(l,c,f.killerShun,1.85*Y.getDurationScale()),this.skipRequested))return;if(a==="p"&&l!=="p"){const m=l;this.board.setArenaMood("sunset",i),Le.playSfx("resonance_riser"),this.board.setHeroOrbit(i),await this.ui.showMonologue(a,o,Dd(m,h),2.45*Y.getDurationScale()),this.board.setHeroOrbit(null)}else this.board.setArenaMood(a==="k"?"twilight":"vengeance",i),this.board.dialogueCloseup(i,o==="w"),await this.ui.showMonologue(a,o,f.avengerVow,1.75*Y.getDurationScale());if(this.skipRequested||!t)return;if(a!=="k"&&n){const m=r.clone().sub(i);m.y=0,m.lengthSq()<.01&&m.set(0,0,-u),m.normalize();const p=r.clone().addScaledVector(m,-.82);this.board.setArenaMood("duel",r),this.board.diveToTile(i,r,"dutch",u),Le.playSfx("sword_draw",1.15),await Ce.to(t.root.position,{x:p.x,z:p.z,duration:.24*Y.getDurationScale(),ease:"power3.in"}),Le.playSfx("katana_shing",1.2),this.spawnSparks(p.clone().lerp(r,.5).setY(.68),16770204,8),this.board.shake(.22,.22),await Ce.to(t.root.position,{x:i.x,z:i.z,duration:.22*Y.getDurationScale(),ease:"power2.out"})}if(this.skipRequested)return;this.board.setArenaMood(a==="k"?"twilight":"crimson",i),this.board.diveToTile(i,r,a==="k"?"sky_tilt":"ots",u),Le.playSfx("check_heartbeat"),Le.playSfx("resonance_riser");const g=a==="k"?16770184:16718902,_={val:.2};await Promise.all([this.anticipationCoil(t,r,.65),Ce.to(_,{val:2.35,duration:.72*Y.getDurationScale(),ease:"power2.in",onUpdate:()=>{this.board.setPieceMadAura(t,_.val,g)}})]),this.skipRequested||(await this.performPieceSpecificMultiStepFinisher(a,o,t,n,i,r,d,u),this.board.playBystanderRecoil(r,2.4),await this.hitStopAndImpact(160,2)),await this.triggerCaptureDeath(e,t,n,r,!0)}async playCombatMatrixDuel(e,t,n,i,r,o){const a=e.move.piece,l=e.move.color,c=e.capturedType??"p",h=l==="w"?"b":"w",u=Ba(a,l,e.toSq),d=l==="w"?1:-1,f=e.isUnderdogCapture||e.isSovereignDuel||a==="q"||c==="q"||a==="k";if(this.board.setArenaMood("duel",r),Le.playSfx("sub_bass_drop"),t&&this.board.setPieceForm(t,"warrior",e.moverTierAfter,t.hasComradeScarf),n&&this.board.setPieceForm(n,"warrior",e.defenderTier),a==="p"&&c!=="p"){const m=c,p=r.clone().sub(i);p.y=0,p.lengthSq()<.01&&p.set(0,0,-d),p.normalize();const S=r.clone().addScaledVector(p,-.78),M=r.clone().addScaledVector(p,-1.35);this.skipRequested||(this.board.setArenaMood("duel",r),this.board.dialogueCloseup(r,h==="w"),await this.waitSkippable(.24),await this.ui.showMonologue(c,h,hM(m),1.75*Y.getDurationScale())),t&&n&&!this.skipRequested&&(this.board.setArenaMood("duel",r),this.board.diveToTile(i,r,"dutch",d),Le.playSfx("sword_draw",1.1),await Ce.to(t.root.position,{x:S.x,z:S.z,duration:.28*Y.getDurationScale(),ease:"power3.in"}),Le.playSfx("katana_shing",1.15),this.spawnSparks(S.clone().lerp(r,.5).setY(.65),16770204,8),this.board.shake(.2,.2),await Promise.all([Ce.to(t.root.position,{x:M.x,z:M.z,duration:.26*Y.getDurationScale(),ease:"power2.out"}),Ce.to(n.root.position,{x:r.x+p.x*.2,z:r.z+p.z*.2,duration:.16*Y.getDurationScale(),yoyo:!0,repeat:1})])),this.skipRequested||(this.board.setArenaMood("sunset",M),Le.playSfx("sunset_chime"),this.board.setHeroOrbit(M),await this.ui.showMonologue(a,l,Dd(m,null),2.4*Y.getDurationScale()),this.board.setHeroOrbit(null)),this.skipRequested||(this.board.setArenaMood("duel",r),this.board.dialogueCloseup(r,h==="w"),await this.ui.showMonologue(c,h,uM(m),1.45*Y.getDurationScale())),t&&!this.skipRequested&&(this.board.setArenaMood("crimson",r),this.board.setPieceMadAura(t,1,16765530),await this.anticipationCoil(t,r,.45),this.ui.showKanji("下剋上","#ffd84d",820),await this.performPieceSpecificMultiStepFinisher(a,l,t,n,M,r,u,d),this.board.playBystanderRecoil(r,2.2),await this.hitStopAndImpact(145,2)),await this.triggerCaptureDeath(e,t,n,r,!0);return}const g=lM(a,c,e);this.skipRequested||(this.board.dialogueCloseup(r,h==="w"),await this.waitSkippable(.24),await this.ui.showMonologue(g.opening[0].speaker==="defender"?c:a,g.opening[0].speaker==="defender"?h:l,g.opening[0].line,1.45*Y.getDurationScale())),this.skipRequested||(this.board.setArenaMood("duel",i),this.board.dialogueCloseup(i,l==="w"),await this.ui.showMonologue(g.opening[1].speaker==="attacker"?a:c,g.opening[1].speaker==="attacker"?l:h,g.opening[1].line,1.45*Y.getDurationScale()));let _=i.clone();if(t&&n&&!this.skipRequested){const m=r.clone().sub(i);m.y=0,m.lengthSq()<.01&&m.set(0,0,-d),m.normalize();const p=r.clone().addScaledVector(m,-.78),S=r.clone().addScaledVector(m,-1.35);_=S,this.board.setArenaMood("duel",r),this.board.diveToTile(i,r,"dutch",d),Le.playSfx("sword_draw",1.1),await Ce.to(t.root.position,{x:p.x,z:p.z,duration:.28*Y.getDurationScale(),ease:"power3.in"}),Le.playSfx("katana_shing",1.15),this.spawnSparks(p.clone().lerp(r,.5).setY(.65),16770204,6),this.board.shake(.18,.18),await Promise.all([Ce.to(t.root.position,{x:S.x,z:S.z,duration:.24*Y.getDurationScale(),ease:"power2.out"}),Ce.to(n.root.position,{x:r.x+m.x*.22,z:r.z+m.z*.22,duration:.16*Y.getDurationScale(),yoyo:!0,repeat:1})])}this.skipRequested||(this.board.dialogueCloseup(r,h==="w"),await this.ui.showMonologue(c,h,g.clash[0].line,1.45*Y.getDurationScale())),this.skipRequested||(this.board.dialogueCloseup(_,l==="w"),await this.ui.showMonologue(a,l,g.clash[1].line,1.45*Y.getDurationScale())),t&&!this.skipRequested&&(this.board.setArenaMood(f?"crimson":"duel",r),f&&this.board.setPieceMadAura(t,1.35,u.getHex()),await this.anticipationCoil(t,r,.42),e.isUnderdogCapture&&this.ui.showKanji("下剋上","#ffd84d",750),await this.performPieceSpecificMultiStepFinisher(a,l,t,n,_,r,u,d),this.board.playBystanderRecoil(r,2.2),await this.hitStopAndImpact(f?145:120,2)),await this.triggerCaptureDeath(e,t,n,r,f)}async performPassThroughDuelFinisher(e,t,n,i,r,o){const a=Y.getDurationScale(),l=i.clone().sub(n);l.y=0,l.lengthSq()<.01&&l.set(0,0,-o),l.normalize();const c=new N(-l.z,0,l.x),h=n.clone().lerp(i,.45).addScaledVector(c,.55*o),u=i.clone().addScaledVector(l,.65);this.board.diveToTile(n,i,"dutch",o),await Promise.all([Ce.to(e.root.position,{x:h.x,z:h.z,duration:.18*a,ease:"power2.out"}),t?Ce.to(t.root.position,{x:i.x-l.x*.35,z:i.z-l.z*.35,duration:.2*a,ease:"power2.in"}):Promise.resolve()]),Le.playSfx("katana_shing",1.2),this.board.setSpeedLines(.7),await Ce.to(e.root.position,{x:u.x,z:u.z,duration:.2*a,ease:"expo.in"}),t&&t.root.position.copy(i),this.spawnSlashArc(i.clone().setY(.68),r,36),this.spawnSlashArc(i.clone().setY(.68),new Pe(16777215),-36),this.spawnSparks(i.clone().setY(.62),r,6)}async performPieceSpecificMultiStepFinisher(e,t,n,i,r,o,a,l){const c=Y.getDurationScale(),h=o.clone().sub(r);if(h.y=0,h.lengthSq()<.01&&h.set(0,0,-l),h.normalize(),e==="p"){await this.performPassThroughDuelFinisher(n,i,r,o,a,l);return}if(e==="n"){this.board.diveToTile(r,o,"sky_tilt",l),Le.playSfx("sword_draw",1.25),await Ce.to(n.mat.uniforms.uAlpha,{value:.08,duration:.18*c});const u=o.clone().addScaledVector(h,1.05);n.root.position.set(u.x,1.35,u.z),await Ce.to(n.mat.uniforms.uAlpha,{value:1,duration:.14*c}),Le.playSfx("katana_shing",1.2),this.board.setSpeedLines(.6),await Ce.to(n.root.position,{x:o.x,z:o.z,duration:.28*c,ease:"power2.in",onUpdate:()=>{const d=Math.min(1,n.root.position.distanceTo(u)/Math.max(.1,o.distanceTo(u)));n.root.position.y=Math.cos(d*Math.PI*.5)*1.35}}),n.root.position.y=0,this.spawnSlashArc(o.clone().setY(.72),a,46),this.spawnSlashArc(o.clone().setY(.72),a,-46);return}if(e==="b"){const u=r.clone().addScaledVector(h,-.5);this.board.longLensBoardShot(u,o),await Ce.to(n.root.position,{x:u.x,z:u.z,duration:.22*c}),Le.playSfx("beam_fire");const d=this.trackVfx(this.spawnBeam(u.clone().setY(.72),o.clone().setY(.72),a,.11));i&&await Ce.to(i.root.position,{x:o.x+h.x*.35,z:o.z+h.z*.35,duration:.24*c}),await Ce.to(n.root.position,{x:o.x,z:o.z,duration:.28*c,ease:"power2.out"}),this.board.vfxGroup.remove(d);return}if(e==="r"){this.board.diveToTile(r,o,"low_front",l),i&&(await Ce.to(i.root.position,{x:r.x+h.x*.35,z:r.z+h.z*.35,duration:.18*c,ease:"power2.in"}),Le.playSfx("impact_boom",.9),this.board.shake(.18,.18),await Ce.to(i.root.position,{x:o.x,z:o.z,duration:.22*c,ease:"power2.out"})),Le.playSfx("steam_roar"),await Ce.to(n.root.position,{x:o.x,z:o.z,duration:.28*c,ease:"power3.in"}),this.spawnShockwave(o,a,2);return}if(e==="q"){this.board.orbitAroundTarget(o,t==="w"?.6:-.6,3.2,1.45,5*l,31),await Ce.to(n.root.position,{y:.72,duration:.24*c,ease:"power2.out"}),i&&(await Ce.to(i.root.position,{x:r.x+h.x*.25,z:r.z+h.z*.25,duration:.2*c}),i.root.position.copy(o)),Le.playSfx("katana_shing",.95),await Ce.to(n.root.position,{x:o.x,y:0,z:o.z,duration:.26*c,ease:"expo.in"}),this.spawnSlashArc(o.clone().setY(.8),a,42),this.spawnSlashArc(o.clone().setY(.8),new Pe(16777215),-42);return}await this.performKingDivineJudgement(t,n,i,r,o,l)}async performKingDivineJudgement(e,t,n,i,r,o){const a=Y.getDurationScale(),l=Jx();this.board.setArenaMood("twilight",r),this.board.diveToTile(i,r,"sky_tilt",o),this.ui.showKanji("神罰","#ffe388",1100),Le.playSfx("resonance_riser"),Le.playSfx("gravity_warp");const c=(S,M,y)=>{const E=new mn({map:l,transparent:!0,opacity:y,blending:Rs,depthWrite:!1,side:jn}),C=this.trackVfx(new xt(new ui(S,S),E));return C.rotation.x=-Math.PI*.5,C.position.set(r.x,M,r.z),C.scale.setScalar(.06),{mesh:C,mat:E}},h=c(5.6,6.2,.95),u=c(3.4,5.85,.88),d=c(2.7,.04,.92),f=[];for(let S=0;S<3;S++){const M=new mn({color:S===1?10414335:16770184,transparent:!0,opacity:.85,blending:Rs,depthWrite:!1}),y=this.trackVfx(new xt(new Na(.95+S*.25,.032,8,36),M));y.rotation.x=Math.PI*.5,y.position.set(r.x,.1+S*.2,r.z),f.push(y),Ce.to(y.position,{y:5.85,duration:(.48+S*.08)*a,ease:"power2.in"}),Ce.to(M,{opacity:0,duration:.55*a})}if(await Promise.all([Ce.to(h.mesh.scale,{x:1,y:1,z:1,duration:.45*a,ease:"back.out(1.4)"}),Ce.to(u.mesh.scale,{x:1,y:1,z:1,duration:.48*a,ease:"back.out(1.6)"}),Ce.to(d.mesh.scale,{x:1,y:1,z:1,duration:.42*a,ease:"back.out(1.5)"}),Ce.to(h.mesh.rotation,{z:Math.PI*1.4,duration:1.35*a,ease:"none"}),Ce.to(u.mesh.rotation,{z:-Math.PI*1.8,duration:1.35*a,ease:"none"}),Ce.to(d.mesh.rotation,{z:Math.PI*1.1,duration:1.35*a,ease:"none"}),this.waitSkippable(.55)]),this.skipRequested)return;Le.playSfx("beam_fire",.85),Le.playSfx("ultimate_impact"),this.board.setSpeedLines(.85),this.board.setChromatic(.85),this.board.shake(.45,.45);const g=new mn({color:16777215,transparent:!0,opacity:.98,blending:Rs,depthWrite:!1}),_=new mn({color:16767334,transparent:!0,opacity:.78,blending:Rs,depthWrite:!1}),m=this.trackVfx(new xt(new mr(.24,.28,6.2,16),g));m.position.set(r.x,3.1,r.z),m.scale.set(.15,1,.15);const p=this.trackVfx(new xt(new mr(.66,.78,6.2,20),_));p.position.set(r.x,3.1,r.z),p.scale.set(.2,1,.2),this.spawnShockwave(r,new Pe(16770184),3.6),this.spawnShockwave(r,new Pe(10414335),2.5),this.spawnSparks(r.clone().setY(.7),16770184,12),n&&(n.mat.uniforms.uHitFlash.value=1,Ce.to(n.root.position,{y:-.18,duration:.25*a,ease:"power2.in"})),await Promise.all([Ce.to(m.scale,{x:1.45,z:1.45,duration:.16*a,ease:"expo.out"}),Ce.to(p.scale,{x:1.5,z:1.5,duration:.18*a,ease:"expo.out"})]),await this.waitSkippable(.28),await Promise.all([Ce.to(m.scale,{x:.01,z:.01,duration:.24*a,ease:"power2.in"}),Ce.to(p.scale,{x:.01,z:.01,duration:.26*a,ease:"power2.in"}),Ce.to(g,{opacity:0,duration:.24*a}),Ce.to(_,{opacity:0,duration:.26*a}),Ce.to(h.mat,{opacity:0,duration:.32*a}),Ce.to(u.mat,{opacity:0,duration:.32*a}),Ce.to(d.mat,{opacity:0,duration:.32*a}),Ce.to(t.root.position,{x:r.x,z:r.z,duration:.34*a,ease:"power2.out"})]),this.board.setChromatic(0),this.board.setSpeedLines(0),this.board.vfxGroup.remove(m,p,h.mesh,u.mesh,d.mesh,...f)}async triggerCaptureDeath(e,t,n,i,r){if(Le.playSfx("impact_boom"),this.board.shake(r?.32:.2,.24),this.board.setSpeedLines(0),t&&(this.board.setPieceMadAura(t,0),await Ce.to(t.root.position,{x:i.x,z:i.z,duration:.18,ease:"power2.out"})),n&&(n.mat.uniforms.uHitFlash.value=1),await this.waitSkippable(.16),n){if(!this.skipRequested){this.board.setArenaMood("duel",i),n.mat.uniforms.uHitFlash.value=.18,n.quad.position.y=.36;const o=cM(n.type,e);this.board.dialogueCloseup(i,n.color==="w"),await this.ui.showMonologue(n.type,n.color,o,1.55*Y.getDurationScale())}if(!this.skipRequested){const o=n.type==="p"?new Pe(14464100):n.type==="n"?new Pe(7228159):n.type==="r"?new Pe(14243878):new Pe(10179816);n.mat.uniforms.uDissolveColor.value.copy(o),n.type==="r"&&Le.playSfx("stone_rumble",1.1),await Ce.to(n.mat.uniforms.uDissolve,{value:1,duration:.65*Y.getDurationScale(),ease:"power1.in",onUpdate:()=>{(n.type==="b"||n.type==="p")&&(n.root.position.y+=.01)}})}this.board.removePieceById(n.id)}this.board.setChromatic(0)}async playSunsetAscension(e,t,n){const i=e.move.color,r=fM(e.fallenAlliesList),o=e.move.color==="w"?"e1":"e8",a=this.board.squareToWorld(o);if(this.board.setPieceForm(t,"warrior","awakened",t.hasComradeScarf),this.board.setArenaMood("sunset",n),this.board.setSunsetGlow(.65),Le.playSfx("sunset_chime"),this.board.diveToTile(n,n,"low_front",i==="w"?1:-1),await this.waitSkippable(.65),this.skipRequested||(this.board.longLensBoardShot(a,n),await this.ui.showMonologue("k",i,r.kingMonologue,3.2*Y.getDurationScale())),!this.skipRequested&&!this.promotionFlashbackUsed){this.promotionFlashbackUsed=!0;const c=r.flashbacks.map((h,u)=>({...h,mangaUrl:Kx(u,h.type)}));await this.ui.showAscensionFlashback(c,2.2*Y.getDurationScale())}this.skipRequested||(this.ui.showKanji("覚醒昇格","#ffd84d",950),this.spawnShockwave(n,new Pe(16769126),11),this.board.clearBoardMarks(),this.board.setArenaMood("twilight",n),this.board.setSunsetGlow(.3),await this.waitSkippable(.45));const l=e.move.promotion??"q";this.board.replacePieceType(t,l,"ascended"),this.board.setPieceForm(t,"warrior","ascended"),Le.playSfx("sunset_chime",1.15),this.skipRequested||(t.root.position.y=1.25,this.board.orbitAroundTarget(n,.4,2.8,1.35,5,31),await Ce.to(t.root.position,{y:0,duration:.72*Y.getDurationScale(),ease:"power2.out"}),await this.ui.showMonologue(l,i,r.queenRebirth,1.8*Y.getDurationScale())),this.board.setSunsetGlow(0)}async playCastling(e,t,n,i,r){const o=e.fromSq[1],a=`${e.isCastlingKingside?"h":"a"}${o}`,l=`${e.isCastlingKingside?"f":"d"}${o}`,c=this.board.getPieceAtSquare(a),h=e.move.color,u=pM(e.isCastlingQueenside);this.board.setArenaMood("duel",i),Le.playSfx("stone_rumble"),t&&this.board.setPieceForm(t,"warrior"),c&&(this.board.setPieceForm(c,"warrior"),c.isAnimating=!0);const d=n.clone().lerp(i,.5);this.board.diveToTile(n,i,"low_front",r===0?1:-1);const f=this.trackVfx(new xt(new ri(e.isCastlingQueenside?2.2:1.7,1.55,.32),new Jr({color:7301212,emissive:9400360,emissiveIntensity:.25})));if(f.position.set(d.x,-.85,d.z),!this.skipRequested){const g=this.board.squareToWorld(l);await Promise.all([Ce.to(f.position,{y:.76,duration:.48*Y.getDurationScale(),ease:"back.out(1.4)"}),t?Ce.to(t.root.position,{x:i.x,z:i.z,duration:.48*Y.getDurationScale()}):Promise.resolve(),c?Ce.to(c.root.position,{x:g.x,z:g.z,duration:.48*Y.getDurationScale()}):Promise.resolve()]),this.board.shake(.24,.28),this.board.dialogueCloseup(g,h==="w"),await this.ui.showMonologue("r",h,u.rookLine,1.85*Y.getDurationScale()),this.skipRequested||(this.board.dialogueCloseup(i,h==="w"),await this.ui.showMonologue("k",h,u.kingReply,1.45*Y.getDurationScale()))}this.board.vfxGroup.remove(f),c&&(c.square=l,c.root.position.copy(this.board.squareToWorld(l)),this.board.setPieceForm(c,"classic"),c.isAnimating=!1)}async playCheckmate(e,t,n){const i=e.checkingKingSq??e.toSq,r=this.board.squareToWorld(i),o=e.checkingKingSq?this.board.getPieceAtSquare(e.checkingKingSq):void 0,a=e.move.color==="w"?"b":"w",l=e.move.color;this.board.setArenaMood("crimson",r),t&&this.board.setPieceForm(t,"warrior","awakened"),o&&this.board.setPieceForm(o,"warrior","awakened"),this.board.spawnCheckmateVectors(e.checkmateVectorSquares,i),Le.playSfx("sub_bass_drop"),this.board.orbitAroundTarget(r,.5,4,2.2,-6,34),await this.waitSkippable(.75),!this.skipRequested&&t&&(this.board.setPieceMadAura(t,2.1,16765514),await this.anticipationCoil(t,r,.55),this.ui.showKanji("詰み","#ffe048",950),this.board.setSpeedLines(.7),await this.performPieceSpecificMultiStepFinisher(e.move.piece,l,t,o,n,r,new Pe(16765514),1),await this.hitStopAndImpact(165,3),Le.playSfx("ultimate_impact"),this.board.shake(.46,.45),this.board.setPieceMadAura(t,0)),e.move.piece==="p"&&!this.skipRequested&&await this.ui.showMonologue("p",l,{nameEn:"Fallen Vanguard Spirits",nameJp:"戦友たちの魂",titleEn:"Underdog Checkmate",titleJp:"下剋上チェックメイト",en:"We did it.",jp:"やったな……みんな。"},1.35*Y.getDurationScale()),this.board.setSpeedLines(0),this.board.setArenaMood("twilight",r),Le.playSfx("rain_wind"),Le.playSfx("sunset_chime",.85),o&&!this.skipRequested&&(o.quad.position.y=.36,this.board.dialogueCloseup(r,a==="w"),await this.ui.showMonologue("k",a,gM(),2.6*Y.getDurationScale())),o&&!this.skipRequested&&(this.board.zenithCraneUp(r),o.mat.uniforms.uDissolveColor.value.setHex(16770714),await Ce.to(o.mat.uniforms.uDissolve,{value:1,duration:.95*Y.getDurationScale(),onUpdate:()=>{o.root.position.y+=.015}}),o.root.visible=!1),!this.skipRequested&&Y.get().narratorEnabled&&await this.showNarrator(kd("checkmate",e),1.6)}async playCheckEvent(e,t,n){Le.playSfx("check_heartbeat"),this.skipRequested||(this.board.setChromatic(.75),this.ui.showKanji("危","#ff2038",550));const i=e.move.piece,r=e.move.color,o=this.board.getPieceById(e.moverId),a=e.checkingKingSq?this.board.squareToWorld(e.checkingKingSq):t,l=r==="w"?"b":"w",c=e.checkingKingSq?this.board.getPieceAtSquare(e.checkingKingSq):void 0;o&&this.board.setPieceForm(o,"warrior"),c&&this.board.setPieceForm(c,"warrior");const h=this.trackVfx(n===0?this.spawnBeam(t.clone().setY(.75),a.clone().setY(.75),new Pe(16719406),.05):this.spawnBeam(a.clone().setY(3.6),a.clone().setY(.2),new Pe(16719406),.06));this.board.shake(.18,.22),await this.waitSkippable(.26),this.skipRequested||(this.board.dialogueCloseup(t,r==="w"),await this.ui.showMonologue(i,r,nh(i,"check",e),1.25*Y.getDurationScale())),this.skipRequested||(this.board.diveToTile(t,a,"ots",l==="w"?1:-1),await this.ui.showMonologue("k",l,mM(),1.25*Y.getDurationScale())),this.board.vfxGroup.remove(h),this.board.setChromatic(0)}async playEnPassant(e,t,n,i,r,o){this.board.setArenaMood("duel",r),t&&this.board.setPieceForm(t,"warrior"),n&&this.board.setPieceForm(n,"warrior");const a=e.enPassantCapturedSq?this.board.squareToWorld(e.enPassantCapturedSq):r;this.board.diveToTile(i,a,"dutch",o===0?-1:1),await this.anticipationCoil(t,a,.35),Le.playSfx("katana_shing",1.15),this.board.setSpeedLines(.7),t&&await Ce.to(t.root.position,{x:r.x,z:r.z,duration:.22*Y.getDurationScale(),ease:"power4.in"}),this.spawnSlashArc(a.clone().setY(.65),new Pe(5105407),35),await this.hitStopAndImpact(120,2),e.enPassantCapturedSq&&this.board.addBoardMark(e.enPassantCapturedSq,5105407,!0),n&&(await Ce.to(n.mat.uniforms.uDissolve,{value:1,duration:.45*Y.getDurationScale()}),this.board.removePieceById(n.id)),this.board.setSpeedLines(0),await this.showPieceDialogue("p",e.move.color,"en_passant",1.35,r,e)}async playForkCallout(e,t){const n=[];for(const i of e.forkedSquares){const r=this.board.squareToWorld(i);n.push(this.trackVfx(this.spawnBeam(t.clone().setY(.65),r.clone().setY(.65),new Pe(16732710),.05)))}Le.playSfx("sword_draw",1.2),await this.showPieceDialogue(e.move.piece,e.move.color,"fork",1.35,t,e);for(const i of n)this.board.vfxGroup.remove(i)}async playMoveQualityEvent(e,t,n){const i=e.moveQuality,r=kd(i,e);i==="brilliant"?(Le.playSfx("glass_shatter"),this.board.whipPanTo(t,2.7,1.5,n===0?12:-12,32,7.5),this.board.addBoardMark(e.toSq,3074303,!1),this.ui.showKanji("!!","#33f0ff",720),this.board.triggerImpactFrame(.11,!1),this.board.shake(.28,.3),await this.showNarrator(r,1.45)):i==="excellent"?(Le.playSfx("katana_shing",1.2),this.ui.showKanji("!","#52f294",520),await this.showNarrator(r,1.25)):i==="blunder"&&(Le.playSfx("check_heartbeat"),this.board.shake(.24,.28),this.board.setChromatic(.75),this.ui.showKanji("??","#ff283c",680),await this.showNarrator(r,1.45),this.board.setChromatic(0))}async playGambitCallout(e,t,n){const i=wp(e);i&&(await this.board.fadeToBlack(.14),this.board.whipPanTo(t,2.8,1.5,n===0?10:-10,32,7.5),Le.playSfx("sub_bass_drop"),await this.board.fadeFromBlack(.16),this.ui.showKanji(i.kanji,"#ffd84d",760),this.board.triggerImpactFrame(.1,!1),this.board.shake(.22,.25),await this.showNarrator({kanji:i.kanji,voiceClip:"narrator_gong",en:`${i.nameEn}! ${i.loreEn}`,jp:`『${i.nameJp}』——${i.loreJp}`},1.75))}finalizeVisualState(e,t,n){var o;e.capturedId>=0&&this.board.removePieceById(e.capturedId);const i=this.board.getPieceById(e.moverId);if(i&&(i.square=e.toSq,i.root.position.copy(n),i.quad.rotation.z=0,i.mat.uniforms.uHitFlash.value=0,i.mat.uniforms.uDissolve.value=0,i.mat.uniforms.uAlpha.value=1,e.isPromotion&&e.move.promotion&&this.board.replacePieceType(i,e.move.promotion,"ascended"),i.isAnimating=!1),e.isCastlingKingside||e.isCastlingQueenside){const a=e.fromSq[1],l=`${e.isCastlingKingside?"f":"d"}${a}`,c=t.getPieceAt(l);if(c){const h=this.board.getPieceById(c.id);h&&(h.square=l,h.root.position.copy(this.board.squareToWorld(l)),h.isAnimating=!1)}}const r=e.isCheckmate&&e.checkingKingSq?((o=this.board.getPieceAtSquare(e.checkingKingSq))==null?void 0:o.id)??-1:-1;this.board.restoreAllPiecesVisibility(r>=0?[r]:[]),this.board.setLastMoveSquares(e.fromSq,e.toSq,e.givesCheck?e.checkingKingSq:null),this.board.syncAllVisualAttributes(t.getVisualPieces(),t.getTension(),t.isDesperate("w"),t.isDesperate("b")),e.isCheckmate||(this.board.clearCheckmateVectors(),this.board.setArenaMood("neutral")),this.board.setHeroOrbit(null),this.board.resetCameraToNeutral(6.5),this.board.clearScreenFx(),this.ui.hideDialogue()}async showPieceDialogue(e,t,n,i,r,o){if(this.skipRequested)return;this.board.dialogueCloseup(r,t==="w");const a=nh(e,n,o);await this.ui.showMonologue(e,t,a,i*Y.getDurationScale())}async showNarrator(e,t){this.skipRequested||!Y.get().narratorEnabled||(this.board.setVignette(.86),Le.playNarratorCue(e.voiceClip),await this.ui.showNarrator(e,t*Y.getDurationScale()),this.board.setVignette(0))}recordUnlocks(e,t){e.isUnderdogCapture&&Y.unlockPlay("giant_slayer"),(e.isCastlingKingside||e.isCastlingQueenside)&&Y.unlockPlay("castling"),e.isEnPassant&&Y.unlockPlay("en_passant"),e.isPromotion&&Y.unlockPlay("promotion"),e.isFork&&Y.unlockPlay("fork"),e.isSovereignDuel&&Y.unlockPlay("sovereign_duel"),e.moveQuality==="brilliant"&&Y.unlockPlay("brilliant_move"),e.moveQuality==="blunder"&&Y.unlockPlay("blunder"),e.isCheckmate&&Y.unlockPlay("checkmate"),t&&Y.unlockPlay("vengeance_oath"),e.ultimateArtId==="combo_twin_vector"||e.ultimateArtId==="combo_bastion_counter"?Y.unlockPlay("duo_resonance"):e.ultimateArtId&&Y.unlockPlay("ultimate_art"),e.gambitId&&Y.unlockPlay(e.gambitId)}spawnBeam(e,t,n,i){const r=e.distanceTo(t),o=new xt(new mr(i,i,Math.max(r,.1),10),new mn({color:n,transparent:!0,opacity:.9}));return o.position.copy(e).lerp(t,.5),o.lookAt(t),o.rotateX(Math.PI*.5),this.board.vfxGroup.add(o),o}spawnSlashArc(e,t,n){const i=this.trackVfx(new xt(new ri(2.1,.06,.03),new mn({color:t,transparent:!0,opacity:.96})));i.position.copy(e),i.rotation.set(0,0,$t.degToRad(n)),i.scale.set(.2,1.3,1),Ce.to(i.scale,{x:1.45,y:.15,duration:.24,ease:"expo.out"}),Ce.to(i.material,{opacity:0,duration:.26,onComplete:()=>{this.board.vfxGroup.remove(i)}})}spawnShockwave(e,t,n){const i=this.trackVfx(new xt(new Na(.44,.03,8,28),new mn({color:t,transparent:!0,opacity:.88})));i.rotation.x=Math.PI*.5,i.position.set(e.x,.05,e.z),i.scale.setScalar(.25),Ce.to(i.scale,{x:n,y:n,z:.4,duration:.36,ease:"power2.out"}),Ce.to(i.material,{opacity:0,duration:.38,onComplete:()=>{this.board.vfxGroup.remove(i)}})}spawnSparks(e,t,n){const i=t instanceof Pe?t:new Pe(t),r=new ri(.05,.05,.05);for(let o=0;o<n;o++){const a=new mn({color:i,transparent:!0,opacity:.92}),l=this.trackVfx(new xt(r,a));l.position.copy(e);const c=e.clone().add(new N((Math.random()-.5)*2,.35+Math.random()*1.2,(Math.random()-.5)*2));Ce.to(l.position,{x:c.x,y:c.y,z:c.z,duration:.24+Math.random()*.14,ease:"power2.out"}),Ce.to(a,{opacity:0,duration:.32,onComplete:()=>{this.board.vfxGroup.remove(l)}})}}}const bM="2026.12.14",jl={p:"⚔️",n:"🥷",b:"🔮",r:"🛡️",q:"👑",k:"⚜️"};class SM{constructor(e,t){D(this,"root");D(this,"hooks");D(this,"hudBar");D(this,"turnLbl");D(this,"matLbl");D(this,"tensionLbl");D(this,"tensionFill");D(this,"evalBar");D(this,"evalWhite");D(this,"statusBanner");D(this,"undoBtn");D(this,"bookBtn");D(this,"settingsBtn");D(this,"menuBtn");D(this,"roomHudBadge");D(this,"unlockToast");D(this,"titleModal");D(this,"sideBtn");D(this,"intelSlider");D(this,"intelValLbl");D(this,"startBtn");D(this,"roomsBtn");D(this,"titleBookBtn");D(this,"titleSettingsBtn");D(this,"roomModal");D(this,"roomCloseBtn");D(this,"hostModePvpBtn");D(this,"hostModeCpuBtn");D(this,"hostCreateBtn");D(this,"roomActiveBox");D(this,"roomCodeDisplay");D(this,"roomPeersLbl");D(this,"roomCopyBtn");D(this,"roomStartBtn");D(this,"roomLeaveBtn");D(this,"roomCodeInput");D(this,"roomJoinBtn");D(this,"roomWatchBtn");D(this,"roomStatusLbl");D(this,"selectedHostMode","pvp");D(this,"settingsModal");D(this,"skinButtons",{});D(this,"qualityButtons",{});D(this,"musicBtn");D(this,"sfxBtn");D(this,"narratorBtn");D(this,"langBtn");D(this,"pacingBtn");D(this,"settingsCloseBtn");D(this,"playbookModal");D(this,"playbookList");D(this,"playbookProgress");D(this,"playbookCloseBtn");D(this,"promoModal");D(this,"promoRow");D(this,"endModal");D(this,"endTitle");D(this,"endSub");D(this,"rematchBtn");D(this,"endMenuBtn");D(this,"dialogueLayer");D(this,"kanjiStamp");D(this,"narratorKanji");D(this,"cutinCard");D(this,"cutinIcon");D(this,"cutinName");D(this,"cutinTitle");D(this,"captionBox");D(this,"skipBtn");D(this,"flashbackOverlay");D(this,"fbTag");D(this,"fbIcon");D(this,"fbMangaImg");D(this,"fbText");D(this,"dialogueSkipped",!1);this.root=e,this.hooks=t,this.buildDOM(),this.refreshTexts(),Y.subscribe(()=>this.refreshTexts()),Y.onUnlock(n=>this.showUnlockToast(n))}buildDOM(){this.root.innerHTML=`
      <!-- Top In-Match HUD -->
      <div class="hud-bar interactive hidden" id="hud-bar">
        <div class="hud-row">
          <span class="turn-badge" id="turn-lbl">WHITE TURN</span>
          <span class="mat-badge" id="mat-lbl">EVEN</span>
          <div class="tension-wrap">
            <span class="tension-label" id="tension-lbl">TENSION 0%</span>
            <div class="tension-track"><div class="tension-fill" id="tension-fill"></div></div>
          </div>
        </div>
        <div class="hud-actions">
          <button class="btn" id="undo-btn">UNDO</button>
          <button class="btn" id="book-btn">PLAYBOOK</button>
          <button class="btn" id="settings-btn">SETTINGS</button>
          <button class="btn btn-accent hidden" id="room-hud-badge"></button>
          <button class="btn" id="menu-btn">MENU</button>
        </div>
      </div>

      <div class="status-banner hidden" id="status-banner"></div>
      <div class="eval-bar hidden" id="eval-bar"><div class="eval-white" id="eval-white"></div></div>
      <div class="unlock-toast hidden" id="unlock-toast"></div>

      <!-- Title Menu -->
      <div class="modal-backdrop interactive hidden" id="title-modal">
        <div class="card">
          <h1 class="title-main">CHESS 2</h1>
          <p class="title-sub">ANIME BATTLE CHESS  //  WEB 3D  //  v${bM}</p>
          <button class="btn" id="side-btn"></button>
          <div class="setting-row">
            <div class="setting-header">
              <span id="intel-title-lbl">CPU Intelligence Age</span>
              <span id="intel-val-lbl" style="color: var(--gold)">28 yo</span>
            </div>
            <input type="range" min="5" max="99" value="28" class="intel-slider" id="intel-slider" />
          </div>
          <div class="grid-2">
            <button class="btn" id="title-book-btn"></button>
            <button class="btn" id="title-settings-btn"></button>
          </div>
          <button class="btn btn-accent" id="rooms-btn">MULTIPLAYER / SPECTATE</button>
          <button class="btn btn-primary" id="start-btn"></button>
        </div>
      </div>

      <!-- Multiplayer & Spectate Rooms Modal -->
      <div class="modal-backdrop interactive hidden" id="room-modal">
        <div class="card">
          <div class="setting-header">
            <h2 style="margin:0;color:var(--gold);font-size:20px">LOCAL HOST / SPECTATE</h2>
            <button class="btn" id="room-close-btn">CLOSE</button>
          </div>

          <div class="setting-row">
            <div class="setting-header"><span style="color:var(--cyan)">HOST A ROOM ON THIS DEVICE</span></div>
            <div class="grid-2">
              <button class="btn btn-accent" id="host-mode-pvp">Play vs Guest</button>
              <button class="btn" id="host-mode-cpu">CPU Battle (Watch)</button>
            </div>
            <button class="btn btn-primary" id="host-create-btn">CREATE & HOST ROOM</button>
          </div>

          <div class="room-active-box hidden" id="room-active-box">
            <div class="room-code-big" id="room-code-display">----</div>
            <div class="room-peers-lbl" id="room-peers-lbl">Waiting for players or spectators...</div>
            <div class="grid-2">
              <button class="btn" id="room-copy-btn">COPY CODE / LINK</button>
              <button class="btn" id="room-leave-btn">LEAVE ROOM</button>
            </div>
            <button class="btn btn-primary hidden" id="room-start-btn">START HOSTED BATTLE</button>
          </div>

          <div class="setting-row" style="border-top:1px solid rgba(255,255,255,0.12);padding-top:12px">
            <div class="setting-header"><span style="color:var(--cyan)">JOIN OR SPECTATE BY CODE</span></div>
            <input type="text" maxlength="6" placeholder="ENTER ROOM CODE (e.g. K7M9)" class="room-code-input" id="room-code-input" />
            <div class="grid-2">
              <button class="btn" id="room-join-btn">JOIN AS OPPONENT</button>
              <button class="btn btn-accent" id="room-watch-btn">SPECTATE BATTLE</button>
            </div>
          </div>

          <div class="room-status-lbl" id="room-status-lbl">No active room. Auto-join enabled (no host approval needed).</div>
        </div>
      </div>

      <!-- Settings Modal -->
      <div class="modal-backdrop interactive hidden" id="settings-modal">
        <div class="card">
          <div class="setting-header">
            <h2 style="margin:0;color:var(--gold)" id="settings-heading">SETTINGS</h2>
            <button class="btn" id="settings-close-btn">CLOSE</button>
          </div>
          <div class="setting-row">
            <div class="setting-header"><span id="skin-lbl">Piece Design</span></div>
            <div class="grid-2">
              <button class="btn" data-skin="dual_form" id="skin-dual_form">Dual-Form</button>
              <button class="btn" data-skin="manga_ink" id="skin-manga_ink">Manga Ink</button>
              <button class="btn" data-skin="cursed_crystal" id="skin-cursed_crystal">Cursed Crystal</button>
              <button class="btn" data-skin="classic" id="skin-classic">Classic</button>
            </div>
          </div>
          <div class="setting-row">
            <div class="setting-header"><span id="qual-lbl">Graphics Quality</span></div>
            <div class="grid-3">
              <button class="btn" data-qual="high" id="qual-high">High</button>
              <button class="btn" data-qual="balanced" id="qual-balanced">Balanced</button>
              <button class="btn" data-qual="low" id="qual-low">Low (Fast)</button>
            </div>
          </div>
          <div class="grid-3">
            <button class="btn" id="music-btn"></button>
            <button class="btn" id="sfx-btn"></button>
            <button class="btn" id="narrator-btn"></button>
          </div>
          <div class="grid-2">
            <button class="btn" id="lang-btn"></button>
            <button class="btn" id="pacing-btn"></button>
          </div>
        </div>
      </div>

      <!-- Playbook Modal -->
      <div class="modal-backdrop interactive hidden" id="playbook-modal">
        <div class="card" style="max-width: 680px">
          <div class="setting-header">
            <h2 style="margin:0;color:var(--gold);font-size:20px" id="pb-title">PLAYBOOK</h2>
            <span id="pb-progress" style="color:var(--cyan);font-weight:800">0 / 17</span>
            <button class="btn" id="pb-close-btn">CLOSE</button>
          </div>
          <div class="playbook-list" id="playbook-list"></div>
        </div>
      </div>

      <!-- Promotion Modal -->
      <div class="modal-backdrop interactive hidden" id="promo-modal">
        <div class="card">
          <h2 style="margin:0;text-align:center;color:var(--gold)" id="promo-title">ASCENSION // CHOOSE PROMOTION</h2>
          <div class="grid-2" id="promo-row"></div>
        </div>
      </div>

      <!-- Match End Modal -->
      <div class="modal-backdrop interactive hidden" id="end-modal">
        <div class="card" style="text-align:center">
          <h1 style="margin:0;color:var(--gold);font-size:38px" id="end-title">CHECKMATE</h1>
          <p style="margin:0;font-size:17px" id="end-sub"></p>
          <div class="grid-2">
            <button class="btn btn-primary" id="rematch-btn">REMATCH</button>
            <button class="btn" id="end-menu-btn">MENU</button>
          </div>
        </div>
      </div>

      <!-- Dialogue & Cut-In Layer -->
      <div class="dialogue-layer hidden" id="dialogue-layer">
        <div class="kanji-stamp hidden" id="kanji-stamp"></div>
        <div class="narrator-kanji hidden" id="narrator-kanji"></div>
        <div class="cutin-card hidden" id="cutin-card">
          <div class="cutin-badge" id="cutin-icon">⚔️</div>
          <div>
            <div class="cutin-name" id="cutin-name">PAWN</div>
            <div class="cutin-title" id="cutin-title">Underdog</div>
          </div>
        </div>
        <div class="caption-box interactive hidden" id="caption-box"></div>
        <button class="btn btn-accent skip-btn interactive hidden" id="skip-btn">SKIP >></button>
      </div>

      <!-- Flashback Overlay (supports B&W Manga Panel & Sepia Memory) -->
      <div class="flashback-overlay interactive hidden" id="flashback-overlay">
        <div class="flashback-tag" id="fb-tag">MEMORY // 追憶</div>
        <div class="flashback-icon" id="fb-icon">⚔️</div>
        <img class="flashback-manga-canvas hidden" id="fb-manga-img" alt="flashback" />
        <div class="flashback-text" id="fb-text"></div>
      </div>
    `;const e=t=>this.root.querySelector(`#${t}`);this.hudBar=e("hud-bar"),this.turnLbl=e("turn-lbl"),this.matLbl=e("mat-lbl"),this.tensionLbl=e("tension-lbl"),this.tensionFill=e("tension-fill"),this.evalBar=e("eval-bar"),this.evalWhite=e("eval-white"),this.statusBanner=e("status-banner"),this.undoBtn=e("undo-btn"),this.bookBtn=e("book-btn"),this.settingsBtn=e("settings-btn"),this.menuBtn=e("menu-btn"),this.roomHudBadge=e("room-hud-badge"),this.unlockToast=e("unlock-toast"),this.titleModal=e("title-modal"),this.sideBtn=e("side-btn"),this.intelSlider=e("intel-slider"),this.intelValLbl=e("intel-val-lbl"),this.startBtn=e("start-btn"),this.roomsBtn=e("rooms-btn"),this.titleBookBtn=e("title-book-btn"),this.titleSettingsBtn=e("title-settings-btn"),this.roomModal=e("room-modal"),this.roomCloseBtn=e("room-close-btn"),this.hostModePvpBtn=e("host-mode-pvp"),this.hostModeCpuBtn=e("host-mode-cpu"),this.hostCreateBtn=e("host-create-btn"),this.roomActiveBox=e("room-active-box"),this.roomCodeDisplay=e("room-code-display"),this.roomPeersLbl=e("room-peers-lbl"),this.roomCopyBtn=e("room-copy-btn"),this.roomStartBtn=e("room-start-btn"),this.roomLeaveBtn=e("room-leave-btn"),this.roomCodeInput=e("room-code-input"),this.roomJoinBtn=e("room-join-btn"),this.roomWatchBtn=e("room-watch-btn"),this.roomStatusLbl=e("room-status-lbl"),this.settingsModal=e("settings-modal"),this.skinButtons={dual_form:e("skin-dual_form"),manga_ink:e("skin-manga_ink"),cursed_crystal:e("skin-cursed_crystal"),classic:e("skin-classic")},this.qualityButtons={high:e("qual-high"),balanced:e("qual-balanced"),low:e("qual-low")},this.musicBtn=e("music-btn"),this.sfxBtn=e("sfx-btn"),this.narratorBtn=e("narrator-btn"),this.langBtn=e("lang-btn"),this.pacingBtn=e("pacing-btn"),this.settingsCloseBtn=e("settings-close-btn"),this.playbookModal=e("playbook-modal"),this.playbookList=e("playbook-list"),this.playbookProgress=e("pb-progress"),this.playbookCloseBtn=e("pb-close-btn"),this.promoModal=e("promo-modal"),this.promoRow=e("promo-row"),this.endModal=e("end-modal"),this.endTitle=e("end-title"),this.endSub=e("end-sub"),this.rematchBtn=e("rematch-btn"),this.endMenuBtn=e("end-menu-btn"),this.dialogueLayer=e("dialogue-layer"),this.kanjiStamp=e("kanji-stamp"),this.narratorKanji=e("narrator-kanji"),this.cutinCard=e("cutin-card"),this.cutinIcon=e("cutin-icon"),this.cutinName=e("cutin-name"),this.cutinTitle=e("cutin-title"),this.captionBox=e("caption-box"),this.skipBtn=e("skip-btn"),this.flashbackOverlay=e("flashback-overlay"),this.fbTag=e("fb-tag"),this.fbIcon=e("fb-icon"),this.fbMangaImg=e("fb-manga-img"),this.fbText=e("fb-text"),this.wireEvents()}wireEvents(){this.sideBtn.onclick=()=>{Le.unlock();const n=Y.get().playerColor;Y.setPlayerColor(n==="w"?"b":"w")},this.intelSlider.value=String(Y.get().intelligenceAge),this.intelSlider.oninput=()=>{Y.setIntelligenceAge(Number(this.intelSlider.value))},this.startBtn.onclick=()=>{Le.unlock(),this.showTitle(!1),this.hooks.onStartMatch()},this.titleBookBtn.onclick=()=>this.openPlaybook(),this.bookBtn.onclick=()=>this.openPlaybook(),this.titleSettingsBtn.onclick=()=>this.openSettings(),this.settingsBtn.onclick=()=>this.openSettings(),this.roomsBtn.onclick=()=>this.openRoomModal(),this.roomHudBadge.onclick=()=>this.openRoomModal(),this.roomCloseBtn.onclick=()=>this.closeRoomModal(),this.hostModePvpBtn.onclick=()=>{this.selectedHostMode="pvp",this.hostModePvpBtn.classList.add("btn-accent"),this.hostModeCpuBtn.classList.remove("btn-accent")},this.hostModeCpuBtn.onclick=()=>{this.selectedHostMode="spectate_cpu",this.hostModeCpuBtn.classList.add("btn-accent"),this.hostModePvpBtn.classList.remove("btn-accent")},this.hostCreateBtn.onclick=()=>{var n,i;Le.unlock(),(i=(n=this.hooks).onHostRoom)==null||i.call(n,this.selectedHostMode)},this.roomJoinBtn.onclick=()=>{var n,i;Le.unlock(),(i=(n=this.hooks).onJoinRoom)==null||i.call(n,this.roomCodeInput.value,"player")},this.roomWatchBtn.onclick=()=>{var n,i;Le.unlock(),(i=(n=this.hooks).onJoinRoom)==null||i.call(n,this.roomCodeInput.value,"spectator")},this.roomLeaveBtn.onclick=()=>{var n,i;(i=(n=this.hooks).onLeaveRoom)==null||i.call(n)},this.roomStartBtn.onclick=()=>{var n,i;Le.unlock(),this.closeRoomModal(),this.showTitle(!1),(i=(n=this.hooks).onStartHostedMatch)==null||i.call(n)},this.roomCopyBtn.onclick=()=>{var o,a;const n=((o=this.roomCodeDisplay.textContent)==null?void 0:o.trim())??"";if(!n||n==="----")return;const i=window.location.origin+window.location.pathname,r=window.location.protocol==="file:"?n:`${i}?room=${n}`;(a=navigator.clipboard)==null||a.writeText(r).catch(()=>{}),this.roomCopyBtn.textContent="COPIED!",window.setTimeout(()=>{this.roomCopyBtn.textContent="COPY CODE / LINK"},1500)},this.undoBtn.onclick=()=>this.hooks.onUndo(),this.menuBtn.onclick=()=>this.hooks.onMenu(),this.settingsCloseBtn.onclick=()=>{this.settingsModal.classList.add("hidden"),this.hooks.onModalToggle(!1)},this.playbookCloseBtn.onclick=()=>{this.playbookModal.classList.add("hidden"),this.hooks.onModalToggle(!1)};for(const[n,i]of Object.entries(this.skinButtons))i&&(i.onclick=()=>Y.setPieceSkin(n));for(const[n,i]of Object.entries(this.qualityButtons))i&&(i.onclick=()=>Y.setQualityPreset(n));this.musicBtn.onclick=()=>Y.setMusicEnabled(!Y.get().musicEnabled),this.sfxBtn.onclick=()=>Y.setSfxEnabled(!Y.get().sfxEnabled),this.narratorBtn.onclick=()=>Y.setNarratorEnabled(!Y.get().narratorEnabled),this.langBtn.onclick=()=>Y.toggleLanguage(),this.pacingBtn.onclick=()=>Y.togglePacing();const e=()=>{this.skipDialogue(),this.hooks.onSkipCutscene()},t=()=>{this.skipDialogue()};this.skipBtn.onclick=e,this.captionBox.onclick=t,this.flashbackOverlay.onclick=t,this.rematchBtn.onclick=()=>{this.endModal.classList.add("hidden"),this.hooks.onStartMatch()},this.endMenuBtn.onclick=()=>{this.endModal.classList.add("hidden"),this.showTitle(!0)}}showTitle(e){var t,n;this.titleModal.classList.toggle("hidden",!e),this.hudBar.classList.toggle("hidden",e),this.statusBanner.classList.toggle("hidden",e),this.evalBar.classList.toggle("hidden",e),e&&(this.endModal.classList.add("hidden"),this.promoModal.classList.add("hidden")),(n=(t=this.hooks).onTitleVisibilityChanged)==null||n.call(t,e)}openSettings(){this.hooks.onModalToggle(!0),this.settingsModal.classList.remove("hidden")}openPlaybook(){this.hooks.onModalToggle(!0),this.rebuildPlaybook(),this.playbookModal.classList.remove("hidden")}openRoomModal(e){e&&(this.roomCodeInput.value=e.toUpperCase()),this.hooks.onModalToggle(!0),this.roomModal.classList.remove("hidden")}closeRoomModal(){this.roomModal.classList.add("hidden"),this.hooks.onModalToggle(!1)}updateRoomState(e){const t=e.role!=="none"&&!!e.roomCode;if(this.roomActiveBox.classList.toggle("hidden",!t),this.roomStartBtn.classList.toggle("hidden",e.role!=="host"),t){this.roomCodeDisplay.textContent=e.roomCode;const n=e.role==="host"?e.hostMode==="spectate_cpu"?`HOST CPU · ${e.roomCode}`:`HOST · ${e.roomCode}`:e.role==="opponent"?`VS · ${e.roomCode}`:`WATCH · ${e.roomCode}`;this.roomHudBadge.textContent=`${n} (👁 ${e.spectatorCount})`,this.roomHudBadge.classList.remove("hidden");const i=e.hostMode==="spectate_cpu"?"CPU vs CPU Showcase":e.opponentConnected?"Opponent: Connected":"Opponent: Waiting";this.roomPeersLbl.textContent=`${i}  |  Spectators watching: ${e.spectatorCount}`}else this.roomHudBadge.classList.add("hidden"),this.roomCodeDisplay.textContent="----",this.roomPeersLbl.textContent="";e.statusText?this.roomStatusLbl.textContent=e.statusText:t||(this.roomStatusLbl.textContent="No active room. Auto-join enabled (no host approval needed).")}updateHud(e,t,n,i="",r=0){this.turnLbl.textContent=Y.pickText(e==="w"?"WHITE TURN":"BLACK TURN",e==="w"?"白の番":"黒の番"),r>0?this.matLbl.textContent=`W +${r}`:r<0?this.matLbl.textContent=`B +${Math.abs(r)}`:this.matLbl.textContent="EVEN";const o=Math.max(5,Math.min(95,50+r*4.5));this.evalWhite.style.height=`${o}%`,this.tensionLbl.textContent=Y.pickText(`TENSION ${t}%`,`テンション ${t}%`),this.tensionFill.style.width=`${t}%`,i?this.statusBanner.textContent=i:n?this.statusBanner.textContent=Y.pickText(`Last Move: ${n}`,`直前の手: ${n}`):this.statusBanner.textContent=Y.pickText("Tap or drag a piece to begin.","駒をタップまたはドラッグして開始")}showPromotionPicker(e){this.promoRow.innerHTML="";for(const t of e){const n=t.promotion??"q",i=document.createElement("button");i.className="btn btn-accent",i.style.padding="16px",i.style.fontSize="18px",i.textContent=`${jl[n]} ${Y.pickText(ao[n],lo[n])}`,i.onclick=()=>{this.promoModal.classList.add("hidden"),this.hooks.onPromotionChosen(t)},this.promoRow.appendChild(i)}this.promoModal.classList.remove("hidden")}showMatchEnd(e,t,n,i){this.endTitle.textContent=Y.pickText(e,t),this.endSub.textContent=Y.pickText(n,i),this.endModal.classList.remove("hidden")}showKanji(e,t,n=550){this.dialogueLayer.classList.remove("hidden"),this.kanjiStamp.textContent=e,this.kanjiStamp.style.color=t,this.kanjiStamp.classList.remove("hidden"),window.setTimeout(()=>{this.kanjiStamp.classList.add("hidden")},n)}skipDialogue(){this.dialogueSkipped=!0}hideDialogue(){this.dialogueLayer.classList.add("hidden"),this.kanjiStamp.classList.add("hidden"),this.narratorKanji.classList.add("hidden"),this.cutinCard.classList.add("hidden"),this.captionBox.classList.add("hidden"),this.skipBtn.classList.add("hidden"),this.flashbackOverlay.classList.add("hidden")}async showNarrator(e,t){this.dialogueSkipped=!1,this.dialogueLayer.classList.remove("hidden"),this.cutinCard.classList.add("hidden"),this.narratorKanji.textContent=e.kanji,this.narratorKanji.classList.toggle("hidden",!e.kanji),this.captionBox.classList.remove("hidden"),this.skipBtn.classList.remove("hidden");const n=Y.pickText('<strong style="color:#f0c954">NARRATOR</strong> &nbsp; ','<strong style="color:#f0c954">ナレーション</strong> &nbsp; '),i=Y.pickText(e.en,e.jp);await this.typewriteCaption(n,i,"narrator","w",t),this.narratorKanji.classList.add("hidden"),this.captionBox.classList.add("hidden")}async showMonologue(e,t,n,i){this.dialogueSkipped=!1,this.dialogueLayer.classList.remove("hidden"),this.narratorKanji.classList.add("hidden"),this.cutinCard.style.borderColor=t==="w"?"#48dcff":"#ff3556",this.cutinIcon.textContent=jl[e];const r=Y.pickText(n.nameEn,n.nameJp);this.cutinName.textContent=r,this.cutinTitle.textContent=Y.pickText(n.titleEn,n.titleJp),this.cutinCard.classList.remove("hidden"),this.captionBox.classList.remove("hidden"),this.skipBtn.classList.remove("hidden");const a=`<strong style="color:${t==="w"?"#48dcff":"#ff4d6a"}">${r}:</strong> &nbsp; `,l=Y.pickText(n.en,n.jp);await this.typewriteCaption(a,l,e,t,i),this.cutinCard.classList.add("hidden"),this.captionBox.classList.add("hidden")}async showFlashback(e,t,n,i,r,o){this.dialogueSkipped=!1,this.flashbackOverlay.classList.toggle("bw-manga",!!o),this.fbTag.textContent=Y.pickText("MEMORY  //  追憶","追憶  //  MEMORY"),o?(this.fbIcon.classList.add("hidden"),this.fbMangaImg.src=o,this.fbMangaImg.classList.remove("hidden")):(this.fbMangaImg.classList.add("hidden"),this.fbIcon.textContent=jl[e],this.fbIcon.classList.remove("hidden"));const a=Y.pickText(n,i);this.fbText.textContent="",this.flashbackOverlay.classList.remove("hidden"),await this.typewriteFlashbackText(a,e,t,34);const l=performance.now();await new Promise(c=>{const h=()=>{this.dialogueSkipped||performance.now()-l>=r*1e3?c():requestAnimationFrame(h)};requestAnimationFrame(h)}),this.flashbackOverlay.classList.add("hidden"),this.flashbackOverlay.classList.remove("bw-manga")}async showAscensionFlashback(e,t){this.dialogueSkipped=!1,this.flashbackOverlay.classList.add("bw-manga"),this.flashbackOverlay.classList.remove("hidden"),this.fbIcon.classList.add("hidden"),this.fbMangaImg.classList.remove("hidden");for(let n=0;n<e.length&&!this.dialogueSkipped;n++){const i=e[n];this.fbTag.textContent=Y.pickText(`MEMORY (${n+1}/${e.length})  //  追憶`,`追憶 (${n+1}/${e.length})  //  MEMORY`),this.fbMangaImg.src=i.mangaUrl;const r=Y.pickText(i.en,i.jp);this.fbText.textContent="",await this.typewriteFlashbackText(r,i.type,"w",26);const o=performance.now();await new Promise(a=>{const l=()=>{this.dialogueSkipped||performance.now()-o>=t*1e3?a():requestAnimationFrame(l)};requestAnimationFrame(l)})}this.flashbackOverlay.classList.add("hidden"),this.flashbackOverlay.classList.remove("bw-manga")}async typewriteFlashbackText(e,t,n,i){let r=0;for(;r<e.length&&!this.dialogueSkipped;)r+=1,this.fbText.textContent=e.slice(0,r),r%4===0&&Le.playVoiceBlip(t,n),await new Promise(o=>window.setTimeout(o,i));this.fbText.textContent=e}async typewriteCaption(e,t,n,i,r){let a=0,l=0;for(;a<t.length&&!this.dialogueSkipped;)a=Math.min(t.length,a+2),this.captionBox.innerHTML=e+t.slice(0,a),l++,l%2===0&&Le.playVoiceBlip(n,i),await new Promise(h=>window.setTimeout(h,22));this.captionBox.innerHTML=e+t;const c=performance.now();await new Promise(h=>{const u=()=>{this.dialogueSkipped||performance.now()-c>=r*1e3?h():requestAnimationFrame(u)};requestAnimationFrame(u)})}showUnlockToast(e){const t=wp(e);if(!t)return;const n=Y.pickText(t.nameEn,t.nameJp);this.unlockToast.textContent=Y.pickText(`★ SECRET PLAY UNLOCKED: ${n}`,`★ 秘伝演出 解放: ${n}`),this.unlockToast.classList.remove("hidden"),window.setTimeout(()=>{this.unlockToast.classList.add("hidden")},3200)}rebuildPlaybook(){const e=Y.get(),t=_a.filter(n=>e.unlockedPlays.includes(n.id)).length;this.playbookProgress.textContent=`${t} / ${_a.length}`,this.playbookList.innerHTML="";for(const n of _a){const i=e.unlockedPlays.includes(n.id),r=document.createElement("div");r.className=`playbook-item ${i?"unlocked":""}`,r.innerHTML=`
        <div class="playbook-kanji" style="color:${i?"var(--gold)":"#60687d"}">${i?n.kanji:"？"}</div>
        <div style="flex:1">
          <div style="display:flex;justify-content:space-between;gap:8px;align-items:center">
            <strong style="font-size:16px">${Y.pickText(n.nameEn,n.nameJp)}</strong>
            <span style="font-size:12px;font-weight:800;color:${i?"var(--gold)":"#6e768c"}">
              ${Y.pickText(i?"UNLOCKED ★":"LOCKED",i?"解放済み ★":"未解放")}
            </span>
          </div>
          <div style="font-size:13px;color:var(--cyan);margin-top:4px">
            ${Y.pickText(`Trigger: ${n.howEn}`,`条件: ${n.howJp}`)}
          </div>
          ${i?`<div style="font-size:13px;color:#dad8de;margin-top:4px">${Y.pickText(n.loreEn,n.loreJp)}</div>`:""}
        </div>
      `,this.playbookList.appendChild(r)}}refreshTexts(){const e=Y.get();this.sideBtn.textContent=Y.pickText(e.playerColor==="w"?"Side: WHITE (First)":"Side: BLACK (Second)",e.playerColor==="w"?"手番: 白（先手）":"手番: 黒（後手）"),this.intelValLbl.textContent=Y.getIntelligenceTierLabel(),this.intelSlider.value=String(e.intelligenceAge),this.startBtn.textContent=Y.pickText("START BATTLE","対局開始"),this.titleBookBtn.textContent=Y.pickText("PLAYBOOK","秘伝書"),this.titleSettingsBtn.textContent=Y.pickText("SETTINGS","設定"),this.undoBtn.textContent=Y.pickText("UNDO","戻す"),this.bookBtn.textContent=Y.pickText("PLAYBOOK","秘伝書"),this.settingsBtn.textContent=Y.pickText("SETTINGS","設定"),this.menuBtn.textContent=Y.pickText("MENU","メニュー"),this.skipBtn.textContent=Y.pickText("SKIP >>","スキップ >>"),this.rematchBtn.textContent=Y.pickText("REMATCH","再戦"),this.endMenuBtn.textContent=Y.pickText("TITLE MENU","タイトルへ"),this.musicBtn.textContent=Y.pickText(`MUSIC: ${e.musicEnabled?"ON":"OFF"}`,`音楽: ${e.musicEnabled?"ON":"OFF"}`),this.sfxBtn.textContent=Y.pickText(`SFX: ${e.sfxEnabled?"ON":"OFF"}`,`効果音: ${e.sfxEnabled?"ON":"OFF"}`),this.narratorBtn.textContent=Y.pickText(`NARRATOR: ${e.narratorEnabled?"ON":"OFF"}`,`語り: ${e.narratorEnabled?"ON":"OFF"}`),this.langBtn.textContent=e.language==="jp"?"JP / 日本語":"EN / English",this.pacingBtn.textContent=Y.pickText(e.pacing==="drama"?"PACING: DRAMA":"PACING: SNAPPY",e.pacing==="drama"?"演出: フル":"演出: 高速");for(const[t,n]of Object.entries(this.skinButtons))n&&n.classList.toggle("btn-accent",t===e.pieceSkin);for(const[t,n]of Object.entries(this.qualityButtons))n&&n.classList.toggle("btn-accent",t===e.qualityPreset)}}const ih={p:100,n:320,b:330,r:500,q:900,k:2e4},xM=[[0,0,0,0,0,0,0,0],[50,50,50,50,50,50,50,50],[10,10,20,30,30,20,10,10],[5,5,10,25,25,10,5,5],[0,0,0,20,20,0,0,0],[5,-5,-10,0,0,-10,-5,5],[5,10,10,-20,-20,10,10,5],[0,0,0,0,0,0,0,0]],MM=[[-50,-40,-30,-30,-30,-30,-40,-50],[-40,-20,0,0,0,0,-20,-40],[-30,0,10,15,15,10,0,-30],[-30,5,15,20,20,15,5,-30],[-30,0,15,20,20,15,0,-30],[-30,5,10,15,15,10,5,-30],[-40,-20,0,5,5,0,-20,-40],[-50,-40,-30,-30,-30,-30,-40,-50]],TM=[[-20,-10,-10,-10,-10,-10,-10,-20],[-10,0,0,0,0,0,0,-10],[-10,0,5,10,10,5,0,-10],[-10,5,5,10,10,5,5,-10],[-10,0,10,10,10,10,0,-10],[-10,10,10,10,10,10,10,-10],[-10,5,0,0,0,0,5,-10],[-20,-10,-10,-10,-10,-10,-10,-20]],EM=[[0,0,0,0,0,0,0,0],[5,10,10,10,10,10,10,5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[0,0,0,5,5,0,0,0]],CM=[[-20,-10,-10,-5,-5,-10,-10,-20],[-10,0,0,0,0,0,0,-10],[-10,0,5,5,5,5,0,-10],[-5,0,5,5,5,5,0,-5],[0,0,5,5,5,5,0,-5],[-10,5,5,5,5,5,0,-10],[-10,0,5,0,0,0,0,-10],[-20,-10,-10,-5,-5,-10,-10,-20]],wM=[[-30,-40,-40,-50,-50,-40,-40,-30],[-30,-40,-40,-50,-50,-40,-40,-30],[-30,-40,-40,-50,-50,-40,-40,-30],[-30,-40,-40,-50,-50,-40,-40,-30],[-20,-30,-30,-40,-40,-30,-30,-20],[-10,-20,-20,-20,-20,-20,-20,-10],[20,20,0,0,0,0,20,20],[20,30,10,0,0,10,30,20]];function AM(s,e,t){switch(s){case"p":return xM[e][t];case"n":return MM[e][t];case"b":return TM[e][t];case"r":return EM[e][t];case"q":return CM[e][t];case"k":return wM[e][t];default:return 0}}function RM(s,e){const t=s.board();let n=0;for(let i=0;i<8;i++)for(let r=0;r<8;r++){const o=t[i][r];if(!o)continue;const a=ih[o.type]??0,l=o.color==="w"?i:7-i,c=a+AM(o.type,l,r);n+=o.color===e?c:-c}return n}function Pp(s){return[...s].sort((e,t)=>{const n=i=>{let r=0;return i.captured&&(r+=10*(ih[i.captured]??0)-(ih[i.piece]??0)),i.promotion&&(r+=800),(i.isKingsideCastle()||i.isQueensideCastle())&&(r+=60),r};return n(t)-n(e)})}function kp(s,e,t,n,i){if(s.isGameOver())return s.isCheckmate()?-9e4-e*100:0;if(e<=0||performance.now()>i)return RM(s,s.turn());const r=Pp(s.moves({verbose:!0})),o=e>=2?Math.min(r.length,16):r.length;let a=-1e6;for(let l=0;l<o;l++){const c=r[l];s.move(c);const h=-kp(s,e-1,-n,-t,i);if(s.undo(),h>a&&(a=h),h>t&&(t=h),t>=n)break}return a}function PM(s,e){const t=new Uh(s),n=t.moves({verbose:!0});if(n.length===0)return null;if(n.length===1)return{from:n[0].from,to:n[0].to,promotion:n[0].promotion};const i=Math.max(0,Math.min(1,(e-5)/94));let r=1,o=0,a=0;if(e<=12?(r=1,o=.7-(e-5)/7*.25,a=160):e<=25?(r=2,o=.35-(e-13)/12*.17,a=70):e<=55?(r=e>=42?3:2,o=.15-(e-26)/29*.1,a=26):e<=85?(r=3,o=.04-(e-56)/29*.03,a=8):(r=e>=93?4:3,o=0,a=0),Math.random()<o){const f=Math.max(2,Math.round((1-i)*n.length)),g=Math.floor(Math.random()*Math.min(n.length,f)),_=n[g];return{from:_.from,to:_.to,promotion:_.promotion}}const l=Pp(n),c=performance.now()+(r>=4?1150:650),h=[];let u=-1e6;for(const f of l){t.move(f);let g=-kp(t,r-1,-1e6,-u,c);t.undo(),a>0&&(g+=Math.round((Math.random()*2-1)*a)),h.push({score:g,mv:f}),g>u&&(u=g)}h.sort((f,g)=>g.score-f.score);const d=h[0].mv;return{from:d.from,to:d.to,promotion:d.promotion}}class kM{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){const e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){const e=[];for(const t of this._parts)e.push(t);return DM(e).buffer}}function DM(s){let e=0;for(const i of s)e+=i.byteLength;const t=new Uint8Array(e);let n=0;for(const i of s){const r=new Uint8Array(i.buffer,i.byteOffset,i.byteLength);t.set(r,n),n+=i.byteLength}return t}function Dp(s){return new IM(s).unpack()}function Ip(s){const e=new LM,t=e.pack(s);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}class IM{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){const e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){const e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){const e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){const e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){const e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){const e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){const e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){const e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){const e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);const t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){const t=this.read(e);let n=0,i="",r,o;for(;n<e;)r=t[n],r<160?(o=r,n++):(r^192)<32?(o=(r&31)<<6|t[n+1]&63,n+=2):(r^224)<16?(o=(r&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(o=(r&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),i+=String.fromCodePoint(o);return this.index+=e,i}unpack_array(e){const t=new Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){const t={};for(let n=0;n<e;n++){const i=this.unpack();t[i]=this.unpack()}return t}unpack_float(){const e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,i=e&8388607|8388608;return(t===0?1:-1)*i*2**(n-23)}unpack_double(){const e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,i=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(i-20)+t*2**(i-52);return(n===0?1:-1)*o}read(e){const t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}}class LM{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{const t=e.constructor;if(e instanceof Array){const n=this.pack_array(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){const n=e;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){const n=this.pack_object(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){const t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){const t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){const t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");const n=i=>{if(i<t){const r=this.pack(e[i]);return r instanceof Promise?r.then(()=>n(i+1)):n(i+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);const n=Math.floor(Math.log(e)/Math.LN2),i=e/2**n-1,r=Math.floor(i*2**52),o=2**32,a=t<<31|n+1023<<20|r/o&1048575,l=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(l)}pack_object(e){const t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");const i=r=>{if(r<t.length){const o=t[r];if(e.hasOwnProperty(o)){this.pack(o);const a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>i(r+1))}return i(r+1)}};return i(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){const t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){const t=e/4294967296,n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){const t=Math.floor(e/4294967296),n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new kM,this._textEncoder=new TextEncoder}}let Lp=!0,Up=!0;function Zr(s,e,t){const n=s.match(e);return n&&n.length>=t&&parseFloat(n[t],10)}function Bs(s,e,t){if(!s.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Zh("Unable to polyfill events");return}const i=s.RTCPeerConnection.prototype,r=i.addEventListener;i.addEventListener=function(a,l){if(a!==e)return r.apply(this,arguments);const c=h=>{const u=t(h);u&&(l.handleEvent?l.handleEvent(u):l(u))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(l,c),r.apply(this,[a,c])};const o=i.removeEventListener;i.removeEventListener=function(a,l){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(l))return o.apply(this,arguments);const c=this._eventMap[e].get(l);return this._eventMap[e].delete(l),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,c])},Object.defineProperty(i,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function UM(s){return typeof s!="boolean"?new Error("Argument type: "+typeof s+". Please use a boolean."):(Lp=s,s?"adapter.js logging disabled":"adapter.js logging enabled")}function FM(s){return typeof s!="boolean"?new Error("Argument type: "+typeof s+". Please use a boolean."):(Up=!s,"adapter.js deprecation warnings "+(s?"disabled":"enabled"))}function Zh(){if(typeof window=="object"){if(Lp)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function eu(s,e){Up&&console.warn(s+" is deprecated, please use "+e+" instead.")}function OM(s){const e={browser:null,version:null};if(typeof s>"u"||!s.navigator||!s.navigator.userAgent)return e.browser="Not a browser.",e;const{navigator:t}=s;if(t.userAgentData&&t.userAgentData.brands){const n=t.userAgentData.brands.find(i=>i.brand==="Chromium");if(n){const i=parseInt(n.version,10);if(i>=90)return{browser:"chrome",version:i}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(Zr(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||s.isSecureContext===!1&&s.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(Zr(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(s.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(Zr(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=s.RTCRtpTransceiver&&"currentDirection"in s.RTCRtpTransceiver.prototype,e._safariVersion=Zr(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function Id(s){return Object.prototype.toString.call(s)==="[object Object]"}function Fp(s){return Id(s)?Object.keys(s).reduce(function(e,t){const n=Id(s[t]),i=n?Fp(s[t]):s[t],r=n&&!Object.keys(i).length;return i===void 0||r?e:Object.assign(e,{[t]:i})},{}):s}function sh(s,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(n=>{n.endsWith("Id")?sh(s,s.get(e[n]),t):n.endsWith("Ids")&&e[n].forEach(i=>{sh(s,s.get(i),t)})}))}function Ld(s,e,t){const n=t?"outbound-rtp":"inbound-rtp",i=new Map;if(e===null)return i;const r=[];return s.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{s.forEach(a=>{a.type===n&&a.trackId===o.id&&sh(s,a,i)})}),i}const Ud=Zh;function Op(s,e){if(e.version>=64)return;const t=s&&s.navigator;if(!t.mediaDevices)return;const n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;const l={};return Object.keys(a).forEach(c=>{if(c==="require"||c==="advanced"||c==="mediaSource")return;const h=typeof a[c]=="object"?a[c]:{ideal:a[c]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);const u=function(d,f){return d?d+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(h.ideal!==void 0){l.optional=l.optional||[];let d={};typeof h.ideal=="number"?(d[u("min",c)]=h.ideal,l.optional.push(d),d={},d[u("max",c)]=h.ideal,l.optional.push(d)):(d[u("",c)]=h.ideal,l.optional.push(d))}h.exact!==void 0&&typeof h.exact!="number"?(l.mandatory=l.mandatory||{},l.mandatory[u("",c)]=h.exact):["min","max"].forEach(d=>{h[d]!==void 0&&(l.mandatory=l.mandatory||{},l.mandatory[u(d,c)]=h[d])})}),a.advanced&&(l.optional=(l.optional||[]).concat(a.advanced)),l},i=function(a,l){if(e.version>=61)return l(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){const c=function(h,u,d){u in h&&!(d in h)&&(h[d]=h[u],delete h[u])};a=JSON.parse(JSON.stringify(a)),c(a.audio,"autoGainControl","googAutoGainControl"),c(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let c=a.video.facingMode;c=c&&(typeof c=="object"?c:{ideal:c});const h=e.version<66;if(c&&(c.exact==="user"||c.exact==="environment"||c.ideal==="user"||c.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let u;if(c.exact==="environment"||c.ideal==="environment"?u=["back","rear"]:(c.exact==="user"||c.ideal==="user")&&(u=["front"]),u)return t.mediaDevices.enumerateDevices().then(d=>{d=d.filter(g=>g.kind==="videoinput");let f=d.find(g=>u.some(_=>g.label.toLowerCase().includes(_)));return!f&&d.length&&u.includes("back")&&(f=d[d.length-1]),f&&(a.video.deviceId=c.exact?{exact:f.deviceId}:{ideal:f.deviceId}),a.video=n(a.video),Ud("chrome: "+JSON.stringify(a)),l(a)})}a.video=n(a.video)}return Ud("chrome: "+JSON.stringify(a)),l(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,l,c){i(a,h=>{t.webkitGetUserMedia(h,l,u=>{c&&c(r(u))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){const a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(l){return i(l,c=>a(c).then(h=>{if(c.audio&&!h.getAudioTracks().length||c.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function Np(s){s.MediaStream=s.MediaStream||s.webkitMediaStream}function Bp(s,e){if(!(e.version>102))if(typeof s=="object"&&s.RTCPeerConnection&&!("ontrack"in s.RTCPeerConnection.prototype)){Object.defineProperty(s.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});const t=s.RTCPeerConnection.prototype.setRemoteDescription;s.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=i=>{i.stream.addEventListener("addtrack",r=>{let o;s.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(l=>l.track&&l.track.id===r.track.id):o={track:r.track};const a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[i.stream],this.dispatchEvent(a)}),i.stream.getTracks().forEach(r=>{let o;s.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(l=>l.track&&l.track.id===r.id):o={track:r};const a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[i.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Bs(s,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function zp(s){if(typeof s=="object"&&s.RTCPeerConnection&&!("getSenders"in s.RTCPeerConnection.prototype)&&"createDTMFSender"in s.RTCPeerConnection.prototype){const e=function(i,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=i.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:i}};if(!s.RTCPeerConnection.prototype.getSenders){s.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};const i=s.RTCPeerConnection.prototype.addTrack;s.RTCPeerConnection.prototype.addTrack=function(a,l){let c=i.apply(this,arguments);return c||(c=e(this,a),this._senders.push(c)),c};const r=s.RTCPeerConnection.prototype.removeTrack;s.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);const l=this._senders.indexOf(a);l!==-1&&this._senders.splice(l,1)}}const t=s.RTCPeerConnection.prototype.addStream;s.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};const n=s.RTCPeerConnection.prototype.removeStream;s.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(o=>{const a=this._senders.find(l=>l.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof s=="object"&&s.RTCPeerConnection&&"getSenders"in s.RTCPeerConnection.prototype&&"createDTMFSender"in s.RTCPeerConnection.prototype&&s.RTCRtpSender&&!("dtmf"in s.RTCRtpSender.prototype)){const e=s.RTCPeerConnection.prototype.getSenders;s.RTCPeerConnection.prototype.getSenders=function(){const n=e.apply(this,[]);return n.forEach(i=>i._pc=this),n},Object.defineProperty(s.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Vp(s,e){if(e.version>=67||!(typeof s=="object"&&s.RTCPeerConnection&&s.RTCRtpSender&&s.RTCRtpReceiver))return;if(!("getStats"in s.RTCRtpSender.prototype)){const n=s.RTCPeerConnection.prototype.getSenders;n&&(s.RTCPeerConnection.prototype.getSenders=function(){const o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});const i=s.RTCPeerConnection.prototype.addTrack;i&&(s.RTCPeerConnection.prototype.addTrack=function(){const o=i.apply(this,arguments);return o._pc=this,o}),s.RTCRtpSender.prototype.getStats=function(){const o=this;return this._pc.getStats().then(a=>Ld(a,o.track,!0))}}if(!("getStats"in s.RTCRtpReceiver.prototype)){const n=s.RTCPeerConnection.prototype.getReceivers;n&&(s.RTCPeerConnection.prototype.getReceivers=function(){const r=n.apply(this,[]);return r.forEach(o=>o._pc=this),r}),Bs(s,"track",i=>(i.receiver._pc=i.srcElement,i)),s.RTCRtpReceiver.prototype.getStats=function(){const r=this;return this._pc.getStats().then(o=>Ld(o,r.track,!1))}}if(!("getStats"in s.RTCRtpSender.prototype&&"getStats"in s.RTCRtpReceiver.prototype))return;const t=s.RTCPeerConnection.prototype.getStats;s.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof s.MediaStreamTrack){const i=arguments[0];let r,o,a;return this.getSenders().forEach(l=>{l.track===i&&(r?a=!0:r=l)}),this.getReceivers().forEach(l=>(l.track===i&&(o?a=!0:o=l),l.track===i)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Hp(s){s.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};const e=s.RTCPeerConnection.prototype.addTrack;s.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};const l=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(l)===-1&&this._shimmedLocalStreams[a.id].push(l):this._shimmedLocalStreams[a.id]=[a,l],l};const t=s.RTCPeerConnection.prototype.addStream;s.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(c=>{if(this.getSenders().find(u=>u.track===c))throw new DOMException("Track already exists.","InvalidAccessError")});const a=this.getSenders();t.apply(this,arguments);const l=this.getSenders().filter(c=>a.indexOf(c)===-1);this._shimmedLocalStreams[o.id]=[o].concat(l)};const n=s.RTCPeerConnection.prototype.removeStream;s.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};const i=s.RTCPeerConnection.prototype.removeTrack;s.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{const l=this._shimmedLocalStreams[a].indexOf(o);l!==-1&&this._shimmedLocalStreams[a].splice(l,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),i.apply(this,arguments)}}function Gp(s,e){if(!s.RTCPeerConnection)return;if(s.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Hp(s);const t=s.RTCPeerConnection.prototype.getLocalStreams;s.RTCPeerConnection.prototype.getLocalStreams=function(){const h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};const n=s.RTCPeerConnection.prototype.addStream;s.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(f=>f.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){const u=new s.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}n.apply(this,[h])};const i=s.RTCPeerConnection.prototype.removeStream;s.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},i.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},s.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");const d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(_=>_===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(_=>_.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};const g=this._streams[u.id];if(g)g.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{const _=new s.MediaStream([h]);this._streams[u.id]=_,this._reverseStreams[_.id]=u,this.addStream(_)}return this.getSenders().find(_=>_.track===h)};function r(c,h){let u=h.sdp;return Object.keys(c._reverseStreams||[]).forEach(d=>{const f=c._reverseStreams[d],g=c._streams[f.id];u=u.replace(new RegExp(g.id,"g"),f.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function o(c,h){let u=h.sdp;return Object.keys(c._reverseStreams||[]).forEach(d=>{const f=c._reverseStreams[d],g=c._streams[f.id];u=u.replace(new RegExp(f.id,"g"),g.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(c){const h=s.RTCPeerConnection.prototype[c],u={[c](){const d=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[g=>{const _=r(this,g);d[0].apply(null,[_])},g=>{d[1]&&d[1].apply(null,g)},arguments[2]]):h.apply(this,arguments).then(g=>r(this,g))}};s.RTCPeerConnection.prototype[c]=u[c]});const a=s.RTCPeerConnection.prototype.setLocalDescription;s.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};const l=Object.getOwnPropertyDescriptor(s.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(s.RTCPeerConnection.prototype,"localDescription",{get(){const c=l.get.apply(this);return c.type===""?c:r(this,c)}}),s.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(_=>h.track===_)&&(d=this._streams[f])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function rh(s,e){!s.RTCPeerConnection&&s.webkitRTCPeerConnection&&(s.RTCPeerConnection=s.webkitRTCPeerConnection),s.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const n=s.RTCPeerConnection.prototype[t],i={[t](){return arguments[0]=new(t==="addIceCandidate"?s.RTCIceCandidate:s.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};s.RTCPeerConnection.prototype[t]=i[t]})}function Wp(s,e){e.version>102||Bs(s,"negotiationneeded",t=>{const n=t.target;if(!((e.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return t})}const Fd=Object.freeze(Object.defineProperty({__proto__:null,fixNegotiationNeeded:Wp,shimAddTrackRemoveTrack:Gp,shimAddTrackRemoveTrackWithNative:Hp,shimGetSendersWithDtmf:zp,shimGetUserMedia:Op,shimMediaStream:Np,shimOnTrack:Bp,shimPeerConnection:rh,shimSenderReceiverGetStats:Vp},Symbol.toStringTag,{value:"Module"}));function qp(s,e){const t=s&&s.navigator;if(!t.mediaDevices)return;const n=s&&s.MediaStreamTrack;if(t.getUserMedia=function(i,r,o){eu("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(i).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){const i=function(o,a,l){a in o&&!(l in o)&&(o[l]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),i(o.audio,"autoGainControl","mozAutoGainControl"),i(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},n&&n.prototype.getSettings){const o=n.prototype.getSettings;n.prototype.getSettings=function(){const a=o.apply(this,arguments);return i(a,"mozAutoGainControl","autoGainControl"),i(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){const o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),i(a,"autoGainControl","mozAutoGainControl"),i(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function NM(s,e){s.navigator.mediaDevices&&(s.navigator.mediaDevices&&"getDisplayMedia"in s.navigator.mediaDevices||(s.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){const i=new DOMException("getDisplayMedia without video constraints is undefined");return i.name="NotFoundError",i.code=8,Promise.reject(i)}return n.video===!0?n.video={mediaSource:e}:n.video.mediaSource=e,s.navigator.mediaDevices.getUserMedia(n)}))}function $p(s){typeof s=="object"&&s.RTCTrackEvent&&"receiver"in s.RTCTrackEvent.prototype&&!("transceiver"in s.RTCTrackEvent.prototype)&&Object.defineProperty(s.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function oh(s,e){typeof s!="object"||!(s.RTCPeerConnection||s.mozRTCPeerConnection)||(!s.RTCPeerConnection&&s.mozRTCPeerConnection&&(s.RTCPeerConnection=s.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const n=s.RTCPeerConnection.prototype[t],i={[t](){return arguments[0]=new(t==="addIceCandidate"?s.RTCIceCandidate:s.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};s.RTCPeerConnection.prototype[t]=i[t]}))}function Xp(s,e){if(typeof s!="object"||!(s.RTCPeerConnection||s.mozRTCPeerConnection)||e.version>=151)return;const t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=s.RTCPeerConnection.prototype.getStats;s.RTCPeerConnection.prototype.getStats=function(){const[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(l=>{if(e.version<53&&!o)try{l.forEach(c=>{c.type=t[c.type]||c.type})}catch(c){if(c.name!=="TypeError")throw c;l.forEach((h,u)=>{l.set(u,Object.assign({},h,{type:t[h.type]||h.type}))})}return l}).then(o,a)}}function jp(s){if(!(typeof s=="object"&&s.RTCPeerConnection&&s.RTCRtpSender)||s.RTCRtpSender&&"getStats"in s.RTCRtpSender.prototype)return;const e=s.RTCPeerConnection.prototype.getSenders;e&&(s.RTCPeerConnection.prototype.getSenders=function(){const i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i});const t=s.RTCPeerConnection.prototype.addTrack;t&&(s.RTCPeerConnection.prototype.addTrack=function(){const i=t.apply(this,arguments);return i._pc=this,i}),s.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Yp(s){if(!(typeof s=="object"&&s.RTCPeerConnection&&s.RTCRtpSender)||s.RTCRtpSender&&"getStats"in s.RTCRtpReceiver.prototype)return;const e=s.RTCPeerConnection.prototype.getReceivers;e&&(s.RTCPeerConnection.prototype.getReceivers=function(){const n=e.apply(this,[]);return n.forEach(i=>i._pc=this),n}),Bs(s,"track",t=>(t.receiver._pc=t.srcElement,t)),s.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Kp(s){!s.RTCPeerConnection||"removeStream"in s.RTCPeerConnection.prototype||(s.RTCPeerConnection.prototype.removeStream=function(t){eu("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&t.getTracks().includes(n.track)&&this.removeTrack(n)})})}function Jp(s){s.DataChannel&&!s.RTCDataChannel&&(s.RTCDataChannel=s.DataChannel)}function Qp(s,e){if(!(typeof s=="object"&&s.RTCPeerConnection)||e.version>=110)return;const t=s.RTCPeerConnection.prototype.addTransceiver;t&&(s.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let i=arguments[1]&&arguments[1].sendEncodings;i===void 0&&(i=[]),i=[...i];const r=i.length>0;r&&i.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});const o=t.apply(this,arguments);if(r){const{sender:a}=o,l=a.getParameters();(!("encodings"in l)||l.encodings.length===1&&Object.keys(l.encodings[0]).length===0)&&(l.encodings=i,a.sendEncodings=i,this.setParametersPromises.push(a.setParameters(l).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function Zp(s,e){if(!(typeof s=="object"&&s.RTCRtpSender)||e.version>=110)return;const t=s.RTCRtpSender.prototype.getParameters;t&&(s.RTCRtpSender.prototype.getParameters=function(){const i=t.apply(this,arguments);return"encodings"in i||(i.encodings=[].concat(this.sendEncodings||[{}])),i})}function em(s,e){if(!(typeof s=="object"&&s.RTCPeerConnection)||e.version>=110)return;const t=s.RTCPeerConnection.prototype.createOffer;s.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function tm(s,e){if(!(typeof s=="object"&&s.RTCPeerConnection)||e.version>=110)return;const t=s.RTCPeerConnection.prototype.createAnswer;s.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}const Od=Object.freeze(Object.defineProperty({__proto__:null,shimAddTransceiver:Qp,shimCreateAnswer:tm,shimCreateOffer:em,shimGetDisplayMedia:NM,shimGetParameters:Zp,shimGetStats:Xp,shimGetUserMedia:qp,shimOnTrack:$p,shimPeerConnection:oh,shimRTCDataChannel:Jp,shimReceiverGetStats:Yp,shimRemoveStream:Kp,shimSenderGetStats:jp},Symbol.toStringTag,{value:"Module"}));function nm(s){if(!(typeof s!="object"||!s.RTCPeerConnection)){if("getLocalStreams"in s.RTCPeerConnection.prototype||(s.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in s.RTCPeerConnection.prototype)){const e=s.RTCPeerConnection.prototype.addTrack;s.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(i=>e.call(this,i,n)),n.getVideoTracks().forEach(i=>e.call(this,i,n))},s.RTCPeerConnection.prototype.addTrack=function(n,...i){return i&&i.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in s.RTCPeerConnection.prototype||(s.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);const n=this._localStreams.indexOf(t);if(n===-1)return;this._localStreams.splice(n,1);const i=t.getTracks();this.getSenders().forEach(r=>{i.includes(r.track)&&this.removeTrack(r)})})}}function im(s){if(!(typeof s!="object"||!s.RTCPeerConnection)&&("getRemoteStreams"in s.RTCPeerConnection.prototype||(s.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in s.RTCPeerConnection.prototype))){Object.defineProperty(s.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(i=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(i))return;this._remoteStreams.push(i);const r=new Event("addstream");r.stream=i,this.dispatchEvent(r)})})}});const e=s.RTCPeerConnection.prototype.setRemoteDescription;s.RTCPeerConnection.prototype.setRemoteDescription=function(){const n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(i){i.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);const o=new Event("addstream");o.stream=r,n.dispatchEvent(o)})}),e.apply(n,arguments)}}}function sm(s){if(typeof s!="object"||!s.RTCPeerConnection)return;const e=s.RTCPeerConnection.prototype,t=e.createOffer,n=e.createAnswer,i=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(c,h){const u=arguments.length>=2?arguments[2]:arguments[0],d=t.apply(this,[u]);return h?(d.then(c,h),Promise.resolve()):d},e.createAnswer=function(c,h){const u=arguments.length>=2?arguments[2]:arguments[0],d=n.apply(this,[u]);return h?(d.then(c,h),Promise.resolve()):d};let a=function(l,c,h){const u=i.apply(this,[l]);return h?(u.then(c,h),Promise.resolve()):u};e.setLocalDescription=a,a=function(l,c,h){const u=r.apply(this,[l]);return h?(u.then(c,h),Promise.resolve()):u},e.setRemoteDescription=a,a=function(l,c,h){const u=o.apply(this,[l]);return h?(u.then(c,h),Promise.resolve()):u},e.addIceCandidate=a}function rm(s){const e=s&&s.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){const t=e.mediaDevices,n=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=i=>n(om(i))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=(function(n,i,r){e.mediaDevices.getUserMedia(n).then(i,r)}).bind(e))}function om(s){return s&&s.video!==void 0?Object.assign({},s,{video:Fp(s.video)}):s}function am(s){if(!s.RTCPeerConnection)return;const e=s.RTCPeerConnection;s.RTCPeerConnection=function(n,i){if(n&&n.iceServers){const r=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?(eu("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(n.iceServers[o])}n.iceServers=r}return new e(n,i)},s.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(s.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function lm(s){typeof s=="object"&&s.RTCTrackEvent&&"receiver"in s.RTCTrackEvent.prototype&&!("transceiver"in s.RTCTrackEvent.prototype)&&Object.defineProperty(s.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function cm(s){const e=s.RTCPeerConnection.prototype.createOffer;s.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);const i=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&i?i.direction==="sendrecv"?i.setDirection?i.setDirection("sendonly"):i.direction="sendonly":i.direction==="recvonly"&&(i.setDirection?i.setDirection("inactive"):i.direction="inactive"):n.offerToReceiveAudio===!0&&!i&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);const r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function hm(s){typeof s!="object"||s.AudioContext||(s.AudioContext=s.webkitAudioContext)}const Nd=Object.freeze(Object.defineProperty({__proto__:null,shimAudioContext:hm,shimCallbacksAPI:sm,shimConstraints:om,shimCreateOfferLegacy:cm,shimGetUserMedia:rm,shimLocalStreamsAPI:nm,shimRTCIceServerUrls:am,shimRemoteStreamsAPI:im,shimTrackEventTransceiver:lm},Symbol.toStringTag,{value:"Module"}));function BM(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Yl={exports:{}},Bd;function zM(){return Bd||(Bd=1,(function(s){const e={};e.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},e.localCName=e.generateIdentifier(),e.splitLines=function(t){return t.trim().split(`
`).map(n=>n.trim())},e.splitSections=function(t){return t.split(`
m=`).map((i,r)=>(r>0?"m="+i:i).trim()+`\r
`)},e.getDescription=function(t){const n=e.splitSections(t);return n&&n[0]},e.getMediaSections=function(t){const n=e.splitSections(t);return n.shift(),n},e.matchPrefix=function(t,n){return e.splitLines(t).filter(i=>i.indexOf(n)===0)},e.parseCandidate=function(t){let n;t.indexOf("a=candidate:")===0?n=t.substring(12).split(" "):n=t.substring(10).split(" ");const i={foundation:n[0],component:{1:"rtp",2:"rtcp"}[n[1]]||n[1],protocol:n[2].toLowerCase(),priority:parseInt(n[3],10),ip:n[4],address:n[4],port:parseInt(n[5],10),type:n[7]};for(let r=8;r<n.length;r+=2)switch(n[r]){case"raddr":i.relatedAddress=n[r+1];break;case"rport":i.relatedPort=parseInt(n[r+1],10);break;case"tcptype":i.tcpType=n[r+1];break;case"ufrag":i.ufrag=n[r+1],i.usernameFragment=n[r+1];break;default:i[n[r]]===void 0&&(i[n[r]]=n[r+1]);break}return i},e.writeCandidate=function(t){const n=[];n.push(t.foundation);const i=t.component;i==="rtp"?n.push(1):i==="rtcp"?n.push(2):n.push(i),n.push(t.protocol.toUpperCase()),n.push(t.priority),n.push(t.address||t.ip),n.push(t.port);const r=t.type;return n.push("typ"),n.push(r),r!=="host"&&t.relatedAddress&&t.relatedPort!==void 0&&(n.push("raddr"),n.push(t.relatedAddress),n.push("rport"),n.push(t.relatedPort)),t.tcpType&&t.protocol.toLowerCase()==="tcp"&&(n.push("tcptype"),n.push(t.tcpType)),(t.usernameFragment||t.ufrag)&&(n.push("ufrag"),n.push(t.usernameFragment||t.ufrag)),"candidate:"+n.join(" ")},e.parseIceOptions=function(t){return t.substring(14).split(" ")},e.parseRtpMap=function(t){let n=t.substring(9).split(" ");const i={payloadType:parseInt(n.shift(),10)};return n=n[0].split("/"),i.name=n[0],i.clockRate=parseInt(n[1],10),i.channels=n.length===3?parseInt(n[2],10):1,i.numChannels=i.channels,i},e.writeRtpMap=function(t){let n=t.payloadType;t.preferredPayloadType!==void 0&&(n=t.preferredPayloadType);const i=t.channels||t.numChannels||1;return"a=rtpmap:"+n+" "+t.name+"/"+t.clockRate+(i!==1?"/"+i:"")+`\r
`},e.parseExtmap=function(t){const n=t.substring(9).split(" ");return{id:parseInt(n[0],10),direction:n[0].indexOf("/")>0?n[0].split("/")[1]:"sendrecv",uri:n[1],attributes:n.slice(2).join(" ")}},e.writeExtmap=function(t){return"a=extmap:"+(t.id||t.preferredId)+(t.direction&&t.direction!=="sendrecv"?"/"+t.direction:"")+" "+t.uri+(t.attributes?" "+t.attributes:"")+`\r
`},e.parseFmtp=function(t){const n={},i=t.substring(t.indexOf(" ")+1).split(";");for(let r=0;r<i.length;r++){const[o,...a]=i[r].trim().split("=");n[o.trim()]=a.length?a.join("="):void 0}return n},e.writeFmtp=function(t){let n="",i=t.payloadType;if(t.preferredPayloadType!==void 0&&(i=t.preferredPayloadType),t.parameters&&Object.keys(t.parameters).length){const r=[];Object.keys(t.parameters).forEach(o=>{t.parameters[o]!==void 0?r.push(o+"="+t.parameters[o]):r.push(o)}),n+="a=fmtp:"+i+" "+r.join(";")+`\r
`}return n},e.parseRtcpFb=function(t){const n=t.substring(t.indexOf(" ")+1).split(" ");return{type:n.shift(),parameter:n.join(" ")}},e.writeRtcpFb=function(t){let n="",i=t.payloadType;return t.preferredPayloadType!==void 0&&(i=t.preferredPayloadType),t.rtcpFeedback&&t.rtcpFeedback.length&&t.rtcpFeedback.forEach(r=>{n+="a=rtcp-fb:"+i+" "+r.type+(r.parameter&&r.parameter.length?" "+r.parameter:"")+`\r
`}),n},e.parseSsrcMedia=function(t){const n=t.indexOf(" "),i={ssrc:parseInt(t.substring(7,n),10)},r=t.indexOf(":",n);return r>-1?(i.attribute=t.substring(n+1,r),i.value=t.substring(r+1)):i.attribute=t.substring(n+1),i},e.parseSsrcGroup=function(t){const n=t.substring(13).split(" ");return{semantics:n.shift(),ssrcs:n.map(i=>parseInt(i,10))}},e.getMid=function(t){const n=e.matchPrefix(t,"a=mid:")[0];if(n)return n.substring(6)},e.parseFingerprint=function(t){const n=t.substring(14).split(" ");return{algorithm:n[0].toLowerCase(),value:n[1].toUpperCase()}},e.getDtlsParameters=function(t,n){return{role:"auto",fingerprints:e.matchPrefix(t+n,"a=fingerprint:").map(e.parseFingerprint)}},e.writeDtlsParameters=function(t,n){let i="a=setup:"+n+`\r
`;return t.fingerprints.forEach(r=>{i+="a=fingerprint:"+r.algorithm+" "+r.value+`\r
`}),i},e.parseCryptoLine=function(t){const n=t.substring(9).split(" ");return{tag:parseInt(n[0],10),cryptoSuite:n[1],keyParams:n[2],sessionParams:n.slice(3)}},e.writeCryptoLine=function(t){return"a=crypto:"+t.tag+" "+t.cryptoSuite+" "+(typeof t.keyParams=="object"?e.writeCryptoKeyParams(t.keyParams):t.keyParams)+(t.sessionParams?" "+t.sessionParams.join(" "):"")+`\r
`},e.parseCryptoKeyParams=function(t){if(t.indexOf("inline:")!==0)return null;const n=t.substring(7).split("|");return{keyMethod:"inline",keySalt:n[0],lifeTime:n[1],mkiValue:n[2]?n[2].split(":")[0]:void 0,mkiLength:n[2]?n[2].split(":")[1]:void 0}},e.writeCryptoKeyParams=function(t){return t.keyMethod+":"+t.keySalt+(t.lifeTime?"|"+t.lifeTime:"")+(t.mkiValue&&t.mkiLength?"|"+t.mkiValue+":"+t.mkiLength:"")},e.getCryptoParameters=function(t,n){return e.matchPrefix(t+n,"a=crypto:").map(e.parseCryptoLine)},e.getIceParameters=function(t,n){const i=e.matchPrefix(t+n,"a=ice-ufrag:")[0],r=e.matchPrefix(t+n,"a=ice-pwd:")[0];return i&&r?{usernameFragment:i.substring(12),password:r.substring(10)}:null},e.writeIceParameters=function(t){let n="a=ice-ufrag:"+t.usernameFragment+`\r
a=ice-pwd:`+t.password+`\r
`;return t.iceLite&&(n+=`a=ice-lite\r
`),n},e.parseRtpParameters=function(t){const n={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},r=e.splitLines(t)[0].split(" ");n.profile=r[2];for(let a=3;a<r.length;a++){const l=r[a],c=e.matchPrefix(t,"a=rtpmap:"+l+" ")[0];if(c){const h=e.parseRtpMap(c),u=e.matchPrefix(t,"a=fmtp:"+l+" ");switch(h.parameters=u.length?e.parseFmtp(u[0]):{},h.rtcpFeedback=e.matchPrefix(t,"a=rtcp-fb:"+l+" ").map(e.parseRtcpFb),n.codecs.push(h),h.name.toUpperCase()){case"RED":case"ULPFEC":n.fecMechanisms.push(h.name.toUpperCase());break}}}e.matchPrefix(t,"a=extmap:").forEach(a=>{n.headerExtensions.push(e.parseExtmap(a))});const o=e.matchPrefix(t,"a=rtcp-fb:* ").map(e.parseRtcpFb);return n.codecs.forEach(a=>{o.forEach(l=>{a.rtcpFeedback.find(h=>h.type===l.type&&h.parameter===l.parameter)||a.rtcpFeedback.push(l)})}),n},e.writeRtpDescription=function(t,n){let i="";i+="m="+t+" ",i+=n.codecs.length>0?"9":"0",i+=" "+(n.profile||"UDP/TLS/RTP/SAVPF")+" ",i+=n.codecs.map(o=>o.preferredPayloadType!==void 0?o.preferredPayloadType:o.payloadType).join(" ")+`\r
`,i+=`c=IN IP4 0.0.0.0\r
`,i+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,n.codecs.forEach(o=>{i+=e.writeRtpMap(o),i+=e.writeFmtp(o),i+=e.writeRtcpFb(o)});let r=0;return n.codecs.forEach(o=>{o.maxptime>r&&(r=o.maxptime)}),r>0&&(i+="a=maxptime:"+r+`\r
`),n.headerExtensions&&n.headerExtensions.forEach(o=>{i+=e.writeExtmap(o)}),i},e.parseRtpEncodingParameters=function(t){const n=[],i=e.parseRtpParameters(t),r=i.fecMechanisms.indexOf("RED")!==-1,o=i.fecMechanisms.indexOf("ULPFEC")!==-1,a=e.matchPrefix(t,"a=ssrc:").map(d=>e.parseSsrcMedia(d)).filter(d=>d.attribute==="cname"),l=a.length>0&&a[0].ssrc;let c;const h=e.matchPrefix(t,"a=ssrc-group:FID").map(d=>d.substring(17).split(" ").map(g=>parseInt(g,10)));h.length>0&&h[0].length>1&&h[0][0]===l&&(c=h[0][1]),i.codecs.forEach(d=>{if(d.name.toUpperCase()==="RTX"&&d.parameters.apt){let f={ssrc:l,codecPayloadType:parseInt(d.parameters.apt,10)};l&&c&&(f.rtx={ssrc:c}),n.push(f),r&&(f=JSON.parse(JSON.stringify(f)),f.fec={ssrc:l,mechanism:o?"red+ulpfec":"red"},n.push(f))}}),n.length===0&&l&&n.push({ssrc:l});let u=e.matchPrefix(t,"b=");return u.length&&(u[0].indexOf("b=TIAS:")===0?u=parseInt(u[0].substring(7),10):u[0].indexOf("b=AS:")===0?u=parseInt(u[0].substring(5),10)*1e3*.95-2e3*8:u=void 0,n.forEach(d=>{d.maxBitrate=u})),n},e.parseRtcpParameters=function(t){const n={},i=e.matchPrefix(t,"a=ssrc:").map(a=>e.parseSsrcMedia(a)).filter(a=>a.attribute==="cname")[0];i&&(n.cname=i.value,n.ssrc=i.ssrc);const r=e.matchPrefix(t,"a=rtcp-rsize");n.reducedSize=r.length>0,n.compound=r.length===0;const o=e.matchPrefix(t,"a=rtcp-mux");return n.mux=o.length>0,n},e.writeRtcpParameters=function(t){let n="";return t.reducedSize&&(n+=`a=rtcp-rsize\r
`),t.mux&&(n+=`a=rtcp-mux\r
`),t.ssrc!==void 0&&t.cname&&(n+="a=ssrc:"+t.ssrc+" cname:"+t.cname+`\r
`),n},e.parseMsid=function(t){let n;const i=e.matchPrefix(t,"a=msid:");if(i.length===1)return n=i[0].substring(7).split(" "),{stream:n[0],track:n[1]};const r=e.matchPrefix(t,"a=ssrc:").map(o=>e.parseSsrcMedia(o)).filter(o=>o.attribute==="msid");if(r.length>0)return n=r[0].value.split(" "),{stream:n[0],track:n[1]}},e.parseSctpDescription=function(t){const n=e.parseMLine(t),i=e.matchPrefix(t,"a=max-message-size:");let r;i.length>0&&(r=parseInt(i[0].substring(19),10)),isNaN(r)&&(r=65536);const o=e.matchPrefix(t,"a=sctp-port:");if(o.length>0)return{port:parseInt(o[0].substring(12),10),protocol:n.fmt,maxMessageSize:r};const a=e.matchPrefix(t,"a=sctpmap:");if(a.length>0){const l=a[0].substring(10).split(" ");return{port:parseInt(l[0],10),protocol:l[1],maxMessageSize:r}}},e.writeSctpDescription=function(t,n){let i=[];return t.protocol!=="DTLS/SCTP"?i=["m="+t.kind+" 9 "+t.protocol+" "+n.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+n.port+`\r
`]:i=["m="+t.kind+" 9 "+t.protocol+" "+n.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+n.port+" "+n.protocol+` 65535\r
`],n.maxMessageSize!==void 0&&i.push("a=max-message-size:"+n.maxMessageSize+`\r
`),i.join("")},e.generateSessionId=function(){return Math.random().toString().substr(2,22)},e.writeSessionBoilerplate=function(t,n,i){let r;const o=n!==void 0?n:2;return t?r=t:r=e.generateSessionId(),`v=0\r
o=`+(i||"thisisadapterortc")+" "+r+" "+o+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`},e.getDirection=function(t,n){const i=e.splitLines(t);for(let r=0;r<i.length;r++)switch(i[r]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return i[r].substring(2)}return n?e.getDirection(n):"sendrecv"},e.getKind=function(t){return e.splitLines(t)[0].split(" ")[0].substring(2)},e.isRejected=function(t){return t.split(" ",2)[1]==="0"},e.parseMLine=function(t){const i=e.splitLines(t)[0].substring(2).split(" ");return{kind:i[0],port:parseInt(i[1],10),protocol:i[2],fmt:i.slice(3).join(" ")}},e.parseOLine=function(t){const i=e.matchPrefix(t,"o=")[0].substring(2).split(" ");return{username:i[0],sessionId:i[1],sessionVersion:parseInt(i[2],10),netType:i[3],addressType:i[4],address:i[5]}},e.isValidSDP=function(t){if(typeof t!="string"||t.length===0)return!1;const n=e.splitLines(t);for(let i=0;i<n.length;i++)if(n[i].length<2||n[i].charAt(1)!=="=")return!1;return!0},s.exports=e})(Yl)),Yl.exports}var um=zM();const gr=BM(um),VM=Tm({__proto__:null,default:gr},[um]);function va(s){if(!s.RTCIceCandidate||s.RTCIceCandidate&&"foundation"in s.RTCIceCandidate.prototype)return;const e=s.RTCIceCandidate;s.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){const i=new e(n),r=gr.parseCandidate(n.candidate);for(const o in r)o in i||Object.defineProperty(i,o,{value:r[o]});return i.toJSON=function(){return{candidate:i.candidate,sdpMid:i.sdpMid,sdpMLineIndex:i.sdpMLineIndex,usernameFragment:i.usernameFragment}},i}return new e(n)},s.RTCIceCandidate.prototype=e.prototype,Bs(s,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new s.RTCIceCandidate(t.candidate),writable:"false"}),t))}function ah(s){!s.RTCIceCandidate||s.RTCIceCandidate&&"relayProtocol"in s.RTCIceCandidate.prototype||Bs(s,"icecandidate",e=>{if(e.candidate){const t=gr.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function ya(s,e){if(!s.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in s.RTCPeerConnection.prototype||Object.defineProperty(s.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});const t=function(a){if(!a||!a.sdp)return!1;const l=gr.splitSections(a.sdp);return l.shift(),l.some(c=>{const h=gr.parseMLine(c);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(a){const l=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(l===null||l.length<2)return-1;const c=parseInt(l[1],10);return c!==c?-1:c},i=function(a){let l=65536;return e.browser==="firefox"&&(e.version<57?a===-1?l=16384:l=2147483637:e.version<60?l=e.version===57?65535:65536:l=2147483637),l},r=function(a,l){let c=65536;e.browser==="firefox"&&e.version===57&&(c=65535);const h=gr.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?c=parseInt(h[0].substring(19),10):e.browser==="firefox"&&l!==-1&&(c=2147483637),c},o=s.RTCPeerConnection.prototype.setRemoteDescription;s.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){const{sdpSemantics:l}=this.getConfiguration();l==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){const l=n(arguments[0]),c=i(l),h=r(arguments[0],l);let u;c===0&&h===0?u=Number.POSITIVE_INFINITY:c===0||h===0?u=Math.max(c,h):u=Math.min(c,h);const d={};Object.defineProperty(d,"maxMessageSize",{get(){return u}}),this._sctp=d}return o.apply(this,arguments)}}function ba(s,e){if(!(s.RTCPeerConnection&&"createDataChannel"in s.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(i,r){const o=i.send;i.send=function(){const l=arguments[0],c=l.length||l.size||l.byteLength;if(i.readyState==="open"&&r.sctp&&c>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(i,arguments)}}const n=s.RTCPeerConnection.prototype.createDataChannel;s.RTCPeerConnection.prototype.createDataChannel=function(){const r=n.apply(this,arguments);return t(r,this),r},Bs(s,"datachannel",i=>(t(i.channel,i.target),i))}function lh(s){if(!s.RTCPeerConnection||"connectionState"in s.RTCPeerConnection.prototype)return;const e=s.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{const n=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=i=>{const r=i.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;const o=new Event("connectionstatechange",i);r.dispatchEvent(o)}return i},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function ch(s,e){if(!s.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;const t=s.RTCPeerConnection.prototype.setRemoteDescription;s.RTCPeerConnection.prototype.setRemoteDescription=function(i){if(i&&i.sdp&&i.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){const r=i.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);s.RTCSessionDescription&&i instanceof s.RTCSessionDescription?arguments[0]=new s.RTCSessionDescription({type:i.type,sdp:r}):i.sdp=r}return t.apply(this,arguments)}}function Sa(s,e){if(!(s.RTCPeerConnection&&s.RTCPeerConnection.prototype))return;const t=s.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(s.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function xa(s,e){if(!(s.RTCPeerConnection&&s.RTCPeerConnection.prototype))return;const t=s.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(s.RTCPeerConnection.prototype.setLocalDescription=function(){let i=arguments[0]||{};if(typeof i!="object"||i.type&&i.sdp)return t.apply(this,arguments);if(i={type:i.type,sdp:i.sdp},!i.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":i.type="offer";break;default:i.type="answer";break}return i.sdp||i.type!=="offer"&&i.type!=="answer"?t.apply(this,[i]):(i.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}const HM=Object.freeze(Object.defineProperty({__proto__:null,removeExtmapAllowMixed:ch,shimAddIceCandidateNullOrEmpty:Sa,shimConnectionState:lh,shimMaxMessageSize:ya,shimParameterlessSetLocalDescription:xa,shimRTCIceCandidate:va,shimRTCIceCandidateRelayProtocol:ah,shimSendThrowTypeError:ba},Symbol.toStringTag,{value:"Module"}));function GM({window:s}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){const t=Zh,n=OM(s),i={browserDetails:n,commonShim:HM,extractVersion:Zr,disableLog:UM,disableWarnings:FM,sdp:VM};switch(n.browser){case"chrome":if(!Fd||!rh||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),i;if(n.version===null)return t("Chrome shim can not determine version, not shimming."),i;t("adapter.js shimming chrome."),i.browserShim=Fd,Sa(s,n),xa(s),Op(s,n),Np(s),rh(s,n),Bp(s,n),Gp(s,n),zp(s),Vp(s,n),Wp(s,n),va(s),ah(s),lh(s),ya(s,n),ba(s,n),ch(s,n);break;case"firefox":if(!Od||!oh||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),i;t("adapter.js shimming firefox."),i.browserShim=Od,Sa(s,n),xa(s),qp(s,n),oh(s,n),Xp(s,n),$p(s),Kp(s),jp(s),Yp(s),Jp(s),Qp(s,n),Zp(s,n),em(s,n),tm(s,n),va(s),lh(s),ya(s,n),ba(s,n);break;case"safari":if(!Nd||!e.shimSafari)return t("Safari shim is not included in this adapter release."),i;t("adapter.js shimming safari."),i.browserShim=Nd,Sa(s,n),xa(s),am(s),cm(s),sm(s),nm(s),im(s),lm(s),rm(s),hm(s),va(s),ah(s),ya(s,n),ba(s,n),ch(s,n);break;default:t("Unsupported browser!");break}return i}const zd=GM({window:typeof window>"u"?void 0:window});function zs(s,e,t,n){Object.defineProperty(s,e,{get:t,set:n,enumerable:!0,configurable:!0})}class dm{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{const t=[],n=e.byteLength,i=Math.ceil(n/this.chunkedMTU);let r=0,o=0;for(;o<n;){const a=Math.min(n,o+this.chunkedMTU),l=e.slice(o,a),c={__peerData:this._dataCount,n:r,data:l,total:i};t.push(c),o=a,r++}return this._dataCount++,t}}}function WM(s){let e=0;for(const i of s)e+=i.byteLength;const t=new Uint8Array(e);let n=0;for(const i of s)t.set(i,n),n+=i.byteLength;return t}const Kl=zd.default||zd,Xr=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){const s=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(s)?s==="chrome"?e>=this.minChromeVersion:s==="firefox"?e>=this.minFirefoxVersion:s==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Kl.browserDetails.browser}getVersion(){return Kl.browserDetails.version||0}isUnifiedPlanSupported(){const s=this.getBrowser(),e=Kl.browserDetails.version||0;if(s==="chrome"&&e<this.minChromeVersion)return!1;if(s==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,n=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),n=!0}catch{}finally{t&&t.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},qM=s=>!s||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(s),fm=()=>Math.random().toString(36).slice(2),Vd={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class $M extends dm{noop(){}blobToArrayBuffer(e,t){const n=new FileReader;return n.onload=function(i){i.target&&t(i.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Vd,this.browser=Xr.getBrowser(),this.browserVersion=Xr.getVersion(),this.pack=Ip,this.unpack=Dp,this.supports=(function(){const t={browser:Xr.isBrowserSupported(),webRTC:Xr.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let n;try{n=new RTCPeerConnection(Vd),t.audioVideo=!0;let i;try{i=n.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!i.ordered;try{i.binaryType="blob",t.binaryBlob=!Xr.isIOS}catch{}}catch{}finally{i&&i.close()}}catch{}finally{n&&n.close()}return t})(),this.validateId=qM,this.randomToken=fm}}const xn=new $M,XM="PeerJS: ";class jM{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){const n=[XM,...t];for(const i in n)n[i]instanceof Error&&(n[i]="("+n[i].name+") "+n[i].message);e>=3?console.log(...n):e>=2?console.warn("WARNING",...n):e>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}}var Re=new jM,tu={},YM=Object.prototype.hasOwnProperty,yn="~";function Eo(){}Object.create&&(Eo.prototype=Object.create(null),new Eo().__proto__||(yn=!1));function KM(s,e,t){this.fn=s,this.context=e,this.once=t||!1}function pm(s,e,t,n,i){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new KM(t,n||s,i),o=yn?yn+e:e;return s._events[o]?s._events[o].fn?s._events[o]=[s._events[o],r]:s._events[o].push(r):(s._events[o]=r,s._eventsCount++),s}function Ma(s,e){--s._eventsCount===0?s._events=new Eo:delete s._events[e]}function hn(){this._events=new Eo,this._eventsCount=0}hn.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)YM.call(t,n)&&e.push(yn?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};hn.prototype.listeners=function(e){var t=yn?yn+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var i=0,r=n.length,o=new Array(r);i<r;i++)o[i]=n[i].fn;return o};hn.prototype.listenerCount=function(e){var t=yn?yn+e:e,n=this._events[t];return n?n.fn?1:n.length:0};hn.prototype.emit=function(e,t,n,i,r,o){var a=yn?yn+e:e;if(!this._events[a])return!1;var l=this._events[a],c=arguments.length,h,u;if(l.fn){switch(l.once&&this.removeListener(e,l.fn,void 0,!0),c){case 1:return l.fn.call(l.context),!0;case 2:return l.fn.call(l.context,t),!0;case 3:return l.fn.call(l.context,t,n),!0;case 4:return l.fn.call(l.context,t,n,i),!0;case 5:return l.fn.call(l.context,t,n,i,r),!0;case 6:return l.fn.call(l.context,t,n,i,r,o),!0}for(u=1,h=new Array(c-1);u<c;u++)h[u-1]=arguments[u];l.fn.apply(l.context,h)}else{var d=l.length,f;for(u=0;u<d;u++)switch(l[u].once&&this.removeListener(e,l[u].fn,void 0,!0),c){case 1:l[u].fn.call(l[u].context);break;case 2:l[u].fn.call(l[u].context,t);break;case 3:l[u].fn.call(l[u].context,t,n);break;case 4:l[u].fn.call(l[u].context,t,n,i);break;default:if(!h)for(f=1,h=new Array(c-1);f<c;f++)h[f-1]=arguments[f];l[u].fn.apply(l[u].context,h)}}return!0};hn.prototype.on=function(e,t,n){return pm(this,e,t,n,!1)};hn.prototype.once=function(e,t,n){return pm(this,e,t,n,!0)};hn.prototype.removeListener=function(e,t,n,i){var r=yn?yn+e:e;if(!this._events[r])return this;if(!t)return Ma(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!i||o.once)&&(!n||o.context===n)&&Ma(this,r);else{for(var a=0,l=[],c=o.length;a<c;a++)(o[a].fn!==t||i&&!o[a].once||n&&o[a].context!==n)&&l.push(o[a]);l.length?this._events[r]=l.length===1?l[0]:l:Ma(this,r)}return this};hn.prototype.removeAllListeners=function(e){var t;return e?(t=yn?yn+e:e,this._events[t]&&Ma(this,t)):(this._events=new Eo,this._eventsCount=0),this};hn.prototype.off=hn.prototype.removeListener;hn.prototype.addListener=hn.prototype.on;hn.prefixed=yn;hn.EventEmitter=hn;tu=hn;var Vs={};zs(Vs,"ConnectionType",()=>ts);zs(Vs,"PeerErrorType",()=>Nt);zs(Vs,"BaseConnectionErrorType",()=>hh);zs(Vs,"DataConnectionErrorType",()=>nu);zs(Vs,"SerializationType",()=>Ya);zs(Vs,"SocketEventType",()=>Qi);zs(Vs,"ServerMessageType",()=>on);var ts=(function(s){return s.Data="data",s.Media="media",s})({}),Nt=(function(s){return s.BrowserIncompatible="browser-incompatible",s.Disconnected="disconnected",s.InvalidID="invalid-id",s.InvalidKey="invalid-key",s.Network="network",s.PeerUnavailable="peer-unavailable",s.SslUnavailable="ssl-unavailable",s.ServerError="server-error",s.SocketError="socket-error",s.SocketClosed="socket-closed",s.UnavailableID="unavailable-id",s.WebRTC="webrtc",s})({}),hh=(function(s){return s.NegotiationFailed="negotiation-failed",s.ConnectionClosed="connection-closed",s})({}),nu=(function(s){return s.NotOpenYet="not-open-yet",s.MessageToBig="message-too-big",s})({}),Ya=(function(s){return s.Binary="binary",s.BinaryUTF8="binary-utf8",s.JSON="json",s.None="raw",s})({}),Qi=(function(s){return s.Message="message",s.Disconnected="disconnected",s.Error="error",s.Close="close",s})({}),on=(function(s){return s.Heartbeat="HEARTBEAT",s.Candidate="CANDIDATE",s.Offer="OFFER",s.Answer="ANSWER",s.Open="OPEN",s.Error="ERROR",s.IdTaken="ID-TAKEN",s.InvalidKey="INVALID-KEY",s.Leave="LEAVE",s.Expire="EXPIRE",s})({});const mm="1.5.5";class JM extends tu.EventEmitter{constructor(e,t,n,i,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];const a=e?"wss://":"ws://";this._baseUrl=a+t+":"+n+i+"peerjs?key="+r}start(e,t){this._id=e;const n=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+mm),this._disconnected=!1,this._socket.onmessage=i=>{let r;try{r=JSON.parse(i.data),Re.log("Server message received:",r)}catch{Re.log("Invalid server message",i.data);return}this.emit(Qi.Message,r)},this._socket.onclose=i=>{this._disconnected||(Re.log("Socket closed.",i),this._cleanup(),this._disconnected=!0,this.emit(Qi.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Re.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Re.log("Cannot send heartbeat, because socket closed");return}const e=JSON.stringify({type:on.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){const e=[...this._messagesQueue];this._messagesQueue=[];for(const t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Qi.Error,"Invalid message");return}if(!this._wsOpen())return;const t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}}class gm{constructor(e){this.connection=e}startConnection(e){const t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===ts.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){const n=this.connection,i={ordered:!!e.reliable},r=t.createDataChannel(n.label,i);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Re.log("Creating RTCPeerConnection.");const e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){const t=this.connection.peer,n=this.connection.connectionId,i=this.connection.type,r=this.connection.provider;Re.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Re.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:on.Candidate,payload:{candidate:o.candidate,type:i,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Re.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(hh.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Re.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(hh.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Re.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Re.log("Listening for data channel"),e.ondatachannel=o=>{Re.log("Received data channel");const a=o.channel;r.getConnection(t,n)._initializeDataChannel(a)},Re.log("Listening for remote stream"),e.ontrack=o=>{Re.log("Received remote stream");const a=o.streams[0],l=r.getConnection(t,n);if(l.type===ts.Media){const c=l;this._addStreamToMediaConnection(a,c)}}}cleanup(){Re.log("Cleaning up PeerConnection to "+this.connection.peer);const e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};const t=e.signalingState!=="closed";let n=!1;const i=this.connection.dataChannel;i&&(n=!!i.readyState&&i.readyState!=="closed"),(t||n)&&e.close()}async _makeOffer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const n=await e.createOffer(this.connection.options.constraints);Re.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Re.log("Set localDescription:",n,`for:${this.connection.peer}`);let i={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===ts.Data){const r=this.connection;i={...i,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:on.Offer,payload:i,dst:this.connection.peer})}catch(i){i!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Nt.WebRTC,i),Re.log("Failed to setLocalDescription, ",i))}}catch(n){t.emitError(Nt.WebRTC,n),Re.log("Failed to createOffer, ",n)}}async _makeAnswer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const n=await e.createAnswer();Re.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Re.log("Set localDescription:",n,`for:${this.connection.peer}`),t.socket.send({type:on.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(i){t.emitError(Nt.WebRTC,i),Re.log("Failed to setLocalDescription, ",i)}}catch(n){t.emitError(Nt.WebRTC,n),Re.log("Failed to create answer, ",n)}}async handleSDP(e,t){t=new RTCSessionDescription(t);const n=this.connection.peerConnection,i=this.connection.provider;Re.log("Setting remote description",t);const r=this;try{await n.setRemoteDescription(t),Re.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){i.emitError(Nt.WebRTC,o),Re.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Re.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Re.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Nt.WebRTC,t),Re.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Re.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Re.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){Re.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}}class _m extends tu.EventEmitter{emitError(e,t){Re.error("Error:",t),this.emit("error",new QM(`${e}`,t))}}class QM extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}}class vm extends _m{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}}var fh;const ho=class ho extends vm{get type(){return ts.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,n){super(e,t,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||ho.ID_PREFIX+xn.randomToken(),this._negotiator=new gm(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Re.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Re.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Re.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){const t=e.type,n=e.payload;switch(e.type){case on.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case on.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:Re.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Re.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});const n=this.provider._getMessages(this.connectionId);for(const i of n)this.handleMessage(i);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};fh=new WeakMap,Br(ho,fh,ho.ID_PREFIX="mc_");let za=ho;class ZM{constructor(e){this._options=e}_buildRequest(e){const t=this._options.secure?"https":"http",{host:n,port:i,path:r,key:o}=this._options,a=new URL(`${t}://${n}:${i}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",mm),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{const e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Re.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==xn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{const e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===xn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Re.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}}var ph,mh;const ws=class ws extends vm{get type(){return ts.Data}constructor(e,t,n){super(e,t,n),this.connectionId=this.options.connectionId||ws.ID_PREFIX+fm(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new gm(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Re.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Re.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Re.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e!=null&&e.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(nu.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){const t=e.payload;switch(e.type){case on.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case on.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Re.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}};ph=new WeakMap,mh=new WeakMap,Br(ws,ph,ws.ID_PREFIX="dc_"),Br(ws,mh,ws.MAX_BUFFERED_AMOUNT=8388608);let Va=ws;class iu extends Va{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Va.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Re.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;const e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e!=null&&e.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class Jl extends iu{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new dm,this.serialization=Ya.Binary,this._chunkedData={}}_handleDataMessage({data:e}){const t=Dp(e),n=t.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){const t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];const i=WM(n.data);this._handleDataMessage({data:i})}}_send(e,t){const n=Ip(e);if(n instanceof Promise)return this._send_blob(n);if(!t&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(e){const t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){const t=this.chunker.chunk(e);Re.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(const n of t)this.send(n,!0)}}class e1 extends iu{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=Ya.None}}class t1 extends iu{_handleDataMessage({data:e}){const t=this.parse(this.decoder.decode(e)),n=t.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){const n=this.encoder.encode(this.stringify(e));if(n.byteLength>=xn.chunkedMTU){this.emitError(nu.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=Ya.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}var gh;const uo=class uo extends _m{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){const e=Object.create(null);for(const[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:e1,json:t1,binary:Jl,"binary-utf8":Jl,default:Jl},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(e&&e.constructor==Object?t=e:e&&(n=e.toString()),t={debug:0,host:xn.CLOUD_HOST,port:xn.CLOUD_PORT,path:"/",key:uo.DEFAULT_KEY,token:xn.randomToken(),config:xn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==xn.CLOUD_HOST?this._options.secure=xn.isSecure():this._options.host==xn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Re.setLogFunction(this._options.logFunction),Re.logLevel=this._options.debug||0,this._api=new ZM(t),this._socket=this._createServerConnection(),!xn.supports.audioVideo&&!xn.supports.data){this._delayedAbort(Nt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!xn.validateId(n)){this._delayedAbort(Nt.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(i=>this._initialize(i)).catch(i=>this._abort(Nt.ServerError,i))}_createServerConnection(){const e=new JM(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Qi.Message,t=>{this._handleMessage(t)}),e.on(Qi.Error,t=>{this._abort(Nt.SocketError,t)}),e.on(Qi.Disconnected,()=>{this.disconnected||(this.emitError(Nt.Network,"Lost connection to server."),this.disconnect())}),e.on(Qi.Close,()=>{this.disconnected||this._abort(Nt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){const t=e.type,n=e.payload,i=e.src;switch(t){case on.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case on.Error:this._abort(Nt.ServerError,n.msg);break;case on.IdTaken:this._abort(Nt.UnavailableID,`ID "${this.id}" is taken`);break;case on.InvalidKey:this._abort(Nt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case on.Leave:Re.log(`Received leave message from ${i}`),this._cleanupPeer(i),this._connections.delete(i);break;case on.Expire:this.emitError(Nt.PeerUnavailable,`Could not connect to peer ${i}`);break;case on.Offer:{const r=n.connectionId;let o=this.getConnection(i,r);if(o&&(o.close(),Re.warn(`Offer received for existing Connection ID:${r}`)),n.type===ts.Media){const l=new za(i,this,{connectionId:r,_payload:n,metadata:n.metadata});o=l,this._addConnection(i,o),this.emit("call",l)}else if(n.type===ts.Data){const l=new this._serializers[n.serialization](i,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=l,this._addConnection(i,o),this.emit("connection",l)}else{Re.warn(`Received malformed connection type:${n.type}`);return}const a=this._getMessages(r);for(const l of a)o.handleMessage(l);break}default:{if(!n){Re.warn(`You received a malformed message from ${i} of type ${t}`);return}const r=n.connectionId,o=this.getConnection(i,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):Re.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){const t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Re.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Nt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}const n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){Re.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Nt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Re.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}const i=new za(e,this,{...n,_stream:t});return this._addConnection(e,i),i}_addConnection(e,t){Re.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){const t=this._connections.get(e.peer);if(t){const n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){const n=this._connections.get(e);if(!n)return null;for(const i of n)if(i.connectionId===t)return i;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Re.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Re.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(const e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){const t=this._connections.get(e);if(t)for(const n of t)n.close()}disconnect(){if(this.disconnected)return;const e=this.id;Re.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Re.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Re.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Nt.ServerError,t))}};gh=new WeakMap,Br(uo,gh,uo.DEFAULT_KEY="peerjs");let uh=uo;var Hd=uh;const Gd="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";function n1(){let s="";for(let e=0;e<4;e++)s+=Gd[Math.floor(Math.random()*Gd.length)];return s}function i1(){return`c2_${Math.random().toString(36).slice(2,10)}`}class s1{constructor(e){D(this,"callbacks");D(this,"peer",null);D(this,"bc",null);D(this,"hostConn",null);D(this,"guestConns",new Map);D(this,"bcPeers",new Map);D(this,"localClientId",i1());D(this,"role","none");D(this,"roomCode","");D(this,"hostMode","pvp");D(this,"hostColor","w");D(this,"myColor","w");D(this,"connected",!1);D(this,"statusText","");D(this,"moveSeq",0);this.callbacks=e}getSnapshot(){return{role:this.role,roomCode:this.roomCode,hostMode:this.hostMode,myColor:this.myColor,opponentConnected:this.hasOpponent(),spectatorCount:this.getSpectatorCount(),statusText:this.statusText,connected:this.connected}}hasOpponent(){if(this.role==="opponent")return!0;for(const e of this.guestConns.values())if(e.role==="opponent")return!0;for(const e of this.bcPeers.values())if(e==="opponent")return!0;return!1}getSpectatorCount(){let e=this.role==="spectator"?1:0;for(const t of this.guestConns.values())t.role==="spectator"&&e++;for(const t of this.bcPeers.values())t==="spectator"&&e++;return e}emitStatus(e){e!==void 0&&(this.statusText=e),this.callbacks.onStatusChanged(this.getSnapshot())}leaveRoom(){this.moveSeq=0;for(const e of this.guestConns.values())try{e.conn.close()}catch{}if(this.guestConns.clear(),this.bcPeers.clear(),this.hostConn){try{this.hostConn.close()}catch{}this.hostConn=null}if(this.peer){try{this.peer.destroy()}catch{}this.peer=null}if(this.bc){try{this.bc.close()}catch{}this.bc=null}this.role="none",this.roomCode="",this.connected=!1,this.emitStatus("")}hostRoom(e,t){this.leaveRoom();const n=n1();this.role="host",this.roomCode=n,this.hostColor=e,this.myColor=e,this.hostMode=t,this.connected=!0,this.emitStatus(`Hosting room ${n} (local + P2P ready)`),typeof BroadcastChannel<"u"&&(this.bc=new BroadcastChannel(`chess2_bc_${n}`),this.bc.onmessage=i=>{this.handleHostIncoming(i.data,null)});try{const i=`chess2_room_${n}`,r=new Hd(i,{config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun1.l.google.com:19302"}]}});this.peer=r,r.on("open",()=>{this.role==="host"&&this.roomCode===n&&this.emitStatus(`Room ${n} live — share code to play or spectate`)}),r.on("connection",o=>{o.on("data",a=>{this.handleHostIncoming(a,o)}),o.on("close",()=>{this.guestConns.delete(o.peer),this.broadcastRoomStats(),this.emitStatus()}),o.on("error",()=>{this.guestConns.delete(o.peer),this.broadcastRoomStats(),this.emitStatus()})}),r.on("error",()=>{this.role==="host"&&this.roomCode===n&&this.emitStatus(`Room ${n} active on local device (offline P2P fallback)`)})}catch{this.emitStatus(`Room ${n} active on local device`)}return n}joinRoom(e,t){const n=e.trim().toUpperCase().replace(/[^A-Z0-9]/g,"");if(n.length<4){this.emitStatus("Enter a valid 4-character room code.");return}this.leaveRoom(),this.role=t==="player"?"opponent":"spectator",this.roomCode=n,this.connected=!1,this.emitStatus(`Connecting to room ${n}...`);let i=!1;const r=()=>{const a={type:"hello",senderId:this.localClientId,desiredRole:t};this.hostConn&&this.hostConn.open&&this.hostConn.send(a),this.bc&&this.bc.postMessage(a)},o=a=>{!a||typeof a!="object"||(a.type==="welcome"?(i=!0,this.connected=!0,this.role=a.assignedRole,this.hostMode=a.hostMode,this.hostColor=a.hostColor,this.myColor=a.assignedColor??a.hostColor,this.emitStatus(a.assignedRole==="opponent"?`Joined ${n} as ${this.myColor==="w"?"WHITE":"BLACK"}`:`Spectating room ${n}`),this.callbacks.onRemoteWelcome(a)):a.type==="start_match"?(this.hostMode=a.hostMode,this.hostColor=a.hostColor,this.role==="opponent"?this.myColor=a.hostColor==="w"?"b":"w":this.myColor=a.hostColor,this.callbacks.onRemoteStartMatch(a)):a.type==="move"?this.callbacks.onRemoteMove(a):a.type==="undo"?this.callbacks.onRemoteUndo(a):a.type==="room_stats"&&(this.hostMode=a.hostMode,this.emitStatus()))};typeof BroadcastChannel<"u"&&(this.bc=new BroadcastChannel(`chess2_bc_${n}`),this.bc.onmessage=a=>o(a.data),r());try{const a=new Hd({config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun1.l.google.com:19302"}]}});this.peer=a,a.on("open",()=>{if(i)return;const l=a.connect(`chess2_room_${n}`,{reliable:!0});this.hostConn=l,l.on("open",()=>{r()}),l.on("data",c=>o(c)),l.on("close",()=>{this.role!=="none"&&(this.connected=!1,this.emitStatus(`Disconnected from room ${n}`))})}),a.on("error",()=>{!i&&this.role!=="none"&&this.emitStatus(`Could not find room ${n}. Check the code and ensure host is open.`)})}catch{i||this.emitStatus(`Could not connect to room ${n}.`)}}handleHostIncoming(e,t){if(!(!e||typeof e!="object"||this.role!=="host")){if(e.type==="hello"){const i=e.desiredRole==="player"&&this.hostMode==="pvp"&&!this.hasOpponent()?"opponent":"spectator",r=i==="opponent"?this.hostColor==="w"?"b":"w":this.hostColor;t?this.guestConns.set(t.peer,{conn:t,role:i}):this.bcPeers.set(e.senderId,i);const o=this.callbacks.getWelcomePayload(i,r);t&&t.open?t.send(o):this.bc&&this.bc.postMessage(o),this.broadcastRoomStats(),this.emitStatus();return}e.type==="move_request"&&this.callbacks.onRemoteMoveRequest(e)}}sendMoveRequest(e,t,n){const i={type:"move_request",from:e,to:t,promotion:n};this.hostConn&&this.hostConn.open?this.hostConn.send(i):this.bc&&this.bc.postMessage(i)}broadcastStartMatch(e,t){this.role==="host"&&(this.hostColor=e,this.hostMode=t,this.myColor=e,this.moveSeq=0,this.broadcast({type:"start_match",hostColor:e,hostMode:t}))}broadcastMove(e,t,n){this.role==="host"&&(this.moveSeq++,this.broadcast({type:"move",from:e,to:t,promotion:n,seq:this.moveSeq}))}broadcastUndo(e){this.role==="host"&&this.broadcast({type:"undo",moveHistory:e})}broadcastRoomStats(){this.role==="host"&&this.broadcast({type:"room_stats",opponentConnected:this.hasOpponent(),spectatorCount:this.getSpectatorCount(),hostMode:this.hostMode})}broadcast(e){for(const t of this.guestConns.values())if(t.conn.open)try{t.conn.send(e)}catch{}if(this.bc)try{this.bc.postMessage(e)}catch{}}}const r1=document.getElementById("game-canvas"),o1=document.getElementById("ui-root"),et=new Ap;let Cs=null;const a1=window.location.protocol!=="file:"&&typeof Worker<"u";let jt=!1,Qt=!1,dh=0,Ms=null;if(a1)try{Cs=new Worker(new URL(""+new URL("ai.worker-DD7i1XdE.js",import.meta.url).href,import.meta.url),{type:"module"}),Cs.onmessage=s=>{if(s.data.requestId===dh&&Ms){const e=Ms;Ms=null,e(s.data.move)}},Cs.onerror=()=>{if(Cs=null,Ms){const s=Ms;Ms=null,s(null)}}}catch{Cs=null}let _r=!1,Ta=null;const oi=new Ap;function l1(s,e){if(!Cs)return new Promise(n=>{window.setTimeout(()=>n(PM(s,e)),20)});dh++;const t=dh;return new Promise(n=>{Ms=n,Cs.postMessage({requestId:t,fen:s,intelligenceAge:e})})}let Ke,Mt,Ui,Oe,Fs=[];const Co=[];let co=!1;function c1(s){const t=new Uh(s).moves({verbose:!0});if(t.length===0)return null;const n=t.map(r=>{let o=Math.random()*1.4;return r.captured&&(o+=4+(Wi[r.captured]??1)),r.san.includes("+")&&(o+=3.5),r.san.includes("#")&&(o+=40),(r.to==="d4"||r.to==="e4"||r.to==="d5"||r.to==="e5")&&(o+=2.2),(r.piece==="n"||r.piece==="b")&&(o+=.9),{mv:r,score:o}});n.sort((r,o)=>o.score-r.score);const i=Math.min(3,n.length);return n[Math.floor(Math.random()*i)].mv}function Ka(){_r=!1,Ta!==null&&(window.clearTimeout(Ta),Ta=null),Ke.setTitleDemoOrbit(!1)}function h1(){Ka(),_r=!0,oi.reset(),Ke.setArenaMood("neutral"),Ke.setOrientation("w",!1),Ke.syncFromPieces(oi.getVisualPieces(),0,!1,!1,!0),Ke.setTitleDemoOrbit(!0),eo(950)}function eo(s){_r&&(Ta=window.setTimeout(()=>void u1(),s))}async function u1(){if(!_r||jt)return;const s=c1(oi.getFen());if(!s||oi.getSanHistory().length>=60){oi.reset(),Ke.syncFromPieces(oi.getVisualPieces(),0,!1,!1,!0),eo(1400);return}const e=oi.applyMove(s.from,s.to,s.promotion);if(!e){eo(900);return}const t=Ke.getPieceById(e.moverId),n=Ke.squareToWorld(e.toSq);t&&(t.isAnimating=!0,await Ce.to(t.root.position,{x:n.x,z:n.z,duration:.34,ease:"power2.out"}),t.square=e.toSq,t.isAnimating=!1),_r&&(e.capturedId>=0&&Ke.removePieceById(e.capturedId),(e.isCastlingKingside||e.isCastlingQueenside)&&Ke.syncFromPieces(oi.getVisualPieces(),0,!1,!1,!1),Ke.setLastMoveSquares(e.fromSq,e.toSq,e.givesCheck?e.checkingKingSq:null),e.isCheckmate||e.isDraw?(eo(2200),window.setTimeout(()=>{_r&&(oi.reset(),Ke.syncFromPieces(oi.getVisualPieces(),0,!1,!1,!0))},2e3)):eo(1150))}Ke=new iM(r1,{getLegalMovesFrom:s=>et.getLegalMovesFrom(s),getPieceAt:s=>et.getPieceAt(s),onMoveSelected:s=>void bm(s),onPromotionRequested:s=>{Ke.inputEnabled=!1,Mt.showPromotionPicker(s)}});Mt=new SM(o1,{onStartMatch:()=>Wd(),onUndo:()=>f1(),onMenu:()=>{Ui.requestSkip(),jt=!1,Qt=!1,Ke.inputEnabled=!1,Ke.setArenaMood("neutral"),Ke.clearCheckmateVectors(),Le.setBgmDucked(!1),Mt.showTitle(!0)},onHostRoom:s=>{const e=Y.get().playerColor;Oe.hostRoom(e,s)},onJoinRoom:(s,e)=>{Oe.joinRoom(s,e)},onLeaveRoom:()=>{Oe.leaveRoom()},onStartHostedMatch:()=>{Wd()},onSkipCutscene:()=>Ui.requestSkip(),onPromotionChosen:s=>void bm(s),onModalToggle:s=>{s?Ke.inputEnabled=!1:jt&&!Qt&&os()&&(Ke.inputEnabled=!0)},onTitleVisibilityChanged:s=>{s&&!jt?h1():s||Ka()}});Ui=new yM(Ke,{showKanji:(s,e,t)=>Mt.showKanji(s,e,t),showMonologue:(s,e,t,n)=>Mt.showMonologue(s,e,t,n),showNarrator:(s,e)=>Mt.showNarrator(s,e),showFlashback:(s,e,t,n,i,r)=>Mt.showFlashback(s,e,t,n,i,r),showAscensionFlashback:(s,e)=>Mt.showAscensionFlashback(s,e),skipDialogue:()=>Mt.skipDialogue(),hideDialogue:()=>Mt.hideDialogue()});function ym(){return Oe.role==="opponent"||Oe.role==="host"?Oe.myColor:Oe.role==="spectator"?Oe.hostColor:Y.get().playerColor}function os(){return!jt||Qt||Oe.role==="spectator"||Oe.role==="host"&&Oe.hostMode==="spectate_cpu"?!1:Oe.role==="host"||Oe.role==="opponent"?et.getTurn()===Oe.myColor:et.getTurn()===Y.get().playerColor}function ra(s,e){Ka(),Ui.requestSkip(),Ui.resetMatchCounters(),Rp(),Co.length=0,co=!1,Ke.setArenaMood("neutral"),Ke.clearCheckmateVectors(),et.reset(),Fs=[...s];for(const r of s)et.applyMove(r.from,r.to,r.promotion);const t=Oe.role==="opponent"?Oe.myColor:e;Ke.setOrientation(t,!0),Ke.syncFromPieces(et.getVisualPieces(),et.getTension(),et.isDesperate("w"),et.isDesperate("b"),!0),jt=!0,Qt=!1,Mt.showTitle(!1),Mt.closeRoomModal();const n=et.getSanHistory().at(-1)??"",i=Oe.role==="spectator"?`SPECTATING ROOM ${Oe.roomCode}`:os()?`YOUR TURN (${Oe.myColor==="w"?"WHITE":"BLACK"})`:"WAITING FOR OPPONENT...";Mt.updateHud(et.getTurn(),et.getTension(),n,i,et.getMaterialDiff()),Ke.inputEnabled=os()}async function d1(){if(!co){co=!0;try{for(;Co.length>0;){const s=Co.shift();if(!jt)break;await Ja(s.from,s.to,s.promotion)}}finally{co=!1}}}Oe=new s1({onStatusChanged:s=>{Mt.updateRoomState(s)},getWelcomePayload:(s,e)=>({type:"welcome",roomCode:Oe.roomCode,hostColor:Oe.hostColor,hostMode:Oe.hostMode,assignedRole:s,assignedColor:e,matchActive:jt,moveHistory:[...Fs],opponentConnected:Oe.getSnapshot().opponentConnected,spectatorCount:Oe.getSnapshot().spectatorCount}),onRemoteWelcome:s=>{s.matchActive||s.moveHistory.length>0?ra(s.moveHistory,s.hostColor):Mt.updateRoomState(Oe.getSnapshot())},onRemoteStartMatch:s=>{ra([],s.hostColor)},onRemoteMove:s=>{jt||ra([],Oe.hostColor),Co.push(s),d1()},onRemoteMoveRequest:s=>{if(Oe.role!=="host"||!jt||Qt||Oe.hostMode!=="pvp")return;const e=Oe.hostColor==="w"?"b":"w";et.getTurn()===e&&Ja(s.from,s.to,s.promotion)},onRemoteUndo:s=>{ra(s.moveHistory,Oe.hostColor)}});function Wd(){Ka(),Ui.requestSkip(),Ui.resetMatchCounters(),Rp(),Co.length=0,co=!1,Ke.setArenaMood("neutral"),Ke.clearCheckmateVectors(),Le.playOpeningBgm(!1),Le.setBgmDucked(!0),et.reset(),Fs=[];const s=ym();if(Ke.setOrientation(s,!0),Ke.syncFromPieces(et.getVisualPieces(),et.getTension(),!1,!1,!0),jt=!0,Qt=!1,Mt.updateHud(et.getTurn(),et.getTension(),"","",0),Oe.role==="host"){if(Oe.broadcastStartMatch(Oe.hostColor,Oe.hostMode),Oe.hostMode==="spectate_cpu"){Ke.inputEnabled=!1,Ha();return}Ke.inputEnabled=os(),Ke.inputEnabled||Mt.updateHud(et.getTurn(),et.getTension(),"",`Room ${Oe.roomCode}: Waiting for opponent...`,0);return}et.getTurn()!==s?(Ke.inputEnabled=!1,Ha()):Ke.inputEnabled=!0}async function bm(s){if(!(!jt||Qt)&&Oe.role!=="spectator"){if(Oe.role==="opponent"){if(!os())return;Ke.inputEnabled=!1,Ke.clearSelection(),Oe.sendMoveRequest(s.from,s.to,s.promotion);return}et.saveSnapshot(),await Ja(s.from,s.to,s.promotion)}}function f1(){!jt||Qt||!et.canUndo()||Oe.role==="opponent"||Oe.role==="spectator"||(Ui.requestSkip(),Ke.setArenaMood("neutral"),Ke.clearCheckmateVectors(),et.undo(),Fs.length>0&&Fs.pop(),Oe.role==="host"&&Oe.broadcastUndo(Fs),Ke.syncFromPieces(et.getVisualPieces(),et.getTension(),et.isDesperate("w"),et.isDesperate("b"),!1),Mt.updateHud(et.getTurn(),et.getTension(),"",Y.pickText("Turn undone.","一手戻しました。"),et.getMaterialDiff()),Ke.inputEnabled=os())}async function Ja(s,e,t){Qt=!0,Ke.inputEnabled=!1,Ke.clearSelection();const n=et.applyMove(s,e,t);if(!n){Qt=!1,Ke.inputEnabled=os();return}Fs.push({from:s,to:e,promotion:t}),Oe.role==="host"&&Oe.broadcastMove(s,e,t);let i="";if(n.moveQuality==="brilliant"?i="  [!! BRILLIANT]":n.moveQuality==="excellent"?i="  [! EXCELLENT]":n.moveQuality==="blunder"&&(i="  [?? BLUNDER]"),Mt.updateHud(et.getTurn(),n.newTension,n.san+i,"",n.materialDiff),await Ui.playMoveSequence(n,et),!jt){Qt=!1;return}if(n.isCheckmate){if(jt=!1,Qt=!1,Oe.role==="spectator"||Oe.role==="host"&&Oe.hostMode==="spectate_cpu"){const r=n.move.color==="w"?"WHITE":"BLACK";Mt.showMatchEnd("CHECKMATE","詰み",`${r} wins the battle!`,`${r} の勝利！`)}else{const r=ym();n.move.color===r?Mt.showMatchEnd("CHECKMATE","詰み — 勝利","Victory! You conquered the board.","勝利！盤上を制圧した。"):Mt.showMatchEnd("CHECKMATE","詰み — 敗北","Defeat. Your King was sealed.","敗北。王を封じられた。")}return}if(n.isDraw){jt=!1,Qt=!1,Mt.showMatchEnd("DRAW","引き分け",`Draw (${n.drawReason}).`,"引き分け。");return}Qt=!1,Oe.role==="none"?et.getTurn()!==Y.get().playerColor?await Ha():Ke.inputEnabled=!0:Oe.role==="host"&&Oe.hostMode==="spectate_cpu"?await Ha():Ke.inputEnabled=os()}async function Ha(){if(!jt||Qt)return;Qt=!0;const s=Y.get().intelligenceAge;Mt.updateHud(et.getTurn(),et.getTension(),et.getSanHistory().at(-1)??"",Y.pickText(`CPU (${s} yo) is thinking...`,`CPU (${s}歳) が思考中……`),et.getMaterialDiff());const e=await l1(et.getFen(),s);Qt=!1,!(!jt||!e)&&await Ja(e.from,e.to,e.promotion)}Ke.inputEnabled=!1;Mt.showTitle(!0);const Ql=new URLSearchParams(window.location.search).get("room");Ql&&Ql.trim().length>=4&&Mt.openRoomModal(Ql.trim().toUpperCase());
