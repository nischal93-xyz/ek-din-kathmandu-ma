(function(){var e=document.createElement(`style`);e.textContent=`:root{--cream:#fff4e0;--gold:#f2b53a;--marigold:#f08a1c;--crimson:#a5262e;--maroon:#5a1621;--panel:#1e1018c7;--panel-2:#341a22e6;--ink:#2a1a12;--font:"Segoe UI", "Noto Sans", system-ui, -apple-system, "Noto Sans Devanagari", "Nirmala UI", "Kohinoor Devanagari", sans-serif}*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}html,body{height:100%;color:var(--cream);font-family:var(--font);-webkit-user-select:none;user-select:none;touch-action:none;background:#120a14;margin:0;overflow:hidden}canvas#game{outline:none;width:100vw;height:100vh;display:block;position:fixed;top:0;bottom:0;left:0;right:0}#ui{pointer-events:none;z-index:5;position:fixed;top:0;bottom:0;left:0;right:0}#ui>*{pointer-events:auto}#ui .pe-none{pointer-events:none}button{font-family:var(--font)}#loading{z-index:50;background:radial-gradient(at 50% 40%,#3d1c2c 0%,#170b16 70%);justify-content:center;align-items:center;transition:opacity .8s;display:flex;position:fixed;top:0;bottom:0;left:0;right:0}#loading.done{opacity:0;pointer-events:none}.load-inner{text-align:center;width:min(420px,82vw)}.load-title{letter-spacing:1px;color:var(--gold);text-shadow:0 3px 18px #f08a1c73;font-size:clamp(28px,6vw,46px);font-weight:800}.load-sub{color:#ffd9a8;margin:4px 0 26px;font-size:clamp(18px,4vw,24px)}.load-bar{background:#ffffff1f;border-radius:6px;height:8px;overflow:hidden}#load-fill{background:linear-gradient(90deg, var(--marigold), var(--gold));border-radius:6px;width:3%;height:100%;transition:width .25s}#load-text{opacity:.85;margin-top:14px;font-size:14px}.hud-top{top:max(12px, env(safe-area-inset-top));pointer-events:none;justify-content:space-between;align-items:flex-start;gap:10px;display:flex;position:fixed;left:12px;right:12px}.hud-chip{background:var(--panel);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);border:1px solid #f2b53a59;border-radius:14px;padding:8px 12px;box-shadow:0 4px 18px #00000059}.hud-left{flex-direction:column;gap:8px;max-width:min(46vw,420px);display:flex}.hud-clock{color:var(--gold);align-items:baseline;gap:10px;font-size:20px;font-weight:700;display:flex}.hud-clock small{color:var(--cream);opacity:.8;font-size:12px;font-weight:500}.hud-stats{flex-wrap:wrap;align-items:center;gap:12px;font-size:15px;display:flex}.hud-stats .rs{color:#ffe08a;font-weight:700}.khusi{align-items:center;gap:6px;display:flex}.khusi-bar{background:#ffffff26;border-radius:5px;width:90px;height:9px;display:inline-block;overflow:hidden}.khusi-fill{background:linear-gradient(90deg,#ff9f43,#ffd23f);width:40%;height:100%;transition:width .6s;display:block}.hud-obj{font-size:15px;line-height:1.35}.hud-obj b{color:var(--gold);letter-spacing:1px;text-transform:uppercase;margin-bottom:2px;font-size:12px;display:block}.hud-right{pointer-events:auto;flex-direction:column;align-items:flex-end;gap:8px;display:flex}.icon-btn{pointer-events:auto;background:var(--panel);width:42px;height:42px;color:var(--cream);cursor:pointer;border:1px solid #f2b53a66;border-radius:12px;place-items:center;font-size:18px;display:grid}.icon-btn:active{transform:scale(.95)}#minimap{pointer-events:none;background:#2a2018;border:3px solid #f2b53abf;border-radius:50%;width:170px;height:170px;overflow:hidden;box-shadow:0 4px 22px #00000080}.prompt{background:var(--panel);border:1px solid var(--gold);white-space:nowrap;pointer-events:none;border-radius:30px;padding:10px 18px;font-size:16px;transition:opacity .2s;position:fixed;bottom:120px;left:50%;transform:translate(-50%)}.prompt kbd{background:var(--gold);color:var(--ink);border-radius:6px;margin-right:6px;padding:1px 8px;font-family:inherit;font-weight:800}.toast-wrap{pointer-events:none;flex-direction:column;align-items:center;gap:8px;display:flex;position:fixed;top:30%;left:50%;transform:translate(-50%)}.toast{border:1px solid var(--gold);text-align:center;background:linear-gradient(135deg,#5a1621eb,#28121eeb);border-radius:16px;padding:10px 20px;font-size:17px;animation:.4s ease-out toastIn,.6s ease-in 2.6s forwards toastOut}.toast .big{color:var(--gold);font-size:22px;font-weight:800;display:block}@keyframes toastIn{0%{opacity:0;transform:translateY(14px)scale(.95)}to{opacity:1;transform:none}}@keyframes toastOut{to{opacity:0;transform:translateY(-10px)}}.float-num{color:#ffe08a;text-shadow:0 2px 6px #000;pointer-events:none;font-size:20px;font-weight:800;animation:1.4s ease-out forwards floatUp;position:fixed}@keyframes floatUp{to{opacity:0;transform:translateY(-50px)}}.dialogue{left:50%;bottom:max(26px, env(safe-area-inset-bottom));background:var(--panel-2);border:2px solid #f2b53ab3;border-radius:20px;width:min(760px,94vw);padding:16px 20px 14px;animation:.3s dlgIn;position:fixed;transform:translate(-50%);box-shadow:0 10px 40px #00000080}@keyframes dlgIn{0%{opacity:0;transform:translate(-50%,14px)scale(.97)}to{opacity:1;transform:translate(-50%)}}.dialogue .who{color:var(--gold);letter-spacing:.5px;margin-bottom:4px;font-size:15px;font-weight:800}.dialogue .line{min-height:52px;font-size:18px;line-height:1.45}.dialogue .choices{flex-wrap:wrap;gap:8px;margin-top:12px;display:flex}.dialogue .hint{opacity:.65;text-align:right;margin-top:6px;font-size:12px}.btn{pointer-events:auto;cursor:pointer;color:var(--ink);background:linear-gradient(180deg, #ffd36b, var(--gold));border:0;border-radius:12px;padding:11px 18px;font-size:16px;font-weight:700;box-shadow:0 3px #b07a1a,0 6px 14px #0000004d}.btn:active{transform:translateY(2px);box-shadow:0 1px #b07a1a}.btn.secondary{background:linear-gradient(#f3e6d3,#d9c6a8);box-shadow:0 3px #9a8466}.btn.red{background:linear-gradient(180deg, #e8574e, var(--crimson));color:var(--cream);box-shadow:0 3px #6a1418}.btn:disabled{opacity:.5;cursor:default}.overlay{-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);z-index:10;background:#0a040a73;justify-content:center;align-items:center;display:flex;position:fixed;top:0;bottom:0;left:0;right:0}.overlay.clear{-webkit-backdrop-filter:none;backdrop-filter:none;pointer-events:none;background:0 0}.overlay.clear>*{pointer-events:auto}.panel{background:var(--panel-2);border:2px solid #f2b53a99;border-radius:22px;width:min(560px,94vw);max-height:92vh;padding:22px 24px;overflow:auto;box-shadow:0 16px 50px #0000008c}.panel h2{color:var(--gold);margin:0 0 6px;font-size:26px}.panel h3{color:#ffd9a8;margin:14px 0 6px;font-size:16px}.panel p{margin:6px 0;line-height:1.5}.panel .row{justify-content:space-between;align-items:center;gap:12px;margin:10px 0;display:flex}.panel .row label{font-size:16px}.seg{border:1px solid #f2b53a80;border-radius:10px;display:flex;overflow:hidden}.seg button{color:var(--cream);cursor:pointer;background:0 0;border:0;padding:8px 12px;font-size:14px}.seg button.on{background:var(--gold);color:var(--ink);font-weight:700}input[type=range]{accent-color:var(--gold);width:160px}.menu-col{flex-direction:column;gap:10px;margin-top:14px;display:flex}.mg-hud{top:max(14px, env(safe-area-inset-top));pointer-events:none;z-index:12;align-items:center;gap:10px;display:flex;position:fixed;left:50%;transform:translate(-50%)}.mg-title{color:var(--gold);font-size:18px;font-weight:800}.mg-help{bottom:max(20px, env(safe-area-inset-bottom));background:var(--panel);text-align:center;pointer-events:none;z-index:12;border-radius:14px;max-width:92vw;padding:8px 16px;font-size:14px;position:fixed;left:50%;transform:translate(-50%)}.mg-canvas{z-index:11;touch-action:none;width:100vw;height:100vh;position:fixed;top:0;bottom:0;left:0;right:0}.mg-btns{bottom:max(70px, calc(env(safe-area-inset-bottom) + 60px));z-index:13;pointer-events:none;justify-content:center;gap:14px;display:flex;position:fixed;left:0;right:0}.mg-btns .btn{pointer-events:auto;min-width:84px;padding:16px 18px;font-size:18px}.meter{background:#ffffff26;border:1px solid #fff3;border-radius:8px;width:240px;height:14px;overflow:hidden}.meter>div{background:linear-gradient(90deg, var(--marigold), var(--gold));height:100%}.touch{pointer-events:none;z-index:6;position:fixed;top:0;bottom:0;left:0;right:0}.joy{left:max(22px, env(safe-area-inset-left));bottom:max(26px, env(safe-area-inset-bottom));pointer-events:auto;touch-action:none;background:#1e101859;border:2px solid #fff4e059;border-radius:50%;width:130px;height:130px;position:fixed}.joy-knob{background:#f2b53abf;border-radius:50%;width:56px;height:56px;margin:-28px 0 0 -28px;position:absolute;top:50%;left:50%;box-shadow:0 3px 10px #0006}.tbtn{pointer-events:auto;width:74px;height:74px;color:var(--cream);touch-action:none;background:#1e101880;border:2px solid #fff4e080;border-radius:50%;font-size:15px;font-weight:800;position:fixed}.tbtn.act{right:max(24px, env(safe-area-inset-right));bottom:max(40px, env(safe-area-inset-bottom));color:var(--ink);background:#f2b53ad9;width:82px;height:82px;font-size:22px}.tbtn.run{right:max(118px, calc(env(safe-area-inset-right) + 100px));bottom:max(30px, env(safe-area-inset-bottom));width:60px;height:60px;font-size:13px}.tbtn.run.on{background:#a5262ed9}.title-screen{z-index:20;background:linear-gradient(#0c06108c 0%,#0c061000 32% 55%,#0c0610bf 100%);flex-direction:column;justify-content:flex-end;align-items:center;padding-bottom:9vh;display:flex;position:fixed;top:0;bottom:0;left:0;right:0}.title-screen .logo{text-align:center;width:100%;padding:0 12px;position:absolute;top:9vh}.title-screen .logo h1{color:#ffe2a6;letter-spacing:1px;text-shadow:0 4px 28px #f08a1c99,0 2px #7a2a10;margin:0;font-size:clamp(38px,8vw,88px);font-weight:900}.title-screen .logo .ne{color:#ffd08a;text-shadow:0 2px 14px #0009;margin-top:4px;font-size:clamp(22px,4.5vw,44px)}.title-screen .logo .tag{opacity:.9;text-shadow:0 2px 8px #000;margin-top:12px;font-size:clamp(14px,2.4vw,18px)}.title-screen .menu{flex-direction:column;gap:12px;width:min(320px,82vw);display:flex}.title-screen .menu .btn{padding:14px;font-size:19px}.title-foot{opacity:.6;font-size:12px;position:absolute;bottom:10px}#ui>.fade,.fade{opacity:0;pointer-events:none;z-index:30;background:#000;transition:opacity .9s;position:fixed;top:0;bottom:0;left:0;right:0}.fade.on{opacity:1}.letterbox:before,.letterbox:after{content:"";z-index:9;background:#000;height:9vh;transition:height .6s;position:fixed;left:0;right:0}.letterbox:before{top:0}.letterbox:after{bottom:0}.summary-list{grid-template-columns:1fr auto;gap:6px 16px;margin:12px 0;font-size:16px;display:grid}.summary-list span:nth-child(2n){color:var(--gold);text-align:right;font-weight:700}.moments{flex-wrap:wrap;gap:6px;margin-top:8px;display:flex}.moment-pill{background:#f2b53a2e;border:1px solid #f2b53a80;border-radius:20px;padding:4px 10px;font-size:13px}.lang-ne .dialogue .line,.lang-ne .hud-obj{font-size:17px}@media (max-width:640px){#minimap{width:112px;height:112px}.hud-clock{font-size:16px}.hud-stats{gap:8px;font-size:13px}.khusi-bar{width:60px}.hud-obj{font-size:13px}.dialogue .line{font-size:16px}.prompt{font-size:14px;bottom:140px}.icon-btn{width:38px;height:38px}}.hud-btns{gap:8px;display:flex}.mg-info{color:var(--cream);font-size:15px;font-weight:700}.bargain{left:50%;bottom:max(18px, env(safe-area-inset-bottom));z-index:12;width:min(620px,96vw);position:fixed;transform:translate(-50%)}.bargain .bg-top{align-items:flex-start;gap:14px;display:flex}.bargain .bg-face{font-size:42px;line-height:1}.bargain .who{color:var(--gold);font-size:15px;font-weight:800}.bargain .line{min-height:48px;font-size:17px;line-height:1.4}.bg-prices{opacity:.95;grid-template-columns:auto auto auto auto;align-items:baseline;gap:4px 12px;margin:10px 0;font-size:14px;display:grid}.bg-prices b{color:#ffe08a;font-size:18px}.bg-offer{justify-content:center;align-items:center;gap:14px;margin:8px 0 12px;display:flex}.bg-offer-val{text-align:center;font-size:13px}.bg-offer-val b{color:var(--gold);font-size:24px;display:block}.bg-actions{flex-wrap:wrap;justify-content:center;gap:8px;display:flex}.mb-bar{z-index:12;pointer-events:none;background:linear-gradient(90deg,#c828288c,#28282866 30% 70%,#c828288c);border:2px solid #fff4e080;border-radius:23px;width:min(420px,86vw);height:46px;position:fixed;top:74px;left:50%;transform:translate(-50%)}.mb-zone{background:#78dc7840;border-radius:18px;position:absolute;top:4px;bottom:4px;left:30%;right:30%}.mb-man{transform-origin:50% 90%;font-size:32px;position:absolute;top:2px;left:50%}.mb-caption{color:#ffe2a6;text-shadow:0 2px 10px #000;opacity:0;z-index:12;pointer-events:none;text-align:center;width:94vw;font-size:24px;font-weight:800;transition:opacity .4s;position:fixed;top:132px;left:50%;transform:translate(-50%)}.mg-card p{font-size:16px;line-height:1.5}@media (max-width:640px){.bargain .line{font-size:15px}.bg-prices{grid-template-columns:auto auto}.mb-bar{top:64px}}.moment-pill.missing{opacity:.35}.menu-row{flex-wrap:wrap;justify-content:center;gap:10px;margin-top:14px;display:flex}.sum-thanks{opacity:.85;margin-top:14px;font-style:italic}.summary .panel h2{margin-top:0}.summary .summary-list{gap:3px 16px;font-size:14px}.summary .moment-pill{padding:3px 8px;font-size:12px}.title-foot{text-align:center;opacity:.75;text-shadow:0 2px 6px #000;width:100%;font-size:13px;position:absolute;bottom:14px}.summary .panel{width:min(760px,96vw)}@media (min-width:700px){.summary .summary-list.games{grid-template-columns:1fr auto 1fr auto;column-gap:22px}}.summary .summary-list.games span:nth-child(2n){color:var(--gold)}body.letterbox .dialogue{bottom:calc(9vh + 8px)}
/*$vite$:1*/`,document.head.appendChild(e);var t,n,r,i,a,o,s,c,l,u=1e3,d=1001,f=1002,p=1003,m=1004,h=1005,g=1006,_=1007,v=1008,y=1009,b=1010,x=1011,S=1012,C=1013,w=1014,T=1015,E=1016,D=1017,O=1018,k=1020,A=35902,j=35899,M=1021,N=1022,P=1023,F=1026,ee=1027,te=1028,ne=1029,re=1030,ie=1031,ae=1033,oe=33776,se=33777,ce=33778,le=33779,ue=35840,de=35841,fe=35842,pe=35843,me=36196,he=37492,ge=37496,_e=37488,ve=37489,ye=37490,be=37491,xe=37808,Se=37809,Ce=37810,we=37811,Te=37812,Ee=37813,et=37814,tt=37815,nt=37816,rt=37817,it=37818,at=37819,ot=37820,I=37821,st=36492,ct=36494,lt=36495,L=36283,ut=36284,R=36285,dt=36286,ft=2300,pt=2301,mt=2302,ht=2303,gt=2400,_t=2401,vt=2402,yt=3200,bt=`srgb`,xt=`srgb-linear`,St=`linear`,Ct=`srgb`,wt=7680,Tt=35044,Et=35048,en=2e3;function tn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function nn(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function rn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function an(){let e=rn(`canvas`);return e.style.display=`block`,e}var on={};function sn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function cn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=cn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=cn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ln(...e){let t=e.join(` `);t in on||(on[t]=!0,z(...e))}function un(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var dn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},pn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),mn=1234567,hn=Math.PI/180,gn=180/Math.PI;function _n(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(pn[e&255]+pn[e>>8&255]+pn[e>>16&255]+pn[e>>24&255]+`-`+pn[t&255]+pn[t>>8&255]+`-`+pn[t>>16&15|64]+pn[t>>24&255]+`-`+pn[n&63|128]+pn[n>>8&255]+`-`+pn[n>>16&255]+pn[n>>24&255]+pn[r&255]+pn[r>>8&255]+pn[r>>16&255]+pn[r>>24&255]).toLowerCase()}function vn(e,t,n){return Math.max(t,Math.min(n,e))}function yn(e,t){return(e%t+t)%t}function bn(e,t,n){return(1-n)*e+n*t}function xn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Sn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function Cn(e,t){if(t.constructor===Float32Array)return e;let n=Sn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function wn(e,t){if(t.constructor===Float32Array)return e;let n=Sn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Tn={DEG2RAD:hn,RAD2DEG:gn,generateUUID:_n,clamp:vn,euclideanModulo:yn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:bn,damp:function(e,t,n,r){return bn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(yn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(mn=e);let t=mn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*hn},radToDeg:function(e){return e*gn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:xn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:wn,denormalize:Cn};s=Symbol.iterator;var V=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vn(this.x,e.x,t.x),this.y=vn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vn(this.x,e,t),this.y=vn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[s](){yield this.x,yield this.y}};t=V,t.prototype.isVector2=!0;var En=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};c=Symbol.iterator;var H=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vn(this.x,e.x,t.x),this.y=vn(this.y,e.y,t.y),this.z=vn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vn(this.x,e,t),this.y=vn(this.y,e,t),this.z=vn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return er.copy(this).projectOnVector(e),this.sub(er)}reflect(e){return this.sub(er.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[c](){yield this.x,yield this.y,yield this.z}};n=H,n.prototype.isVector3=!0;var er=new H,tr=new En,nr=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ln(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(rr.makeScale(e,t)),this}rotate(e){return ln(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(rr.makeRotation(-e)),this}translate(e,t){return ln(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(rr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};r=nr,r.prototype.isMatrix3=!0;var rr=new nr,ir=new nr().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ar=new nr().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),or=function(){let e={enabled:!0,workingColorSpace:xt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=sr(e.r),e.g=sr(e.g),e.b=sr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=cr(e.r),e.g=cr(e.g),e.b=cr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?St:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[xt]:{primaries:t,whitePoint:r,transfer:St,toXYZ:ir,fromXYZ:ar,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:t,whitePoint:r,transfer:Ct,toXYZ:ir,fromXYZ:ar,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),e}();function sr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function cr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var lr,ur=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lr===void 0&&(lr=rn(`canvas`)),lr.width=e.width,lr.height=e.height;let t=lr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=rn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=sr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(sr(t[e]/255)*255):t[e]=sr(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},dr=0,fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dr++}),this.uuid=_n(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(pr(r[t].image)):e.push(pr(r[t]))}else e=pr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function pr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ur.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var mr=0,hr=new H,gr=class e extends fn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=d,i=d,a=g,o=v,s=P,c=y,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mr++}),this.uuid=_n(),this.name=``,this.source=new fr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nr,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hr).x}get height(){return this.source.getSize(hr).y}get depth(){return this.source.getSize(hr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case u:e.x-=Math.floor(e.x);break;case d:e.x=e.x<0?0:1;break;case f:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case u:e.y-=Math.floor(e.y);break;case d:e.y=e.y<0?0:1;break;case f:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gr.DEFAULT_IMAGE=null,gr.DEFAULT_MAPPING=300,gr.DEFAULT_ANISOTROPY=1,l=Symbol.iterator;var _r=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vn(this.x,e.x,t.x),this.y=vn(this.y,e.y,t.y),this.z=vn(this.z,e.z,t.z),this.w=vn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vn(this.x,e,t),this.y=vn(this.y,e,t),this.z=vn(this.z,e,t),this.w=vn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[l](){yield this.x,yield this.y,yield this.z,yield this.w}};i=_r,i.prototype.isVector4=!0;var vr=class extends fn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:g,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _r(0,0,e,t),this.scissorTest=!1,this.viewport=new _r(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new gr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:g,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new fr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},yr=class extends vr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},br=class extends gr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=p,this.minFilter=p,this.wrapR=d,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},xr=class extends gr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=p,this.minFilter=p,this.wrapR=d,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},U=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Sr.setFromMatrixColumn(e,0).length(),i=1/Sr.setFromMatrixColumn(e,1).length(),a=1/Sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wr,e,Tr)}lookAt(e,t,n){let r=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Er.crossVectors(n,ti),Er.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Er.crossVectors(n,ti)),Er.normalize(),ei.crossVectors(ti,Er),r[0]=Er.x,r[4]=ei.x,r[8]=ti.x,r[1]=Er.y,r[5]=ei.y,r[9]=ti.y,r[2]=Er.z,r[6]=ei.z,r[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Sr.set(r[0],r[1],r[2]).length(),o=Sr.set(r[4],r[5],r[6]).length(),s=Sr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Cr.copy(this);let c=1/a,l=1/o,u=1/s;return Cr.elements[0]*=c,Cr.elements[1]*=c,Cr.elements[2]*=c,Cr.elements[4]*=l,Cr.elements[5]*=l,Cr.elements[6]*=l,Cr.elements[8]*=u,Cr.elements[9]*=u,Cr.elements[10]*=u,t.setFromRotationMatrix(Cr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=en,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=en,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};a=U,a.prototype.isMatrix4=!0;var Sr=new H,Cr=new U,wr=new H(0,0,0),Tr=new H(1,1,1),Er=new H,ei=new H,ti=new H,ni=new U,ri=new En,ii=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(vn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-vn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(vn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-vn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(vn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-vn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ni.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ni,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ri.setFromEuler(this),this.setFromQuaternion(ri,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER=`XYZ`;var ai=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},oi=0,si=new H,ci=new En,li=new U,ui=new H,di=new H,fi=new H,pi=new En,mi=new H(1,0,0),hi=new H(0,1,0),gi=new H(0,0,1),_i={type:`added`},vi={type:`removed`},yi={type:`childadded`,child:null},bi={type:`childremoved`,child:null},xi=class e extends fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oi++}),this.uuid=_n(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new ii,r=new En,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new U},normalMatrix:{value:new nr}}),this.matrix=new U,this.matrixWorld=new U,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ai,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ci.setFromAxisAngle(e,t),this.quaternion.multiply(ci),this}rotateOnWorldAxis(e,t){return ci.setFromAxisAngle(e,t),this.quaternion.premultiply(ci),this}rotateX(e){return this.rotateOnAxis(mi,e)}rotateY(e){return this.rotateOnAxis(hi,e)}rotateZ(e){return this.rotateOnAxis(gi,e)}translateOnAxis(e,t){return si.copy(e).applyQuaternion(this.quaternion),this.position.add(si.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mi,e)}translateY(e){return this.translateOnAxis(hi,e)}translateZ(e){return this.translateOnAxis(gi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ui.copy(e):ui.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),di.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(di,ui,this.up):li.lookAt(ui,di,this.up),this.quaternion.setFromRotationMatrix(li),r&&(li.extractRotation(r.matrixWorld),ci.setFromRotationMatrix(li),this.quaternion.premultiply(ci.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_i),yi.child=e,this.dispatchEvent(yi),yi.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vi),bi.child=e,this.dispatchEvent(bi),bi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_i),yi.child=e,this.dispatchEvent(yi),yi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(di,e,fi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(di,pi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};xi.DEFAULT_UP=new H(0,1,0),xi.DEFAULT_MATRIX_AUTO_UPDATE=!0,xi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Si=class extends xi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ci={type:`move`},wi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ci)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ti={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ei={h:0,s:0,l:0},ea={h:0,s:0,l:0};function ta(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,or.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=or.workingColorSpace){return this.r=e,this.g=t,this.b=n,or.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=or.workingColorSpace){if(e=yn(e,1),t=vn(t,0,1),n=vn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ta(i,r,e+1/3),this.g=ta(i,r,e),this.b=ta(i,r,e-1/3)}return or.colorSpaceToWorking(this,r),this}setStyle(e,t=bt){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=Ti[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return or.workingToColorSpace(na.copy(this),e),Math.round(vn(na.r*255,0,255))*65536+Math.round(vn(na.g*255,0,255))*256+Math.round(vn(na.b*255,0,255))}getHexString(e=bt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=or.workingColorSpace){or.workingToColorSpace(na.copy(this),t);let n=na.r,r=na.g,i=na.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=or.workingColorSpace){return or.workingToColorSpace(na.copy(this),t),e.r=na.r,e.g=na.g,e.b=na.b,e}getStyle(e=bt){or.workingToColorSpace(na.copy(this),e);let t=na.r,n=na.g,r=na.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL(ea);let n=bn(Ei.h,ea.h,t),r=bn(Ei.s,ea.s,t),i=bn(Ei.l,ea.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},na=new W;W.NAMES=Ti;var ra=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new W(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},ia=class extends xi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},aa=new H,oa=new H,sa=new H,ca=new H,la=new H,ua=new H,da=new H,fa=new H,pa=new H,ma=new H,ha=new _r,ga=new _r,_a=new _r,va=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),aa.subVectors(e,t),r.cross(aa);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){aa.subVectors(r,t),oa.subVectors(n,t),sa.subVectors(e,t);let a=aa.dot(aa),o=aa.dot(oa),s=aa.dot(sa),c=oa.dot(oa),l=oa.dot(sa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ca)!==null&&ca.x>=0&&ca.y>=0&&ca.x+ca.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ca)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ca.x),s.addScaledVector(a,ca.y),s.addScaledVector(o,ca.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ha.setScalar(0),ga.setScalar(0),_a.setScalar(0),ha.fromBufferAttribute(e,t),ga.fromBufferAttribute(e,n),_a.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ha,i.x),a.addScaledVector(ga,i.y),a.addScaledVector(_a,i.z),a}static isFrontFacing(e,t,n,r){return aa.subVectors(n,t),oa.subVectors(e,t),aa.cross(oa).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return aa.subVectors(this.c,this.b),oa.subVectors(this.a,this.b),aa.cross(oa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;la.subVectors(r,n),ua.subVectors(i,n),fa.subVectors(e,n);let s=la.dot(fa),c=ua.dot(fa);if(s<=0&&c<=0)return t.copy(n);pa.subVectors(e,r);let l=la.dot(pa),u=ua.dot(pa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(la,a);ma.subVectors(e,i);let f=la.dot(ma),p=ua.dot(ma);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ua,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return da.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(da,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(la,a).addScaledVector(ua,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ya=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,xa):xa.fromBufferAttribute(r,t),xa.applyMatrix4(e.matrixWorld),this.expandByPoint(xa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Sa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Sa.copy(e.boundingBox)),Sa.applyMatrix4(e.matrixWorld),this.union(Sa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xa),xa.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(no),ro.subVectors(this.max,no),Ca.subVectors(e.a,no),wa.subVectors(e.b,no),Ta.subVectors(e.c,no),Ea.subVectors(wa,Ca),eo.subVectors(Ta,wa),to.subVectors(Ca,Ta);let t=[0,-Ea.z,Ea.y,0,-eo.z,eo.y,0,-to.z,to.y,Ea.z,0,-Ea.x,eo.z,0,-eo.x,to.z,0,-to.x,-Ea.y,Ea.x,0,-eo.y,eo.x,0,-to.y,to.x,0];return!oo(t,Ca,wa,Ta,ro)||(t=[1,0,0,0,1,0,0,0,1],!oo(t,Ca,wa,Ta,ro))?!1:(io.crossVectors(Ea,eo),t=[io.x,io.y,io.z],oo(t,Ca,wa,Ta,ro))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ba[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ba[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ba[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ba[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ba[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ba[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ba[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ba[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ba)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ba=[new H,new H,new H,new H,new H,new H,new H,new H],xa=new H,Sa=new ya,Ca=new H,wa=new H,Ta=new H,Ea=new H,eo=new H,to=new H,no=new H,ro=new H,io=new H,ao=new H;function oo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ao.fromArray(e,a);let o=i.x*Math.abs(ao.x)+i.y*Math.abs(ao.y)+i.z*Math.abs(ao.z),s=t.dot(ao),c=n.dot(ao),l=r.dot(ao);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var so=new H,co=new V,lo=0,uo=class extends fn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Tt,this.updateRanges=[],this.gpuType=T,this.version=0,this._normalizationScale=e===void 0?void 0:Sn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXYZ(t,so.x,so.y,so.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix4(e),this.setXYZ(t,so.x,so.y,so.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyNormalMatrix(e),this.setXYZ(t,so.x,so.y,so.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.transformDirection(e),this.setXYZ(t,so.x,so.y,so.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Cn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?wn(e,this.array):Math.round(e*t)}},fo=class extends uo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},po=class extends uo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends uo{constructor(e,t,n){super(new Float32Array(e),t,n)}},mo=new ya,ho=new H,go=new H,_o=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?mo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ho,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(go)),this.expandByPoint(ho.copy(e.center).sub(go))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vo=0,yo=new U,bo=new xi,xo=new H,So=new ya,Co=new ya,wo=new H,To=class e extends fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vo++}),this.uuid=_n(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(tn(e)?po:fo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new nr().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yo.makeRotationFromQuaternion(e),this.applyMatrix4(yo),this}rotateX(e){return yo.makeRotationX(e),this.applyMatrix4(yo),this}rotateY(e){return yo.makeRotationY(e),this.applyMatrix4(yo),this}rotateZ(e){return yo.makeRotationZ(e),this.applyMatrix4(yo),this}translate(e,t,n){return yo.makeTranslation(e,t,n),this.applyMatrix4(yo),this}scale(e,t,n){return yo.makeScale(e,t,n),this.applyMatrix4(yo),this}lookAt(e){return bo.lookAt(e),bo.updateMatrix(),this.applyMatrix4(bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xo).negate(),this.translate(xo.x,xo.y,xo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new G(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ya);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];So.setFromBufferAttribute(n),this.morphTargetsRelative?(wo.addVectors(this.boundingBox.min,So.min),this.boundingBox.expandByPoint(wo),wo.addVectors(this.boundingBox.max,So.max),this.boundingBox.expandByPoint(wo)):(this.boundingBox.expandByPoint(So.min),this.boundingBox.expandByPoint(So.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _o);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(So.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Co.setFromBufferAttribute(n),this.morphTargetsRelative?(wo.addVectors(So.min,Co.min),So.expandByPoint(wo),wo.addVectors(So.max,Co.max),So.expandByPoint(wo)):(So.expandByPoint(Co.min),So.expandByPoint(Co.max))}So.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)wo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(wo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)wo.fromBufferAttribute(a,t),o&&(xo.fromBufferAttribute(e,t),wo.add(xo)),r=Math.max(r,n.distanceToSquared(wo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new uo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new uo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wo.fromBufferAttribute(e,t),wo.normalize(),e.setXYZ(t,wo.x,wo.y,wo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new uo(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Eo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Tt,this.updateRanges=[],this.version=0,this.uuid=_n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=es(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=es(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function es(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=_n()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ts=new H,ns=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Sn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.applyMatrix4(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.applyNormalMatrix(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.transformDirection(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){sn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new uo(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){sn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Cn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?wn(e,this.data.array):Math.round(e*t)}},rs=new H,is=new H,as=new nr,os=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=rs.subVectors(n,t).cross(is.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(rs),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||as.getNormalMatrix(e),r=this.coplanarPoint(rs).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ss=0,cs=class extends fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ss++}),this.uuid=_n(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wt,this.stencilZFail=wt,this.stencilZPass=wt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new os().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ls=class extends cs{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},us,ds=new H,fs=new H,ps=new H,ms=new V,hs=new V,gs=new U,_s=new H,vs=new H,ys=new H,bs=new V,xs=new V,Ss=new V,Cs=class extends xi{constructor(e=new ls){if(super(),this.isSprite=!0,this.type=`Sprite`,us===void 0){us=new To;let e=new Eo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);us.setIndex([0,1,2,0,2,3]),us.setAttribute(`position`,new ns(e,3,0,!1)),us.setAttribute(`uv`,new ns(e,2,3,!1))}this.geometry=us,this.material=e,this.center=new V(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&B(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),fs.setFromMatrixScale(this.matrixWorld),gs.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fs.multiplyScalar(-ps.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ws(_s.set(-.5,-.5,0),ps,a,fs,r,i),ws(vs.set(.5,-.5,0),ps,a,fs,r,i),ws(ys.set(.5,.5,0),ps,a,fs,r,i),bs.set(0,0),xs.set(1,0),Ss.set(1,1);let o=e.ray.intersectTriangle(_s,vs,ys,!1,ds);if(o===null&&(ws(vs.set(-.5,.5,0),ps,a,fs,r,i),xs.set(0,1),(o=e.ray.intersectTriangle(_s,ys,vs,!1,ds))===null))return;let s=e.ray.origin.distanceTo(ds);s<e.near||s>e.far||t.push({distance:s,point:ds.clone(),uv:va.getInterpolation(ds,_s,vs,ys,bs,xs,Ss,new V),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ws(e,t,n,r,i,a){ms.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?hs.copy(ms):(hs.x=a*ms.x-i*ms.y,hs.y=i*ms.x+a*ms.y),e.copy(t),e.x+=hs.x,e.y+=hs.y,e.applyMatrix4(gs)}var Ts=new H,Es=new H,ec=new H,tc=new H,nc=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ts.copy(this.origin).addScaledVector(this.direction,t),Ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Es.copy(e).add(t).multiplyScalar(.5),ec.copy(t).sub(e).normalize(),tc.copy(this.origin).sub(Es);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ec),o=tc.dot(this.direction),s=-tc.dot(ec),c=tc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Es).addScaledVector(ec,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ts.subVectors(e.center,this.origin);let n=Ts.dot(this.direction),r=Ts.dot(Ts)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ts)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,te=T-P*D,ne=E-F*D,re=O-P*A,ie=k-F*A,ae=j-P*N,oe=M-F*N,se=ae*ie-oe*re,ce=te*oe-ne*ae,le=re*ne-ie*te;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=ee*(se*D+ce*A+le*N);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rc=class extends cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ic=new U,ac=new nc,oc=new _o,sc=new H,cc=new H,lc=new H,uc=new H,dc=new H,fc=new H,pc=new H,mc=new H,hc=class extends xi{constructor(e=new To,t=new rc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){fc.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(dc.fromBufferAttribute(s,e),a?fc.addScaledVector(dc,r):fc.addScaledVector(dc.sub(t),r))}t.add(fc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oc.copy(n.boundingSphere),oc.applyMatrix4(i),ac.copy(e.ray).recast(e.near),oc.containsPoint(ac.origin)===!1&&(ac.intersectSphere(oc,sc)===null||ac.origin.distanceToSquared(sc)>(e.far-e.near)**2)||(ic.copy(i).invert(),ac.copy(e.ray).applyMatrix4(ic),(n.boundingBox===null||ac.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ac)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=_c(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=_c(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=_c(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=_c(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function gc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;mc.copy(s),mc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(mc);return c<n.near||c>n.far?null:{distance:c,point:mc.clone(),object:e}}function _c(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,cc),e.getVertexPosition(c,lc),e.getVertexPosition(l,uc);let u=gc(e,t,n,r,cc,lc,uc,pc);if(u){let e=new H;va.getBarycoord(pc,cc,lc,uc,e),i&&(u.uv=va.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=va.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=va.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};va.getNormal(cc,lc,uc,t.normal),u.face=t,u.barycoord=e}return u}var vc=class extends gr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=p,l=p,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yc=class extends uo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bc=new U,xc=new U,Sc=[],Cc=new ya,wc=new U,Tc=new hc,Ec=new _o,el=class extends hc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,wc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ya),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bc),Cc.copy(e.boundingBox).applyMatrix4(bc),this.boundingBox.union(Cc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _o),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bc),Ec.copy(e.boundingSphere).applyMatrix4(bc),this.boundingSphere.union(Ec)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Tc.geometry=this.geometry,Tc.material=this.material,Tc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ec.copy(this.boundingSphere),Ec.applyMatrix4(n),e.ray.intersectsSphere(Ec)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,bc),xc.multiplyMatrices(n,bc),Tc.matrixWorld=xc,Tc.raycast(e,Sc);for(let e=0,n=Sc.length;e<n;e++){let n=Sc[e];n.instanceId=i,n.object=this,t.push(n)}Sc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new yc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new vc(new Float32Array(r*this.count),r,this.count,te,T));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},tl=new _o,nl=new V(.5,.5),rl=new H,il=class{constructor(e=new os,t=new os,n=new os,r=new os,i=new os,a=new os){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=en,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tl)}intersectsSprite(e){return tl.center.set(0,0,0),tl.radius=.7071067811865476+nl.distanceTo(e.center),tl.applyMatrix4(e.matrixWorld),this.intersectsSphere(tl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(rl.x=r.normal.x>0?e.max.x:e.min.x,rl.y=r.normal.y>0?e.max.y:e.min.y,rl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(rl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},al=new U,ol=class e{constructor(){this.coordinateSystem=en,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];al.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new il),n[e].setFromProjectionMatrix(al,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new il),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},sl=class extends cs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cl=new H,ll=new H,ul=new U,dl=new nc,fl=new _o,pl=new H,ml=new H,hl=class extends xi{constructor(e=new To,t=new sl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)cl.fromBufferAttribute(t,e-1),ll.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=cl.distanceTo(ll);e.setAttribute(`lineDistance`,new G(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(r),fl.radius+=i,e.ray.intersectsSphere(fl)===!1)return;ul.copy(r).invert(),dl.copy(e.ray).applyMatrix4(ul);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=gl(this,e,dl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=gl(this,e,dl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=gl(this,e,dl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=gl(this,e,dl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function gl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(cl.fromBufferAttribute(s,i),ll.fromBufferAttribute(s,a),n.distanceSqToSegment(cl,ll,pl,ml)>r)return;pl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(pl);if(!(c<t.near||c>t.far))return{distance:c,point:ml.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var _l=new H,vl=new H,yl=class extends hl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)_l.fromBufferAttribute(t,e),vl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+_l.distanceTo(vl);e.setAttribute(`lineDistance`,new G(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},bl=class extends cs{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xl=new U,Sl=new nc,Cl=new _o,wl=new H,Tl=class extends xi{constructor(e=new To,t=new bl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(r),Cl.radius+=i,e.ray.intersectsSphere(Cl)===!1)return;xl.copy(r).invert(),Sl.copy(e.ray).applyMatrix4(xl);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);wl.fromBufferAttribute(l,n),El(wl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)wl.fromBufferAttribute(l,a),El(wl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function El(e,t,n,r,i,a,o){let s=Sl.distanceSqToPoint(e);if(s<n){let n=new H;Sl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var eu=class extends gr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tu=class extends gr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},nu=class extends gr{constructor(e,t,n=w,r,i,a,o=p,s=p,c,l=F,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ru=class extends nu{constructor(e,t=w,n=301,r,i,a=p,o=p,s,c=F){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},iu=class extends gr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},au=class e extends To{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ou=class e extends To{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`normal`,new G(o,3)),this.setAttribute(`uv`,new G(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},su=class e extends To{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cu=class e extends su{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},lu=class e extends To{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new G(i,3)),this.setAttribute(`normal`,new G(i.slice(),3)),this.setAttribute(`uv`,new G(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},uu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new H);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new U;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(vn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(vn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},du=class extends uu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fu=class extends du{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function pu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var mu=new H,hu=new H,gu=new pu,_u=new pu,vu=new pu,yu=class extends uu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(hu.subVectors(r[0],r[1]).add(r[0]),c=hu);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(mu.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=mu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),gu.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),_u.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),vu.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(gu.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),_u.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),vu.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(gu.calc(s),_u.calc(s),vu.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function xu(e,t){let n=1-e;return n*n*t}function Su(e,t){return 2*(1-e)*e*t}function Cu(e,t){return e*e*t}function wu(e,t,n,r){return xu(e,t)+Su(e,n)+Cu(e,r)}function Tu(e,t){let n=1-e;return n*n*n*t}function Eu(e,t){let n=1-e;return 3*n*n*e*t}function ed(e,t){return 3*(1-e)*e*e*t}function td(e,t){return e*e*e*t}function nd(e,t,n,r,i){return Tu(e,t)+Eu(e,n)+ed(e,r)+td(e,i)}var rd=class extends uu{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(nd(e,r.x,i.x,a.x,o.x),nd(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},id=class extends uu{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(nd(e,r.x,i.x,a.x,o.x),nd(e,r.y,i.y,a.y,o.y),nd(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ad=class extends uu{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},od=class extends uu{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sd=class extends uu{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(wu(e,r.x,i.x,a.x),wu(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cd=class extends uu{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(wu(e,r.x,i.x,a.x),wu(e,r.y,i.y,a.y),wu(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ld=class extends uu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(bu(o,s.x,c.x,l.x,u.x),bu(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},ud=Object.freeze({__proto__:null,ArcCurve:fu,CatmullRomCurve3:yu,CubicBezierCurve:rd,CubicBezierCurve3:id,EllipseCurve:du,LineCurve:ad,LineCurve3:od,QuadraticBezierCurve:sd,QuadraticBezierCurve3:cd,SplineCurve:ld}),dd=class extends uu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ud[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ud[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},fd=class extends dd{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ad(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new sd(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new rd(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ld([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new du(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},pd=class extends fd{constructor(e){super(e),this.uuid=_n(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new fd().fromJSON(n))}return this}};function md(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=hd(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=Sd(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return _d(a,o,n,s,c,l,0),o}function hd(e,t,n,r,i){let a;if(i===bf(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=_f(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=_f(i/r|0,e[i],e[i+1],a);return a&&lf(a,a.next)&&(vf(a),a=a.next),a}function gd(e,t){if(!e)return e;t||(t=e);let n=e,r;do if(r=!1,!n.steiner&&(lf(n,n.next)||cf(n.prev,n,n.next)===0)){if(vf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function _d(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ef(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?yd(e,r,i,a):vd(e))t.push(c.i,e.i,l.i),vf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=bd(gd(e),t),_d(e,t,n,r,i,a,2)):o===2&&xd(e,t,n,r,i,a):_d(gd(e),t,n,r,i,a,1);break}}}function vd(e){let t=e.prev,n=e,r=e.next;if(cf(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&of(i,s,a,c,o,l,m.x,m.y)&&cf(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function yd(e,t,n,r){let i=e.prev,a=e,o=e.next;if(cf(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=nf(p,m,t,n,r),v=nf(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&of(s,u,c,d,l,f,y.x,y.y)&&cf(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&of(s,u,c,d,l,f,b.x,b.y)&&cf(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&of(s,u,c,d,l,f,y.x,y.y)&&cf(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&of(s,u,c,d,l,f,b.x,b.y)&&cf(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function bd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!lf(r,i)&&uf(r,n,n.next,i)&&mf(r,i)&&mf(i,r)&&(t.push(r.i,n.i,i.i),vf(n),vf(n.next),n=e=i),n=n.next}while(n!==e);return gd(n)}function xd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&sf(o,e)){let s=gf(o,e);o=gd(o,o.next),s=gd(s,s.next),_d(o,t,n,r,i,a,0),_d(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Sd(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=hd(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(rf(o))}i.sort(Cd);for(let e=0;e<i.length;e++)n=wd(i[e],n);return n}function Cd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function wd(e,t){let n=Td(e,t);if(!n)return t;let r=gf(n,e);return gd(r,r.next),gd(n,n.next)}function Td(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(lf(e,n))return n;do{if(lf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&af(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);mf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Ed(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Ed(e,t){return cf(e.prev,e,t.prev)<0&&cf(t.next,e,e.next)<0}function ef(e,t,n,r){let i=e;do i.z===0&&(i.z=nf(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,tf(i)}function tf(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function nf(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function rf(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function af(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function of(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&af(e,t,n,r,i,a,o,s)}function sf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!pf(e,t)&&(mf(e,t)&&mf(t,e)&&hf(e,t)&&(cf(e.prev,e,t.prev)||cf(e,t.prev,t))||lf(e,t)&&cf(e.prev,e,e.next)>0&&cf(t.prev,t,t.next)>0)}function cf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function lf(e,t){return e.x===t.x&&e.y===t.y}function uf(e,t,n,r){let i=ff(cf(e,t,n)),a=ff(cf(e,t,r)),o=ff(cf(n,r,e)),s=ff(cf(n,r,t));return!!(i!==a&&o!==s||i===0&&df(e,n,t)||a===0&&df(e,r,t)||o===0&&df(n,e,r)||s===0&&df(n,t,r))}function df(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ff(e){return e>0?1:e<0?-1:0}function pf(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&uf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function mf(e,t){return cf(e.prev,e,e.next)<0?cf(e,t,e.next)>=0&&cf(e,e.prev,t)>=0:cf(e,t,e.prev)<0||cf(e,e.next,t)<0}function hf(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function gf(e,t){let n=yf(e.i,e.x,e.y),r=yf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function _f(e,t,n,r){let i=yf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function vf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function yf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bf(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var xf=class{static triangulate(e,t,n=2){return md(e,t,n)}},Sf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Cf(e),wf(n,e);let a=e.length;t.forEach(Cf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,wf(n,t[e]);let o=xf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Cf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function wf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Tf=class e extends To{constructor(e=new pd([new V(.5,.5),new V(-.5,.5),new V(-.5,-.5),new V(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new G(r,3)),this.setAttribute(`uv`,new G(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Ef:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new H,b=new H,x=new H}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Sf.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Sf.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||B(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new V(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new V(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=Sf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=Sf.triangulateShape(e,t)}let ee=F.length,te=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],te):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],te):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ee;e++){let n=F[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ee;e++){let n=F[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ee;e++){let t=F[e];ie(t[2],t[1],t[0])}for(let e=0;e<ee;e++){let t=F[e];ie(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ne(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){oe(e),oe(t),oe(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);se(o[0]),se(o[1]),se(o[2])}function ae(e,t,i,a){oe(e),oe(t),oe(a),oe(t),oe(i),oe(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);se(s[0]),se(s[1]),se(s[3]),se(s[1]),se(s[2]),se(s[3])}function oe(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function se(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return ep(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ud[i.type]().fromJSON(i)),new e(r,t.options)}},Ef={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new V(a,o),new V(s,c),new V(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new V(o,1-c),new V(l,1-d),new V(f,1-m),new V(h,1-_)]:[new V(s,1-c),new V(u,1-d),new V(p,1-m),new V(g,1-_)]}};function ep(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var tp=class e extends lu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},np=class e extends lu{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},rp=class e extends To{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ip=class e extends To{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new G(s,3)),this.setAttribute(`normal`,new G(c,3)),this.setAttribute(`uv`,new G(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ap=class e extends To{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},op=class e extends lu{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},sp=class e extends To{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function cp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(up(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(up(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function lp(e){let t={};for(let n=0;n<e.length;n++){let r=cp(e[n]);for(let e in r)t[e]=r[e]}return t}function up(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function dp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function fp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:or.workingColorSpace}var pp={clone:cp,merge:lp},mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gp=class extends cs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mp,this.fragmentShader=hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cp(e.uniforms),this.uniformsGroups=dp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new _r().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new nr().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new U().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_p=class extends gp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},vp=class extends cs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yp=class extends cs{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type=`MeshNormalMaterial`,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},bp=class extends cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=yt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xp=class extends cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Cp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var wp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Tp=class extends wp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gt,endingEnd:gt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case _t:i=e,o=2*t-n;break;case vt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case _t:a=e,s=2*n-t;break;case vt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ep=class extends wp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},em=class extends wp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},tm=class extends wp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=im(n,t,g,y,r);i[p]=nm(x,o,_,b,m)}return i}};function nm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function rm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function im(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=nm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=rm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var am=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Sp(t,this.TimeBufferType),this.values=Sp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sp(e.times,Array),values:Sp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Cp(e.settings)&&(n.settings={inTangents:Sp(e.settings.inTangents,Array),outTangents:Sp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new em(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ep(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ft:t=this.InterpolantFactoryMethodDiscrete;break;case pt:t=this.InterpolantFactoryMethodLinear;break;case mt:t=this.InterpolantFactoryMethodSmooth;break;case ht:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ft;case this.InterpolantFactoryMethodLinear:return pt;case this.InterpolantFactoryMethodSmooth:return mt;case this.InterpolantFactoryMethodBezier:return ht}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Cp(this.settings)&&(om(this.settings.inTangents,e),om(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Cp(this.settings)&&(sm(this.settings.inTangents,e),sm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&nn(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===mt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Cp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function om(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function sm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}am.prototype.ValueTypeName=``,am.prototype.TimeBufferType=Float32Array,am.prototype.ValueBufferType=Float32Array,am.prototype.DefaultInterpolation=pt;var cm=class extends am{constructor(e,t,n){super(e,t,n)}};cm.prototype.ValueTypeName=`bool`,cm.prototype.ValueBufferType=Array,cm.prototype.DefaultInterpolation=ft,cm.prototype.InterpolantFactoryMethodLinear=void 0,cm.prototype.InterpolantFactoryMethodSmooth=void 0;var lm=class extends am{constructor(e,t,n,r){super(e,t,n,r)}};lm.prototype.ValueTypeName=`color`;var um=class extends am{constructor(e,t,n,r){super(e,t,n,r)}};um.prototype.ValueTypeName=`number`;var dm=class extends wp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)En.slerpFlat(i,0,a,c-o,a,c,s);return i}},fm=class extends am{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new dm(this.times,this.values,this.getValueSize(),e)}};fm.prototype.ValueTypeName=`quaternion`,fm.prototype.InterpolantFactoryMethodSmooth=void 0;var pm=class extends am{constructor(e,t,n){super(e,t,n)}};pm.prototype.ValueTypeName=`string`,pm.prototype.ValueBufferType=Array,pm.prototype.DefaultInterpolation=ft,pm.prototype.InterpolantFactoryMethodLinear=void 0,pm.prototype.InterpolantFactoryMethodSmooth=void 0;var mm=class extends am{constructor(e,t,n,r){super(e,t,n,r)}};mm.prototype.ValueTypeName=`vector`;var hm=class extends xi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},gm=class extends hm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(xi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},_m=new U,vm=new H,ym=new H,bm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=y,this.map=null,this.mapPass=null,this.matrix=new U,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new il,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new _r(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vm.setFromMatrixPosition(e.matrixWorld),t.position.copy(vm),ym.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ym),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){_m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_m,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(_m)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xm=new H,Sm=new En,Cm=new H,wm=class extends xi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new U,this.projectionMatrix=new U,this.projectionMatrixInverse=new U,this.coordinateSystem=en,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xm,Sm,Cm),Cm.x===1&&Cm.y===1&&Cm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xm,Sm,Cm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(xm,Sm,Cm),Cm.x===1&&Cm.y===1&&Cm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xm,Sm,Cm.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Tm=new H,Em=new V,eh=new V,th=class extends wm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gn*2*Math.atan(Math.tan(hn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Tm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tm.x,Tm.y).multiplyScalar(-e/Tm.z),Tm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tm.x,Tm.y).multiplyScalar(-e/Tm.z)}getViewSize(e,t){return this.getViewBounds(e,Em,eh),t.subVectors(eh,Em)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},nh=class extends bm{constructor(){super(new th(90,1,.5,500)),this.isPointLightShadow=!0}},rh=class extends hm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new nh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ih=class extends wm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ah=class extends bm{constructor(){super(new ih(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oh=class extends hm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(xi.DEFAULT_UP),this.updateMatrix(),this.target=new xi,this.shadow=new ah}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},sh=-90,ch=1,lh=class extends xi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new th(sh,ch,e,t);r.layers=this.layers,this.add(r);let i=new th(sh,ch,e,t);i.layers=this.layers,this.add(i);let a=new th(sh,ch,e,t);a.layers=this.layers,this.add(a);let o=new th(sh,ch,e,t);o.layers=this.layers,this.add(o);let s=new th(sh,ch,e,t);s.layers=this.layers,this.add(s);let c=new th(sh,ch,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},uh=class extends th{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},dh=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=fh.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function fh(){this._document.hidden===!1&&this.reset()}var ph=`\\[\\]\\.:\\/`,mh=RegExp(`[\\[\\]\\.:\\/]`,`g`),hh=`[^\\[\\]\\.:\\/]`,gh=`[^`+ph.replace(`\\.`,``)+`]`,_h=`((?:WC+[\\/:])*)`.replace(`WC`,hh),vh=`(WCOD+)?`.replace(`WCOD`,gh),yh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,hh),bh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,hh),xh=RegExp(`^`+_h+vh+yh+bh+`$`),Sh=[`material`,`materials`,`bones`,`map`],Ch=class{constructor(e,t,n){let r=n||wh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(mh,``)}static parseTrackName(e){let t=xh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Sh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wh.Composite=Ch,wh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},wh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},wh.prototype.GetterByBindingType=[wh.prototype._getValue_direct,wh.prototype._getValue_array,wh.prototype._getValue_arrayElement,wh.prototype._getValue_toArray],wh.prototype.SetterByBindingTypeAndVersioning=[[wh.prototype._setValue_direct,wh.prototype._setValue_direct_setNeedsUpdate,wh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wh.prototype._setValue_array,wh.prototype._setValue_array_setNeedsUpdate,wh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wh.prototype._setValue_arrayElement,wh.prototype._setValue_arrayElement_setNeedsUpdate,wh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wh.prototype._setValue_fromArray,wh.prototype._setValue_fromArray_setNeedsUpdate,wh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Th=new U,Eh=class{constructor(e,t,n=0,r=1/0){this.ray=new nc(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ai,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):B(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Th.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Th),this}intersectObject(e,t=!0,n=[]){return tg(e,this,n,t),n.sort(eg),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)tg(e[r],this,n,t);return n.sort(eg),n}};function eg(e,t){return e.distance-t.distance}function tg(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)tg(r[e],t,n,!0)}}o=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},o.prototype.isMatrix2=!0;function ng(e,t,n,r){let i=rg(r);switch(n){case M:return e*t;case te:case ne:return e*t/i.components*i.byteLength;case re:case ie:return e*t*2/i.components*i.byteLength;case N:return e*t*3/i.components*i.byteLength;case P:case ae:return e*t*4/i.components*i.byteLength;case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:case pe:return Math.max(e,16)*Math.max(t,8)/4;case ue:case fe:return Math.max(e,8)*Math.max(t,8)/2;case me:case he:case _e:case ve:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ge:case ye:case be:case xe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Se:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ce:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case tt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case rt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case it:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case at:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ot:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case I:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case st:case ct:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case L:case ut:return Math.ceil(e/4)*Math.ceil(t/4)*8;case R:case dt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function rg(e){switch(e){case y:case b:return{byteLength:1,components:1};case S:case x:case E:return{byteLength:2,components:1};case D:case O:return{byteLength:2,components:4};case w:case C:case T:return{byteLength:4,components:1};case A:case j:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function ig(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ag(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var og={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},K={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new nr},alphaMap:{value:null},alphaMapTransform:{value:new nr},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nr}},envmap:{envMap:{value:null},envMapRotation:{value:new nr},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nr}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nr}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nr},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nr},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nr},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nr}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nr}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nr}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nr},alphaTest:{value:0},uvTransform:{value:new nr}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nr},alphaMap:{value:null},alphaMapTransform:{value:new nr},alphaTest:{value:0}}},sg={basic:{uniforms:lp([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:og.meshbasic_vert,fragmentShader:og.meshbasic_frag},lambert:{uniforms:lp([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:og.meshlambert_vert,fragmentShader:og.meshlambert_frag},phong:{uniforms:lp([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:og.meshphong_vert,fragmentShader:og.meshphong_frag},standard:{uniforms:lp([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:og.meshphysical_vert,fragmentShader:og.meshphysical_frag},toon:{uniforms:lp([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new W(0)}}]),vertexShader:og.meshtoon_vert,fragmentShader:og.meshtoon_frag},matcap:{uniforms:lp([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:og.meshmatcap_vert,fragmentShader:og.meshmatcap_frag},points:{uniforms:lp([K.points,K.fog]),vertexShader:og.points_vert,fragmentShader:og.points_frag},dashed:{uniforms:lp([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:og.linedashed_vert,fragmentShader:og.linedashed_frag},depth:{uniforms:lp([K.common,K.displacementmap]),vertexShader:og.depth_vert,fragmentShader:og.depth_frag},normal:{uniforms:lp([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:og.meshnormal_vert,fragmentShader:og.meshnormal_frag},sprite:{uniforms:lp([K.sprite,K.fog]),vertexShader:og.sprite_vert,fragmentShader:og.sprite_frag},background:{uniforms:{uvTransform:{value:new nr},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:og.background_vert,fragmentShader:og.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nr}},vertexShader:og.backgroundCube_vert,fragmentShader:og.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:og.cube_vert,fragmentShader:og.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:og.equirect_vert,fragmentShader:og.equirect_frag},distance:{uniforms:lp([K.common,K.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:og.distance_vert,fragmentShader:og.distance_frag},shadow:{uniforms:lp([K.lights,K.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:og.shadow_vert,fragmentShader:og.shadow_frag}};sg.physical={uniforms:lp([sg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nr},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nr},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nr},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nr},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nr},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nr},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nr},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nr},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nr},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nr},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nr},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nr},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nr}}]),vertexShader:og.meshphysical_vert,fragmentShader:og.meshphysical_frag};var cg={r:0,b:0,g:0},lg=new U,ug=new nr;ug.set(-1,0,0,0,1,0,0,0,1);function dg(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(cg,fp(e)),n.buffers.color.setClear(cg.r,cg.g,cg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new hc(new au(1,1,1),new gp({name:`BackgroundCubeMaterial`,uniforms:cp(sg.backgroundCube.uniforms),vertexShader:sg.backgroundCube.vertexShader,fragmentShader:sg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(lg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ug),l.material.toneMapped=or.getTransfer(i.colorSpace)!==Ct,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new hc(new rp(2,2),new gp({name:`BackgroundMaterial`,uniforms:cp(sg.background.uniforms),vertexShader:sg.background.vertexShader,fragmentShader:sg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=or.getTransfer(i.colorSpace)!==Ct,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function fg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=d(null),a=i,o=!1;function s(){return e.createVertexArray()}function c(t){return e.bindVertexArray(t)}function l(t){return e.deleteVertexArray(t)}function u(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let c=e.isInstancedMesh===!0?e.id:0,l=o[c];l===void 0&&(l={},o[c]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let f=u[a];return f===void 0&&(f=d(s()),u[a]=f),f}function d(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function f(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function p(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function m(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function h(e){g(e,0)}function g(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function _(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function v(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function y(n,r,i,a){m();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)g(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)h(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)v(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)g(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)h(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)v(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}_()}function b(){x(),o=!0,a!==i&&(a=i,c(a.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,s,l){let d=!1,m=u(n,s,i,r);a!==m&&(a=m,c(a.object)),(d=f(n,s,i,l))&&p(n,s,i,l),l!==null&&t.update(l,e.ELEMENT_ARRAY_BUFFER),(d||o)&&(o=!1,y(n,r,i,s),l!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(l).buffer))},reset:b,resetDefaultState:x,dispose:function(){b();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)l(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)l(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)l(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)l(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:m,enableAttribute:h,disableUnusedAttributes:_}}function pg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function mg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function hg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new os,s=new nr,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var gg=class extends yr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new eu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new au(5,5,5),i=new gp({name:`CubemapFromEquirect`,uniforms:cp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new hc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=g),new lh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},_g=256,vg=3,yg=20,bg=256,xg=16,Sg=3,Cg=new H,wg=new W,Tg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new lh(1,10,null),this._boxMesh=new hc(new au(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Cg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(wg));let h=new lh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=a_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=i_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_g,xn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?_g:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Eg(e,!1,!1),n=Math.log2(e)-vg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Eg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=a_()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=i_()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=t_(),this._integrationMaterial=n_());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/xg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Sg)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(bg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=r_());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Eg(e,t,n){return new gg(e,{minFilter:v,generateMipmaps:t,type:E,colorSpace:xt,depthBuffer:n})}function e_(e,t,n){return new gp({name:e,uniforms:t,vertexShader:og.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function t_(){return e_(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bg}u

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
	`)}function n_(){return e_(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xg}},`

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
	`)}function r_(){return e_(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yg}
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
	`)}function i_(){return e_(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function a_(){return e_(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function o_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new gg(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Tg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new Tg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function s_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ln(`WebGLRenderer: `+e+` extension not supported.`),t}}}function c_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?po:fo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function l_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function u_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function d_(e,t,n){let r=new WeakMap,i=new _r;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*u),_=new br(g,m,h,u);_.type=T,_.needsUpdate=!0;let v=p*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new V(m,h)},r.set(o,d);function f(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,f)}o.addEventListener(`dispose`,f)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function f_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var p_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function m_(e,t,n,r,i,a){let o=new yr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new To;u.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new G([0,2,0,0,2,0],2));let d=new _p({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new hc(u,d),p=new ih(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new yr(t,n,{type:E,depthBuffer:!1,stencilBuffer:!1}),c=new yr(t,n,{type:E,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new nu(t,n),a===!0&&(l.format=ee,l.type=k)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},or.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=p_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var h_=new gr,g_=new nu(1,1),__=new ru(1),v_=new br,y_=new xr,b_=new eu,x_=[],S_=[],C_=new Float32Array(16),w_=new Float32Array(9),T_=new Float32Array(4);function E_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=x_[i];if(a===void 0&&(a=new Float32Array(i),x_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function e1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function t1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function n1(e,t){let n=S_[t];n===void 0&&(n=new Int32Array(t),S_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function r1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function i1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e1(n,t))return;e.uniform2fv(this.addr,t),t1(n,t)}}function a1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(e1(n,t))return;e.uniform3fv(this.addr,t),t1(n,t)}}function o1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e1(n,t))return;e.uniform4fv(this.addr,t),t1(n,t)}}function s1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),t1(n,t)}else{if(e1(n,r))return;T_.set(r),e.uniformMatrix2fv(this.addr,!1,T_),t1(n,r)}}function c1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),t1(n,t)}else{if(e1(n,r))return;w_.set(r),e.uniformMatrix3fv(this.addr,!1,w_),t1(n,r)}}function l1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),t1(n,t)}else{if(e1(n,r))return;C_.set(r),e.uniformMatrix4fv(this.addr,!1,C_),t1(n,r)}}function u1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function d1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e1(n,t))return;e.uniform2iv(this.addr,t),t1(n,t)}}function f1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(e1(n,t))return;e.uniform3iv(this.addr,t),t1(n,t)}}function p1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e1(n,t))return;e.uniform4iv(this.addr,t),t1(n,t)}}function m1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function h1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e1(n,t))return;e.uniform2uiv(this.addr,t),t1(n,t)}}function g1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(e1(n,t))return;e.uniform3uiv(this.addr,t),t1(n,t)}}function _1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e1(n,t))return;e.uniform4uiv(this.addr,t),t1(n,t)}}function v1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function y1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?v1(g_):h_,n.setTexture2D(t||a,i)}function b1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||y_,i)}function x1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?v1(__):b_,n.setTextureCube(t||a,i)}function S1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||v_,i)}function C1(e){switch(e){case 5126:return r1;case 35664:return i1;case 35665:return a1;case 35666:return o1;case 35674:return s1;case 35675:return c1;case 35676:return l1;case 5124:case 35670:return u1;case 35667:case 35671:return d1;case 35668:case 35672:return f1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return h1;case 36295:return g1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return x1;case 36289:case 36303:case 36311:case 36292:return S1}}function w1(e,t){e.uniform1fv(this.addr,t)}function T1(e,t){let n=E_(t,this.size,2);e.uniform2fv(this.addr,n)}function E1(e,t){let n=E_(t,this.size,3);e.uniform3fv(this.addr,n)}function e0(e,t){let n=E_(t,this.size,4);e.uniform4fv(this.addr,n)}function t0(e,t){let n=E_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function n0(e,t){let n=E_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function r0(e,t){let n=E_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function i0(e,t){e.uniform1iv(this.addr,t)}function a0(e,t){e.uniform2iv(this.addr,t)}function o0(e,t){e.uniform3iv(this.addr,t)}function s0(e,t){e.uniform4iv(this.addr,t)}function c0(e,t){e.uniform1uiv(this.addr,t)}function l0(e,t){e.uniform2uiv(this.addr,t)}function u0(e,t){e.uniform3uiv(this.addr,t)}function d0(e,t){e.uniform4uiv(this.addr,t)}function f0(e,t,n){let r=this.cache,i=t.length,a=n1(n,i),o;e1(r,a)||(e.uniform1iv(this.addr,a),t1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?v1(g_):h_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function p0(e,t,n){let r=this.cache,i=t.length,a=n1(n,i);e1(r,a)||(e.uniform1iv(this.addr,a),t1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||y_,a[e])}function m0(e,t,n){let r=this.cache,i=t.length,a=n1(n,i),o;e1(r,a)||(e.uniform1iv(this.addr,a),t1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?v1(__):b_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function h0(e,t,n){let r=this.cache,i=t.length,a=n1(n,i);e1(r,a)||(e.uniform1iv(this.addr,a),t1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||v_,a[e])}function g0(e){switch(e){case 5126:return w1;case 35664:return T1;case 35665:return E1;case 35666:return e0;case 35674:return t0;case 35675:return n0;case 35676:return r0;case 5124:case 35670:return i0;case 35667:case 35671:return a0;case 35668:case 35672:return o0;case 35669:case 35673:return s0;case 5125:return c0;case 36294:return l0;case 36295:return u0;case 36296:return d0;case 35678:case 36198:case 36298:case 36306:case 35682:return f0;case 35679:case 36299:case 36307:return p0;case 35680:case 36300:case 36308:case 36293:return m0;case 36289:case 36303:case 36311:case 36292:return h0}}var _0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=C1(t.type)}},v0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g0(t.type)}},y0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},b0=/(\w+)(\])?(\[|\.)?/g;function x0(e,t){e.seq.push(t),e.map[t.id]=t}function S0(e,t,n){let r=e.name,i=r.length;for(b0.lastIndex=0;;){let a=b0.exec(r),o=b0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){x0(n,l===void 0?new _0(s,e,t):new v0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new y0(s),x0(n,e)),n=e}}}var C0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);S0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function w0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var T0=37297,E0=0;function ev(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var tv=new nr;function nv(e){or._getMatrix(tv,or.workingColorSpace,e);let t=`mat3( ${tv.elements.map(e=>e.toFixed(4))} )`;switch(or.getTransfer(e)){case St:return[t,`LinearTransferOETF`];case Ct:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function rv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ev(e.getShaderSource(t),r)}return i}function iv(e,t){let n=nv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var av={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ov(e,t){let n=av[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var sv=new H;function cv(){return or.getLuminanceCoefficients(sv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${sv.x.toFixed(4)}, ${sv.y.toFixed(4)}, ${sv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function lv(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(fv).join(`
`)}function uv(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function dv(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function fv(e){return e!==``}function pv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function mv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function gv(e){return e.replace(hv,_v)}function _v(e,t){let n=og[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return gv(n)}var vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yv(e){return e.replace(vv,bv)}function bv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function xv(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Sv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Cv(e){return Sv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var wv={302:`ENVMAP_MODE_REFRACTION`};function Tv(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:wv[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ev={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ey(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ev[e.combine]||`ENVMAP_BLENDING_NONE`}function ty(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Cv(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Tv(n),d=ey(n),f=lv(n),p=uv(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fv).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fv).join(`
`)).length>0&&(g+=`
`)):(h=[xv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(fv).join(`
`),g=[xv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:og.tonemapping_pars_fragment,n.toneMapping===0?``:ov(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,og.colorspace_pars_fragment,iv(`linearToOutputTexel`,n.outputColorSpace),cv(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(fv).join(`
`)),o=gv(o),o=pv(o,n),o=mv(o,n),s=gv(s),s=pv(s,n),s=mv(s,n),o=yv(o),s=yv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=w0(i,i.VERTEX_SHADER,v),x=w0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=rv(i,b,`vertex`),n=rv(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new C0(i,m),w=dv(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,T0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=E0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ny=0,ry=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new iy(e),t.set(e,n)),n}},iy=class{constructor(e){this.id=ny++,this.code=e,this.usedTimes=0}};function ay(e){return e===1030||e===37490||e===36285}function oy(e,t,n,r,i,a){let o=new ai,s=new ry,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`);let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0,E,D,O,k;if(_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3),x){let e=sg[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,ee=!!b,te=ee&&b.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,et=!!i.specularMap,tt=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=_e&&!!i.transmissionMap,it=_e&&!!i.thicknessMap,at=!!i.gradientMap,ot=!!i.alphaMap,I=i.alphaTest>0,st=!!i.alphaHash,ct=!!i.extensions,lt=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(lt=e.toneMapping);let L=te?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,ut={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:or.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:ee,envMapMode:ee&&b.mapping,envMapPMREM:te,envMapMaxLod:te?L.length-1:null,envMapSize:te?L[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&ay(i.normalMap.format),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:_e,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ot,alphaTest:I,alphaHash:st,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:tt&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:ot&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ae||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||ot),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&or.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&or.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=sg[t];n=pp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ty(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function sy(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function cy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ly(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function uy(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||cy),r.length>1&&r.sort(t||ly),i.length>1&&i.sort(t||ly)}}}function dy(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new uy,e.set(t,[i])):n>=r.length?(i=new uy,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function fy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new W};break;case`SpotLight`:n={position:new H,direction:new H,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function py(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var my=0;function hy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function gy(e){let t=new fy,n=py(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new U,o=new U;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(hy);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=my++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function _y(e){let t=new gy(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function vy(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new _y(e),t.set(n,[a])):r>=i.length?(a=new _y(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,by=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,xy=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Sy=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Cy=new U,wy=new H,Ty=new H;function Ey(e,t,n){let r=new il,i=new V,a=new V,o=new _r,s=new bp,c=new xp,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new gp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:yy,fragmentShader:by}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let h=new To;h.setAttribute(`position`,new uo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new hc(h,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new yr(i.x,i.y,{format:re,type:E,minFilter:g,magFilter:g,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new nu(i.x,i.y,T),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=F,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=p,d.map.depthTexture.magFilter=p}else l.isPointLight?(d.map=new gg(i.x),d.map.depthTexture=new ru(i.x,w)):(d.map=new yr(i.x,i.y),d.map.depthTexture=new nu(i.x,i.y,w)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=F,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=g,d.map.depthTexture.magFilter=g):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=p,d.map.depthTexture.magFilter=p);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),wy.setFromMatrixPosition(l.matrixWorld),e.position.copy(wy),Ty.copy(e.position),Ty.add(xy[t]),e.up.copy(Sy[t]),e.lookAt(Ty),e.updateMatrixWorld(),n.makeTranslation(-wy.x,-wy.y,-wy.z),Cy.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Cy,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new yr(i.x,i.y,{format:re,type:E}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function e2(e,t){let n=new function(){let t=!1,n=new _r,r=null,i=new _r(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=dn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),te=new _r().fromArray(F),ne=new _r().fromArray(ee);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),ae(e.CULL_FACE),le(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a=a||n,o=o||r,s=s||i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function t2(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new V,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):rn(`canvas`)}function D(e,t,n){let r=1,i=rt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?St:or.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function te(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,te),F(e),ae(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ie(e){e.removeEventListener(`dispose`,ne),F(e),se(e)}function ae(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&oe(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function oe(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function se(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ce=0;function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(t,i){let a=r.get(t);if(t.isVideoTexture&&tt(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function de(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?be(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let fe={[u]:e.REPEAT,[d]:e.CLAMP_TO_EDGE,[f]:e.MIRRORED_REPEAT},pe={[p]:e.NEAREST,[m]:e.NEAREST_MIPMAP_NEAREST,[h]:e.NEAREST_MIPMAP_LINEAR,[g]:e.LINEAR,[_]:e.LINEAR_MIPMAP_NEAREST,[v]:e.LINEAR_MIPMAP_LINEAR},me={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function he(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,fe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,fe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,fe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,pe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,pe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,me[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ge(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te),P(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=le(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&oe(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=_e(n.start,r.width,4),c=_e(t.start,r.width,4);n.start<=i+1&&a===c&&_e(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ye(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ge(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=or.getPrimaries(or.workingColorSpace),r=o.colorSpace===``?null:or.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=nt(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);he(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=N(o,t);if(o.isDepthTexture)p=M(o.format===ee,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&ve(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023){if(r!==null){if(g){if(v){if(o.layerUpdates.size>0){let t=ng(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v){if(o.layerUpdates.size>0){let i=ng(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=rt(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=rt(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function be(t,o,s){if(o.image.length!==6)return;let c=ge(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=or.getPrimaries(or.workingColorSpace),r=o.colorSpace===``?null:or.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=nt(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=N(o,h),C;if(he(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=M(o.format===ee,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=rt(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function xe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),et(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Ee(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;et(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);et(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ce(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?de(i.depthTexture,0):ue(i.depthTexture,0);let u=c.__webglTexture,d=Ee(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)et(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)et(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function we(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Ce(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ce(i.__webglFramebuffer[0],t,0):Ce(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Se(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Se(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Te=[];function Ee(e){return Math.min(i.maxSamples,e.samples)}function et(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function tt(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function nt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(or.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function rt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ce;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ce+=1,e},this.resetTextureUnits=function(){ce=0},this.getTextureUnits=function(){return ce},this.setTextureUnits=function(e){ce=e},this.setTexture2D=ue,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ye(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ye(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=de,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&xe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&we(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ne),P(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&et(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ee(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Se(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),he(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)xe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else xe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),he(c,a),xe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),he(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)xe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else xe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&we(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(et(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Te.length=0,Te.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Te.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Te))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=et,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),b.clear()}}function n2(e,t){return{convert:function(n,r=``){let i,a=or.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var r2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i2=`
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

}`,a2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new iu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gp({vertexShader:r2,fragmentShader:i2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new hc(new rp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},o2=class extends fn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new a2,g={},_=t.getContextAttributes(),v=null,b=null,x=[],S=[],C=new V,T=null,E=null,D=new th;D.viewport=new _r;let O=new th;O.viewport=new _r;let A=[D,O],j=new uh,M=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new wi,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new wi,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new wi,x[e]=t),t.getHandSpace()};function te(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}M=null,N=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,b=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(C.width,C.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,re),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ee:F,a=_.stencil?k:w);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new yr(d.textureWidth,d.textureHeight,{format:P,type:y,depthTexture:new nu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new yr(f.framebufferWidth,f.framebufferHeight,{format:P,type:y,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=O.near=D.near=t,j.far=O.far=D.far=n,(M!==j.near||N!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,N=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,O.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;ie(j,i);for(let e=0;e<a.length;e++)ie(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,j,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=gn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let oe=null,se=new ig;se.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new th,o.layers.enable(n),o.viewport=new _r,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new iu,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},s2=new U,c2=new nr;c2.set(-1,0,0,0,1,0,0,0,1);function l2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(s2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(c2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function a(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function o(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function s(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function c(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function l(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function u(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function d(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function f(e,t){t.matcap&&(e.matcap.value=t.matcap)}function p(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,fp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,t,n,m,h){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?r(e,t):t.isMeshLambertMaterial?(r(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(r(e,t),l(e,t)):t.isMeshPhongMaterial?(r(e,t),c(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(r(e,t),u(e,t),t.isMeshPhysicalMaterial&&d(e,t,h)):t.isMeshMatcapMaterial?(r(e,t),f(e,t)):t.isMeshDepthMaterial?r(e,t):t.isMeshDistanceMaterial?(r(e,t),p(e,t)):t.isMeshNormalMaterial?r(e,t):t.isLineBasicMaterial?(i(e,t),t.isLineDashedMaterial&&a(e,t)):t.isPointsMaterial?o(e,t,n,m):t.isSpriteMaterial?s(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}}}function u2(e,t,n,r){let i={},a={};function o(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function s(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)c(t[n],e,n,a);else c(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(t,n,r,i){if(u(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=p(i,!0);l(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else l(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function l(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function u(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)d(i[n],e,n)===!0&&(t=!0);return t}return d(i,r,a)}function d(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function f(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=p(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function p(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function m(t){let n=t.target;n.removeEventListener(`dispose`,m),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(e,n){let c=i[e.id];c===void 0&&(f(e),c=o(e),i[e.id]=c,e.addEventListener(`dispose`,m));let l=n.program;r.updateUBOMapping(e,l);let u=t.render.frame;a[e.id]!==u&&(s(e),a[e.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var d2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),f2=null;function p2(){return f2===null&&(f2=new vc(d2,16,16,re,E),f2.name=`DFG_LUT`,f2.minFilter=g,f2.magFilter=g,f2.wrapS=d,f2.wrapT=d,f2.generateMipmaps=!1,f2.needsUpdate=!0),f2}var m2=class{constructor(e={}){let{canvas:t=an(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=y}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ae,ie,ne]),g=new Set([y,w,S,k,D,O]),_=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},C=null,T=null,A=[],j=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,P=!1,F=null,ee=null,te=null,re=null;this._outputColorSpace=bt;let oe=0,se=0,ce=null,le=-1,ue=null,de=new _r,fe=new _r,pe=null,me=new W(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new _r(0,0,ge,_e),Se=new _r(0,0,ge,_e),Ce=!1,we=new il,Te=new ol,Ee=!1,et=!1,tt=new U,nt=new H,rt=new _r,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ot(){return ce===null?ve:1}let I=n;function st(e,n){return t.getContext(e,n)}let ct,lt,L,ut,R,dt,ft,pt,mt,ht,gt,_t,vt,yt,xt,St,Ct,wt,Tt,Et,tn,nn,rn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,dn,!1),t.addEventListener(`webglcontextcreationerror`,fn,!1),I===null){let t=`webgl2`;if((I=st(t,e))===null)throw st(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}on()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),B(`WebGLRenderer: `+e.message),e}function on(){ct=new s_(I),ct.init(),tn=new n2(I,ct),lt=new mg(I,ct,e,tn),L=new e2(I,ct),lt.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),ee=I.createFramebuffer(),te=I.createFramebuffer(),re=I.createFramebuffer(),ut=new u_(I),R=new sy,dt=new t2(I,ct,L,R,lt,tn,ut),ft=new o_(N),pt=new ag(I),nn=new fg(I,pt),mt=new c_(I,pt,ut,nn),ht=new f_(I,mt,pt,nn,ut),wt=new d_(I,lt,dt),xt=new hg(R),gt=new oy(N,ft,ct,lt,nn,xt),_t=new l2(N,R),vt=new dy,yt=new vy(ct),Ct=new dg(N,ft,L,ht,p,s),St=new Ey(N,ht,lt),rn=new u2(I,ut,lt,L),Tt=new pg(I,ct,ut),Et=new l_(I,ct,ut),ut.programs=gt.programs,N.capabilities=lt,N.extensions=ct,N.properties=R,N.renderLists=vt,N.shadowMap=St,N.state=L,N.info=ut}m!==1009&&(M=new m_(m,t.width,t.height,o,r,i));let cn=new o2(N,I);this.xr=cn,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){cn.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),L.viewport(de.copy(xe).multiplyScalar(ot()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),L.scissor(fe.copy(Se).multiplyScalar(ot()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){L.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=h.has(t)}if(e){let e=ce.texture.type,t=g.has(e),n=Ct.getClearColor(),r=Ct.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,I.clearBufferiv(I.COLOR,0,b))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),Ct.dispose(),vt.dispose(),yt.dispose(),dt.dispose(),R.dispose(),ft.dispose(),ht.dispose(),mt.dispose(),nn.dispose(),rn.dispose(),gt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,gn),cn.removeEventListener(`sessionend`,_n),vn.stop()};function ln(e){e.preventDefault(),sn(`WebGLRenderer: Context Lost.`),P=!0}function dn(){sn(`WebGLRenderer: Context Restored.`),P=!1;let e=ut.autoReset,t=St.enabled,n=St.autoUpdate,r=St.needsUpdate,i=St.type;on(),ut.autoReset=e,St.enabled=t,St.autoUpdate=n,St.needsUpdate=r,St.type=i}function fn(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pn(e){let t=e.target;t.removeEventListener(`dispose`,pn),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){gt.releaseProgram(e)}),e.isShaderMaterial&&gt.releaseShaderCache(e))})(e),R.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=it);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=tr(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=mt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;nn.setup(i,r,s,n,c);let h,g=Tt;if(c!==null&&(h=pt.get(c),(g=Et).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*ot()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*ot()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(ct.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?pt.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mn(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),Ee===!0&&xt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,r),e.side=0,e.needsUpdate=!0,Tn(e,t,r),e.side=2):Tn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),T=yt.get(n),T.init(t),j.push(T),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),et=this.localClippingEnabled,(Ee=xt.init(this.clippingPlanes,et))===!0&&xt.setGlobalState(this.clippingPlanes,t),F!==null&&St.render(T.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mn(o,n,t,e),r.add(o)}else mn(i,n,t,e),r.add(i)}}),T=j.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ct.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function gn(){vn.stop()}function _n(){vn.start()}let vn=new ig;vn.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&vn.setContext(self),this.setAnimationLoop=function(e){hn=e,cn.setAnimationLoop(e),e===null?vn.stop():vn.start()},cn.addEventListener(`sessionstart`,gn),cn.addEventListener(`sessionend`,_n),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(P===!0)return;F!==null&&F.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=M!==null&&(ce===null||n)&&M.begin(N,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,ce),T=yt.get(e,j.length),T.init(t),T.state.textureUnits=dt.getTextureUnits(),j.push(T),tt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(tt,en,t.reversedDepth),et=this.localClippingEnabled,Ee=xt.init(this.clippingPlanes,et),C=vt.get(e,A.length),C.init(),A.push(C),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&yn(e,t,-1/0,N.sortObjects)}yn(e,t,0,N.sortObjects),C.finish(),F!==null&&F.updateLights(T.state.lightsArray),N.sortObjects===!0&&C.sort(ye,be),(at=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&Ct.addToRenderList(C,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&xt.beginShadows();let i=T.state.shadowsArray;if(St.render(i,e,t),Ee===!0&&xt.endShadows(),(r&&M.hasRenderPass())===!1){let n=C.opaque,r=C.transmissive;if(T.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)xn(n,r,e,i[t]);at&&Ct.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bn(C,e,n,n.viewport)}}else r.length>0&&xn(n,r,e,t),at&&Ct.render(e),bn(C,e,t)}ce!==null&&se===0&&(dt.updateMultisampleRenderTarget(ce),dt.updateRenderTargetMipmap(ce)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),nn.resetDefaultState(),le=-1,ue=null,j.pop(),j.length>0?(T=j[j.length-1],dt.setTextureUnits(T.state.textureUnits),Ee===!0&&xt.setGlobalState(N.clippingPlanes,T.state.camera)):T=null,A.pop(),C=A.length>0?A[A.length-1]:null,F!==null&&F.renderEnd()};function yn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)T.pushLight(e),e.castShadow&&T.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&rt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tt);let i=ht.update(e),a=e.material;a.visible&&C.push(e,i,a,n,rt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ht.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),rt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),rt.copy(e.boundingSphere.center)),rt.applyMatrix4(e.matrixWorld).applyMatrix4(tt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&C.push(e,i,c,n,rt.z,s,t)}}else a.visible&&C.push(e,i,a,n,rt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yn(i[e],t,n,r)}function bn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;T.setupLightsView(n),Ee===!0&&xt.setGlobalState(N.clippingPlanes,n),r&&L.viewport(de.copy(r)),i.length>0&&Sn(i,t,n),a.length>0&&Sn(a,t,n),o.length>0&&Sn(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function xn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[r.id]===void 0){let e=ct.has(`EXT_color_buffer_half_float`)||ct.has(`EXT_color_buffer_float`);T.state.transmissionRenderTarget[r.id]=new yr(1,1,{generateMipmaps:!0,type:e?E:y,minFilter:v,samples:Math.max(4,lt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:or.workingColorSpace})}let a=T.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(me),(he=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),at&&Ct.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),T.setupLightsView(r),Ee===!0&&xt.setGlobalState(N.clippingPlanes,r),Sn(e,n,r),dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a),ct.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(me,he),d!==void 0&&(r.viewport=d),N.toneMapping=u}function Sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Cn(o,t,n,s,l,c)}}function Cn(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function wn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tn(e,t,n){t.isScene!==!0&&(t=it);let r=R.get(e),i=T.state.lights,a=T.state.shadowsArray,o=i.state.version,s=gt.getParameters(e,i.state,a,t,n,T.state.lightProbeGridArray),c=gt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ft.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return er(e,s),d}else s.uniforms=gt.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,N),d=gt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=xt.uniform),er(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wn(T.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function V(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function En(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=C0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function er(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function tr(e,t,n,r,i){t.isScene!==!0&&(t=it),dt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ce===null?N.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:or.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ft.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),y=T.state.lights;if(Ee===!0&&(et===!0||e!==ue)){let t=e===ue&&r.id===le;xt.setState(r,e,t)}let b=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==xt.numPlanes||v.numIntersection!==xt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wn(T.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||S===!0)&&(C=S===!0?V(r,t,i,s,h):Tn(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,C,v));let w=!1,E=!1,D=!1,O=C.getUniforms(),k=v.uniforms;if(L.useProgram(C.program)&&(D=E=w=!0),r.id!==le&&(le=r.id,E=!0),w||ue!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(I,`projectionMatrix`,e.projectionMatrix),O.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(I,nt.setFromMatrixPosition(e.matrixWorld)),lt.logarithmicDepthBuffer&&O.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,D=E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(I,`sunShadowMap`,y.state.sunShadowMap,dt),y.state.directionalShadowMap.length>0&&O.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,dt),y.state.spotShadowMap.length>0&&O.setValue(I,`spotShadowMap`,y.state.spotShadowMap,dt),y.state.pointShadowMap.length>0&&O.setValue(I,`pointShadowMap`,y.state.pointShadowMap,dt)),i.isSkinnedMesh){O.setOptional(I,i,`bindMatrix`),O.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(I,`boneTexture`,e.boneTexture,dt))}i.isBatchedMesh&&(O.setOptional(I,i,`batchingTexture`),O.setValue(I,`batchingTexture`,i._matricesTexture,dt),O.setOptional(I,i,`batchingIdTexture`),O.setValue(I,`batchingIdTexture`,i._indirectTexture,dt),O.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(I,`batchingColorTexture`,i._colorsTexture,dt));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&wt.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=p2()),E){if(O.setValue(I,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&nr(k,D),a&&r.fog===!0&&_t.refreshFogUniforms(k,a),_t.refreshMaterialUniforms(k,r,ve,_e,T.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=x,t=0;for(let n of T.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}C0.upload(I,En(v),k,dt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(C0.upload(I,En(v),k,dt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(I,`center`,i.center),O.setValue(I,`modelViewMatrix`,i.modelViewMatrix),O.setValue(I,`normalMatrix`,i.normalMatrix),O.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rn.update(n,C),rn.bind(n,C)}}return C}function nr(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,L.viewport(de),L.scissor(fe),L.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)dt.setupRenderTarget(e);else if(o.__hasExternalTextures)dt.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);dt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&dt.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).floor(),fe.copy(Se).multiplyScalar(ve).floor(),pe=Ce;if(n!==0&&(r=ee),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(de),L.scissor(fe),L.setScissorTest(pe),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}le=-1};function rr(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=lt.textureFormatReadable(e.format),t.__typeReadable=lt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=rr(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,tn.convert(c),tn.convert(l),a)}finally{let e=ce===null?null:R.get(ce).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=rr(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,tn.convert(l),tn.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=ce===null?null:R.get(ce).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await un(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;dt.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=tn.convert(t.format),_=tn.convert(t.type),v;t.isData3DTexture?(dt.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(dt.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(dt.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,te),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&dt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?dt.setTextureCube(e,0):e.isData3DTexture?dt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?dt.setTexture2DArray(e,0):dt.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,L.reset(),nn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return en}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=or._getDrawingBufferColorSpace(e),t.unpackColorSpace=or._getUnpackColorSpace()}},h2={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},g2=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},_2=new ih(-1,1,1,-1,0,1),v2=new class extends To{constructor(){super(),this.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new G([0,2,0,0,2,0],2))}},y2=class{constructor(e){this._mesh=new hc(v2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},b2=class extends g2{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof gp?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=pp.clone(e.uniforms),this.material=new gp({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new y2(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},x2=class extends g2{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},S2=class extends g2{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},C2=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new V);this._width=n.width,this._height=n.height,t=new yr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:E}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new b2(h2),this.copyPass.material.blending=0,this.timer=new dh}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}x2!==void 0&&(r instanceof x2?n=!0:r instanceof S2&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new V);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},w2=class extends g2{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new W}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},T2={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new W(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},E2=class e extends g2{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new V(256,256):new V(e.x,e.y),this.clearColor=new W(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new yr(i,a,{type:E,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new yr(i,a,{type:E,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new yr(i,a,{type:E,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=T2;this.highPassUniforms=pp.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gp({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new V(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=pp.clone(h2.uniforms),this.blendMaterial=new gp({uniforms:this.copyUniforms,vertexShader:h2.vertexShader,fragmentShader:h2.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new W,this._oldClearAlpha=1,this._basic=new rc,this._fsQuad=new y2(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new V(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new gp({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new V(.5,.5)},direction:{value:new V(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new gp({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};E2.BlurDirectionX=new V(1,0),E2.BlurDirectionY=new V(0,1);var e4={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},t4=class extends g2{constructor(){super(),this.isOutputPass=!0,this.uniforms=pp.clone(e4.uniforms),this.material=new _p({name:e4.name,uniforms:this.uniforms,vertexShader:e4.vertexShader,fragmentShader:e4.fragmentShader}),this._fsQuad=new y2(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},or.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},n4={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new V},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new U},cameraProjectionMatrixInverse:{value:new U},cameraWorldMatrix:{value:new U},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new H(-1,-1,-1)},sceneBoxMax:{value:new H(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},r4={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},i4={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function a4(e=5){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=o4(t),r=n.length,i=new Uint8Array(r*4);for(let e=0;e<r;++e){let t=n[e],a=2*Math.PI*t/r,o=new H(Math.cos(a),Math.sin(a),0).normalize();i[e*4]=(o.x*.5+.5)*255,i[e*4+1]=(o.y*.5+.5)*255,i[e*4+2]=127,i[e*4+3]=255}let a=new vc(i,t,t);return a.wrapS=u,a.wrapT=u,a.needsUpdate=!0,a}function o4(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var s4={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:c4(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new V},cameraProjectionMatrixInverse:{value:new U},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function c4(e,t,n){let r=l4(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function l4(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new H(Math.cos(a),Math.sin(a),o))}return r}var u4=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,x=b=0,C=S=1,w=0):g>=v?(y=1,x=b=0,S=1,C=0,w=1):(b=y=0,S=x=1,C=0,w=1):_<v?(b=y=0,x=1,S=0,w=C=1):g<v?(y=0,b=1,S=x=0,w=C=1):(y=0,b=1,x=0,C=S=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,A=v-w+2*d,j=g-1+3*d,M=_-1+3*d,N=v-1+3*d,P=c&255,F=l&255,ee=u&255,te=this.perm[P+this.perm[F+this.perm[ee]]]%12,ne=this.perm[P+y+this.perm[F+b+this.perm[ee+x]]]%12,re=this.perm[P+S+this.perm[F+C+this.perm[ee+w]]]%12,ie=this.perm[P+1+this.perm[F+1+this.perm[ee+1]]]%12,ae=.6-g*g-_*_-v*v;ae<0?r=0:(ae*=ae,r=ae*ae*this._dot3(this.grad3[te],g,_,v));let oe=.6-T*T-E*E-D*D;oe<0?i=0:(oe*=oe,i=oe*oe*this._dot3(this.grad3[ne],T,E,D));let se=.6-O*O-k*k-A*A;se<0?a=0:(se*=se,a=se*se*this._dot3(this.grad3[re],O,k,A));let ce=.6-j*j-M*M-N*N;return ce<0?o=0:(ce*=ce,o=ce*ce*this._dot3(this.grad3[ie],j,M,N)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,A=T>E?8:0,j=w>D?4:0,M=T>D?2:0,N=+(E>D),P=O+k+A+j+M+N,F=+(a[P][0]>=3),ee=+(a[P][1]>=3),te=+(a[P][2]>=3),ne=+(a[P][3]>=3),re=+(a[P][0]>=2),ie=+(a[P][1]>=2),ae=+(a[P][2]>=2),oe=+(a[P][3]>=2),se=+(a[P][0]>=1),ce=+(a[P][1]>=1),le=+(a[P][2]>=1),ue=+(a[P][3]>=1),de=w-F+c,fe=T-ee+c,pe=E-te+c,me=D-ne+c,he=w-re+2*c,ge=T-ie+2*c,_e=E-ae+2*c,ve=D-oe+2*c,ye=w-se+3*c,be=T-ce+3*c,xe=E-le+3*c,Se=D-ue+3*c,Ce=w-1+4*c,we=T-1+4*c,Te=E-1+4*c,Ee=D-1+4*c,et=h&255,tt=g&255,nt=_&255,rt=v&255,it=o[et+o[tt+o[nt+o[rt]]]]%32,at=o[et+F+o[tt+ee+o[nt+te+o[rt+ne]]]]%32,ot=o[et+re+o[tt+ie+o[nt+ae+o[rt+oe]]]]%32,I=o[et+se+o[tt+ce+o[nt+le+o[rt+ue]]]]%32,st=o[et+1+o[tt+1+o[nt+1+o[rt+1]]]]%32,ct=.6-w*w-T*T-E*E-D*D;ct<0?l=0:(ct*=ct,l=ct*ct*this._dot4(i[it],w,T,E,D));let lt=.6-de*de-fe*fe-pe*pe-me*me;lt<0?u=0:(lt*=lt,u=lt*lt*this._dot4(i[at],de,fe,pe,me));let L=.6-he*he-ge*ge-_e*_e-ve*ve;L<0?d=0:(L*=L,d=L*L*this._dot4(i[ot],he,ge,_e,ve));let ut=.6-ye*ye-be*be-xe*xe-Se*Se;ut<0?f=0:(ut*=ut,f=ut*ut*this._dot4(i[I],ye,be,xe,Se));let R=.6-Ce*Ce-we*we-Te*Te-Ee*Ee;return R<0?p=0:(R*=R,p=R*R*this._dot4(i[st],Ce,we,Te,Ee)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},d4=class e extends g2{constructor(e,t,n=512,r=512,i,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=a4(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new yr(this.width,this.height,{type:E,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new gp({defines:Object.assign({},n4.defines),uniforms:pp.clone(n4.uniforms),vertexShader:n4.vertexShader,fragmentShader:n4.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new yp,this.normalMaterial.blending=0,this.pdMaterial=new gp({defines:Object.assign({},s4.defines),uniforms:pp.clone(s4.uniforms),vertexShader:s4.vertexShader,fragmentShader:s4.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new gp({defines:Object.assign({},r4.defines),uniforms:pp.clone(r4.uniforms),vertexShader:r4.vertexShader,fragmentShader:r4.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new gp({uniforms:pp.clone(h2.uniforms),vertexShader:h2.vertexShader,fragmentShader:h2.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new gp({uniforms:pp.clone(i4.uniforms),vertexShader:i4.vertexShader,fragmentShader:i4.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new y2(null),this._originalClearColor=new W,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let e=new nu;e.format=ee,e.type=k,this.normalRenderTarget=new yr(this.width,this.height,{minFilter:p,magFilter:p,type:E,depthTexture:e})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=+!!this.normalTexture;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=c4(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,0xffffff,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,0xffffff,1),this.output){case e.OUTPUT.Off:break;case e.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new u4,n=e*e*4,r=new Uint8Array(n);for(let n=0;n<e;n++)for(let i=0;i<e;i++){let a=n,o=i;r[(n*e+i)*4]=(t.noise(a,o)*.5+.5)*255,r[(n*e+i)*4+1]=(t.noise(a+e,o)*.5+.5)*255,r[(n*e+i)*4+2]=(t.noise(a,o+e)*.5+.5)*255,r[(n*e+i)*4+3]=(t.noise(a+e,o+e)*.5+.5)*255}let i=new vc(r,e,e,P,y);return i.wrapS=u,i.wrapT=u,i.needsUpdate=!0,i}};d4.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var f4={uniforms:{tDiffuse:{value:null},uVignette:{value:.32},uSat:{value:1.1},uWarm:{value:.02},uContrast:{value:1.06},uFade:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`uniform sampler2D tDiffuse; uniform float uVignette, uSat, uWarm, uContrast, uFade; varying vec2 vUv;
  void main(){
    vec4 c = texture2D(tDiffuse, vUv);
    float l = dot(c.rgb, vec3(0.299, 0.587, 0.114));
    c.rgb = mix(vec3(l), c.rgb, uSat);
    c.rgb = (c.rgb - 0.5) * uContrast + 0.5;
    c.rgb += vec3(uWarm, uWarm * 0.4, -uWarm * 0.6);
    vec2 d = vUv - 0.5; d.x *= 1.15;
    c.rgb *= 1.0 - uVignette * smoothstep(0.25, 0.85, length(d) * 1.25);
    c.rgb = mix(c.rgb, vec3(0.0), uFade);
    gl_FragColor = vec4(clamp(c.rgb, 0.0, 1.0), c.a);
  }`},p4=class{constructor(e,t){this.canvas=e,this.q=t,this.renderer=new m2({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1,preserveDrawingBuffer:!1});let n=this.renderer;n.outputColorSpace=bt,n.toneMapping=4,n.toneMappingExposure=1,n.shadowMap.enabled=!0,n.shadowMap.type=1,n.info.autoReset=!1,this.scene=new ia,this.camera=new th(58,innerWidth/innerHeight,.15,3600),this.timer=new dh,this.timer.connect(document),this.bloomStrength=.55,this.stats={fps:60,frames:0,acc:0,drawCalls:0,triangles:0},this.applyQuality(t),addEventListener(`resize`,()=>this.resize())}applyQuality(e){this.q=e;let t=this.renderer;t.setPixelRatio(Math.min(2,(devicePixelRatio||1)*e.pixelRatio)),t.shadowMap.enabled=e.shadows,this.buildComposer(),this.resize()}buildComposer(){let e=this.q,t=this.renderer;if(this.composer&&(this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose()),this.composer=null,this.grade=null,!e.bloom&&!e.ssao&&!e.antialias)return;let n=t.getDrawingBufferSize(new V),r=new C2(t,new yr(n.x,n.y,{type:E,samples:e.antialias?4:0}));if(r.addPass(new w2(this.scene,this.camera)),e.ssao){let e=new d4(this.scene,this.camera,n.x,n.y);e.output=d4.OUTPUT.Default,e.blendIntensity=.85,e.updateGtaoMaterial({radius:.6,distanceExponent:1.5,thickness:1.2,scale:1,samples:12}),e.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),r.addPass(e),this.ao=e}else this.ao=null;r.addPass(new b2({uniforms:{tDiffuse:{value:null}},vertexShader:f4.vertexShader,fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); if (any(isnan(c)) || any(isinf(c))) c = vec4(0.0, 0.0, 0.0, 1.0); gl_FragColor = vec4(min(c.rgb, vec3(60.0)), c.a); }`})),e.bloom?(this.bloom=new E2(new V(n.x/2,n.y/2),this.bloomStrength,.6,1),r.addPass(this.bloom)):this.bloom=null,r.addPass(new t4),this.grade=new b2(f4),r.addPass(this.grade),this.composer=r}resize(){let e=innerWidth,t=innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1),this.canvas.style.width=e+`px`,this.canvas.style.height=t+`px`,this.composer&&(this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(e,t))}render(){this.renderer.info.reset(),this.bloom&&(this.bloom.strength=this.bloomStrength),this.composer?this.composer.render():this.renderer.render(this.scene,this.camera);let e=this.renderer.info.render;this.stats.drawCalls=e.calls,this.stats.triangles=e.triangles}tick(e){this.timer.update(e);let t=Math.min(this.timer.getDelta(),.1),n=this.stats;return n.frames++,n.acc+=t,n.acc>=1&&(n.fps=n.frames/n.acc,n.frames=0,n.acc=0),t}},m4={low:{name:`low`,pixelRatio:.85,shadows:!0,shadowSize:1024,shadowRadius:2,shadowRange:45,bloom:!1,ssao:!1,npcCount:26,drawDistance:260,texSize:256,antialias:!1,pigeons:30,flowersPerGarland:10},medium:{name:`medium`,pixelRatio:1,shadows:!0,shadowSize:2048,shadowRadius:3,shadowRange:60,bloom:!0,ssao:!1,npcCount:46,drawDistance:420,texSize:512,antialias:!0,pigeons:50,flowersPerGarland:16},high:{name:`high`,pixelRatio:1.5,shadows:!0,shadowSize:4096,shadowRadius:4,shadowRange:75,bloom:!0,ssao:!0,npcCount:70,drawDistance:600,texSize:512,antialias:!0,pigeons:70,flowersPerGarland:22}},h4=class{constructor(e){this.dom=e,this.keys=new Set,this.pressed=new Set,this.look={x:0,y:0},this.zoom=0,this.joy={x:0,y:0,active:!1},this.touchRun=!1,this.enabled=!0,this.isTouch=matchMedia(`(pointer: coarse)`).matches||`ontouchstart`in window,this.pointer={x:0,y:0,down:!1,clicked:!1,nx:0,ny:0},this._drag=null,addEventListener(`keydown`,e=>{if(e.target&&(e.target.tagName===`INPUT`||e.target.tagName===`SELECT`))return;let t=e.code;this.keys.has(t)||this.pressed.add(t),this.keys.add(t),[`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Tab`].includes(t)&&e.preventDefault()}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>this.keys.clear()),e.addEventListener(`pointerdown`,e=>{e.pointerType!==`touch`&&(this._drag={x:e.clientX,y:e.clientY,moved:0},this.pointer.down=!0,this._setPointer(e))}),addEventListener(`pointermove`,e=>{if(e.pointerType!==`touch`&&(this._setPointer(e),this._drag)){let t=e.clientX-this._drag.x,n=e.clientY-this._drag.y;this._drag.x=e.clientX,this._drag.y=e.clientY,this._drag.moved+=Math.abs(t)+Math.abs(n),this.look.x+=t,this.look.y+=n}}),addEventListener(`pointerup`,e=>{e.pointerType!==`touch`&&(this._drag&&this._drag.moved<6&&(this.pointer.clicked=!0),this._drag=null,this.pointer.down=!1)}),e.addEventListener(`wheel`,e=>{this.zoom+=Math.sign(e.deltaY)},{passive:!0}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),this._touches=new Map,e.addEventListener(`touchstart`,e=>{for(let t of e.changedTouches)this._touches.set(t.identifier,{x:t.clientX,y:t.clientY,sx:t.clientX,sy:t.clientY,t0:performance.now()});let t=e.changedTouches[0];this._setPointer(t),this.pointer.down=!0},{passive:!0}),e.addEventListener(`touchmove`,e=>{for(let t of e.changedTouches){let e=this._touches.get(t.identifier);e&&(this.look.x+=(t.clientX-e.x)*1.3,this.look.y+=(t.clientY-e.y)*1.3,e.x=t.clientX,e.y=t.clientY,this._setPointer(t))}},{passive:!0});let t=e=>{for(let t of e.changedTouches){let e=this._touches.get(t.identifier);e&&Math.abs(t.clientX-e.sx)+Math.abs(t.clientY-e.sy)<12&&performance.now()-e.t0<400&&(this._setPointer(t),this.pointer.clicked=!0),this._touches.delete(t.identifier)}this._touches.size===0&&(this.pointer.down=!1)};e.addEventListener(`touchend`,t,{passive:!0}),e.addEventListener(`touchcancel`,t,{passive:!0})}_setPointer(e){this.pointer.x=e.clientX,this.pointer.y=e.clientY,this.pointer.nx=e.clientX/innerWidth*2-1,this.pointer.ny=-(e.clientY/innerHeight)*2+1}down(...e){return e.some(e=>this.keys.has(e))}hit(...e){return e.some(e=>this.pressed.has(e))}press(e){this.pressed.add(e)}get moveVec(){let e=0,t=0;this.down(`KeyW`,`ArrowUp`)&&(t+=1),this.down(`KeyS`,`ArrowDown`)&&--t,this.down(`KeyA`,`ArrowLeft`)&&--e,this.down(`KeyD`,`ArrowRight`)&&(e+=1),this.joy.active&&(e+=this.joy.x,t+=this.joy.y);let n=Math.hypot(e,t);return n>1&&(e/=n,t/=n),{x:e,y:t}}get running(){return this.down(`ShiftLeft`,`ShiftRight`)||this.touchRun||this.joy.active&&Math.hypot(this.joy.x,this.joy.y)>.92}consumeLook(){let e={x:this.look.x,y:this.look.y};return this.look.x=0,this.look.y=0,e}consumeZoom(){let e=this.zoom;return this.zoom=0,e}consumeClick(){let e=this.pointer.clicked;return this.pointer.clicked=!1,e}endFrame(){this.pressed.clear(),this.pointer.clicked=!1}},g4=class{constructor(){this.map=new Map}on(e,t){return this.map.has(e)||this.map.set(e,new Set),this.map.get(e).add(t),()=>this.off(e,t)}off(e,t){this.map.get(e)?.delete(t)}emit(e,t){this.map.get(e)?.forEach(e=>e(t))}},_4=`ekdin-ktm-save-v1`,v4=`ekdin-ktm-settings-v1`;function y4(e){try{let t=localStorage.getItem(e);return t?JSON.parse(t):null}catch{return null}}function b4(e,t){try{return localStorage.setItem(e,JSON.stringify(t)),!0}catch{return!1}}var x4=()=>y4(_4),S4=e=>b4(_4,e);function C4(){try{localStorage.removeItem(_4)}catch{}}var w4=()=>y4(v4),T4=e=>b4(v4,e),E4=(e,t,n)=>e<t?t:e>n?n:e,e3=(e,t,n)=>e+(t-e)*n,t3=(e,t,n)=>{let r=E4((n-e)/(t-e),0,1);return r*r*(3-2*r)},n3=(e,t,n,r)=>e3(e,t,1-Math.exp(-n*r));function r3(e,t,n){let r=(t-e+Math.PI)%(Math.PI*2)-Math.PI;return r<-Math.PI&&(r+=Math.PI*2),e+r*n}function i3(e,t,n,r){return r3(e,t,1-Math.exp(-n*r))}function a3(e){let t=Math.floor(e)%24,n=Math.floor((e-Math.floor(e))*60),r=t>=12?`PM`:`AM`;return`${t%12==0?12:t%12}:${String(n).padStart(2,`0`)} ${r}`}function q(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.innerHTML=n),r}function o3(){return{version:1,hour:6,rupees:500,khusi:40,moments:[],mission:0,step:0,flags:{},scores:{},purchases:[],player:null,finished:!1}}var s3=class{constructor(e){this.events=e,this.s=o3()}load(){let e=x4();return e&&e.version===1?(this.s=Object.assign(o3(),e),!0):!1}save(e){e&&Object.assign(this.s,e),S4(this.s),this.events.emit(`saved`)}reset(){C4(),this.s=o3(),this.events.emit(`state`)}get hour(){return this.s.hour}setHour(e){this.s.hour=E4(e,6,23),this.events.emit(`time`,this.s.hour)}addRupees(e,t){this.s.rupees=Math.max(0,Math.round(this.s.rupees+e)),this.events.emit(`rupees`,{value:this.s.rupees,delta:e,reason:t})}addKhusi(e){this.s.khusi=E4(Math.round(this.s.khusi+e),0,100),this.events.emit(`khusi`,{value:this.s.khusi,delta:e})}addMoment(e){return!this.s.moments.includes(e)&&(this.s.moments.push(e),this.events.emit(`moment`,e),!0)}setScore(e,t){this.s.scores[e]=t}flag(e,t=!0){this.s.flags[e]=t}},c3={title:{en:`Ek Din Kathmandu Ma`,ne:`एक दिन काठमाडौंमा`},subtitle:{en:`A Day in Kathmandu`,ne:`काठमाडौंमा एक दिन`},loading:{en:`Loading…`,ne:`लोड हुँदैछ…`},day_intro:{en:`A festival morning. Dashain tika in the afternoon, Tihar lights tonight.`,ne:`चाडको बिहान। दिउँसो दशैंको टीका, राति तिहारको बत्ती।`},controls_hint:{en:`WASD / arrows to walk · Shift to run · drag the mouse to look · E to interact`,ne:`WASD / एरो: हिँड्नुस् · Shift: दौडनुस् · माउस तानेर हेर्नुस् · E: कुरा गर्नुस्`},objective:{en:`Next`,ne:`अब`},morning:{en:`Morning`,ne:`बिहान`},afternoon:{en:`Afternoon`,ne:`दिउँसो`},evening:{en:`Evening`,ne:`साँझ`},night:{en:`Night`,ne:`राति`},khusi:{en:`khusi`,ne:`खुसी`},moments:{en:`Moments`,ne:`पलहरू`},moment_new:{en:`✨ New moment`,ne:`✨ नयाँ पल`},press_continue:{en:`E / click to continue`,ne:`E / क्लिक गर्नुस्`},tap_continue:{en:`Tap to continue`,ne:`छोएर अगाडि बढ्नुस्`},perfect:{en:`Perfect!`,ne:`एकदम राम्रो!`},good:{en:`Good`,ne:`राम्रो`},oops:{en:`Oops`,ne:`ओहो`},mg_start:{en:`Start`,ne:`सुरु गरौं`},prompt_go:{en:`Interact`,ne:`कुरा गर्नुस्`},prompt_climb:{en:`Climb up to the rooftop`,ne:`छतमा जानुस्`},prompt_wait_bus:{en:`Wait for the microbus`,ne:`माइक्रोबस कुर्नुस्`},prompt_bargain:{en:`Talk to the shopkeeper`,ne:`साहुजीसँग कुरा गर्नुस्`},prompt_home:{en:`Go inside for lunch`,ne:`खाना खान भित्र जानुस्`},name_player:{en:`Suraj`,ne:`सुरज`},name_aama:{en:`Aama`,ne:`आमा`},name_buwa:{en:`Buwa`,ne:`बुवा`},name_didi:{en:`Didi`,ne:`दिदी`},name_hajurba:{en:`Hajurba`,ne:`हजुरबा`},name_hajurama:{en:`Hajurama`,ne:`हजुरआमा`},name_kanchha:{en:`Conductor dai`,ne:`कन्डक्टर दाइ`},name_sk_veg:{en:`Sabji Didi (vegetables)`,ne:`तरकारी दिदी`},name_sk_tika:{en:`Puja Pasal Dai (tika supplies)`,ne:`पूजा पसल दाइ`},name_sk_cloth:{en:`Kapada Saahuji (clothes)`,ne:`कपडा साहुजी`},mo_chiya:{en:`Morning chiya on the rooftop`,ne:`छतमा बिहानको चिया`},mo_little_chef:{en:`Aama’s little helper`,ne:`आमाको सानो सहयोगी`},mo_microbus:{en:`Squeezed into a microbus`,ne:`खचाखच माइक्रोबस`},mo_balance:{en:`Never lost balance`,ne:`एक पटक पनि नलडेको`},mo_asan:{en:`Festival shopping in Asan`,ne:`असनमा चाडको किनमेल`},mo_bargain_master:{en:`Master bargainer`,ne:`मोलमोलाइको उस्ताद`},mo_dalbhat:{en:`Dal bhat with the whole family`,ne:`सबै परिवारसँग दाल भात`},mo_momo_master:{en:`Perfect momo pleats`,ne:`मीठो मम, राम्रो पट्यार`},m1_title:{en:`Morning`,ne:`बिहान`},m1_wake_1:{en:`Uth, babu! The temple bells are already ringing, and your chiya is getting cold!`,ne:`उठ बाबु! मन्दिरको घण्टी बजिसक्यो, चिया चिसो हुन्छ!`},m1_wake_2:{en:`Five more minutes, Aama…`,ne:`पाँच मिनेट मात्र आमा…`},m1_wake_3:{en:`Today is a big day. Come up to the roof, I’ve made chiya.`,ne:`आज ठूलो दिन हो। छतमा आइज, चिया बनाएकी छु।`},m1_obj_roof:{en:`Climb the stairs to the rooftop. Aama is waiting with chiya.`,ne:`छतमा जानुस्। आमा चिया लिएर कुर्दै हुनुहुन्छ।`},m1_roof_1:{en:`Look, you can see the Himalaya today. On festival mornings the sky is always this clear.`,ne:`हेर त, आज हिमाल देखिन्छ। चाडको बिहान आकाश सधैं यस्तै सफा हुन्छ।`},m1_roof_2:{en:`And kites already! Someone on the next roof is up even earlier than me.`,ne:`चंगा पनि उडिसके! छेउको छतमा कोही मभन्दा पनि छिटो उठेछ।`},m1_roof_3:{en:`Everyone comes home for the festival. Your Hajurba and Hajurama are here, Didi too.`,ne:`चाडमा सबै घर आउँछन्। हजुरबा, हजुरआमा, दिदी पनि आइपुग्नुभयो।`},m1_roof_4:{en:`So, how is the chiya?`,ne:`अनि चिया कस्तो छ?`},m1_roof_c1:{en:`Perfect, Aama. Nobody makes chiya like you.`,ne:`एकदम मीठो, आमा। तपाईंले जस्तो चिया कसैले बनाउँदैन।`},m1_roof_c2:{en:`Can I have a little more sugar?`,ne:`अलिकति चिनी थप्न मिल्छ?`},m1_roof_5a:{en:`Flattery! Fine, then you can help me in the kitchen.`,ne:`मीठो कुरा! ठिक छ, अब भान्सामा मलाई सघाउनु।`},m1_roof_5b:{en:`Ha! Just like your Buwa. Come, help me in the kitchen first.`,ne:`हा! ठ्याक्कै बुवा जस्तै। पहिला भान्सामा सघाउन आइज।`},m1_kit_1:{en:`I’m making tarkari for the guests. Hand me what I ask for — quickly, before the oil gets too hot!`,ne:`पाहुनाका लागि तरकारी बनाउँदैछु। मैले माग्ने कुरा छिटो दे, तेल धेरै तात्नु अघि!`},m1_kit_good:{en:`Shabash! You remembered every name. You’ll be cooking for your own family one day.`,ne:`स्याबास! सबै नाम सम्झियौ। एक दिन तिमी आफ्नै परिवारलाई पकाउनेछौ।`},m1_kit_ok:{en:`Not bad! Besar and jeera look alike when you’re sleepy. You’ll learn.`,ne:`ठिकै छ! निद्रामा बेसार र जीरा उस्तै देखिन्छ। सिक्दै जान्छौ।`},m1_kit_money:{en:`Now, an important job. Here is two thousand rupees for the shopping.`,ne:`अब एउटा जरुरी काम। किनमेलका लागि यो दुई हजार रुपैयाँ।`},m1_kit_list:{en:`Vegetables, tika supplies, and new clothes for you. Take the microbus to Asan — and bargain well!`,ne:`तरकारी, टीकाको सामान, र तिम्रो नयाँ लुगा। माइक्रोबस चढेर असन जाऊ — राम्ररी मोलमोलाइ गर्नू!`},mg_kitchen_title:{en:`Kitchen helper`,ne:`भान्साको सहयोगी`},mg_kitchen_intro:{en:`Aama calls out a spice by its Nepali name. Pick the right bowl from the masala dani before the bar runs out.`,ne:`आमाले मसलाको नाम भन्नुहुन्छ। समय सकिनु अघि मसलादानीबाट सही कचौरा छान्नुस्।`},mg_kitchen_help:{en:`Click the bowl (or press 1–9)`,ne:`कचौरामा क्लिक गर्नुस् (वा १–९ थिच्नुस्)`},mg_kitchen_help_touch:{en:`Tap the right bowl`,ne:`सही कचौरा छुनुस्`},kitchen_ask:{en:`Aama: “Give me the…”`,ne:`आमा: “ल दे त…”`},kitchen_good:{en:`Yes, that one!`,ne:`हो, त्यही!`},kitchen_wrong:{en:`No, babu — that was {x}.`,ne:`होइन बाबु — त्यो {x} थियो।`},kitchen_slow:{en:`Too slow! I took the {x} myself.`,ne:`ढिलो भयो! {x} आफैं लिएँ।`},spn_besar:{en:`Besar`,ne:`बेसार`},spe_besar:{en:`turmeric`,ne:``},spn_jeera:{en:`Jeera`,ne:`जीरा`},spe_jeera:{en:`cumin seeds`,ne:``},spn_lasun:{en:`Lasun`,ne:`लसुन`},spe_lasun:{en:`garlic`,ne:``},spn_aduwa:{en:`Aduwa`,ne:`अदुवा`},spe_aduwa:{en:`ginger`,ne:``},spn_khursani:{en:`Khursani`,ne:`खुर्सानी`},spe_khursani:{en:`chilli`,ne:``},spn_nun:{en:`Nun`,ne:`नुन`},spe_nun:{en:`salt`,ne:``},spn_dhaniya:{en:`Dhaniya`,ne:`धनियाँ`},spe_dhaniya:{en:`coriander`,ne:``},spn_methi:{en:`Methi`,ne:`मेथी`},spe_methi:{en:`fenugreek`,ne:``},spn_tejpat:{en:`Tejpat`,ne:`तेजपात`},spe_tejpat:{en:`bay leaf`,ne:``},sp_besar:{en:`besar`,ne:`बेसार`},sp_jeera:{en:`jeera`,ne:`जीरा`},sp_lasun:{en:`lasun`,ne:`लसुन`},sp_aduwa:{en:`aduwa`,ne:`अदुवा`},sp_khursani:{en:`khursani`,ne:`खुर्सानी`},sp_nun:{en:`nun`,ne:`नुन`},sp_dhaniya:{en:`dhaniya`,ne:`धनियाँ`},sp_methi:{en:`methi`,ne:`मेथी`},sp_tejpat:{en:`tejpat`,ne:`तेजपात`},m2_title:{en:`The microbus`,ne:`माइक्रोबस`},m2_obj_stop:{en:`Walk down the lane to the bus stop on the ring road.`,ne:`गल्लीबाट रिङरोडको बस बिसौनीमा जानुस्।`},m2_wait:{en:`Festival week: every microbus will be full. Here comes one…`,ne:`चाडको हप्ता: हरेक माइक्रोबस भरिभराउ हुन्छ। ल, एउटा आयो…`},m2_conductor:{en:`Asan, Asan! Khali cha, khali! Come in brother, plenty of space!`,ne:`असन, असन! खाली छ, खाली! आउनुस् भाइ, ठाउँ प्रशस्त छ!`},m2_board:{en:`“Plenty of space”… Okay, I’ll stand.`,ne:`“ठाउँ प्रशस्त”… ठिकै छ, उभिन्छु।`},m2_arrive:{en:`Made it to Asan! My legs are still wobbling.`,ne:`असन आइपुगें! खुट्टा अझै काँपिरहेको छ।`},m2_arrive_perfect:{en:`Made it to Asan without a single wobble. Like a true Kathmandu commuter!`,ne:`एक पटक पनि नलडी असन आइपुगें। साँच्चैको काठमाडौंबासी!`},mg_bus_title:{en:`Keep your balance`,ne:`सन्तुलन राख्नुस्`},mg_bus_intro:{en:`You are standing in a packed microbus. Turns, potholes and sudden stops push you around — lean the other way to stay upright until Asan.`,ne:`तपाईं भरिएको माइक्रोबसमा उभिनुभएको छ। मोड, खाल्डा र अचानक ब्रेकले धकेल्छ — उल्टो तिर ढल्केर असनसम्म नलड्नुस्।`},mg_bus_help:{en:`Hold A / ← or D / → to lean back to the middle`,ne:`बीचमा फर्किन A / ← वा D / → थिच्नुस्`},mg_bus_help_touch:{en:`Hold ◀ or ▶ to lean back to the middle`,ne:`बीचमा फर्किन ◀ वा ▶ थिचिराख्नुस्`},mb_left:{en:`◀ Lean`,ne:`◀ ढल्क`},mb_right:{en:`Lean ▶`,ne:`ढल्क ▶`},mb_pothole:{en:`Pothole!`,ne:`खाल्डो!`},mb_brake:{en:`Sudden stop!`,ne:`अचानक ब्रेक!`},mb_stumble:{en:`Whoops! Sorry, uncle!`,ne:`ओहो! माफ गर्नुस् अंकल!`},mb_stumbles:{en:`Stumbles`,ne:`लडाइ`},mb_shout_0:{en:`“Asan, Asan, Ratnapark!”`,ne:`“असन, असन, रत्नपार्क!”`},mb_shout_1:{en:`“Move back a little, dai, one more can fit!”`,ne:`“अलि पछाडि सर्नुस् दाइ, एक जना अटाउँछ!”`},mb_shout_2:{en:`“Khali cha, khali!”`,ne:`“खाली छ, खाली!”`},mb_shout_3:{en:`“Happy Dashain, everyone!”`,ne:`“सबैलाई दशैंको शुभकामना!”`},m3_title:{en:`Asan Bazaar`,ne:`असन बजार`},m3_intro:{en:`Asan on a festival morning — everyone in Kathmandu is shopping at once. Vegetables, tika supplies, new clothes.`,ne:`चाडको बिहान असन — सारा काठमाडौं एकैचोटि किनमेलमा। तरकारी, टीकाको सामान, नयाँ लुगा।`},m3_obj_veg:{en:`Buy vegetables from Sabji Didi.`,ne:`तरकारी दिदीबाट तरकारी किन्नुस्।`},m3_obj_tika:{en:`Buy tika supplies (abir, rice, dubo) at the puja shop.`,ne:`पूजा पसलबाट टीकाको सामान (अबिर, चामल, दुबो) किन्नुस्।`},m3_obj_clothes:{en:`Buy your new festival clothes.`,ne:`आफ्नो नयाँ चाडको लुगा किन्नुस्।`},m3_obj_home:{en:`Head home for lunch. (Or explore a little — the clock is ticking.)`,ne:`खाना खान घर जानुस्। (अलिकति घुम्न पनि सकिन्छ — घडी चलिरहेको छ।)`},m3_home:{en:`Something smells delicious. Aama’s dal bhat!`,ne:`मीठो बास्ना आयो। आमाको दाल भात!`},item_veg:{en:`Vegetables`,ne:`तरकारी`},item_tika:{en:`Tika supplies`,ne:`टीकाको सामान`},item_clothes:{en:`New clothes`,ne:`नयाँ लुगा`},mg_bargain_title:{en:`Bargain`,ne:`मोलमोलाइ`},mg_bargain_intro:{en:`Set your offer with −/+, then ask nicely or pretend to walk away. Too low and the shopkeeper gets grumpy; polite and patient gets the best price. You have to pay for all three shops from your wallet.`,ne:`−/+ ले मोल तोक्नुस्, अनि नम्र भएर माग्नुस् वा जान लागेझैं गर्नुस्। धेरै कम भन्दा साहुजी रिसाउनुहुन्छ; नम्र र धैर्यले राम्रो मोल पाइन्छ। तीनै पसलको पैसा तपाईंको गोजीबाट जान्छ।`},mg_bargain_help:{en:`Polite bargaining is part of the fun in Asan`,ne:`नम्र मोलमोलाइ असनको रमाइलो हो`},mg_bargain_help_touch:{en:`Polite bargaining is part of the fun in Asan`,ne:`नम्र मोलमोलाइ असनको रमाइलो हो`},bg_open:{en:`Namaste, bhai! {item}? Best quality, for you only Rs {p}.`,ne:`नमस्ते भाइ! {item}? सबैभन्दा राम्रो, तिमीलाई मात्र रु {p}।`},bg_asking:{en:`Asking`,ne:`भनेको मोल`},bg_wallet:{en:`Your wallet`,ne:`तपाईंको गोजी`},bg_your_offer:{en:`Your offer`,ne:`तपाईंको मोल`},bg_ask:{en:`Offer nicely`,ne:`नम्र भएर मोल गर्नुस्`},bg_walk:{en:`Pretend to leave`,ne:`जान लागेझैं`},bg_accept:{en:`Pay Rs {p}`,ne:`रु {p} तिर्नुस्`},bg_pay:{en:`Pay Rs {p}`,ne:`रु {p} तिर्नुस्`},bg_too_low:{en:`Arey, bhai! At that price I’d have to sell my shop too!`,ne:`अरे भाइ! त्यो मोलमा त पसल नै बेच्नुपर्छ!`},bg_counter:{en:`Okay, okay. For the festival — Rs {p}.`,ne:`ल ल। चाडको लागि — रु {p}।`},bg_ok_offer:{en:`Hmm… you bargain like my grandmother. Okay, deal!`,ne:`हम्… मेरी हजुरआमा जस्तै मोल गर्छौ। ल, हुन्छ!`},bg_callback:{en:`Wait, wait! Come back. Rs {p}, last price.`,ne:`पख, पख! फर्क। रु {p}, अन्तिम मोल।`},bg_callback_same:{en:`Where are you going? Nobody has better than mine. Still Rs {p}.`,ne:`कहाँ गएको? मेरो भन्दा राम्रो कसैको छैन। रु {p} नै।`},bg_final:{en:`That’s my final price.`,ne:`यो मेरो अन्तिम मोल हो।`},bg_deal:{en:`Deal! Rs {p}. Happy Dashain to your family!`,ne:`हुन्छ! रु {p}। परिवारलाई दशैंको शुभकामना!`},bg_festival_discount:{en:`(It was all you had left — he smiled and called it a festival discount.)`,ne:`(गोजीमा त्यति मात्र थियो — उहाँले मुस्कुराउँदै चाडको छुट भन्नुभयो।)`},m4_title:{en:`Lunch`,ne:`खाना`},m4_lunch_1:{en:`Sit, sit! Dal, bhat, tarkari, achar — and the vegetables you bought, already cooked.`,ne:`बस बस! दाल, भात, तरकारी, अचार — तिमीले किनेको तरकारी पनि पाकिसक्यो।`},m4_lunch_2:{en:`When I was young, we walked to Asan and carried everything on our backs. Now there are microbuses!`,ne:`म सानो छँदा असनसम्म हिँडेर, सबै सामान पिठ्यूँमा बोकेर ल्याउथ्यौं। अहिले त माइक्रोबस!`},m4_lunch_3:{en:`And this afternoon: tika from Hajurba and Hajurama. Wear your new clothes.`,ne:`अनि आज दिउँसो: हजुरबा र हजुरआमाबाट टीका। नयाँ लुगा लगाउनु।`},m4_lunch_4:{en:`More rice?`,ne:`अझै भात थपौं?`},m4_c1:{en:`Yes please, Aama!`,ne:`हजुर आमा, थप्नुस्!`},m4_c2:{en:`I’m full… but maybe a little dal.`,ne:`पेट भरियो… अलिकति दाल चाहिँ।`},m4_lunch_5a:{en:`That’s my boy. Eat well — the kites are waiting.`,ne:`शाबास छोरा। राम्ररी खाऊ — चंगाले कुरिरहेको छ।`},m4_lunch_5b:{en:`“Full”, he says, on Dashain! Here, a little dal and some achar.`,ne:`दशैंमा पेट भरियो रे! ल, अलिकति दाल र अचार।`},m4_momo_1:{en:`Bhai! Help me fold momos for tonight. Watch: pinch the edge, pleat by pleat.`,ne:`भाइ! आज रातिका लागि मम बनाउन सघाऊ। हेर: किनारा चिम्ट, एक एक पट्यार।`},m4_momo_2:{en:`How hard can it be?`,ne:`कति नै गाह्रो होला र?`},m4_momo_good:{en:`Wah! Better than mine. Don’t tell Aama I said that.`,ne:`वाह! मेरोभन्दा राम्रो। आमालाई नभन है।`},m4_momo_ok:{en:`They look… creative. They’ll taste great anyway!`,ne:`अलि… फरक देखिन्छन्। जे होस्, मीठो त हुन्छ!`},m4_to_kites:{en:`Come to the roof when you’re done. The wind is perfect for kites!`,ne:`सकिएपछि छतमा आऊ। चंगाका लागि हावा एकदम राम्रो छ!`},mg_momo_title:{en:`Momo folding`,ne:`मम बनाउने`},mg_momo_intro:{en:`A ring closes in on each pleat point around the wrapper. Pinch when the ring touches the point. Make six momos.`,ne:`हरेक पट्यार बिन्दुतिर एउटा घेरा साँघुरिन्छ। घेराले बिन्दु छुँदा चिम्ट्नुस्। छवटा मम बनाउनुस्।`},mg_momo_help:{en:`Click or press Space to pinch`,ne:`चिम्ट्न क्लिक वा Space थिच्नुस्`},mg_momo_help_touch:{en:`Tap to pinch`,ne:`चिम्ट्न छुनुस्`},momo_count:{en:`Momos`,ne:`मम`},momo_great:{en:`Beautiful momo!`,ne:`कस्तो राम्रो मम!`},momo_ok:{en:`Nice one`,ne:`राम्रो`},momo_funny:{en:`A very… unique momo`,ne:`एकदमै… अनौठो मम`},prompt_ping:{en:`Ride the ping swing`,ne:`पिङ खेल्नुस्`},prompt_tika:{en:`Go inside for Dashain tika`,ne:`दशैंको टीका थाप्न भित्र जानुस्`},prompt_diyo:{en:`Light the diyos`,ne:`दियो बाल्नुस्`},prompt_feed:{en:`Offer food`,ne:`खाना दिनुस्`},prompt_home_in:{en:`Go inside`,ne:`भित्र जानुस्`},prompt_deusi:{en:`Sing Deusi-Bhailo here`,ne:`यहाँ देउसी-भैलो खेल्नुस्`},name_neighbour:{en:`Neighbour Aunty`,ne:`छिमेकी आन्टी`},obj_free:{en:`The day is done. Wander the glowing streets as long as you like.`,ne:`दिन सकियो। झिलिमिली गल्लीमा मन लागुन्जेल घुम्नुस्।`},mo_changa_chet:{en:`Changa chet! Three kites cut`,ne:`चंगा चेट! तीन चंगा काटियो`},mo_ping_high:{en:`Touched the sky on the ping`,ne:`पिङमा आकाश छोएको`},mo_dashain_tika:{en:`Tika and blessings from the elders`,ne:`ठूलाबडाबाट टीका र आशीर्वाद`},mo_diyos:{en:`Every diyo burning`,ne:`सबै दियो बलेको`},mo_rangoli:{en:`A rangoli just like Didi’s`,ne:`दिदीको जस्तै रंगोली`},mo_tihar_animals:{en:`Crow, dog and cow honoured`,ne:`काग, कुकुर र गाईको पूजा`},mo_bhai_tika:{en:`Seven-colour Bhai Tika`,ne:`सप्तरंगी भाइटीका`},mo_deusi:{en:`Deusi-Bhailo with the lane kids`,ne:`गल्लीका साथीसँग देउसी-भैलो`},mo_loadshedding:{en:`Stories by candlelight`,ne:`मैनबत्तीको उज्यालोमा कथा`},m5_title:{en:`Dashain afternoon`,ne:`दशैंको दिउँसो`},m5_obj_kites:{en:`Go up to the rooftop. Didi is waiting with the kite.`,ne:`छतमा जानुस्। दिदी चंगा लिएर कुर्दै हुनुहुन्छ।`},m5_kite_1:{en:`Look at the sky — every roof in Kathmandu is flying today. Let’s cut a few!`,ne:`आकाश हेर त — आज काठमाडौंका सबै छतबाट चंगा उडेको छ। केही काटौं!`},m5_kite_2:{en:`Hold the lattai tight. Here we go!`,ne:`लट्टाई कसेर समात। ल जाऔं!`},m5_kite_win:{en:`Changa chet! Changa chet! The whole lane heard you shout!`,ne:`चंगा चेट! चंगा चेट! सारा गल्लीले सुन्यो!`},m5_kite_ok:{en:`Not bad for a start. The kids next door have been practising all week!`,ne:`सुरुमा ठिकै छ। छिमेकका केटाहरू हप्तैभरि अभ्यास गरिरहेका थिए!`},m5_to_ping:{en:`Now the ping! They’ve tied a garland high up on the bamboo swing in the square.`,ne:`अब पिङ! चोकको बाँसको पिङमा माथि माला बाँधेका छन्।`},m5_obj_ping:{en:`Swing on the bamboo ping in the square.`,ne:`चोकको बाँसको पिङ खेल्नुस्।`},m5_ping_1:{en:`Everyone says you aren’t a real Nepali until your feet touch the sky on a ping.`,ne:`पिङमा खुट्टाले आकाश नछोएसम्म असली दशैं हुँदैन रे।`},m5_ping_win:{en:`I touched the garland! My stomach is still up there somewhere.`,ne:`माला छोएँ! पेट चाहिँ अझै माथि नै छ जस्तो।`},m5_ping_ok:{en:`Almost! Next year I’ll touch it for sure.`,ne:`झन्डै! अर्को वर्ष पक्का छुन्छु।`},mg_kite_title:{en:`Kite fight`,ne:`चंगा चेट`},mg_kite_intro:{en:`Steer your yellow kite. When your string crosses a rival’s string, PULL to saw through it. Don’t stay crossed without pulling or your string gets cut instead! Cut three kites.`,ne:`पहेंलो चंगा चलाउनुस्। तपाईंको धागो अरूको धागोसँग जुधेपछि तान्नुस् र काट्नुस्। नतानी जुधिरहे आफ्नै धागो काटिन्छ! तीनवटा चंगा काट्नुस्।`},mg_kite_help:{en:`A / D steer · W or Space pull`,ne:`A / D: दायाँबायाँ · W वा Space: तान्नुस्`},mg_kite_help_touch:{en:`◀ ▶ steer · hold PULL`,ne:`◀ ▶ दायाँबायाँ · तान्नुस् थिचिराख्नुस्`},kt_left:{en:`◀`,ne:`◀`},kt_right:{en:`▶`,ne:`▶`},kt_pull:{en:`PULL`,ne:`तान`},kt_cut:{en:`Changa chet! ✂`,ne:`चंगा चेट! ✂`},kt_lost:{en:`Your string got cut! Here’s a new kite.`,ne:`तपाईंको धागो काटियो! नयाँ चंगा।`},mg_ping_title:{en:`Ping swing`,ne:`पिङ`},mg_ping_intro:{en:`Pump when the swing rushes through the bottom of its arc to go higher. Touch the marigold garland at the top!`,ne:`पिङ तल बीचबाट हुइँकिँदा बल लगाउनुस्, अनि अझ माथि जानुहुन्छ। माथिको सयपत्री माला छुनुस्!`},mg_ping_help:{en:`Space / E to pump at the bottom`,ne:`तल पुग्दा Space / E थिच्नुस्`},mg_ping_help_touch:{en:`Tap PUMP at the bottom`,ne:`तल पुग्दा बल थिच्नुस्`},pg_pump:{en:`PUMP`,ne:`बल`},pg_bad:{en:`Too early!`,ne:`चाँडो भयो!`},m5_obj_tika:{en:`Go home: Hajurba and Hajurama are ready to give tika.`,ne:`घर जानुस्: हजुरबा र हजुरआमा टीका लगाउन तयार हुनुहुन्छ।`},m5_tika_1:{en:`Come, sit. Let me put the tika and jamara on you.`,ne:`आऊ, बस। टीका र जमरा लगाइदिन्छु।`},m5_tika_2:{en:`“Aayushman bhava” — may you live long, study well, and always be kind.`,ne:`“आयुष्मान भव” — लामो आयु होस्, राम्रो पढ, सधैं दयालु बन।`},m5_tika_3:{en:`And may you be healthy and happy, and come home every Dashain, wherever life takes you.`,ne:`स्वस्थ र खुसी रहनु, जहाँ पुगे पनि हरेक दशैंमा घर आउनु।`},m5_tika_4:{en:`Here is your dakshina. What will you do with it?`,ne:`यो लेऊ दक्षिणा। के गर्छौ यसले?`},m5_tika_c1:{en:`Save it for books, Hajurama.`,ne:`किताबका लागि बचाउँछु, हजुरआमा।`},m5_tika_c2:{en:`Buy everyone sel roti tonight!`,ne:`आज राति सबैलाई सेलरोटी किन्छु!`},m5_tika_5a:{en:`Wise boy! Your Hajurama taught you well.`,ne:`बुद्धिमान केटा! हजुरआमाले राम्रो सिकाउनुभएछ।`},m5_tika_5b:{en:`Ha! Generous, like your grandfather. Keep a little for yourself.`,ne:`हा! हजुरबा जस्तै उदार। अलिकति आफ्नो लागि पनि राख।`},m5_tika_6:{en:`Happy Dashain, son. Now — Tihar starts at dusk, and the diyos won’t light themselves!`,ne:`दशैंको शुभकामना छोरा। अब साँझमा तिहार सुरु हुन्छ, दियो आफैं बल्दैन!`},m6_title:{en:`Tihar evening`,ne:`तिहारको साँझ`},m6_obj_diyos:{en:`Light the diyos on the doorstep with Aama.`,ne:`आमासँग ढोकाको दियो बाल्नुस्।`},m6_diyo_1:{en:`Light every diyo so Laxmi finds her way to our door. Careful, the evening wind is tricky.`,ne:`लक्ष्मी हाम्रो घर आउन बाटो देखून् भनेर सबै दियो बाल। सावधान, साँझको हावा चल्छ।`},m6_diyo_win:{en:`Every single one! Our door is the brightest in the lane.`,ne:`सबै बल्यो! हाम्रो ढोका गल्लीमै सबैभन्दा उज्यालो।`},m6_diyo_ok:{en:`Beautiful. The wind can have a few, Laxmi will still find us.`,ne:`राम्रो। हावाले केही निभायो, तर लक्ष्मीले बाटो पाउनुहुन्छ।`},mg_diyo_title:{en:`Diyos and the wind`,ne:`दियो र हावा`},mg_diyo_intro:{en:`Click each diyo to light it. When the wind warning appears, hold SHIELD (Space) to cup your hands around the flames. Get them all burning at once!`,ne:`हरेक दियोमा क्लिक गरी बाल्नुस्। हावाको चेतावनी आउँदा ओत (Space) थिचिराख्नुस्। सबै एकैपटक बाल्नुस्!`},mg_diyo_help:{en:`Click diyos · hold Space to shield`,ne:`दियोमा क्लिक · ओत लगाउन Space थिचिराख्नुस्`},mg_diyo_help_touch:{en:`Tap diyos · hold SHIELD`,ne:`दियो छुनुस् · ओत थिचिराख्नुस्`},dy_shield:{en:`🤲 SHIELD`,ne:`🤲 ओत`},dy_wind_coming:{en:`Wind is coming!`,ne:`हावा आउँदैछ!`},dy_saved:{en:`Saved them!`,ne:`जोगियो!`},dy_blown:{en:`Whoosh!`,ne:`स्वाट्ट!`},m6_rangoli_1:{en:`Now the rangoli. Copy my design — the colour spreads round to every matching petal.`,ne:`अब रंगोली। मेरो डिजाइन हेरेर बनाऊ — रंग सबै मिल्दो पत्तीमा फैलिन्छ।`},m6_rangoli_win:{en:`Exactly like mine! Okay, maybe better.`,ne:`ठ्याक्कै मेरो जस्तै! हुन सक्छ अझ राम्रो।`},m6_rangoli_ok:{en:`Your own design! Laxmi likes creativity too.`,ne:`आफ्नै डिजाइन! लक्ष्मीलाई सिर्जना पनि मन पर्छ।`},mg_rangoli_title:{en:`Rangoli`,ne:`रंगोली`},mg_rangoli_intro:{en:`Pick a coloured powder, then tap a ring of petals to fill it. Copy Didi’s design shown on the left.`,ne:`रंगको धुलो छान्नुस्, अनि पत्तीको घेरामा छुनुस्। बायाँको दिदीको डिजाइन हेरेर बनाउनुस्।`},mg_rangoli_help:{en:`Pick a colour (1–6), click petals`,ne:`रंग छान्नुस् (१–६), पत्तीमा क्लिक`},mg_rangoli_help_touch:{en:`Pick a colour, tap petals`,ne:`रंग छान्नुस्, पत्ती छुनुस्`},rg_match:{en:`Matching`,ne:`मिलेको`},rg_design:{en:`Didi’s design`,ne:`दिदीको डिजाइन`},m6_feed_intro:{en:`Before Bhai Tika, honour our friends: the crow, the dog and the cow. Take this food and these garlands.`,ne:`भाइटीकाअघि हाम्रा साथी काग, कुकुर र गाईको पूजा गर। यो खाना र माला लैजाऊ।`},m6_obj_crow:{en:`Kag Tihar: put food out for the crows by the house.`,ne:`काग तिहार: घर छेउमा कागलाई खाना राख्नुस्।`},m6_crow_1:{en:`A crow swoops down for the rice. Crows are the messengers — they get the first offering of Tihar.`,ne:`एउटा काग भात खान झर्यो। काग सन्देशवाहक हुन् — तिहारको पहिलो भाग उनैको।`},m6_obj_dog:{en:`Kukur Tihar: give the sleepy street dog a garland, tika and a treat.`,ne:`कुकुर तिहार: निदाएको कुकुरलाई माला, टीका र मीठो खाना दिनुस्।`},m6_dog_1:{en:`The dog opens one eye, sniffs the marigolds, and thumps its tail. Good boy. Happy Kukur Tihar!`,ne:`कुकुरले एउटा आँखा खोल्यो, माला सुँघ्यो र पुच्छर हल्लायो। कुकुर तिहारको शुभकामना!`},m6_obj_cow:{en:`Gai Tihar: offer the cow fresh grass and a garland.`,ne:`गाई तिहार: गाईलाई हरियो घाँस र माला दिनुस्।`},m6_cow_1:{en:`The cow munches the grass, garland and all. In Tihar the cow is Laxmi herself — we thank her for everything she gives.`,ne:`गाईले माला सहित घाँस चपाई। तिहारमा गाई लक्ष्मीको रूप हुन् — सबै कुराका लागि धन्यवाद।`},m6_obj_bhai:{en:`Go home: Didi is ready for Bhai Tika.`,ne:`घर जानुस्: दिदी भाइटीकाका लागि तयार हुनुहुन्छ।`},m6_bhai_1:{en:`Sit, bhai. First the oil circle, then the seven colours, then the garland that never wilts.`,ne:`बस भाइ। पहिला तेलको घेरा, अनि सात रंग, अनि कहिल्यै नओइलाउने माला।`},m6_bhai_2:{en:`Watch the order of the colours, and hand them to me one by one.`,ne:`रंगको क्रम हेर, अनि एक एक गरी मलाई दे।`},mg_bhai_title:{en:`Seven-colour tika`,ne:`सप्तरंगी टीका`},mg_bhai_intro:{en:`Didi lights up the colours in order. Then hand them to her in the same order to make the saptarangi tika.`,ne:`दिदीले क्रमैसँग रंग देखाउनुहुन्छ। अनि त्यही क्रममा रंग दिनुस्।`},mg_bhai_help:{en:`Click the colours (1–7) in Didi’s order`,ne:`दिदीको क्रममा रंगमा क्लिक (१–७)`},mg_bhai_help_touch:{en:`Tap the colours in Didi’s order`,ne:`दिदीको क्रममा रंग छुनुस्`},bt_watch:{en:`Watch Didi…`,ne:`दिदीलाई हेर्नुस्…`},bt_your_turn:{en:`Your turn`,ne:`तपाईंको पालो`},bt_done:{en:`Saptarangi tika!`,ne:`सप्तरंगी टीका!`},tk_rato:{en:`Red`,ne:`रातो`},tk_pahelo:{en:`Yellow`,ne:`पहेंलो`},tk_hariyo:{en:`Green`,ne:`हरियो`},tk_nilo:{en:`Blue`,ne:`निलो`},tk_seto:{en:`White`,ne:`सेतो`},tk_gulabi:{en:`Pink`,ne:`गुलाबी`},tk_suntala:{en:`Orange`,ne:`सुन्तला`},m6_bhai_3:{en:`There! Now Yamaraj himself can’t touch my little brother. Live long, bhai.`,ne:`ल! अब यमराजले पनि मेरो भाइलाई छुन सक्दैनन्। लामो आयु होस् भाइ।`},m6_bhai_4:{en:`So… where’s my gift?`,ne:`अनि… मेरो उपहार खोई?`},m6_bhai_c1:{en:`Here, Didi — Rs 500 from my dakshina.`,ne:`ल दिदी — दक्षिणाबाट ५०० रुपैयाँ।`},m6_bhai_c2:{en:`I bought you bangles in Asan!`,ne:`असनबाट तपाईंलाई चुरा किनेको छु!`},m6_bhai_5a:{en:`Aww, generous bhai! I’ll keep it for something special.`,ne:`आहा, उदार भाइ! केही विशेष कुराका लागि राख्छु।`},m6_bhai_5b:{en:`Green ones, my favourite! You remembered.`,ne:`हरियो, मलाई मन पर्ने! सम्झिएछौ।`},m6_obj_deusi:{en:`The lane kids are going door to door for Deusi-Bhailo. Join them at the neighbour’s door.`,ne:`गल्लीका केटाकेटी देउसी-भैलो खेल्दैछन्। छिमेकीको ढोकामा उनीहरूसँग जानुस्।`},m6_obj_deusi2:{en:`One more door! Sing at the next house.`,ne:`अर्को एउटा ढोका! अर्को घरमा गाउनुस्।`},m6_deusi_1:{en:`Oho, Deusi players! Let’s hear it — the best song gets the biggest sel roti!`,ne:`ओहो, देउसी आए! सुनाऊ त — राम्रो गीतलाई सबैभन्दा ठूलो सेलरोटी!`},m6_deusi_b1:{en:`I heard you from three houses away! Come on then, play!`,ne:`तीन घर परबाटै सुनें! ल बजाऊ!`},m6_deusi_good:{en:`Wah! What rhythm! Here — sel roti, fruits and Rs {n}. May Laxmi bless you all!`,ne:`वाह! कस्तो ताल! ल — सेलरोटी, फलफूल र रु {n}। लक्ष्मीले आशीर्वाद दिऊन्!`},m6_deusi_ok:{en:`Very lively! Here’s sel roti and Rs {n} for the group.`,ne:`एकदम रमाइलो! ल समूहका लागि सेलरोटी र रु {n}।`},mg_deusi_title:{en:`Deusi-Bhailo`,ne:`देउसी-भैलो`},mg_deusi_intro:{en:`Play the madal with the group. Hit DHIN (low) and TA (high) as the drums reach the circles.`,ne:`समूहसँग मादल बजाउनुस्। ढोल घेरामा पुग्दा धिन (मोटो) र ता (मसिनो) थिच्नुस्।`},mg_deusi_help:{en:`F = DHIN · J = TA`,ne:`F = धिन · J = ता`},mg_deusi_help_touch:{en:`Left side = DHIN · right side = TA`,ne:`बायाँ = धिन · दायाँ = ता`},ds_dhin:{en:`DHIN`,ne:`धिन`},ds_ta:{en:`TA`,ne:`ता`},ds_lyric_0:{en:`“Bhailo re…” “Bhailo!”`,ne:`“भैलो रे…” “भैलो!”`},ds_lyric_1:{en:`“We came to sing at your door…” “Deusi re!”`,ne:`“तिम्रो ढोकामा गाउन आयौं…” “देउसी रे!”`},ds_lyric_2:{en:`“May your house be full of light…” “Deusi re!”`,ne:`“तिम्रो घर उज्यालो होस्…” “देउसी रे!”`},ds_lyric_3:{en:`“Give us sel roti, we’ll bless you…” “Deusi re!”`,ne:`“सेलरोटी देऊ, आशीर्वाद दिन्छौं…” “देउसी रे!”`},m7_title:{en:`Night`,ne:`राति`},m7_obj_home:{en:`Head home. The family is gathering for cards.`,ne:`घर जानुस्। परिवार तास खेल्न जम्मा हुँदैछ।`},m7_cards_1:{en:`Festival night means cards! Sit, sit. Didi, deal — and no cheating this year.`,ne:`चाडको रात भनेको तास! बस बस। दिदी, बाँड — यसपालि चिटिङ नगर्नू।`},m7_cards_win:{en:`He beat us! Who taught him? …Hajurba, was it you?`,ne:`उसले हामीलाई हरायो! कसले सिकायो? …हजुरबा, तपाईं?`},m7_cards_ok:{en:`Good game! Your Buwa has had forty years of practice, don’t worry.`,ne:`राम्रो खेल! तिम्रो बुवाको चालीस वर्षको अभ्यास छ, चिन्ता नगर।`},mg_cards_title:{en:`Cards with the family`,ne:`परिवारसँग तास`},mg_cards_intro:{en:`Buwa and Didi each put down a card. Answer with one of yours: the highest card takes the trick. Five tricks.`,ne:`बुवा र दिदीले एक-एक तास फाल्नुहुन्छ। तपाईं आफ्नो एउटा फाल्नुस्: ठूलो तासले जित्छ। पाँच पटक।`},mg_cards_help:{en:`Click a card (or press 1–5)`,ne:`तासमा क्लिक (वा १–५)`},mg_cards_help_touch:{en:`Tap a card`,ne:`तास छुनुस्`},cd_your_turn:{en:`Your turn — pick a card`,ne:`तपाईंको पालो — तास छान्नुस्`},cd_win:{en:`You take the trick!`,ne:`तपाईंले जित्नुभयो!`},cd_buwa_wins:{en:`Buwa takes it.`,ne:`बुवाले जित्नुभयो।`},cd_didi_wins:{en:`Didi takes it.`,ne:`दिदीले जित्नुभयो।`},cd_tricks:{en:`Tricks`,ne:`जित`},m7_cut_1:{en:`Batti gayo! The power’s gone!`,ne:`बत्ती गयो!`},m7_cut_2:{en:`Of course, right in the middle of the game. Light the candles, babu.`,ne:`खेलकै बीचमा, पक्का। मैनबत्ती बाल बाबु।`},cn_help:{en:`Click the candles to light them`,ne:`मैनबत्तीमा क्लिक गरी बाल्नुस्`},cn_help_touch:{en:`Tap the candles to light them`,ne:`मैनबत्ती छोएर बाल्नुस्`},m7_cut_3:{en:`When I was your age, there was no electricity in this whole lane. Every night was like this.`,ne:`म तिमी जत्रो हुँदा यो गल्लीमै बिजुली थिएन। हरेक रात यस्तै हुन्थ्यो।`},m7_cut_4:{en:`We told stories by the oil lamp — about the yeti in the mountains, and the clever farmer who tricked the king…`,ne:`हामी टुकीको उज्यालोमा कथा भन्थ्यौं — हिमालको यतीको, राजालाई झुक्याउने चलाख किसानको…`},m7_cut_5:{en:`Tell us the one about the farmer, Hajurba!`,ne:`किसानको कथा सुनाउनुस् न हजुरबा!`},m7_cut_6:{en:`Batti aayo! Just when the story got good.`,ne:`बत्ती आयो! कथा रमाइलो हुँदै थियो।`},m7_sleep:{en:`What a day. Chiya, Asan, kites, tika, diyos, Deusi… I could do it all again tomorrow.`,ne:`कस्तो दिन। चिया, असन, चंगा, टीका, दियो, देउसी… भोलि फेरि यस्तै होस्।`},sum_title:{en:`Ek din, complete`,ne:`एक दिन, पूरा`},sum_mood_1:{en:`A busy festival day. Tomorrow you’ll be even better at it.`,ne:`व्यस्त चाडको दिन। भोलि अझ राम्रो हुन्छ।`},sum_mood_2:{en:`A happy festival day with the people you love.`,ne:`मायालु मान्छेसँग खुसीको चाड।`},sum_mood_3:{en:`A wonderful day. The whole family is still smiling.`,ne:`अद्भुत दिन। सबै परिवार अझै मुस्कुराइरहेको छ।`},sum_mood_4:{en:`The best festival day ever. Kathmandu will remember this one.`,ne:`अहिलेसम्मकै उत्कृष्ट चाड। काठमाडौंले सम्झिरहनेछ।`},sum_khusi:{en:`Khusi`,ne:`खुसी`},sum_spent:{en:`Spent in Asan`,ne:`असनमा खर्च`},sum_left:{en:`Rupees left`,ne:`बाँकी रुपैयाँ`},sum_selroti:{en:`Sel roti collected`,ne:`जम्मा सेलरोटी`},sum_moments:{en:`Moments collected`,ne:`जम्मा पल`},sum_games:{en:`How it went`,ne:`कस्तो भयो`},sum_thanks:{en:`Thank you for spending a day in Kathmandu. Shubha Dashain and Shubha Deepawali!`,ne:`काठमाडौंमा एक दिन बिताउनुभएकोमा धन्यवाद। शुभ दशैं तथा शुभ दीपावली!`},sum_again:{en:`Play the day again`,ne:`फेरि खेल्नुस्`},sum_roam:{en:`Keep wandering tonight`,ne:`राति घुमिरहनुस्`},sg_kitchen:{en:`Kitchen helper`,ne:`भान्साको सहयोगी`},sg_microbus:{en:`Microbus balance`,ne:`माइक्रोबसको सन्तुलन`},sg_bargain_veg:{en:`Bargaining: vegetables`,ne:`मोलमोलाइ: तरकारी`},sg_bargain_tika:{en:`Bargaining: tika supplies`,ne:`मोलमोलाइ: टीकाको सामान`},sg_bargain_clothes:{en:`Bargaining: clothes`,ne:`मोलमोलाइ: लुगा`},sg_momo:{en:`Momo folding`,ne:`मम बनाउने`},sg_kites:{en:`Kite fight`,ne:`चंगा चेट`},sg_ping:{en:`Ping swing`,ne:`पिङ`},sg_diyos:{en:`Diyos`,ne:`दियो`},sg_rangoli:{en:`Rangoli`,ne:`रंगोली`},sg_bhaitika:{en:`Bhai Tika`,ne:`भाइटीका`},sg_deusi0:{en:`Deusi-Bhailo, first door`,ne:`देउसी-भैलो, पहिलो ढोका`},sg_deusi1:{en:`Deusi-Bhailo, second door`,ne:`देउसी-भैलो, दोस्रो ढोका`},sg_cards:{en:`Cards`,ne:`तास`},run_btn:{en:`RUN`,ne:`दौड`},settings:{en:`Settings`,ne:`सेटिङ`},set_quality:{en:`Graphics`,ne:`ग्राफिक्स`},q_low:{en:`Low`,ne:`कम`},q_medium:{en:`Medium`,ne:`मध्यम`},q_high:{en:`High`,ne:`उच्च`},set_quality_note:{en:`Low is fastest on older laptops and phones. High adds ambient occlusion and sharper shadows. The number of people in the streets changes after a restart.`,ne:`पुरानो ल्यापटप र फोनमा “कम” छिटो चल्छ। “उच्च” मा राम्रो छाया। सडकका मान्छेको संख्या पुनः सुरु गरेपछि बदलिन्छ।`},set_volume:{en:`Volume`,ne:`आवाज`},set_sound:{en:`Sound`,ne:`आवाज`},on:{en:`On`,ne:`खुला`},off:{en:`Off`,ne:`बन्द`},set_lang:{en:`Language`,ne:`भाषा`},set_sens:{en:`Camera speed`,ne:`क्यामेराको गति`},back:{en:`Back`,ne:`फर्कनुस्`},paused:{en:`Paused`,ne:`रोकिएको`},resume:{en:`Resume`,ne:`जारी राख्नुस्`},restart_day:{en:`Restart the day`,ne:`दिन फेरि सुरु गर्नुस्`},restart_confirm:{en:`Click again to really restart`,ne:`साँच्चै सुरु गर्न फेरि थिच्नुस्`},title_tag:{en:`A cozy festival day in the old city — Dashain and Tihar`,ne:`पुरानो सहरमा दशैं र तिहारको रमाइलो दिन`},start_day:{en:`Start the day`,ne:`दिन सुरु गर्नुस्`},continue_day:{en:`Continue`,ne:`जारी राख्नुस्`},new_day:{en:`Start a new day`,ne:`नयाँ दिन सुरु गर्नुस्`},title_foot:{en:`Everything you see and hear is made in code. Best with headphones.`,ne:`यहाँ देखिने र सुनिने सबै कोडबाट बनेको हो। हेडफोनमा अझ रमाइलो।`}},l3=`en`,u3=new Set;function d3(e){l3=e===`ne`?`ne`:`en`,document.documentElement.lang=l3,document.body.classList.toggle(`lang-ne`,l3===`ne`),u3.forEach(e=>e(l3))}var f3=()=>l3,p3=e=>u3.add(e);function J(e,t){let n=c3[e],r=n?n[l3]??n.en:e;if(t)for(let e in t)r=r.split(`{${e}}`).join(t[e]);return r}var m3=`०१२३४५६७८९`;function h3(e){let t=String(e);return l3===`ne`?t.replace(/[0-9]/g,e=>m3[e]):t}function g3(e=1){let t=e>>>0,n=()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296};return n.range=(e,t)=>e+(t-e)*n(),n.int=(e,t)=>Math.floor(e+(t-e+1)*n()),n.pick=e=>e[Math.floor(n()*e.length)],n.chance=e=>n()<e,n}function _3(e,t,n=0){let r=e*374761393+t*668265263+n*0x7fffffff|0;return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296}function v3(e){return e*e*(3-2*e)}function y3(e,t,n=0){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=_3(r,i,n),c=_3(r+1,i,n),l=_3(r,i+1,n),u=_3(r+1,i+1,n),d=v3(a),f=v3(o);return s+(c-s)*d+(l-s)*f+(s-c-l+u)*d*f}function b3(e,t,n=4,r=0){let i=0,a=.5,o=1,s=0;for(let c=0;c<n;c++)i+=a*y3(e*o,t*o,r+c*17),s+=a,a*=.5,o*=2;return i/s}function x3(e,t,n,r=0){let i=Math.floor(e),a=Math.floor(t),o=e-i,s=t-a,c=e=>(e%n+n)%n,l=_3(c(i),c(a),r),u=_3(c(i+1),c(a),r),d=_3(c(i),c(a+1),r),f=_3(c(i+1),c(a+1),r),p=v3(o),m=v3(s);return l+(u-l)*p+(d-l)*m+(l-u-d+f)*p*m}function S3(e,t,n,r=4,i=0){let a=0,o=.5,s=1,c=0;for(let l=0;l<r;l++)a+=o*x3(e*s,t*s,n*s,i+l*31),c+=o,o*=.5,s*=2;return a/c}var C3=[`brick`,`brickOld`,`plaster`,`woodCarved`,`woodPlank`,`stonePave`,`brickPave`,`stoneBlock`,`tin`,`tiles`,`shutter`,`asphalt`,`concrete`,`ground`,`whitewash`,`gold`,`signs`,`flagPrint`,`cloth`,`domeArcs`,`grass`],Y=Object.fromEntries(C3.map((e,t)=>[e,t])),w3={brick:[.88,0,1.6],brickOld:[.92,0,1.8],plaster:[.9,0,.8],woodCarved:[.7,0,2.6],woodPlank:[.78,0,1.2],stonePave:[.82,0,1.4],brickPave:[.86,0,1.4],stoneBlock:[.8,0,1.4],tin:[.55,.45,1.4],tiles:[.8,0,1.6],shutter:[.6,.35,1],asphalt:[.92,0,.6],concrete:[.9,0,.7],ground:[.95,0,1],whitewash:[.85,0,.5],gold:[.42,.85,.8],signs:[.65,0,.2],flagPrint:[.9,0,.1],cloth:[.95,0,.3],domeArcs:[.85,0,.4],grass:[.95,0,1]},T3=256;function E3(e,t=8,n=5){let r=new Float32Array(T3*T3);for(let i=0;i<T3;i++)for(let a=0;a<T3;a++)r[i*T3+a]=S3(a/T3*t,i/T3*t,t,n,e);let i=1,a=0;for(let e of r)e<i&&(i=e),e>a&&(a=e);for(let e=0;e<r.length;e++)r[e]=(r[e]-i)/(a-i);return r}var e6,t6,n6;function X(e,t,n,r=1){let i=t*T3*r,a=n*T3*r,o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=o&255,d=s&255,f=o+1&255,p=s+1&255,m=e[d*T3+u],h=e[d*T3+f],g=e[p*T3+u],_=e[p*T3+f];return m+(h-m)*c+(g-m)*l+(m-h-g+_)*c*l}var r6=e=>e<0?0:e>255?255:e,i6=e=>e<0?0:e>1?1:e,Z=(e,t,n)=>e+(t-e)*n,a6=class{constructor(e){this.S=e,this.rgb=new Float32Array(e*e*3),this.h=new Float32Array(e*e)}set(e,t,n,r,i,a){let o=t*this.S+e;this.rgb[o*3]=n,this.rgb[o*3+1]=r,this.rgb[o*3+2]=i,this.h[o]=a}relief(e=.6,t=.4){let n=this.S,r=this.h,i=new Float32Array(n*n);for(let a=0;a<n;a++)for(let o=0;o<n;o++){let s=a*n+o,c=r[a*n+(o-2+n)%n],l=r[(a-2+n)%n*n+o];i[s]=1+(r[s]-c+(r[s]-l))*e-(1-r[s])*t}for(let e=0;e<n*n;e++){let t=i[e];this.rgb[e*3]*=t,this.rgb[e*3+1]*=t,this.rgb[e*3+2]*=t}}toBytes(e,t){let n=this.S;for(let r=0;r<n*n;r++)e[t+r*4]=r6(this.rgb[r*3]),e[t+r*4+1]=r6(this.rgb[r*3+1]),e[t+r*4+2]=r6(this.rgb[r*3+2]),e[t+r*4+3]=r6(this.h[r]*255)}overlayCanvas(e,t=0){let n=this.S,r=e.getContext(`2d`,{willReadFrequently:!0}).getImageData(0,0,n,n).data;for(let e=0;e<n*n;e++){let n=r[e*4+3]/255;n<=0||(this.rgb[e*3]=Z(this.rgb[e*3],r[e*4],n),this.rgb[e*3+1]=Z(this.rgb[e*3+1],r[e*4+1],n),this.rgb[e*3+2]=Z(this.rgb[e*3+2],r[e*4+2],n),t&&(this.h[e]=Z(this.h[e],this.h[e]+t,n)))}}};function o6(e){let t=document.createElement(`canvas`);return t.width=t.height=e,t}function s6(e,t){let n=new a6(e),r=e/16,i=e/4,a=Math.max(1.5,e/200);for(let o=0;o<e;o++){let s=Math.floor(o/r),c=s%2*i*.5,l=o-s*r;for(let u=0;u<e;u++){let d=u/e,f=o/e,p=(u+c)%e,m=Math.floor(p/i),h=p-m*i,g=_3(m,s,t?7:3),_=_3(m,s,11),v=_3(m,s,19),y=X(e6,d,f,4)*.6+X(t6,d,f,8)*.4,b=X(n6,d,f,6),x=Math.min(h,i-h,l,r-l),S=x<a+b*1.6,C,w,T,E;if(S){let e=.8+.35*y;C=168*e,w=150*e,T=132*e,E=.25+.1*y,t&&(C*=.8,w*=.78,T*=.75)}else{let e=Z(168,142,g),t=Z(78,60,g),n=Z(52,42,g);_>.95?(e*=.72,t*=.7,n*=.72):_<.12&&(e*=1.12,t*=1.18,n*=1.1);let r=.88+.2*y+(v-.5)*.1;C=e*r,w=t*r,T=n*r;let i=i6((x-a)/3);E=.62+.3*i+.12*y,C*=.9+.1*i,w*=.9+.1*i,T*=.9+.1*i}if(t){let e=i6((X(t6,+d,f*.125+d*0,1)*.5+X(e6,d,f,2)*.5-.45)*2.2);C*=1-e*.45,w*=1-e*.42,T*=1-e*.38;let t=i6((X(n6,d,f,2)-.72)*4);C=Z(C,205,t*.6),w=Z(w,195,t*.6),T=Z(T,180,t*.6);let n=i6((X(e6,d+.3,f,3)-.7)*4);C=Z(C,70,n*.5),w=Z(w,80,n*.5),T=Z(T,45,n*.5)}n.set(u,o,C,w,T,E)}}return n.relief(.9,.25),n}function c6(e,t){let n=new a6(e);for(let t=0;t<e;t++)for(let r=0;r<e;r++){let i=r/e,a=t/e,o=X(e6,i,a,1),s=X(t6,i,a,3),c=X(n6,i,a,12),l=i6((X(t6,i,a*.0625,6)-.55)*3)*(.5+.5*o),u=226,d=218,f=200,p=i6((o-.55)*2)*.7;u=Z(u,200,p),d=Z(d,188,p),f=Z(f,160,p);let m=.92+.12*s+.06*c-l*.22;u*=m,d*=m,f*=m;let h=.55+.15*s+.1*c,g=i6((X(n6,i,a,2)-.88)*12);if(g>0){let e=r*4%64,n=t*4%16,i=e<4||n<3,a=i?150:140,o=i?135:60,s=i?120:42;u=Z(u,a,g),d=Z(d,o,g),f=Z(f,s,g),h=Z(h,.3,g)}n.set(r,t,u,d,f,h)}let r=o6(e),i=r.getContext(`2d`,{willReadFrequently:!0});i.strokeStyle=`rgba(70,60,50,0.55)`,i.lineWidth=Math.max(1,e/400);for(let n=0;n<7;n++){let n=t.range(e*.1,e*.9),r=t.range(e*.1,e*.9),a=t.range(0,Math.PI*2);i.beginPath(),i.moveTo(n,r);for(let o=0;o<20;o++)a+=t.range(-.6,.6),n+=Math.cos(a)*e/60,r+=Math.sin(a)*e/60,n=Math.min(e-4,Math.max(4,n)),r=Math.min(e-4,Math.max(4,r)),i.lineTo(n,r);i.stroke()}return n.overlayCanvas(r,-.2),n.relief(.5,.15),n}function l6(e,t,n){let r=X(e6,+e,t*.125,8);return n*(.78+.18*(Math.sin((e*40+r*6)*Math.PI)*.5+.5)+.1*X(n6,e,t,16))}function u6(e){let t=new a6(e),n=e/4;for(let r=0;r<e;r++)for(let i=0;i<e;i++){let a=i/e,o=r/e,s=Math.floor(i/n),c=Math.floor(r/n),l=(i-s*n)/n-.5,u=(r-c*n)/n-.5,d=Math.hypot(l,u),f=Math.atan2(u,l),p,m=Math.max(Math.abs(l),Math.abs(u));if(m>.44)p=.95;else if(m>.4)p=.2;else if((s+c)%2==0){let e=.13+.2*(.5+.5*Math.cos(f*8));p=d<.07?.95:d<.09?.35:d<e?.55+.4*(1-d/e):d<.36?.25+.1*Math.cos(f*16):.3}else{let e=Math.abs(l)+Math.abs(u);p=Math.min(Math.abs(l-u),Math.abs(l+u))<.05?.9:e<.12?.85:e>.32&&e<.36?.8:.15}let h=l6(a,o,1),g=(.55+.6*p)*h;t.set(i,r,70*g,42*g,26*g,p)}return t.relief(2.2,.35),t}function d6(e,t){let n=new a6(e),r=e/6;for(let t=0;t<e;t++){let i=Math.floor(t/r),a=t-i*r,o=.85+_3(i,1,5)*.3;for(let s=0;s<e;s++){let c=s/e,l=t/e,u=a<2||a>r-2,d=l6(c+_3(i,2,9),l,o),f=u?.1:.7+.2*X(e6,c,l,8);n.set(s,t,u?35:118*d,u?24:78*d,u?16:48*d,f)}}for(let i=0;i<6;i++)for(let a of[.1,.9]){let o=Math.floor(a*e+t.range(-3,3)),s=Math.floor(i*r+r/2);for(let t=-2;t<=2;t++)for(let r=-2;r<=2;r++)r*r+t*t<=4&&n.set((o+r+e)%e,(s+t+e)%e,50,45,42,.8)}return n.relief(.8,.2),n}function f6(e,t,n,r){let i=[],a=t/n;for(let t=0;t<n;t++)i.push(t*a+e.range(-r,r)*a);return i}function p6(e,t,n){for(let r=0;r<e.length;r++){let i=e[r],a=r+1<e.length?e[r+1]:e[0]+n,o=t;if(o<e[0]&&(o+=n),o>=i&&o<a)return{i:r,d:Math.min(o-i,a-o),w:a-i}}return{i:0,d:0,w:1}}function m6(e,t){let n=new a6(e),r=e/5,i=[];for(let n=0;n<5;n++)i.push(f6(t,e,t.int(2,4),.12));for(let t=0;t<e;t++){let a=Math.floor(t/r),o=t-a*r;for(let s=0;s<e;s++){let c=s/e,l=t/e,u=p6(i[a],s,e),d=Math.min(u.d,o,r-o),f=_3(u.i,a,41),p=X(e6,c,l,2),m=X(n6,c,l,10),h=2.5+X(t6,c,l,6)*3,g,_,v,y;if(d<h)g=96,_=88,v=76,y=.15;else{let e=Z(148,174,f),t=10+_3(u.i,a,3)*18,n=.88+.16*p+.06*m;g=(e+t)*n,_=(e-2+t*.55)*n,v=(e-16)*n,y=.45+.4*i6((d-h)/10)+.1*p;let r=i6((p-.6)*3);g+=r*14,_+=r*12,v+=r*10}n.set(s,t,g,_,v,y)}}return n.relief(.7,.3),n}function h6(e){let t=new a6(e),n=e/8;for(let r=0;r<e;r++)for(let i=0;i<e;i++){let a=i/e,o=r/e,s=Math.floor(i/n),c=Math.floor(r/n),l=i-s*n,u=r-c*n,d=(s+c)%2==0,f=d?u:l,p=d?l:u,m=f<n/2?0:1,h=f-m*n/2,g=Math.min(h,n/2-h,p,n-p),_=_3(s*2+m,c,77),v=X(e6,a,o,6),y=X(t6,a,o,2),b,x,S,C;if(g<1.6+X(n6,a,o,8)*1.5)b=120,x=104,S=88,C=.15;else{let e=(.86+.18*v)*(.86+.24*_);b=150*e,x=96*e,S=74*e;let t=i6((y-.25)*1.5);b=Z(b,158,t*.55),x=Z(x,136,t*.55),S=Z(S,114,t*.55),C=.6+.3*i6(g/4)}t.set(i,r,b,x,S,C)}return t.relief(.8,.25),t}function g6(e,t){let n=new a6(e),r=e/4,i=[];for(let n=0;n<4;n++)i.push(f6(t,e,2,.15).map(t=>t+n%2*e/4));for(let t=0;t<e;t++){let a=Math.floor(t/r),o=t-a*r;for(let s=0;s<e;s++){let c=s/e,l=t/e,u=p6(i[a].map(t=>t%e).sort((e,t)=>e-t),s,e),d=Math.min(u.d,o,r-o),f=_3(u.i,a,13),p=X(e6,c,l,3),m=X(n6,c,l,16),h,g,_,v;if(d<2.5)h=60,g=58,_=52,v=.1;else{let e=(.78+.25*p+.1*m)*(.9+f*.2);h=128*e,g=124*e,_=112*e;let n=i6((X(t6,c,l,4)-.72)*5);h=Z(h,110,n*.6),g=Z(g,118,n*.6),_=Z(_,80,n*.6);let r=Math.sin((s+t*.3)*.9)*.03;v=.55+.35*i6((d-2.5)/6)+r+m*.05}n.set(s,t,h,g,_,v)}}return n.relief(.8,.3),n}function _6(e){let t=new a6(e);for(let n=0;n<e;n++)for(let r=0;r<e;r++){let i=r/e,a=n/e,o=i*24%1,s=Math.sin(o*Math.PI*2),c=.78+.28*Math.cos(o*Math.PI*2-.8),l=150,u=154,d=158,f=i6(i6((X(e6,i,a,2)*.7+X(n6,i,a,8)*.3-.42)*3.2)+i6((X(t6,+i,a*.0625,8)-.5)*3)*.7*(1-o)*.5),p=Z(150,96,X(t6,i,a,6)),m=Z(78,46,X(t6,i,a,6)),h=Z(40,28,X(e6,i,a,6));l=Z(l,p,f),u=Z(u,m,f),d=Z(d,h,f),l*=c,u*=c,d*=c;let g=Math.abs(a*2%1)<.012?.6:1;t.set(r,n,l*g,u*g,d*g,.5+.45*s)}return t}function v6(e){let t=new a6(e),n=e/10,r=e/12;for(let i=0;i<e;i++){let a=Math.floor(i/n),o=(i-a*n)/n,s=a%2*r/2;for(let n=0;n<e;n++){let c=n/e,l=i/e,u=(n+s)%e,d=Math.floor(u/r),f=(u-d*r)/r-.5,p=_3(d,a,23),m=o<.82+.16*Math.sqrt(Math.max(0,1-(f*2)**2)),h=Math.cos(f*Math.PI),g=(.7+.35*h)*(.86+p*.28)*(.85+.2*X(e6,c,l,6));m||(g*=.35),g*=.7+.3*o;let _=150*g,v=72*g,y=48*g,b=i6((X(t6,c,l,3)-.68)*4);_=Z(_,72,b*.7),v=Z(v,82,b*.7),y=Z(y,44,b*.7),t.set(n,i,_,v,y,m?.4+.5*h*o:.1)}}return t.relief(.6,.2),t}function y6(e){let t=new a6(e);for(let n=0;n<e;n++)for(let r=0;r<e;r++){let i=r/e,a=n/e,o=a*34%1,s=.75+.3*Math.sin(o*Math.PI),c=205,l=205,u=200,d=X(n6,i*.06,a,16),f=i6((X(e6,i,a,3)-.68)*4)+i6((a-.88)*6)*X(t6,i,a,8);c=Z(c,120,f),l=Z(l,70,f),u=Z(u,40,f);let p=s*(.9+.1*d),m=c*p,h=l*p,g=u*p;a>.93&&(m*=.7,h*=.7,g*=.7),a>.9&&a<.96&&Math.abs(i-.5)<.03&&(m=60,h=60,g=60),(i<.02||i>.98)&&(m*=.55,h*=.55,g*=.55),t.set(r,n,m,h,g,.4+.5*Math.sin(o*Math.PI))}return t}function b6(e,t){let n=new a6(e);for(let t=0;t<e;t++)for(let r=0;r<e;r++){let i=r/e,a=t/e,o=_3(r,t,99),s=X(e6,i,a,1),c=X(t6,i,a,4),l=.85+.2*c+(o>.93?.25:o<.05?-.2:0),u=74*l,d=72*l,f=70*l,p=i6((s-.45)*2);u=Z(u,122,p*.5),d=Z(d,110,p*.5),f=Z(f,94,p*.5);let m=i6((X(n6,i,a,2)-.75)*8);u=Z(u,52,m),d=Z(d,52,m),f=Z(f,54,m),n.set(r,t,u,d,f,.5+.2*c+(o>.93?.2:0))}let r=o6(e),i=r.getContext(`2d`,{willReadFrequently:!0});i.strokeStyle=`rgba(30,30,30,0.7)`,i.lineWidth=Math.max(1,e/300);for(let n=0;n<5;n++){let n=t.range(e*.15,e*.85),r=t.range(e*.15,e*.85),a=t.range(0,6.3);i.beginPath(),i.moveTo(n,r);for(let o=0;o<14;o++)a+=t.range(-.8,.8),n=Math.min(e-5,Math.max(5,n+Math.cos(a)*e/40)),r=Math.min(e-5,Math.max(5,r+Math.sin(a)*e/40)),i.lineTo(n,r);i.stroke()}return n.overlayCanvas(r,-.3),n}function x6(e){let t=new a6(e);for(let n=0;n<e;n++)for(let r=0;r<e;r++){let i=r/e,a=n/e,o=X(e6,i,a,2),s=X(n6,i,a,12),c=i6((X(t6,i,a*.0625,4)-.55)*3),l=.84+.18*o+.08*s-c*.18,u=a*4%1<.006?.82:1;t.set(r,n,158*l*u,154*l*u,146*l*u,.5+.2*s)}return t}function S6(e,t){let n=new a6(e);for(let r=0;r<e;r++)for(let i=0;i<e;i++){let a=i/e,o=r/e,s=X(e6,a,o,2),c=X(t6,a,o,8),l=X(n6,a,o,16),u=+(_3(i>>2,r>>2,5)>.96),d=122,f=100,p=74,m=.82+.22*s+.1*l;d*=m,f*=m,p*=m;let h=i6(t?(s*.6+c*.4-.25)*2.5:(s*.5+c*.5-.68)*4),g=Z(70,104,l),_=Z(98,128,l),v=Z(42,56,l);d=Z(d,g,h),f=Z(f,_,h),p=Z(p,v,h),u&&h<.5&&(d=150,f=142,p=130),n.set(i,r,d,f,p,.4+.3*c+h*.2*l+u*.3)}return n.relief(.5,.2),n}function C6(e,t){let n=new a6(e);for(let t=0;t<e;t++)for(let r=0;r<e;r++){let i=r/e,a=t/e,o=X(e6,i,a,2),s=X(n6,i,a,10),c=i6((X(t6,i,a*.0625,10)-.62)*3),l=.95+.05*o-c*.1;n.set(r,t,214*l,210*l,200*l,.5+.1*s+.1*o)}if(t){let t=o6(e),r=t.getContext(`2d`,{willReadFrequently:!0});r.lineCap=`round`;for(let t=0;t<4;t++){let n=(t+.5)*e/4;for(let t=0;t<3;t++)r.strokeStyle=`rgba(${225-t*10},${150+t*10},${40+t*8},${.75-t*.15})`,r.lineWidth=e/60-t*e/300,r.beginPath(),r.arc(n,e*.15+t*e*.05,e*.18,Math.PI*.15,Math.PI*.85),r.stroke()}n.overlayCanvas(t,.05)}return n}function w6(e){let t=new a6(e);for(let n=0;n<e;n++)for(let r=0;r<e;r++){let i=r/e,a=n/e,o=X(n6,i,a,12),s=X(e6,i,a,2),c=.75+.3*o+.1*s,l=i6((X(t6,i,a,3)-.7)*3);t.set(r,n,Z(200,110,l)*c,Z(150,92,l)*c,Z(62,46,l)*c,.5+.3*o)}return t}var T6=`'Noto Sans Devanagari','Nirmala UI','Kohinoor Devanagari','Devanagari Sangam MN','Mangal',sans-serif`;function E6(e,t){let n=new a6(e),r=o6(e).getContext(`2d`,{willReadFrequently:!0}),i=[{bg:`#c8281e`,fg:`#fff3c4`,ne:`किराना पसल`,en:`KIRANA PASAL`},{bg:`#1d5c8f`,fg:`#ffffff`,ne:`मोमो सेन्टर`,en:`MOMO CENTER`},{bg:`#f2c230`,fg:`#5a1a0a`,ne:`चिया घर`,en:`CHIYA GHAR`},{bg:`#2f7a3a`,fg:`#ffffff`,ne:`कपडा पसल`,en:`KAPADA PASAL`}],a=e/4;i.forEach((t,n)=>{let i=n*a;r.fillStyle=t.bg,r.fillRect(0,i,e,a),r.strokeStyle=`rgba(0,0,0,0.35)`,r.lineWidth=e/64,r.strokeRect(e/64,i+e/64,e-e/32,a-e/32),r.fillStyle=t.fg,r.textAlign=`center`,r.textBaseline=`middle`,r.font=`bold ${Math.floor(a*.42)}px ${T6}`,r.fillText(t.ne,e/2,i+a*.4),r.font=`bold ${Math.floor(a*.18)}px Arial, sans-serif`,r.fillText(t.en,e/2,i+a*.78)});let o=r.getImageData(0,0,e,e).data;for(let t=0;t<e;t++)for(let r=0;r<e;r++){let i=(t*e+r)*4,a=r/e,s=t/e,c=.82+.2*X(e6,a,s,3)-i6((X(t6,a,s*.0625,8)-.6)*2)*.2;n.set(r,t,o[i]*c,o[i+1]*c,o[i+2]*c,.5)}return n}function eb(e){let t=new a6(e),n=o6(e).getContext(`2d`,{willReadFrequently:!0});n.fillStyle=`#fff`,n.fillRect(0,0,e,e),n.fillStyle=`rgba(20,20,20,0.55)`;for(let t=0;t<10;t++)for(let r=0;r<18;r++)t>2&&t<7&&r>5&&r<12||n.fillRect(e*.08+r*e*.047,e*.08+t*e*.085,e*.03,e*.03*(.6+(t*7+r*3)%5/8));n.beginPath(),n.arc(e/2,e/2,e*.14,0,Math.PI*2),n.lineWidth=e/50,n.strokeStyle=`rgba(20,20,20,0.6)`,n.stroke(),n.beginPath(),n.arc(e/2,e/2,e*.06,0,Math.PI*2),n.fill();let r=n.getImageData(0,0,e,e).data;for(let n=0;n<e;n++)for(let i=0;i<e;i++){let a=(n*e+i)*4,o=.9+.1*X(n6,i/e,n/e,8);t.set(i,n,r[a]*o,r[a+1]*o,r[a+2]*o,.5)}return t}function tb(e){let t=new a6(e);for(let n=0;n<e;n++)for(let r=0;r<e;r++){let i=((r>>1)+(n>>1))%2?.94:1,a=i*(.9+.1*X(e6,r/e,n/e,4));t.set(r,n,235*a,232*a,225*a,.5+(i-.97))}return t}var nb=null;function rb(e=512,t){if(nb&&nb.size===e)return nb;let n=performance.now();e6=E3(1),t6=E3(2,8,4),n6=E3(3,16,3);let r=g3(2024),i={brick:()=>s6(e,!1),brickOld:()=>s6(e,!0),plaster:()=>c6(e,r),woodCarved:()=>u6(e),woodPlank:()=>d6(e,r),stonePave:()=>m6(e,r),brickPave:()=>h6(e),stoneBlock:()=>g6(e,r),tin:()=>_6(e),tiles:()=>v6(e),shutter:()=>y6(e),asphalt:()=>b6(e,r),concrete:()=>x6(e),ground:()=>S6(e,!1),whitewash:()=>C6(e,!1),gold:()=>w6(e),signs:()=>E6(e,r),flagPrint:()=>eb(e),cloth:()=>tb(e),domeArcs:()=>C6(e,!0),grass:()=>S6(e,!0)},a=new Uint8Array(e*e*4*C3.length);C3.forEach((t,n)=>i[t]().toBytes(a,n*e*e*4));let o=new br(a,e,e,C3.length);return o.format=P,o.type=y,o.colorSpace=bt,o.wrapS=o.wrapT=u,o.minFilter=v,o.magFilter=g,o.generateMipmaps=!0,o.anisotropy=t?Math.min(8,t.capabilities.getMaxAnisotropy()):4,o.needsUpdate=!0,nb={tex:o,size:e,ms:performance.now()-n}}function ib(){let e=o6(128),t=e.getContext(`2d`,{willReadFrequently:!0});t.fillStyle=`#e8dcc4`,t.fillRect(0,0,128,128);let n=[`#b5172b`,`#1b2f6b`,`#0f6b3c`,`#d98a1c`,`#111111`,`#b5172b`];for(let e=0;e<128;e+=16)for(let r=0;r<128;r+=16){let i=(r/16*3+e/16*5)%6;t.fillStyle=n[i],t.beginPath(),t.moveTo(r+8,e),t.lineTo(r+16,e+8),t.lineTo(r+8,e+16),t.lineTo(r,e+8),t.fill(),t.fillStyle=n[(i+2)%6],t.beginPath(),t.moveTo(r+8,e+4),t.lineTo(r+12,e+8),t.lineTo(r+8,e+12),t.lineTo(r+4,e+8),t.fill()}let r=new tu(e);return r.colorSpace=bt,r.wrapS=r.wrapT=u,r}function ab(e=`rgba(255,220,150,1)`,t=`rgba(255,140,40,0)`){let n=o6(64),r=n.getContext(`2d`,{willReadFrequently:!0}),i=r.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,e),i.addColorStop(.25,`rgba(255,180,90,0.55)`),i.addColorStop(1,t),r.fillStyle=i,r.fillRect(0,0,64,64);let a=new tu(n);return a.colorSpace=bt,a}var ob=`
vec3 edkPerturb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDir ) {
  vec3 dpx = dFdx( surf_pos.xyz ), dpy = dFdy( surf_pos.xyz );
  if ( dot( dpx, dpx ) < 1e-14 || dot( dpy, dpy ) < 1e-14 ) return surf_norm;
  vec3 vSigmaX = normalize( dpx );
  vec3 vSigmaY = normalize( dpy );
  vec3 R1 = cross( vSigmaY, surf_norm );
  vec3 R2 = cross( surf_norm, vSigmaX );
  float fDet = dot( vSigmaX, R1 ) * faceDir;
  vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
  vec3 r = abs( fDet ) * surf_norm - vGrad;
  float l = length( r );
  return l > 1e-5 ? r / l : surf_norm;
}`;function sb(e,{bump:t=!0,extra:n={}}={}){let r=new vp({vertexColors:!0,roughness:1,metalness:1,...n}),i=C3.map(e=>new H(...w3[e])),a={tArr:{value:e},uPbr:{value:i},uBump:{value:1}};return r.userData.uniforms=a,r.onBeforeCompile=e=>{Object.assign(e.uniforms,a),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 tuv;
attribute float tlayer;
varying vec2 vTuv;
varying vec3 vWp;
flat varying int vTlayer;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vTuv = tuv; vTlayer = int(tlayer + 0.5);
#ifdef USE_INSTANCING
vWp = ( modelMatrix * instanceMatrix * vec4( position, 1.0 ) ).xyz;
#else
vWp = ( modelMatrix * vec4( position, 1.0 ) ).xyz;
#endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
precision highp sampler2DArray;
uniform sampler2DArray tArr;
uniform vec3 uPbr[${C3.length}];
uniform float uBump;
varying vec2 vTuv;
varying vec3 vWp;
flat varying int vTlayer;
${ob}`).replace(`#include <map_fragment>`,`
vec4 tS = texture( tArr, vec3( vTuv, float( vTlayer ) ) );
// macro variation: the same texture sampled very large breaks up visible repetition
float macro = texture( tArr, vec3( ( vWp.xz + vWp.y * 0.3 ) * 0.021, 13.0 ) ).r;
diffuseColor.rgb *= tS.rgb * ( 0.84 + 0.42 * macro );
vec3 lPbr = uPbr[ vTlayer ];`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = roughness * lPbr.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = metalness * lPbr.y;`).replace(`#include <normal_fragment_maps>`,t?`#include <normal_fragment_maps>
{
  vec2 dSx = dFdx( vTuv ), dSy = dFdy( vTuv );
  float h0 = tS.a;
  float hx = texture( tArr, vec3( vTuv + dSx, float( vTlayer ) ) ).a;
  float hy = texture( tArr, vec3( vTuv + dSy, float( vTlayer ) ) ).a;
  normal = edkPerturb( - vViewPosition, normal, vec2( hx - h0, hy - h0 ) * lPbr.z * uBump, faceDirection );
}`:`#include <normal_fragment_maps>`)},r.customProgramCacheKey=()=>`edk-world-`+(t?`b`:`n`),r}var cb={[Y.brick]:1,[Y.brickOld]:1,[Y.plaster]:2.2,[Y.woodCarved]:.5,[Y.woodPlank]:1.2,[Y.stonePave]:1.8,[Y.brickPave]:1.7,[Y.stoneBlock]:1.6,[Y.tin]:1.6,[Y.tiles]:1.4,[Y.shutter]:1,[Y.asphalt]:5,[Y.concrete]:2.5,[Y.ground]:5,[Y.whitewash]:3,[Y.gold]:.8,[Y.signs]:1,[Y.flagPrint]:1,[Y.cloth]:1,[Y.domeArcs]:1,[Y.grass]:5},lb=new H,ub=new H,db=new W,fb=new nr,pb=class{constructor(){this.pos=[],this.nrm=[],this.col=[],this.uv=[],this.lay=[],this.idx=[],this.stack=[new U],this.uvJitter=!0}get count(){return this.pos.length/3}get m(){return this.stack[this.stack.length-1]}push(e){let t=this.m.clone().multiply(e);return this.stack.push(t),this}pushTRS(e,t,n,r=0,i=1){let a=new U().compose(new H(e,t,n),new En().setFromAxisAngle(new H(0,1,0),r),new H(i,i,i));return this.push(a)}pop(){return this.stack.length>1&&this.stack.pop(),this}vert(e,t,n,r,i,a,o,s,c,l){return lb.set(e,t,n).applyMatrix4(this.m),fb.getNormalMatrix(this.m),ub.set(r,i,a).applyMatrix3(fb).normalize(),this.pos.push(lb.x,lb.y,lb.z),this.nrm.push(ub.x,ub.y,ub.z),this.col.push(o.r,o.g,o.b),this.uv.push(s,c),this.lay.push(l),this.count-1}quad(e,t,n,r,i,a={}){i=mb(i);let o=a.normal||gb(t,n),s=a.tile||cb[r]||1,c=Math.hypot(...t),l=Math.hypot(...n),u,d,f,p;if(a.fit)[u,d,f,p]=a.fit;else{let e=a.uo??0,t=a.vo??0;u=e,f=e+c/s,d=t,p=t-l/s}let m=a.colorBottom?mb(a.colorBottom):i,h=a.colorTop?mb(a.colorTop):i,g=this.vert(e[0],e[1],e[2],o[0],o[1],o[2],m,u,d,r),_=this.vert(e[0]+t[0],e[1]+t[1],e[2]+t[2],o[0],o[1],o[2],m,f,d,r),v=this.vert(e[0]+t[0]+n[0],e[1]+t[1]+n[1],e[2]+t[2]+n[2],o[0],o[1],o[2],h,f,p,r),y=this.vert(e[0]+n[0],e[1]+n[1],e[2]+n[2],o[0],o[1],o[2],h,u,p,r);return this.idx.push(g,_,v,g,v,y),this}box(e,t,n,r,i,a,o={}){let s=o.layer??Y.concrete,c=o.layers||{},l=mb(o.color??0xffffff),u=o.ao??0,d=u?l.clone().multiplyScalar(1-u):l,f=e-r/2,p=e+r/2,m=n-a/2,h=n+a/2,g=t,_=t+i,v=this.uvJitter?o.uo??hb(e*1.3+n*.7+t):0,y=this.uvJitter?o.vo??hb(n*1.7-e*.3):0,b=o.skip||``,x=e=>c[e]??c.side??s,S=o.tile,C=e=>S||cb[e]||1;if(!b.includes(`f`)){let e=x(`front`);this.quad([f,g,h],[r,0,0],[0,i,0],e,l,{normal:[0,0,1],uo:f/C(e)+v,vo:-g/C(e)+y,tile:S,colorBottom:d,colorTop:l})}if(!b.includes(`b`)){let e=x(`back`);this.quad([p,g,m],[-r,0,0],[0,i,0],e,l,{normal:[0,0,-1],uo:-p/C(e)+v,vo:-g/C(e)+y,tile:S,colorBottom:d,colorTop:l})}if(!b.includes(`r`)){let e=x(`right`);this.quad([p,g,h],[0,0,-a],[0,i,0],e,l,{normal:[1,0,0],uo:-h/C(e)+v,vo:-g/C(e)+y,tile:S,colorBottom:d,colorTop:l})}if(!b.includes(`l`)){let e=x(`left`);this.quad([f,g,m],[0,0,a],[0,i,0],e,l,{normal:[-1,0,0],uo:m/C(e)+v,vo:-g/C(e)+y,tile:S,colorBottom:d,colorTop:l})}if(!b.includes(`t`)){let e=c.top??s;this.quad([f,_,h],[r,0,0],[0,0,-a],e,o.topColor?mb(o.topColor):l,{normal:[0,1,0],uo:f/C(e),vo:h/C(e),tile:S})}if(!b.includes(`u`)){let e=c.bottom??s;this.quad([f,g,m],[r,0,0],[0,0,a],e,d,{normal:[0,-1,0],tile:S})}return this}gableRoof(e,t,n,r,i,a,o,s,c,l,u){let d=mb(c),f=e-r/2-o,p=e+r/2+o,m=n-i/2-o,h=n+i/2+o,g=t+a,_=-o*(a/(i/2));this.quad([f,t+_,h],[p-f,0,0],[0,g-(t+_),n-h],s,d),this.quad([p,t+_,m],[f-p,0,0],[0,g-(t+_),n-m],s,d);let v=d.clone().multiplyScalar(.5);this.quad([p,t+_,h],[f-p,0,0],[0,g-(t+_),n-h],Y.woodPlank,v),this.quad([f,t+_,m],[p-f,0,0],[0,g-(t+_),n-m],Y.woodPlank,v);let y=mb(u??c),b=l??s;for(let a of[-1,1]){let o=e+a*r/2,s=a,c=this.vert(o,t,n-a*i/2,s,0,0,y,(n-a*i/2)/(cb[b]||1)*-a,-t/(cb[b]||1),b),l=this.vert(o,t,n+a*i/2,s,0,0,y,(n+a*i/2)/(cb[b]||1)*-a,-t/(cb[b]||1),b),u=this.vert(o,g,n,s,0,0,y,n/(cb[b]||1)*-a,-g/(cb[b]||1),b);this.idx.push(c,u,l)}return this}frustum(e,t,n,r,i,a,o,s,c,l,u={}){let d=mb(l),f=[[e-r/2,n+i/2],[e+r/2,n+i/2],[e+r/2,n-i/2],[e-r/2,n-i/2]],p=[[e-a/2,n+o/2],[e+a/2,n+o/2],[e+a/2,n-o/2],[e-a/2,n-o/2]],m=cb[c]||1;for(let e=0;e<4;e++){let n=(e+1)%4,i=[f[e][0],t,f[e][1]],o=[f[n][0],t,f[n][1]],l=[p[n][0],t+s,p[n][1]],h=[p[e][0],t+s,p[e][1]],g=_b(o,i),_=vb(gb(g,_b(h,i))),v=Math.hypot(...g),y=Math.hypot(..._b(h,i)),b=this.vert(...i,..._,d,0,0,c),x=this.vert(...o,..._,d,v/m,0,c),S=this.vert(...l,..._,d,v/m*(a/r),-y/m,c),C=this.vert(...h,..._,d,0,-y/m,c);if(this.idx.push(b,x,S,b,S,C),u.underside){let e=d.clone().multiplyScalar(.45),t=_.map(e=>-e),n=this.vert(...i,...t,e,0,0,u.underLayer??Y.woodPlank),r=this.vert(...o,...t,e,v/1.2,0,u.underLayer??Y.woodPlank),a=this.vert(...l,...t,e,v/1.2,-y/1.2,u.underLayer??Y.woodPlank),s=this.vert(...h,...t,e,0,-y/1.2,u.underLayer??Y.woodPlank);this.idx.push(n,a,r,n,s,a)}}return u.cap&&this.quad([e-a/2,t+s,n+o/2],[a,0,0],[0,0,-o],c,d,{normal:[0,1,0]}),this}lathe(e,t,n,r,i,a,o,s={}){let c=mb(o),l=s.tile||cb[a]||1,u=this.count,d=0,f=[0];for(let e=1;e<r.length;e++)d+=Math.hypot(r[e][0]-r[e-1][0],r[e][1]-r[e-1][1]),f.push(d);for(let o=0;o<r.length;o++){let[u,d]=r[o],p=r[Math.max(0,o-1)],m=r[Math.min(r.length-1,o+1)],h=m[0]-p[0],g=m[1]-p[1],_=-h,v=Math.hypot(g,_)||1;g/=v,_/=v;for(let p=0;p<=i;p++){let m=p/i*Math.PI*2,h=Math.cos(m),v=Math.sin(m),y=s.fitU?p/i*s.fitU:m*Math.max(u,.3)/l,b=s.fitV?1-o/(r.length-1):-f[o]/l,x=s.colorAt?mb(s.colorAt(o,p)):c;this.vert(e+h*u,t+d,n+v*u,h*g,_,v*g,x,y,b,a)}}for(let e=0;e<r.length-1;e++)for(let t=0;t<i;t++){let n=u+e*(i+1)+t,r=n+1,a=n+i+1,o=a+1;this.idx.push(n,a,r,r,a,o)}return this}cylinder(e,t,n,r,i,a,o,s,c={}){return this.lathe(e,t,n,[[r,0],[c.rTop??r,i]],a,o,s,c),c.cap&&this.lathe(e,t+i,n,[[c.rTop??r,0],[0,1e-4]],a,c.capLayer??o,s),this}addGeometry(e,t,n,r,i=1){let a=(e.index,e),o=a.attributes.position,s=a.attributes.normal,c=a.attributes.uv,l=mb(n);r&&this.push(r);let u=this.count;for(let e=0;e<o.count;e++)this.vert(o.getX(e),o.getY(e),o.getZ(e),s.getX(e),s.getY(e),s.getZ(e),l,c?c.getX(e)*i:0,c?-c.getY(e)*i:0,t);if(a.index)for(let e=0;e<a.index.count;e++)this.idx.push(u+a.index.getX(e));else for(let e=0;e<o.count;e++)this.idx.push(u+e);return r&&this.pop(),this}build(){let e=new To;e.setAttribute(`position`,new G(this.pos,3)),e.setAttribute(`normal`,new G(this.nrm,3)),e.setAttribute(`color`,new G(this.col,3)),e.setAttribute(`tuv`,new G(this.uv,2)),e.setAttribute(`tlayer`,new G(this.lay,1));let t=this.count;return e.setIndex(t>65535?new po(this.idx,1):new fo(this.idx,1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}};function mb(e){return e&&e.isColor?e:Array.isArray(e)?new W(e[0],e[1],e[2]):db.set(e).clone()}function hb(e){let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}function gb(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]].map((e,t,n)=>e/(Math.hypot(...n)||1))}function _b(e,t){return[e[0]-t[0],e[1]-t[1],e[2]-t[2]]}function vb(e){let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]}var yb=class{constructor(e=40){this.size=e,this.map=new Map}get(e,t,n=`w`){let r=`${n}:${Math.floor(e/this.size)},${Math.floor(t/this.size)}`;return this.map.has(r)||this.map.set(r,{kind:n,b:new pb}),this.map.get(r).b}finalize(e,t,{castShadow:n=!0,receiveShadow:r=!0}={}){let i=[];for(let[a,{kind:o,b:s}]of this.map){if(s.count===0)continue;let c=new hc(s.build(),t[o]);c.name=`chunk-`+a,c.castShadow=n,c.receiveShadow=r,c.matrixAutoUpdate=!1,c.updateMatrix(),e.add(c),i.push(c)}return this.map.clear(),i}},bb=class{constructor(){this.types=new Map}define(e,t,n,r={}){this.types.set(e,{geometry:t,material:n,opts:r,mats:[],cols:[]})}add(e,t,n){let r=this.types.get(e);if(!r)throw Error(`unknown instance type `+e);return r.mats.push(t.clone()),r.cols.push(n?new W(n):null),r.mats.length-1}count(e){return this.types.get(e)?.mats.length??0}finalize(e){let t={};for(let[n,r]of this.types){if(!r.mats.length)continue;let i=new el(r.geometry,r.material,r.mats.length);i.name=`inst-`+n;let a=r.cols.some(e=>e);r.mats.forEach((e,t)=>{i.setMatrixAt(t,e),a&&i.setColorAt(t,r.cols[t]||new W(1,1,1))}),i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0),i.castShadow=r.opts.castShadow??!0,i.receiveShadow=r.opts.receiveShadow??!0,i.computeBoundingSphere(),i.frustumCulled=r.opts.frustumCulled??!0,r.opts.renderOrder&&(i.renderOrder=r.opts.renderOrder),e.add(i),t[n]=i}return t}},xb=new En,Sb=new H,Cb=new H,wb=new H(0,1,0);function Tb(e,t,n,r=0,i=1,a=i,o=i){return xb.setFromAxisAngle(wb,r),Sb.set(e,t,n),Cb.set(i,a,o),new U().compose(Sb,xb,Cb)}var Eb={x0:-104,x1:104,z0:-130,z1:82},e8=[[-76.5,-101.5,76.5,-92.5,`northRoad`],[-76.5,40.5,76.5,52.5,`southRoad`],[-76.5,-101.5,-67.5,52.5,`westRoad`],[67.5,-101.5,76.5,52.5,`eastRoad`],[-24,-18,24,18,`square`],[-3.5,-54,3.5,-18,`mainStreet`],[-12,-74,12,-54,`asan`],[-3.5,-92.5,3.5,-74,`asanNorth`],[-3.5,18,3.5,40.5,`southStreet`],[24,-3,67.5,3,`eastLane`],[36,3,41,40.5,`busLane`],[-67.5,-3,-24,3,`westLane`],[-57,-13,-33,13,`stupaPlaza`],[-67.5,-38.5,-3.5,-35.5,`galliWest`],[3.5,-38.5,67.5,-35.5,`galliEast`]],t8={home:{x:46,z:-3.2,door:{x:46,z:-2.2},lot:[41.5,-13,50.5,-3]},homeRoof:{x:46,z:-8},busStop:{x:31,z:42.2},busStopRoad:{x:31,z:46},asanDrop:{x:0,z:-94.5},asan:{x:0,z:-64},temple:{x:-10,z:-3},stupa:{x:-45,z:0},ping:{x:13,z:-9},dabali:{x:14,z:9},dhara:{x:-16,z:11.5},square:{x:0,z:0},playerStart:{x:46,z:-1}},n8=[{x0:-22,z0:6.5,x1:-10,z1:16.5,steps:3,stepH:.45,stepW:.9}];function r8(e,t,n,r=0){return t>=e[0]-r&&t<=e[2]+r&&n>=e[1]-r&&n<=e[3]+r}var i8=class{constructor(){this.x0=Eb.x0,this.z0=Eb.z0,this.w=Eb.x1-Eb.x0,this.h=Eb.z1-Eb.z0,this.walk=new Uint8Array(this.w*this.h),this.occ=new Uint8Array(this.w*this.h);for(let e of e8)this.fill(this.walk,e[0],e[1],e[2],e[3],1)}idx(e,t){let n=Math.floor(e-this.x0),r=Math.floor(t-this.z0);return n<0||r<0||n>=this.w||r>=this.h?-1:r*this.w+n}fill(e,t,n,r,i,a){for(let o=Math.floor(n-.5);o<=Math.ceil(i);o++)for(let s=Math.floor(t-.5);s<=Math.ceil(r);s++){let c=s+.5,l=o+.5;if(c<t-1e-6||c>r+1e-6||l<n-1e-6||l>i+1e-6)continue;let u=this.idx(c,l);u>=0&&(e[u]=a)}}isWalk(e,t){let n=this.idx(e,t);return n<0?!1:this.walk[n]===1}free(e,t,n,r){let i=.25;for(let a=Math.floor(t);a<=Math.ceil(r);a++)for(let o=Math.floor(e);o<=Math.ceil(n);o++){let s=o+.5,c=a+.5;if(s<e+i||s>n-i||c<t+i||c>r-i)continue;let l=this.idx(s,c);if(l<0||this.walk[l]||this.occ[l])return!1}return!0}occupy(e,t,n,r){this.fill(this.occ,e,t,n,r,1)}},a8=[`#e8dcc0`,`#e9b9a8`,`#e3a582`,`#a9c7d8`,`#b7d4b2`,`#e2c078`,`#f0ece2`,`#cbb9d8`,`#cf8d6e`,`#f1d9a6`,`#9fc0b7`],o8=[`#3d6e9e`,`#4e8a5a`,`#8a8f94`,`#b8462e`,`#d1a23a`,`#5b5f8f`,`#6c7a80`,`#2f5d7c`],s8=new W(.95,.85,.8);function c8(){let e=new pb;e.uvJitter=!1;let t=1.3,n=s8,r=new W(.55,.45,.4);e.box(-.5700000000000001,-.73,.08,.14,1.46,.16,{layer:Y.woodCarved,color:n}),e.box(.5700000000000001,-.73,.08,.14,1.46,.16,{layer:Y.woodCarved,color:n}),e.box(0,t/2,.11,1.95,.18,.22,{layer:Y.woodCarved,color:n}),e.box(0,.8300000000000001,.13,2.05,.07,.26,{layer:Y.woodPlank,color:r}),e.box(0,-.91,.11,1.8,.18,.24,{layer:Y.woodCarved,color:n});for(let n=1;n<6;n++)e.box(-.5+n*1/6,-.65,.06,.035,t,.04,{layer:Y.woodPlank,color:r});for(let n=1;n<7;n++)e.box(0,-.65+n*t/7-.0175,.06,1,.035,.04,{layer:Y.woodPlank,color:r});return e.box(0,-.12,.085,.42,.24,.03,{layer:Y.woodCarved,color:n}),e.build()}function l8(){let e=new pb;e.uvJitter=!1;let t=2.6,n=1.15,r=.45,i=s8,a=new W(.55,.45,.4);e.box(0,-.875,r/2,2.85,.3,.51,{layer:Y.woodCarved,color:i}),e.box(0,n/2,r/2,2.9,.24,.55,{layer:Y.woodCarved,color:i}),e.box(0,.815,.255,3.0500000000000003,.06,.65,{layer:Y.woodPlank,color:a});for(let a=0;a<=3;a++)e.box(-1.3+a*t/3,-.575,r,.1,n,.1,{layer:Y.woodCarved,color:i});for(let t of[-1,1])e.box(t*1.36,-.575,r/2,.08,n,r,{layer:Y.woodCarved,color:i});for(let r=0;r<3;r++){let i=-1.3+r*t/3;for(let r=1;r<5;r++)e.box(i+r*t/15,-.575,.41000000000000003,.03,n,.03,{layer:Y.woodPlank,color:a});for(let r=1;r<6;r++)e.box(i+t/6,-.575+r*n/6,.41000000000000003,t/3,.03,.03,{layer:Y.woodPlank,color:a})}for(let t of[-.9,0,.9])e.box(t,-.575-.62,.14,.08,.34,.22,{layer:Y.woodCarved,color:i});return e.build()}function u8(){let e=new pb;e.uvJitter=!1;let t=1.2,n=1.3,r=new W(1,1,1),i=.07;e.box(-.6-i/2,-.72,.04,i,1.44,.08,{layer:Y.concrete,color:r}),e.box(.635,-.72,.04,i,1.44,.08,{layer:Y.concrete,color:r}),e.box(0,n/2,.04,t,i,.08,{layer:Y.concrete,color:r}),e.box(0,-.72,.06,1.4,i,.14,{layer:Y.concrete,color:r}),e.box(0,-.02,.05,t,.04,.04,{layer:Y.concrete,color:r}),e.box(0,-.65,.05,.04,n,.04,{layer:Y.concrete,color:r});for(let r=1;r<6;r++)e.box(-.6+r*t/6,-.65,.11,.02,n,.02,{layer:Y.shutter,color:new W(.35,.35,.38)});return e.box(0,.77,.28,1.7,.08,.56,{layer:Y.concrete,color:new W(.85,.85,.85)}),e.build()}function d8(){let e=new pb,t=new W(.16,.16,.17);e.cylinder(0,.6,0,.55,1.2,12,Y.concrete,t,{cap:!0}),e.lathe(0,1.8,0,[[.55,0],[.4,.12],[.15,.18],[.15,.25],[0,.26]],12,Y.concrete,t);for(let t=0;t<4;t++){let n=t*Math.PI/2+.78;e.box(Math.cos(n)*.45,0,Math.sin(n)*.45,.07,.6,.07,{layer:Y.shutter,color:new W(.4,.38,.36)})}return e.box(0,.55,0,1.15,.06,1.15,{layer:Y.shutter,color:new W(.4,.38,.36)}),e.build()}function f8(){let e=new pb,t=new W(.92,.92,.92);return e.push(new U().makeRotationX(-1.1)),e.lathe(0,0,0,[[0,0],[.25,.04],[.42,.13]],12,Y.concrete,t),e.lathe(0,5e-4,0,[[.42,.13],[.25,.04],[0,0]],12,Y.concrete,t.clone().multiplyScalar(.7)),e.box(0,.05,.25,.03,.03,.5,{layer:Y.shutter,color:t}),e.pop(),e.box(0,-.6,0,.05,.7,.05,{layer:Y.shutter,color:new W(.5,.5,.5)}),e.build()}function p8(){let e=new pb;e.lathe(0,0,0,[[.14,0],[.2,.28],[.22,.3]],8,Y.brickPave,new W(.9,.55,.4));let t=new tp(.26,0);return e.addGeometry(t,Y.grass,new W(.45,.75,.35),new U().makeTranslation(0,.45,0),.3),e.build()}function m8(e){let t=new vp({color:0xffffff,roughness:.25,metalness:0});return t.onBeforeCompile=t=>{t.uniforms.uNight=e.uNight,t.uniforms.uPower=e.uPower,t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uNight; uniform float uPower;`).replace(`#include <color_fragment>`,`
#if defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
  vec3 litCol = vColor.rgb;
#else
  vec3 litCol = vec3(0.0);
#endif
  diffuseColor.rgb = vec3(0.045, 0.05, 0.06) + litCol * 0.04;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
  totalEmissiveRadiance += litCol * uNight * uPower * 1.25;`)},t.customProgramCacheKey=()=>`edk-glass`,t}function h8(e,t,n,r,i,a,o,s){let c=new W(s),l=o-a;e.quad([t-r/2,n,l],[r,0,0],[0,i,0],Y.woodPlank,c.clone().multiplyScalar(.55),{normal:[0,0,1]}),e.quad([t-r/2,n,o],[0,0,-a],[0,i,0],Y.plaster,c.clone().multiplyScalar(.45),{normal:[1,0,0]}),e.quad([t+r/2,n,l],[0,0,a],[0,i,0],Y.plaster,c.clone().multiplyScalar(.45),{normal:[-1,0,0]}),e.quad([t-r/2,n+i,o],[r,0,0],[0,0,-a],Y.woodPlank,c.clone().multiplyScalar(.3),{normal:[0,-1,0]}),e.quad([t-r/2,n+.01,l],[r,0,0],[0,0,a],Y.concrete,c.clone().multiplyScalar(.5),{normal:[0,1,0]})}function g8(e,t,n,r,i,a){let o=r-i+.25;for(let r=0;r<3;r++){let i=.35+r*.6;e.box(t,i,o,n-.2,.04,.4,{layer:Y.woodPlank,color:`#8a6a50`});for(let r=0;r<10;r++){let s=a.range(.08,.18),c=a.range(.1,.3),l=new W().setHSL(a(),a.range(.45,.8),a.range(.4,.6));e.box(t-n/2+.2+r*(n-.35)/10,i+.04,o+a.range(-.05,.05),s,c,.16,{layer:Y.cloth,color:l.multiplyScalar(.8)})}}e.box(t,0,r-.5,n*.8,.85,.45,{layer:Y.woodPlank,color:`#9a7656`})}function _8(e,t){let{rng:n,inst:r}=e,{cx:i,cz:a,ry:o,W:s,D:c,floors:l,style:u,isHome:d}=t,f=e.chunks.get(i,a),p=t.fh||n.range(2.6,2.85),m=l*p,h=p,g=Tb(i,0,a,o),_=c/2;f.pushTRS(i,0,a,o);let v=e.anchors,y=(e,t,n)=>new H(e,t,n).applyMatrix4(g),b=new W(1,1,1).multiplyScalar(n.range(.88,1.08));b.g*=n.range(.95,1.05);let x=new W(n.pick(a8)).multiplyScalar(n.range(.9,1)),S=u===`newari`,C=u===`mixed`,w=S||C?n.chance(.25)?Y.brickOld:Y.brick:Y.plaster,T=w===Y.plaster?x:b,E=S?w:Y.brick;f.box(0,0,0,s,m,c,{layers:{side:E,front:w,top:Y.concrete},color:w===Y.plaster&&E===Y.plaster?x:b,ao:.35,skip:`fu`});let D=s>6.4?2:1,O=[],k=1.05,A=s>4.6,j=s-(A?1.65:.4),M=Math.min(2.6,(j-.3*(D+1))/D),N=-s/2+.3;A&&n.chance(.5)&&(O.push({x:N+k/2,w:k,h:2.05,door:!0}),N+=1.35);for(let e=0;e<D;e++)O.push({x:N+M/2,w:M,h:2.3,door:!1}),N+=M+.3;A&&!O.some(e=>e.door)&&O.push({x:Math.min(s/2-.3-k/2,N+k/2),w:k,h:2.05,door:!0}),O.sort((e,t)=>e.x-t.x);let P=(e,t,n,r)=>{t-e>.01&&r-n>.01&&f.quad([e,n,_],[t-e,0,0],[0,r-n,0],w,T,{normal:[0,0,1],uo:e/(w===Y.plaster?2.2:1),vo:-n,colorBottom:n<.1?T.clone().multiplyScalar(.65):T})},F=-s/2;for(let e of O)P(F,e.x-e.w/2,0,h),P(e.x-e.w/2,e.x+e.w/2,e.h,h),F=e.x+e.w/2;P(F,s/2,0,h),P(-s/2,s/2,h,m),f.box(0,0,_+.04,s,.3,.1,{layer:Y.stoneBlock,color:`#bdb6aa`,skip:`bu`});for(let e of O)if(e.door){h8(f,e.x,0,e.w,e.h,.35,_,`#6b4a35`),f.box(e.x-e.w/4,0,_-.33,e.w/2-.02,e.h,.05,{layer:Y.woodCarved,color:`#cfb8a8`}),f.box(e.x+e.w/4,0,_-.33,e.w/2-.02,e.h,.05,{layer:Y.woodCarved,color:`#cfb8a8`}),f.box(e.x-e.w/2-.08,0,_+.05,.16,e.h+.15,.12,{layer:Y.woodCarved,color:s8}),f.box(e.x+e.w/2+.08,0,_+.05,.16,e.h+.15,.12,{layer:Y.woodCarved,color:s8}),f.box(e.x,e.h,_+.06,e.w+.7,.18,.14,{layer:Y.woodCarved,color:s8}),f.box(e.x,0,_+.25,e.w+.4,.15,.5,{layer:Y.stoneBlock,color:`#b0a898`});let n=y(e.x,0,_+.1);v.doors.push({x:n.x,z:n.z,y:0,ry:o,w:e.w,h:e.h,house:t})}else{let i=d?`closed`:n.pick([`open`,`open`,`open`,`half`,`closed`]),a=new W(n.pick(o8)),s=1.6;h8(f,e.x,0,e.w,e.h,s,_,`#a89070`),i!==`closed`&&g8(f,e.x,e.w,_,s,n);let c=i===`closed`?e.h:i===`half`?e.h*.45:0;if(c>0&&f.quad([e.x-e.w/2,e.h-c,_-.05],[e.w,0,0],[0,c,0],Y.shutter,a,{normal:[0,0,1],fit:[0,1-c/e.h,1,0]}),f.box(e.x,e.h-.05,_-.12,e.w+.08,.22,.24,{layer:Y.shutter,color:a.clone().multiplyScalar(.8)}),!d&&n.chance(.8)){let t=n.int(0,3),r=Math.min(e.w+.2,2.6),i=Math.min(.55,h-e.h-.08);f.quad([e.x-r/2,e.h+.06,_+.06],[r,0,0],[0,i,0],Y.signs,`#ffffff`,{normal:[0,0,1],fit:[0,(t+1)/4-.01,1,t/4+.01]})}if(i===`open`&&n.chance(.35)){let t=new W().setHSL(n.pick([0,.08,.55,.33,.95]),.55,.45);f.quad([e.x-e.w/2-.1,e.h+.02,_+.9],[e.w+.2,0,0],[0,.4,-.88],Y.cloth,t,{}),f.quad([e.x+e.w/2+.1,e.h+.02,_+.9],[-(e.w+.2),0,0],[0,.4,-.88],Y.cloth,t.clone().multiplyScalar(.6),{})}let l=y(e.x,0,_+.1);if(v.shops.push({x:l.x,z:l.z,ry:o,w:e.w,open:i===`open`,house:t}),i===`open`&&!d){let t=y(e.x,e.h*.5,_-s+.05);r.add(`glass`,Tb(t.x,t.y,t.z,o,e.w*.9,e.h*.8,1),new W(1,.82,.55).multiplyScalar(.5+n()*.4))}}let ee=[];for(let t=1;t<l;t++){let i=t*p;if(S||C&&t<l-1){f.box(0,i-.14,_+.06,s+.02,.28,.14,{layer:Y.woodCarved,color:s8,skip:`bu`}),f.box(0,i+.14,_+.04,s,.1,.08,{layer:Y.brickOld,color:`#c8a090`,skip:`b`});for(let e=0;e<Math.floor(s/.8);e++)f.box(-s/2+.4+e*.8,i-.26,_+.12,.1,.1,.12,{layer:Y.woodPlank,color:`#7a5a48`,skip:`b`})}else f.box(0,i-.1,_+.06,s+.12,.2,.12,{layer:Y.concrete,color:`#d8d4cc`,skip:`b`});let a=t===l-1,o=i+p*.5+.05;if(S&&t===Math.max(1,l-2)&&s>=5.4&&!a){r.add(`winWide`,g.clone().multiply(Tb(0,o,_,0)),null),r.add(`glass`,g.clone().multiply(Tb(0,o,_+.4,0,2.6,1.15,1)),v8(n,e)),ee.push({x:0,y:o-.88,z:_+.5,w:2.6});for(let e of[-1,1])s>=7.8&&te(-0+e*(s/2-1),o,`winNewari`)}else{let e=S||C&&t<l-1?1.9:2.2,r=Math.max(1,Math.floor((s-.6)/e));for(let e=0;e<r;e++){let i=-s/2+s/r*(e+.5),a=S||C&&t<l-1?`winNewari`:`winModern`;(S||C||!n.chance(.1))&&te(i,o,a)}}if(!S&&!C&&n.chance(.3)&&s>5){let e=s*n.range(.45,.7),t=n.range(-(s-e)/2,(s-e)/2);f.box(t,i-.05,_+.5,e,.15,1,{layer:Y.concrete,color:`#d6d2ca`,skip:`b`});for(let n=0;n<=Math.floor(e/.15);n++)f.box(t-e/2+n*.15,i+.1,_+.97,.025,.85,.025,{layer:Y.shutter,color:`#55585c`});f.box(t,i+.92,_+.97,e,.05,.06,{layer:Y.shutter,color:`#55585c`}),b8(f,t-e/2+.2,t+e/2-.2,i+.95,_+1,n)}}function te(t,i,a){r.add(a,g.clone().multiply(Tb(t,i,_,0)),a===`winModern`?new W(n.pick([`#ffffff`,`#ffffff`,`#cfe3ef`,`#e9d8b0`,`#d9e8d0`])):null);let o=a===`winModern`?1.2:1;r.add(`glass`,g.clone().multiply(Tb(t,i,_+.025,0,o,1.3,1)),v8(n,e)),ee.push({x:t,y:i-(a===`winModern`?.65:.83),z:_+(a===`winModern`?.16:.2),w:o})}for(let e of ee){let t=y(e.x,e.y,e.z);v.sills.push({x:t.x,y:t.y,z:t.z,ry:o,w:e.w})}if(!S)for(let e of[-1,1])f.box(e*(s/2-.15),0,_-.1,.32,m,.32,{layer:Y.concrete,color:`#cfcac0`,skip:`bu`,ao:.3});let ne=m;if(S?n.chance(.75):C&&n.chance(.2)){let e=n.chance(.55)?Y.tin:Y.tiles,r=e===Y.tin?new W(n.pick([`#ffffff`,`#d9e0e6`,`#e8c9b8`,`#b9d2c0`])):new W(1,1,1),i=n.range(1.2,1.8);f.gableRoof(0,m,0,s,c,i,.9,e,r,w,T);for(let e=0;e<Math.max(2,Math.floor(s/1.6));e++){let t=-s/2+.5+e*((s-1)/Math.max(1,Math.floor(s/1.6)-1));f.push(new U().makeTranslation(t,m-.7,_+.35).multiply(new U().makeRotationX(.75))),f.box(0,0,0,.1,.95,.1,{layer:Y.woodCarved,color:s8}),f.pop()}ne=m+i,v.roofLines.push({a:y(-s/2-.9,m-.6,_+.9),b:y(s/2+.9,m-.6,_+.9),facadeTop:m-.4,house:t})}else{let e=.15,l=d?1.05:.9;if(f.box(0,m,_-e/2,s,l,e,{layer:w===Y.plaster?Y.plaster:Y.brick,color:T,skip:`u`}),f.box(0,m,-_+e/2,s,l,e,{layer:E,color:b,skip:`u`}),f.box(-s/2+e/2,m,0,e,l,c-2*e,{layer:E,color:b,skip:`u`}),f.box(s/2-e/2,m,0,e,l,c-2*e,{layer:E,color:b,skip:`u`}),f.box(0,m+l,_-e/2,s+.05,.06,.21,{layer:Y.concrete,color:`#cfcac2`,skip:`u`}),!d){let e=y(n.range(-s/2+.9,s/2-.9),m,n.range(-_+1,_-1.4));if(r.add(`tank`,Tb(e.x,m,e.z,n.range(0,6)),null),n.chance(.5)){let e=y(n.range(-s/2+.6,s/2-.6),m+.95,_-.6);r.add(`dish`,Tb(e.x,e.y,e.z,o+n.range(-.6,.6)),null)}if(n.chance(.55))for(let e of[-1,1])for(let t of[-1,1])for(let r=0;r<4;r++)f.box(e*(s/2-.2)+r%2*.08,m,t*(_-.2)+(r>1?.08:0),.02,n.range(.6,1.2),.02,{layer:Y.shutter,color:`#5a3a2a`});if(n.chance(.45)){let e=Math.min(2.6,s-1.2);f.box(-s/2+.3+e/2,m,-_+1.6,e,2.3,2.6,{layer:Y.brick,color:b,ao:.2}),f.box(-s/2+.3+e/2,m+2.3,-_+1.6,e+.4,.08,3,{layer:Y.tin,color:`#d8dee0`}),ne=m+2.4}n.chance(.35)&&x8(f,-s/2+.6,s/2-.6,m+1.7,n.range(-_+.8,_-1.2),n);for(let e=0;e<n.int(0,3);e++){let e=y(n.range(-s/2+.4,s/2-.4),m,_-.4);r.add(`pot`,Tb(e.x,m,e.z,n()*6),null)}}v.roofLines.push({a:y(-s/2,m+l,_),b:y(s/2,m+l,_),facadeTop:m+l,house:t}),v.roofs.push({house:t,y:m,cx:i,cz:a})}f.pop();let re=Math.abs(Math.cos(o))>.5,ie=re?s/2:c/2,ae=re?c/2:s/2,oe=e.collision.add(i-ie,a-ae,i+ie,a+ae,ne,-2,`house`);return d&&(oe.y1=m),t.H=m,t.roofTop=ne,t.fh=p,t.box=oe,t.facadeCol=T,e.houses.push(t),t}function v8(e,t){return e.chance(.28)?new W(0,0,0):e.chance(.8)?new W(1,e.range(.62,.78),e.range(.32,.45)).multiplyScalar(e.range(.6,1)):new W(.75,.85,1).multiplyScalar(e.range(.5,.8))}var y8=[`#c0392b`,`#2e86c1`,`#f4d03f`,`#27ae60`,`#8e44ad`,`#ecf0f1`,`#e67e22`,`#d35400`,`#16a085`,`#f5b7b1`];function b8(e,t,n,r,i,a){for(let o=t;o<n-.3;o+=a.range(.45,.8)){if(a.chance(.3))continue;let t=a.range(.28,.45),n=a.range(.3,.6),s=new W(a.pick(y8));e.quad([o,r-n,i+.02],[t,0,0],[0,n,0],Y.cloth,s,{normal:[0,0,1]}),e.quad([o+t,r-n,i+.01],[-t,0,0],[0,n,0],Y.cloth,s.clone().multiplyScalar(.8),{normal:[0,0,-1]})}}function x8(e,t,n,r,i,a){e.box((t+n)/2,r,i,n-t,.015,.015,{layer:Y.shutter,color:`#333`});for(let a of[t,n])e.box(a,r-1.7,i,.04,1.7,.04,{layer:Y.shutter,color:`#555`});b8(e,t+.1,n-.1,r,i,a)}function S8(e,t,n){e.define(`winNewari`,c8(),t,{castShadow:!1}),e.define(`winWide`,l8(),t,{castShadow:!1}),e.define(`winModern`,u8(),t,{castShadow:!1}),e.define(`glass`,new rp(1,1),n,{castShadow:!1}),e.define(`tank`,d8(),t),e.define(`dish`,f8(),t),e.define(`pot`,p8(),t)}function C8(e){let{rng:t}=e,n=new i8;e.grid=n;let r=t8.home.lot;n.occupy(r[0],r[1],r[2],r[3]),e.home=_8(e,{cx:(r[0]+r[2])/2,cz:(r[1]+r[3])/2,ry:0,W:r[2]-r[0],D:r[3]-r[1],floors:4,fh:2.75,style:`mixed`,isHome:!0,front:`s`});let i=[];for(let e of e8){let[t,n,r,a]=e,o=[{axis:`x`,a:t,b:r,at:n,dir:-1,ry:0},{axis:`x`,a:t,b:r,at:a,dir:1,ry:Math.PI},{axis:`z`,a:n,b:a,at:t,dir:-1,ry:Math.PI/2},{axis:`z`,a:n,b:a,at:r,dir:1,ry:-Math.PI/2}];for(let e of o)i.push(e)}for(let r of i){let i=r.a;for(;i<r.b-3.5;){let a=t.range(4.6,8.4),o=t.range(7.5,10.5),s=Math.min(a,r.b-i);if(s<4)break;let c=!1;for(let a of[o,7,5.2]){let o,l,u,d;if(r.axis===`x`?(o=i,u=i+s,l=r.dir<0?r.at-a:r.at,d=r.dir<0?r.at:r.at+a):(l=i,d=i+s,o=r.dir<0?r.at-a:r.at,u=r.dir<0?r.at:r.at+a),n.free(o+.01,l+.01,u-.01,d-.01)){n.occupy(o,l,u,d);let i=t.chance(.38)?`newari`:t.chance(.22)?`mixed`:`plaster`,f=t.int(3,5)+ +!!t.chance(.12);_8(e,{cx:(o+u)/2,cz:(l+d)/2,ry:r.ry,W:s,D:a,floors:Math.min(f,6),style:i,front:r}),c=!0;break}}i+=c?s:1}}w8(e,n)}function w8(e,t){let{rng:n}=e,r=t.w,i=t.h,a=new Uint8Array(r*i);for(let e=0;e<r*i;e++)a[e]=t.walk[e]||t.occ[e];for(let o=0;o<i;o++)for(let s=0;s<r;s++){if(a[o*r+s])continue;let c=1;for(;s+c<r&&!a[o*r+s+c]&&c<9;)c++;let l=1;e:for(;o+l<i&&l<9;){for(let e=0;e<c;e++)if(a[(o+l)*r+s+e])break e;l++}for(let e=o;e<o+l;e++)for(let t=s;t<s+c;t++)a[e*r+t]=1;let u=t.x0+s,d=t.z0+o,f=u+c,p=d+l,m=(u+f)/2,h=(d+p)/2,g=n.range(7.5,12.5),_=e.chunks.get(m,h),v=n.chance(.4),y=v?new W(n.pick(a8)).multiplyScalar(.92):new W(1,1,1).multiplyScalar(n.range(.85,1.02));_.box(m,0,h,c,g,l,{layers:{side:v?Y.plaster:Y.brick,top:Y.concrete},color:y,ao:.3,skip:`u`}),_.box(m,g,h,c,.7,l,{layers:{side:v?Y.plaster:Y.brick,top:Y.concrete},color:y.clone().multiplyScalar(.95),skip:`u`}),n.chance(.45)&&c>2&&l>2&&e.inst.add(`tank`,Tb(m+n.range(-c/3,c/3),g+.7,h+n.range(-l/3,l/3),0),null),n.chance(.3)&&c>3&&l>3?_.box(m+n.range(-c/4,c/4),g+.7,h+n.range(-l/4,l/4),Math.min(2.6,c-1),2.2,Math.min(2.6,l-1),{layer:Y.brick,color:`#ffffff`,ao:.2,skip:`u`}):n.chance(.25)&&c>3&&l>3&&_.box(m,g+.7,h,c-.6,.06,l-.6,{layer:Y.tin,color:n.pick([`#ffffff`,`#d0d8dc`,`#c9b8a8`]),skip:`u`}),e.collision.add(u,d,f,p,g+.7,-2,`filler`);let b=[{cx:m,cz:p,ry:0,len:c,out:[m,p+1.2]},{cx:m,cz:d,ry:Math.PI,len:c,out:[m,d-1.2]},{cx:f,cz:h,ry:Math.PI/2,len:l,out:[f+1.2,h]},{cx:u,cz:h,ry:-Math.PI/2,len:l,out:[u-1.2,h]}];for(let r of b){if(!t.isWalk(r.out[0],r.out[1])||r.len<2.5)continue;let i=Math.floor(r.len/2.3),a=Math.floor(g/2.8);for(let t=1;t<a;t++)for(let a=0;a<i;a++){if(n.chance(.15))continue;let o=-r.len/2+r.len/i*(a+.5),s=Tb(r.cx,0,r.cz,r.ry).multiply(Tb(o,t*2.8+1.45,0,0));e.inst.add(`winModern`,s,new W(n.pick([`#ffffff`,`#e8e0d0`,`#cfe3ef`]))),e.inst.add(`glass`,s.clone().multiply(Tb(0,0,.025,0,1.2,1.3,1)),v8(n,e))}}}}function T8(e,t,n,r){let i=new pb;i.uvJitter=!1,i.box(0,0,0,1,1,1,{layers:{side:Y.plaster,top:Y.concrete},color:`#ffffff`,ao:.35,skip:`u`});let a=i.build(),o=[];for(let e=-330;e<=330;e+=9)for(let t=-340;t<=300;t+=9){let i=e+n.range(-1.5,1.5),a=t+n.range(-1.5,1.5);if(i>r.x0-6&&i<r.x1+6&&a>r.z0-6&&a<r.z1+6)continue;let s=Math.hypot(i,a+20);s>330||n()<(s-140)/260||Math.abs(i)<6&&a>r.z1||o.push([i,a,s])}let s=new el(a,t,o.length);return o.forEach(([e,t,r],i)=>{let a=n.range(6,8.6),o=n.range(6,8.6),c=n.range(6,14)*(1-Math.min(.55,r/600));s.setMatrixAt(i,Tb(e,0,t,n.range(-.04,.04),a,c,o));let l=n.chance(.55)?new W(n.pick(a8)):new W(.8,.48,.38);s.setColorAt(i,l.multiplyScalar(n.range(.82,1)))}),s.castShadow=!1,s.receiveShadow=!1,s.name=`sprawl`,e.add(s),s}var E8=new W(.9,.8,.75);function ex(){let e=new pb;return e.lathe(0,-.32,0,[[0,0],[.13,.01],[.12,.08],[.09,.22],[.05,.3],[0,.32]],8,Y.gold,`#e8c070`),e.box(0,-.34,0,.03,.12,.03,{layer:Y.gold,color:`#c49a50`}),e.box(0,0,0,.02,.06,.02,{layer:Y.gold,color:`#c49a50`}),e.build()}function tx(e,t,n,r,i=1){e.pushTRS(t,0,n,r,i);let a=`#c9c2b4`;e.box(0,0,0,.7,.35,1,{layer:Y.stoneBlock,color:a}),e.box(0,.35,-.1,.5,.45,.6,{layer:Y.stoneBlock,color:a}),e.box(0,.6,.15,.45,.6,.35,{layer:Y.stoneBlock,color:a}),e.box(0,1.1,.22,.5,.42,.42,{layer:Y.stoneBlock,color:a}),e.box(0,1.15,.45,.3,.2,.12,{layer:Y.stoneBlock,color:`#b8b0a2`}),e.box(0,1.45,.14,.56,.12,.36,{layer:Y.stoneBlock,color:`#b8b0a2`}),e.box(-.14,.35,.3,.12,.3,.14,{layer:Y.stoneBlock,color:a}),e.box(.14,.35,.3,.12,.3,.14,{layer:Y.stoneBlock,color:a}),e.pop()}function nx(e,t,n,r,i){let a=Math.max(3,Math.round(t*2/.9));for(let o=0;o<4;o++){let s=o*Math.PI/2;e.pushTRS(0,0,0,s);for(let o=0;o<a;o++){let s=-t+.35+o*(t*2-.7)/(a-1),c=Math.atan2(r,i);e.push(new U().makeTranslation(s,n,t).multiply(new U().makeRotationX(c))),e.box(0,0,.06,.16,Math.hypot(r,i),.12,{layer:Y.woodCarved,color:o%2?E8:new W(.95,.7,.55)}),e.pop()}e.pop()}}function rx(e,t,n,r={}){let i=new pb,a=r.steps??7,o=r.base??15,s=.55,c=.6,l=r.scale??1;i.pushTRS(t,0,n,0,1);for(let r=0;r<a;r++){let a=o-r*c*2;i.box(0,r*s,0,a,s,a,{layers:{side:Y.brickOld,top:Y.brickPave},color:r%2?`#e6d8cc`:`#ffffff`,ao:.15,skip:`u`}),e.collision.add(t-a/2,n-a/2,t+a/2,n+a/2,(r+1)*s,-1,`plinth`)}let u=a*s;if(r.lions??!0)for(let r=0;r<Math.min(a,5);r+=2){let a=o-r*c*2;for(let o of[-1,1])i.pushTRS(0,r*s+s,0,0),tx(i,o*1.9,a/2-.55,0,.75*l),i.pop(),e.collision.add(t+o*1.9-.35,n+a/2-1.05,t+o*1.9+.35,n+a/2-.05,r*s+s+1.2,-1,`lion`)}i.pop(),i.pushTRS(t,u,n,0,l);let d=r.tiers??[{body:5.6,h:3.4,roofW:10.6,roofTop:5,roofH:2},{body:4.4,h:2.1,roofW:8.4,roofTop:3.6,roofH:1.7},{body:3.2,h:1.9,roofW:6.4,roofTop:.9,roofH:2.3}],f=0,p=[];d.forEach((e,t)=>{if(i.box(0,f,0,e.body,e.h,e.body,{layer:t===0?Y.brick:Y.brickOld,color:t===0?`#ffffff`:`#e8d0c0`,ao:.25}),t===0){for(let t=0;t<4;t++){i.pushTRS(0,0,0,t*Math.PI/2);for(let t=-1;t<=1;t++)i.box(t*1.5,0,e.body/2+.03,1,2.3,.08,{layer:Y.woodCarved,color:`#e0c8b8`}),i.box(t*1.5,2.3,e.body/2+.05,1.3,.25,.14,{layer:Y.woodCarved,color:E8});i.quad([-.9,2.55,e.body/2+.12],[1.8,0,0],[0,.75,0],Y.gold,`#f0c060`,{normal:[0,0,1]});for(let t=0;t<5;t++)i.box(-e.body/2-.3+t*((e.body+.6)/4),0,e.body/2+.55,.22,e.h,.22,{layer:Y.woodCarved,color:E8});i.box(0,e.h-.3,e.body/2+.55,e.body+.9,.3,.3,{layer:Y.woodCarved,color:E8}),i.pop()}i.box(0,0,0,e.body+1.6,.12,e.body+1.6,{layer:Y.stoneBlock,color:`#ffffff`})}else for(let t=0;t<4;t++)i.pushTRS(0,0,0,t*Math.PI/2),i.box(0,f+.4,e.body/2+.03,e.body*.6,e.h*.55,.1,{layer:Y.woodCarved,color:E8}),i.pop();let n=f+e.h;i.box(0,n-.35,0,e.body+.25,.35,e.body+.25,{layer:Y.woodCarved,color:E8});let r=n-.15;i.frustum(0,r,0,e.roofW,e.roofW,e.roofTop,e.roofTop,e.roofH,Y.tiles,t===d.length-1?`#f2d6c0`:`#ffffff`,{underside:!0,cap:t<d.length-1}),i.box(0,r-.12,0,e.roofW+.08,.14,e.roofW+.08,{layer:Y.gold,color:`#d0a050`,skip:`tu`}),nx(i,e.body/2+.1,n-2.1*(t===0?1:.8),(e.roofW-e.body)/2-.4,2*(t===0?1:.8));let a=e.roofW/2;for(let t=0;t<4;t++){let n=t*Math.PI/2,i=Math.max(4,Math.round(+e.roofW));for(let e=0;e<=i;e++){let t=-a+e*2*a/i,o=Math.cos(n)*t-Math.sin(n)*a,s=Math.sin(n)*t+Math.cos(n)*a;p.push([o,r-.18,s])}}f=r+e.roofH*(t<d.length-1?.55:1),t<d.length-1&&(f=r+e.roofH-.1)});let m=f-.05;i.lathe(0,m,0,[[.6,0],[.75,.15],[.55,.35],[.3,.5],[.45,.75],[.25,1],[.12,1.4],[.22,1.6],[.05,2.1],[0,2.2]],12,Y.gold,`#ffe0a0`),i.pop();let h=new hc(i.build(),e.mat.world);h.castShadow=h.receiveShadow=!0,h.name=`temple`,e.scene.add(h);for(let r of p){let i=Tb(t+r[0]*l,u+r[1]*l,n+r[2]*l,0,l);e.inst.add(`bell`,i,null)}let g=(d[0].body+1.6)/2*l;return e.collision.add(t-g+.6,n-g+.6,t+g-.6,n+g-.6,u+30,u-1,`temple`),{top:u,height:f*l+u+2.2,mesh:h}}var ix=[`#2a5bd7`,`#f4f4f0`,`#d62b2b`,`#2c9a44`,`#f2c31b`];function ax(){let e=new pb;return e.uvJitter=!1,e.quad([-.14,-.38,0],[.28,0,0],[0,.38,0],Y.flagPrint,`#ffffff`,{normal:[0,0,1],fit:[0,1,1,0]}),e.build()}function ox(e,t,n,r){let i=e.distanceTo(t),a=Math.max(2,Math.floor(i/r)),o=[];for(let r=1;r<a;r++){let i=r/a;o.push(new H(e.x+(t.x-e.x)*i,e.y+(t.y-e.y)*i-n*4*i*(1-i),e.z+(t.z-e.z)*i))}return o}var sx=class{constructor(){this.lines=[]}addLine(e,t,n){for(let r=0;r<12;r++){let i=r/12,a=(r+1)/12;for(let r of[i,a])this.lines.push(e.x+(t.x-e.x)*r,e.y+(t.y-e.y)*r-n*4*r*(1-r),e.z+(t.z-e.z)*r)}}build(e=2761760){let t=new To;return t.setAttribute(`position`,new G(this.lines,3)),new yl(t,new sl({color:e}))}};function cx(e,t,n,r,i,a=.42){t.addLine(n,r,i);let o=ox(n,r,i,a),s=Math.atan2(r.x-n.x,r.z-n.z)-Math.PI/2,c=new U,l=new En,u=new H(1,1,1);o.forEach((t,n)=>{l.setFromEuler(new ii(0,s,0)),c.compose(t,l,u),e.add(`flag`,c,ix[n%5])})}function lx(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`,{willReadFrequently:!0});t.fillStyle=`#f4efe2`,t.fillRect(0,0,512,512),t.fillStyle=`#d4a548`,t.fillRect(0,0,512,26),t.fillRect(0,486,512,26);let n=e=>{t.save(),t.translate(e,215.04),t.beginPath(),t.moveTo(-95,0),t.quadraticCurveTo(0,-62,95,0),t.quadraticCurveTo(0,38,-95,0),t.closePath(),t.fillStyle=`#ffffff`,t.fill(),t.lineWidth=10,t.strokeStyle=`#1a1a1a`,t.stroke(),t.beginPath(),t.arc(0,-6,24,0,Math.PI*2),t.fillStyle=`#1a1a1a`,t.fill(),t.beginPath(),t.arc(0,-6,10,0,Math.PI*2),t.fillStyle=`#2a4a8a`,t.fill(),t.beginPath(),t.moveTo(-100,-48),t.quadraticCurveTo(0,-105,105,-42),t.lineWidth=12,t.strokeStyle=`#1a1a1a`,t.stroke(),t.restore()};n(138.24),n(373.76),t.save(),t.translate(256,102.4),t.beginPath(),t.moveTo(-26,0),t.quadraticCurveTo(0,-20,26,0),t.quadraticCurveTo(0,14,-26,0),t.fillStyle=`#1a1a1a`,t.fill(),t.restore(),t.strokeStyle=`#1a1a1a`,t.lineWidth=14,t.lineCap=`round`,t.beginPath(),t.moveTo(226,296.96),t.bezierCurveTo(222,256,290,256,274,317.44),t.bezierCurveTo(262,358.4,246,378.88,262,440.32),t.stroke();let r=new tu(e);return r.colorSpace=bt,r.anisotropy=4,r}function ux(e,t,n){let r=new pb;r.pushTRS(t,0,n,0);let i=[[16,.5],[13,.5],[10.4,.45]],a=0;i.forEach(([i,o],s)=>{r.box(0,a,0,i,o,i,{layers:{side:Y.whitewash,top:Y.brickPave},color:s===0?`#f2ede4`:`#ffffff`,ao:.2,skip:`u`}),r.box(0,a+o,0,i+.1,.08,i+.1,{layer:Y.brick,color:`#c06048`,skip:`tu`}),e.collision.add(t-i/2,n-i/2,t+i/2,n+i/2,a+o,-1,`stupaTerrace`),a+=o});let o=a;r.cylinder(0,o,0,4.9,.7,40,Y.whitewash,`#ffffff`),r.lathe(0,o+.7,0,[[4.9,0],[4.85,.6],[4.6,1.5],[4.1,2.4],[3.3,3.2],[2.2,3.85],[1.2,4.15],[0,4.25]],40,Y.domeArcs,`#ffffff`,{fitU:4,fitV:!0});let s=o+.7+4.15;r.box(0,s,0,2.5,.25,2.5,{layer:Y.gold,color:`#e8c070`}),r.box(0,s+.25,0,2.2,1.7,2.2,{layer:Y.whitewash,color:`#ffffff`}),r.box(0,s+1.95,0,2.6,.22,2.6,{layer:Y.gold,color:`#e8c070`});let c=s+2.17;for(let e=0;e<13;e++){let t=2.05-e*.115;r.frustum(0,c,0,t,t,t-.08,t-.08,.2,Y.gold,e%2?`#f0c868`:`#e4b458`,{cap:!0}),r.box(0,c+.2,0,t-.3,.09,t-.3,{layer:Y.gold,color:`#a07838`}),c+=.29}r.lathe(0,c,0,[[.3,0],[1.25,.25],[1.2,.4],[.25,.55]],16,Y.gold,`#f6d27a`),r.lathe(0,c+.55,0,[[.25,0],[.32,.25],[.16,.6],[.24,.8],[.04,1.4],[0,1.45]],12,Y.gold,`#ffe39a`);let l=c+1.8;for(let r=0;r<4;r++)for(let i=-5;i<=5;i++){if(Math.abs(i)<2)continue;let a=r*Math.PI/2,o=i*.65,s=8.15;e.inst.add(`wheel`,Tb(t+Math.cos(a)*o-Math.sin(a)*s,.18,n+Math.sin(a)*o+Math.cos(a)*s,0),null)}r.pop();let u=new hc(r.build(),e.mat.world);u.castShadow=u.receiveShadow=!0,u.name=`stupa`,e.scene.add(u);let d=new vp({map:lx(),roughness:.85}),f=new el(new rp(2.2,1.7),d,4);for(let e=0;e<4;e++){let r=e*Math.PI/2;f.setMatrixAt(e,Tb(t+Math.sin(r)*1.111,s+.25+.85,n+Math.cos(r)*1.111,r))}f.receiveShadow=!0,e.scene.add(f),e.collision.addCircle(t,n,5,40,`stupaDome`);let p=new H(t,c+.3,n);for(let r=0;r<14;r++){let i=r/14*Math.PI*2+.11,a=15.5,o=new H(t+Math.cos(i)*a*1.1,9.2+Math.sin(r*2.3)*1.2,n+Math.sin(i)*a);cx(e.inst,e.strings,p,o,1.6)}return{topY:l,center:new H(t,l-1,n),domeY:o}}function dx(){let e=new pb;return e.cylinder(0,0,0,.17,.5,10,Y.gold,`#e0b050`,{cap:!0}),e.box(0,.5,0,.03,.15,.03,{layer:Y.gold,color:`#a08040`}),e.build()}var fx={northRoad:Y.asphalt,southRoad:Y.asphalt,westRoad:Y.asphalt,eastRoad:Y.asphalt,square:Y.brickPave,mainStreet:Y.stonePave,asan:Y.brickPave,asanNorth:Y.stonePave,southStreet:Y.stonePave,eastLane:Y.stonePave,busLane:Y.stonePave,westLane:Y.stonePave,stupaPlaza:Y.brickPave,galliWest:Y.stonePave,galliEast:Y.stonePave},px={square:.02,asan:.02,stupaPlaza:.02};function mx(e){let t=new pb;t.lathe(0,-.07,-20,[[900,0],[150,.001]],48,Y.grass,`#b8c890`,{tile:9}),t.lathe(0,-.05,-20,[[340,0],[140,.001]],48,Y.ground,`#c8b8a0`,{tile:7});let n=n8[0],r=-160;for(let[e,i,a,o]of[[r,-175,160,n.z0],[r,n.z1,160,140],[r,n.z0,n.x0,n.z1],[n.x1,n.z0,160,n.z1]])t.quad([e,-.03,o],[a-e,0,0],[0,0,-(o-i)],Y.ground,`#d0c4b0`,{normal:[0,1,0]});for(let e of e8){let[n,r,i,a,o]=e,s=fx[o]??Y.stonePave,c=px[o]??(s===Y.asphalt?0:.01),l=s===Y.asphalt?`#ffffff`:`#f4ece2`,u=n8.find(e=>e.x0>=n&&e.x1<=i&&e.z0>=r&&e.z1<=a);if(u){let e=[[n,r,i,u.z0],[n,u.z1,i,a],[n,u.z0,u.x0,u.z1],[u.x1,u.z0,i,u.z1]];for(let[n,r,i,a]of e)i-n>0&&a-r>0&&t.quad([n,c,a],[i-n,0,0],[0,0,-(a-r)],s,l,{normal:[0,1,0],uo:n/1.8,vo:a/1.8})}else t.quad([n,c,a],[i-n,0,0],[0,0,-(a-r)],s,l,{normal:[0,1,0],uo:n/5,vo:a/5})}t.box(0,0,43.45,135,.14,.30000000000000426,{layer:Y.stoneBlock,color:`#d8d2c8`}),t.quad([-72,.012,48.08],[144,0,0],[0,0,-.16],Y.concrete,`#f2e9c8`,{normal:[0,1,0]}),t.quad([-72,.012,-96.92],[144,0,0],[0,0,-.16],Y.concrete,`#f2e9c8`,{normal:[0,1,0]}),hx(t,e),gx(t,e,t8.dabali.x,t8.dabali.z),gx(t,e,15,-13.5,6,3.2,1),gx(t,e,-4,13.5,5,3,1),_x(t,e);let i=new hc(t.build(),e.mat.world);i.receiveShadow=!0,i.castShadow=!0,i.name=`ground`,e.scene.add(i)}function hx(e,t){for(let n of n8){let r=(n.x0+n.x1)/2,i=(n.z0+n.z1)/2;for(let t=0;t<n.steps;t++){let r=n.x0+t*n.stepW,i=n.x1-t*n.stepW,a=n.z0+t*n.stepW,o=n.z1-t*n.stepW;-t*n.stepH;let s=-(t+1)*n.stepH,c=t%2?`#d8d0c4`:`#ece6dc`,l=(t,n,r,i)=>{r-t>.001&&i-n>.001&&e.quad([t,s,i],[r-t,0,0],[0,0,-(i-n)],Y.stonePave,c,{normal:[0,1,0]})};if(t===n.steps-1)l(r,a,i,o);else{let e=n.stepW;l(r,a,i,a+e),l(r,o-e,i,o),l(r,a+e,r+e,o-e),l(i-e,a+e,i,o-e)}let u=n.stepH,d=`#a8a090`;e.quad([r,s,a],[i-r,0,0],[0,u,0],Y.stoneBlock,d,{normal:[0,0,1]}),e.quad([i,s,o],[-(i-r),0,0],[0,u,0],Y.stoneBlock,d,{normal:[0,0,-1]}),e.quad([r,s,o],[0,0,-(o-a)],[0,u,0],Y.stoneBlock,d,{normal:[1,0,0]}),e.quad([i,s,a],[0,0,o-a],[0,u,0],Y.stoneBlock,d,{normal:[-1,0,0]})}let a=-n.steps*n.stepH,o=n.x0+n.steps*n.stepW,s=n.x1-n.steps*n.stepW,c=n.z0+n.steps*n.stepW;n.z1-n.steps*n.stepW,e.box((o+s)/2,a,c+.3,s-o,2,.6,{layer:Y.stoneBlock,color:`#c8c0b2`,ao:.25}),e.box((o+s)/2,a+2,c+.3,s-o+.2,.15,.75,{layer:Y.stoneBlock,color:`#b8b0a2`});for(let n of[-1.8,0,1.8]){let i=r+n;e.box(i,a+.75,c+.65,.55,.55,.2,{layer:Y.stoneBlock,color:`#9a9284`}),e.push(new U().makeTranslation(i,a+.95,c+.7).multiply(new U().makeRotationX(1.25))),e.box(0,0,0,.18,.62,.16,{layer:Y.gold,color:`#b88a48`}),e.box(0,.6,.02,.24,.12,.22,{layer:Y.gold,color:`#a07838`}),e.pop(),e.box(i,a+1.35,c+.62,.55,.5,.12,{layer:Y.woodCarved,color:`#c09080`}),e.box(i,a+1.38,c+.7,.2,.3,.04,{layer:Y.stoneBlock,color:`#c03020`}),t.spouts.push(new H(i,a+1,c+1.3))}t.collision.add(o,c,s,c+.65,a+2.1,a-1,`dharaWall`),e.box(r,0,n.z0-.15,n.x1-n.x0+.6,.3,.3,{layer:Y.stoneBlock,color:`#d8d0c4`}),e.box(n.x0-.15,0,i+.2,.3,.3,n.z1-n.z0-.3,{layer:Y.stoneBlock,color:`#d8d0c4`}),e.box(n.x1+.15,0,i+.2,.3,.3,n.z1-n.z0-.3,{layer:Y.stoneBlock,color:`#d8d0c4`}),t.water={x0:o,x1:s,z0:c+.6,z1:c+2.2,y:a+.12}}}function gx(e,t,n,r,i=8,a=5,o=2){for(let s=0;s<o;s++){let o=i-s*1.4,c=a-s*1.4;e.box(n,s*.45,r,o,.45,c,{layers:{side:Y.brickOld,top:Y.stonePave},color:`#f0e4d8`,ao:.15,skip:`u`}),e.box(n,(s+1)*.45,r,o+.06,.06,c+.06,{layer:Y.stoneBlock,color:`#d0c8bc`,skip:`u`}),t.collision.add(n-o/2,r-c/2,n+o/2,r+c/2,(s+1)*.45+.06,-1,`dabali`)}}function _x(e,t){let{x:n,z:r}=t8.busStop;for(let t of[-1.6,1.6])e.box(n+t,0,r-.6,.12,2.5,.12,{layer:Y.shutter,color:`#3c6e9a`});e.box(n,2.5,r-.3,4,.1,1.6,{layer:Y.tin,color:`#ffffff`}),e.box(n,0,r-1.05,3.4,2.2,.06,{layer:Y.shutter,color:`#5a86aa`}),e.box(n,.45,r-.75,3,.08,.45,{layer:Y.woodPlank,color:`#ffffff`}),e.box(n+1.9,0,r+.4,.08,2.8,.08,{layer:Y.shutter,color:`#777`}),e.quad([n+1.6,2.4,r+.45],[.6,0,0],[0,.6,0],Y.signs,`#ffffff`,{normal:[0,0,1],fit:[0,.74,1,.51]}),t.collision.add(n-1.7,r-1.1,n+1.7,r-1,2.2,-1,`shelter`)}function vx(e,t){let n=new pb,{rng:r}=e;for(let i of t){let{x:t,z:a,r:o=4.5,chautara:s=!0}=i;s&&(n.box(t,0,a,4.2,.5,4.2,{layers:{side:Y.stoneBlock,top:Y.stonePave},color:`#f0e8dc`,ao:.2,skip:`u`}),e.collision.add(t-2.1,a-2.1,t+2.1,a+2.1,.5,-1,`chautara`)),n.lathe(t,0,a,[[.95,0],[.6,.6],[.45,2],[.5,3.4],[.75,4.2]],9,Y.woodPlank,`#8a7a6a`,{tile:2}),e.collision.addCircle(t,a,.7,10,`tree`);for(let e=0;e<5;e++){let i=e*1.3+r(),o=r.range(1.8,2.8);n.push(new U().makeTranslation(t,3.8,a).multiply(new U().makeRotationY(i)).multiply(new U().makeRotationZ(.9))),n.cylinder(0,0,0,.25,o,6,Y.woodPlank,`#7a6a5a`,{rTop:.1}),n.pop()}for(let e=0;e<26;e++){let e=r()*Math.PI*2,i=Math.sqrt(r())*o*.85,s=5.6+r.range(-.6,2.6)*(1-i/(o*1.2))+(o-i)*.25,c=new tp(r.range(1,1.7)*(o/4.5),1),l=c.attributes.position;for(let e=0;e<l.count;e++){let t=.78+r()*.36;l.setXYZ(e,l.getX(e)*t,l.getY(e)*t*.7,l.getZ(e)*t)}c.computeVertexNormals();let u=new W().setHSL(.22+r()*.07,.5+r()*.15,.3+r()*.12);n.addGeometry(c,Y.grass,u,new U().makeTranslation(t+Math.cos(e)*i,s,a+Math.sin(e)*i),.5)}}let i=new hc(n.build(),e.mat.world);i.castShadow=i.receiveShadow=!0,i.name=`trees`,e.scene.add(i)}function yx(e,t,n,r,i){for(let a=0;a<r;a++){let o=a/r,s=(a+1)/r;for(let r of[o,s])i.push(e.x+(t.x-e.x)*r,e.y+(t.y-e.y)*r-n*4*r*(1-r),e.z+(t.z-e.z)*r)}}function bx(e){let{rng:t}=e,n=new pb,r=[],i=(i,a)=>{let o=t.range(7.5,8.6);n.cylinder(i,0,a,.16,o,6,Y.concrete,`#bdb8ae`,{rTop:.09}),n.box(i,o-.8,a,1.4,.1,.1,{layer:Y.shutter,color:`#6a6a6a`});for(let e of[-.6,0,.6])n.box(i+e,o-.7,a,.06,.12,.06,{layer:Y.concrete,color:`#e8e8e0`});n.cylinder(i,o-2.3,a,.32,.25,8,Y.shutter,`#222222`,{rTop:.3}),t.chance(.18)&&n.box(i+.35,o-3.4,a,.5,.8,.45,{layer:Y.shutter,color:`#8a9090`}),e.collision.addCircle(i,a,.25,o,`pole`);let s={x:i,z:a,h:o,tops:[]};for(let e=0;e<5;e++)s.tops.push(new H(i+t.range(-.6,.6),o-.75-t.range(0,1.8),a+t.range(-.15,.15)));return r.push(s),s},a=[`mainStreet`,`asanNorth`,`southStreet`,`eastLane`,`westLane`,`busLane`,`galliWest`,`galliEast`,`northRoad`,`southRoad`,`westRoad`,`eastRoad`],o=[];for(let e of e8){if(!a.includes(e[4]))continue;let[n,r,s,c,l]=e,u=s-n>c-r,d=u?s-n:c-r,f=Math.max(2,Math.floor(d/17)),p=null;for(let e=0;e<=f;e++){let a=(e+.5)/(f+1),m=l.endsWith(`Road`)||e%2?1:-1,h=l.endsWith(`Road`)?.5:.35,g=u?n+a*d:m<0?n+h:s-h,_=u?m<0?r+h:c-h:r+a*d;if(l.endsWith(`Road`)&&Math.abs(_-43.5)<1.5)continue;let v=i(g,_);if(p)for(let e=0;e<5;e++)o.push([p.tops[e],v.tops[t.int(0,4)],t.range(.5,1.4)]);p=v}}for(let n of r){let i=e.houses.filter(e=>Math.hypot(e.cx-n.x,e.cz-n.z)<12);for(let e=0;e<t.int(1,4)&&i.length;e++){let e=t.pick(i),r=t.range(3,Math.min(8,e.H-.5)),a=new H(n.x-e.cx,0,n.z-e.cz).normalize(),s=new H(e.cx+a.x*(Math.max(e.W,e.D)*.5),r,e.cz+a.z*(Math.max(e.W,e.D)*.5));o.push([t.pick(n.tops),s,t.range(.3,.9)])}for(let e=0;e<2;e++){let e=t.pick(r),i=Math.hypot(e.x-n.x,e.z-n.z);e!==n&&i<26&&i>6&&o.push([t.pick(n.tops),t.pick(e.tops),t.range(.8,1.8)])}}let s=[];for(let[e,t,n]of o)yx(e,t,n,8,s);let c=new To;c.setAttribute(`position`,new G(s,3));let l=new yl(c,new sl({color:1381135,transparent:!0,opacity:.85}));l.name=`wires`,e.scene.add(l);let u=new hc(n.build(),e.mat.world);return u.castShadow=!0,u.receiveShadow=!0,u.name=`poles`,e.scene.add(u),e.poles=r,{poles:r,wires:l}}var xx=`
varying vec3 vDir;
void main() {
  vDir = normalize( position );
  vec4 p = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
  gl_Position = p.xyww; // always at the far plane
}`,Sx=`
uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uGroundCol;
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uMoonDir;
uniform float uStars; uniform float uTime; uniform float uCloud; uniform vec3 uCloudCol; uniform float uSunVis;
varying vec3 vDir;
float h21( vec2 p ) { p = fract( p * vec2( 123.34, 456.21 ) ); p += dot( p, p + 45.32 ); return fract( p.x * p.y ); }
float vnoise( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( h21( i ), h21( i + vec2( 1, 0 ) ), f.x ), mix( h21( i + vec2( 0, 1 ) ), h21( i + vec2( 1, 1 ) ), f.x ), f.y ); }
float fbm( vec2 p ) { float s = 0.0, a = 0.5; for ( int i = 0; i < 5; i++ ) { s += a * vnoise( p ); p *= 2.03; a *= 0.5; } return s; }
void main() {
  vec3 d = normalize( vDir );
  float h = d.y;
  vec3 col = mix( uHorizon, uZenith, pow( clamp( h, 0.0, 1.0 ), 0.55 ) );
  // warm band near the horizon toward the sun
  float sunAmt = max( dot( d, uSunDir ), 0.0 );
  col += uSunCol * pow( sunAmt, 6.0 ) * 0.35 * smoothstep( -0.1, 0.25, uSunDir.y + 0.15 );
  col = mix( col, uGroundCol, smoothstep( 0.0, -0.25, h ) );
  // sun disc + bloom halo
  col += uSunCol * ( pow( sunAmt, 1400.0 ) * 18.0 + pow( sunAmt, 90.0 ) * 0.6 ) * uSunVis;
  // stars
  if ( uStars > 0.01 && h > 0.0 ) {
    vec2 sp = d.xz / ( d.y + 0.35 ) * 160.0;
    vec2 cell = floor( sp );
    float r = h21( cell );
    float tw = 0.6 + 0.4 * sin( uTime * ( 1.0 + r * 3.0 ) + r * 40.0 );
    float star = step( 0.985, r ) * smoothstep( 0.35, 0.0, length( fract( sp ) - 0.5 ) ) * tw;
    col += vec3( 0.9, 0.95, 1.0 ) * star * uStars * smoothstep( 0.0, 0.3, h );
  }
  // moon
  float m = max( dot( d, uMoonDir ), 0.0 );
  col += vec3( 0.95, 0.95, 1.0 ) * ( smoothstep( 0.99965, 0.9998, m ) * 1.6 + pow( m, 200.0 ) * 0.15 ) * uStars;
  // clouds on a virtual plane
  if ( h > 0.0 ) {
    vec2 cp = d.xz / ( d.y + 0.12 ) * 1.6 + vec2( uTime * 0.006, uTime * 0.002 );
    float c = fbm( cp );
    float cov = smoothstep( 0.62 - uCloud * 0.25, 0.95, c );
    float lit = 0.75 + 0.5 * pow( sunAmt, 3.0 );
    vec3 cc = uCloudCol * lit;
    col = mix( col, cc, cov * smoothstep( 0.0, 0.18, h ) * 0.85 );
  }
  gl_FragColor = vec4( col, 1.0 );
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Cx(){let e={uZenith:{value:new W(.25,.5,.9)},uHorizon:{value:new W(.8,.85,.95)},uGroundCol:{value:new W(.5,.5,.5)},uSunDir:{value:new H(0,1,0)},uSunCol:{value:new W(1,1,1)},uMoonDir:{value:new H(0,-1,0)},uStars:{value:0},uTime:{value:0},uCloud:{value:.5},uCloudCol:{value:new W(1,1,1)},uSunVis:{value:1}},t=new gp({uniforms:e,vertexShader:xx,fragmentShader:Sx,side:1,depthWrite:!1,fog:!1}),n=new hc(new ap(3e3,32,16),t);return n.frustumCulled=!1,n.renderOrder=-10,n.name=`sky`,{mesh:n,uniforms:e}}var wx=`
attribute vec3 color;
varying vec3 vCol; varying vec3 vN; varying vec3 vW;
void main() {
  vCol = color; vN = normalize( mat3( modelMatrix ) * normal );
  vec4 w = modelMatrix * vec4( position, 1.0 ); vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Tx=`
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uSunI; uniform vec3 uAmb; uniform vec3 uHaze; uniform float uHazeAmt; uniform float uHazeNear; uniform float uHazeFar;
uniform float uSnowGlow; uniform float uNight;
varying vec3 vCol; varying vec3 vN; varying vec3 vW;
void main() {
  float ndl = max( dot( normalize( vN ), uSunDir ), 0.0 );
  vec3 c = vCol * ( uAmb * 1.35 + uSunCol * uSunI * ndl * 0.42 );
  float snow = smoothstep( 0.8, 0.95, vCol.b );
  c += vec3( 1.0, 0.55, 0.45 ) * snow * uSnowGlow * ndl * 0.6; // alpenglow
  c *= 1.0 - uNight * 0.45;
  float dist = length( vW.xz - cameraPosition.xz );
  float hz = clamp( ( dist - uHazeNear ) / ( uHazeFar - uHazeNear ), 0.0, 1.0 );
  float low = 1.0 - smoothstep( 0.0, 520.0, vW.y );
  c = mix( c, uHaze, clamp( hz * uHazeAmt + low * 0.25 * uHazeAmt, 0.0, 0.95 ) );
  gl_FragColor = vec4( c, 1.0 );
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Ex({a0:e,a1:t,r0:n,r1:r,segA:i,segR:a,height:o,seed:s,colorFn:c,floorY:l=-4,sharp:u=1,freq:d=6}){let f=[],p=[],m=(c,f)=>{let p=e+(t-e)*(c/i),m=f/a,h=n+(r-n)*m,g=Math.sin(Math.PI*Math.min(1,m*1.15))**.8,_=b3(p*d,m*2.5,5,s),v=1-Math.abs(b3(p*d*.55+10,m*1.5,4,s+5)*2-1),y=Math.max(0,(_*.55+v**+u*.6)*o*g-o*.08);return[Math.cos(p)*h,l+y,Math.sin(p)*h,y/o,m,p]},h=[];for(let e=0;e<=i;e++){h.push([]);for(let t=0;t<=a;t++)h[e].push(m(e,t))}for(let e=0;e<i;e++)for(let t=0;t<a;t++){let n=[h[e][t],h[e+1][t],h[e+1][t+1],h[e][t+1]];for(let e of[[0,2,1],[0,3,2]])for(let t of e){let e=n[t];f.push(e[0],e[1],e[2]);let r=c(e[3],e[4],e[5],e[1]);p.push(r.r,r.g,r.b)}}let g=new To;return g.setAttribute(`position`,new G(f,3)),g.setAttribute(`color`,new G(p,3)),g.computeVertexNormals(),g}function e5(e){let t=g3(77),n={uSunDir:{value:new H(0,1,0)},uSunCol:{value:new W(1,1,1)},uSunI:{value:3},uAmb:{value:new W(.5,.55,.6)},uHaze:{value:new W(.8,.85,.9)},uHazeAmt:{value:.75},uHazeNear:{value:200},uHazeFar:{value:2600},uSnowGlow:{value:0},uNight:{value:0}},r=(e={})=>new gp({uniforms:{...n,...e},vertexShader:wx,fragmentShader:Tx,fog:!1}),i=new W,a=new hc(Ex({a0:0,a1:Math.PI*2,r0:340,r1:950,segA:300,segR:22,height:250,seed:3,sharp:1.3,colorFn:(e,n,r)=>{let a=e<.4&&b3(r*60,n*20,2,7)>.55;if(e<.3&&b3(r*40,n*8,2,9)>.62)return i.setRGB(.78+t()*.15,.66,.56);if(a)return i.setRGB(.46+t()*.1,.54+t()*.08,.26);let o=b3(r*30,n*6,3,4);return i.setRGB(.12+o*.1+t()*.03,.26+o*.12+t()*.04,.12+o*.04)}}),r({uHazeAmt:{value:.5},uHazeNear:{value:250},uHazeFar:{value:1400}}));a.name=`hills`;let o=new hc(Ex({a0:-Math.PI*.9,a1:-Math.PI*.1,r0:1800,r1:2900,segA:320,segR:14,height:1150,seed:11,sharp:1.6,floorY:-60,freq:4.5,colorFn:e=>e>.3+t()*.05?i.setRGB(.96,.97,1):i.setRGB(.36+e*.2,.4+e*.2,.5+e*.2)}),r({uHazeAmt:{value:.3},uHazeNear:{value:1200},uHazeFar:{value:3400}}));return o.name=`himalaya`,e.add(a,o),a.frustumCulled=o.frustumCulled=!1,{uniforms:n,meshes:[a,o]}}var t5=8,n5=class{constructor(){this.boxes=[],this.hash=new Map,this.circles=[],this._q=[],this._stamp=0}key(e,t){return e*73856093^t*19349663}add(e,t,n,r,i,a=-5,o){let s={x0:Math.min(e,n),z0:Math.min(t,r),x1:Math.max(e,n),z1:Math.max(t,r),y0:a,y1:i,tag:o,stamp:0};this.boxes.push(s);for(let e=Math.floor(s.x0/t5);e<=Math.floor(s.x1/t5);e++)for(let t=Math.floor(s.z0/t5);t<=Math.floor(s.z1/t5);t++){let n=this.key(e,t);this.hash.has(n)||this.hash.set(n,[]),this.hash.get(n).push(s)}return s}addRotated(e,t,n,r,i,a,o=-5,s){let c=Math.abs(Math.cos(i)),l=Math.abs(Math.sin(i)),u=(n*c+r*l)/2,d=(n*l+r*c)/2;return this.add(e-u,t-d,e+u,t+d,a,o,s)}query(e,t,n,r){let i=this._q;i.length=0;let a=++this._stamp;for(let o=Math.floor(e/t5);o<=Math.floor(n/t5);o++)for(let e=Math.floor(t/t5);e<=Math.floor(r/t5);e++){let t=this.hash.get(this.key(o,e));if(t)for(let e of t)e.stamp!==a&&(e.stamp=a,i.push(e))}return i}baseGround(e,t){for(let n of n8)if(e>n.x0&&e<n.x1&&t>n.z0&&t<n.z1){let r=Math.min(e-n.x0,n.x1-e,t-n.z0,n.z1-t);return-Math.min(n.steps,Math.floor(r/n.stepW)+1)*n.stepH}return 0}groundAt(e,t,n,r=.55){let i=this.baseGround(e,t),a=this.query(e,t,e,t);for(let o of a)e>=o.x0&&e<=o.x1&&t>=o.z0&&t<=o.z1&&o.y1<=n+r&&o.y1>i&&(i=o.y1);return i}resolve(e,t,n,r=1.7,i=.55){let a=!1;for(let o=0;o<3;o++){let o=this.query(e.x-t,e.z-t,e.x+t,e.z+t),s=!1;for(let c of o){if(c.y1<=n+i||c.y0>=n+r)continue;let o=Math.max(c.x0,Math.min(e.x,c.x1)),l=Math.max(c.z0,Math.min(e.z,c.z1)),u=e.x-o,d=e.z-l,f=u*u+d*d;if(!(f>=t*t)){if(f>1e-8){let n=Math.sqrt(f),r=t-n;e.x+=u/n*r,e.z+=d/n*r}else{let n=e.x-c.x0,r=c.x1-e.x,i=e.z-c.z0,a=c.z1-e.z,o=Math.min(n,r,i,a);o===n?e.x=c.x0-t:o===r?e.x=c.x1+t:e.z=o===i?c.z0-t:c.z1+t}a=s=!0}}for(let r of this.circles){if(r.y1<=n+i)continue;let o=e.x-r.x,c=e.z-r.z,l=o*o+c*c,u=r.r+t;if(l<u*u&&l>1e-8){let t=Math.sqrt(l);e.x+=o/t*(u-t),e.z+=c/t*(u-t),a=s=!0}}if(!s)break}return a}addCircle(e,t,n,r,i){let a={x:e,z:t,r:n,y1:r,tag:i};return this.circles.push(a),a}raycast(e,t,n,r,i,a,o){let s=e+r*o,c=n+a*o,l=this.query(Math.min(e,s),Math.min(n,c),Math.max(e,s),Math.max(n,c)),u=o,d=1/(r||1e-9),f=1/(i||1e-9),p=1/(a||1e-9);for(let r of l){if(r.cam===!1)continue;let i=(r.x0-e)*d,a=(r.x1-e)*d,o=Math.min(i,a),s=Math.max(i,a);i=(r.y0-t)*f,a=(r.y1-t)*f,o=Math.max(o,Math.min(i,a)),s=Math.min(s,Math.max(i,a)),i=(r.z0-n)*p,a=(r.z1-n)*p,o=Math.max(o,Math.min(i,a)),(s=Math.min(s,Math.max(i,a)))>=Math.max(0,o)&&o<u&&o>0&&(u=o)}return u}};function r5(){let e=new pb;e.uvJitter=!1;let t=t=>{e.push(new U().makeTranslation(0,.3,t).multiply(new U().makeRotationZ(Math.PI/2))),e.cylinder(0,-.05,0,.3,.1,10,Y.shutter,`#1c1c1c`,{cap:!0}),e.pop()};return t(.62),t(-.62),e.box(0,.38,0,.22,.32,.9,{layer:Y.shutter,color:`#ffffff`}),e.box(0,.7,-.18,.26,.1,.6,{layer:Y.cloth,color:`#202020`}),e.box(0,.72,.25,.24,.18,.3,{layer:Y.shutter,color:`#ffffff`}),e.box(0,.45,.62,.06,.55,.06,{layer:Y.shutter,color:`#888888`}),e.box(0,1,.58,.6,.04,.04,{layer:Y.shutter,color:`#333333`}),e.box(0,.86,.66,.16,.14,.1,{layer:Y.shutter,color:`#ffffff`}),e.box(.1,.25,-.35,.06,.06,.5,{layer:Y.gold,color:`#bbbbbb`}),e.build()}function i5(){let e=new pb;for(let t=0;t<3;t++)e.box(0,t*.3,0,.5,.29,.38,{layer:Y.shutter,color:`#ffffff`});return e.build()}function a5(){let e=new pb;return e.cylinder(0,0,0,.17,.42,8,Y.concrete,`#ffffff`,{rTop:.14}),e.cylinder(0,.42,0,.16,.03,8,Y.concrete,`#ffffff`,{cap:!0}),e.build()}function o5(){let e=new pb;return e.lathe(0,0,0,[[.14,0],[.16,.05],[.16,.45],[.1,.55],[.04,.58],[.04,.65]],10,Y.shutter,`#c0281e`),e.build()}function s5(){let e=new pb;return e.box(0,0,0,.9,.35,.7,{layers:{side:Y.stoneBlock,top:Y.stoneBlock},color:`#bdb5a8`}),e.box(0,.35,-.1,.6,.7,.45,{layer:Y.stoneBlock,color:`#aaa294`}),e.frustum(0,1.05,-.1,.75,.6,.1,.1,.35,Y.stoneBlock,`#9a9284`),e.box(0,.42,.14,.3,.42,.06,{layer:Y.stoneBlock,color:`#c03020`}),e.box(0,.36,.25,.5,.04,.16,{layer:Y.cloth,color:`#f5a020`}),e.build()}function c5(){let e=new pb;return e.lathe(0,0,0,[[.13,0],[.17,.32],[.175,.33]],10,Y.concrete,`#ffffff`),e.build()}function l5(e,t){e.define(`moto`,r5(),t),e.define(`crates`,i5(),t),e.define(`stool`,a5(),t),e.define(`gas`,o5(),t),e.define(`shrine`,s5(),t),e.define(`bucket`,c5(),t)}var u5=[`#b01818`,`#1a1a1a`,`#1d4f9a`,`#d9d9d9`,`#2a2a2a`,`#8a1a3a`,`#1a6a3a`],d5=[`#2a7ad0`,`#d83a2a`,`#2aa050`,`#e8c020`,`#e87a20`];function f5(e){let{rng:t,inst:n,anchors:r,collision:i}=e,a=(e,t)=>[e.x+Math.sin(e.ry)*t,e.z+Math.cos(e.ry)*t];for(let e of r.shops){if(e.house.isHome)continue;let r=t(),a=t.chance(.5)?1:-1,o=(e.w/2+.3)*a,s=e.x+Math.cos(e.ry)*o,c=e.z-Math.sin(e.ry)*o,[l,u]=[Math.sin(e.ry)*.45,Math.cos(e.ry)*.45];r<.25?(n.add(`crates`,Tb(s+l,0,c+u,e.ry+t.range(-.3,.3)),t.pick(d5)),i.addCircle(s+l,c+u,.35,.9,`clutter`)):r<.42?(n.add(`stool`,Tb(s+l,0,c+u,0),t.pick(d5)),n.add(`stool`,Tb(s+l*1.4+.5,0,c+u*1.4,0),t.pick(d5))):r<.52?(n.add(`gas`,Tb(s+l*.5,0,c+u*.5,0),null),n.add(`gas`,Tb(s+l*.5+.35,0,c+u*.5,0),null)):r<.6&&n.add(`bucket`,Tb(s+l,0,c+u,0),t.pick(d5))}for(let o of r.shops.concat(r.doors)){if(o.house.isHome||!t.chance(.22))continue;let[r,s]=a(o,1.3);e.grid.isWalk(r,s)&&e.grid.isWalk(r+Math.sin(o.ry)*3.5,s+Math.cos(o.ry)*3.5)&&(i.query(r-1,s-1,r+1,s+1).some(e=>e.tag!==`house`&&e.tag!==`filler`&&e.tag!==`bound`)||p5(i,r,s,1.2)||(n.add(`moto`,Tb(r,0,s,o.ry+Math.PI+t.range(-.25,.25)),t.pick(u5)),i.addCircle(r,s,.55,1.1,`moto`)))}let o=0;for(let a of r.doors){if(o>14||a.house.isHome||!t.chance(.12))continue;let r=a.w/2+.75,s=a.x+Math.cos(a.ry)*r+Math.sin(a.ry)*.4,c=a.z-Math.sin(a.ry)*r+Math.cos(a.ry)*.4;p5(i,s,c,1)||(n.add(`shrine`,Tb(s,0,c,a.ry),null),i.addCircle(s,c,.5,1.4,`shrine`),e.shrines.push({x:s,z:c,ry:a.ry}),o++)}}function p5(e,t,n,r){return e.circles.some(e=>Math.hypot(e.x-t,e.z-n)<r+e.r)}async function m5(e,t){let{scene:n,renderer:r,quality:i}=e,a=async(e,n)=>{t?.(e,n),await new Promise(e=>setTimeout(e,0))};await a(`Painting bricks, wood and stone…`,.05);let o=rb(i.texSize,r);e.texArray=o.tex,await a(`Laying out the streets…`,.35);let s=sb(o.tex,{bump:i.name!==`low`}),c=sb(o.tex,{bump:!1,extra:{side:2}});e.uniforms.uTime=e.uniforms.uTime||{value:0},h5(c,e.uniforms);let l=m8(e.uniforms),u={scene:n,rng:g3(1977),collision:new n5,chunks:new yb(40),inst:new bb,mat:{world:s,flag:c,glass:l},houses:[],spouts:[],anchors:{doors:[],shops:[],sills:[],roofLines:[],roofs:[]},strings:new sx,shrines:[]};e.mat=u.mat,e.collision=u.collision,S8(u.inst,s,l),u.inst.define(`bell`,ex(),s,{castShadow:!1}),u.inst.define(`wheel`,dx(),s),u.inst.define(`flag`,ax(),c,{castShadow:!1}),l5(u.inst,s),await a(`Building Newari houses…`,.45),C8(u),await a(`Raising the pagoda and the stupa…`,.65),e.temple=rx(u,t8.temple.x,t8.temple.z),e.asanTemple=rx(u,t8.asan.x,t8.asan.z,{steps:3,base:6.5,lions:!1,scale:.62,tiers:[{body:4.2,h:3,roofW:8.2,roofTop:3.4,roofH:1.8},{body:3,h:1.8,roofW:5.6,roofTop:.8,roofH:2}]}),e.stupa=ux(u,t8.stupa.x,t8.stupa.z),mx(u);let d=new vp({color:1853008,roughness:.06,metalness:.25,transparent:!0,opacity:.93}),f=u.water,p=new hc(new rp(f.x1-f.x0-.1,f.z1-f.z0),d);p.rotation.x=-Math.PI/2,p.position.set((f.x0+f.x1)/2,f.y,(f.z0+f.z1)/2),p.receiveShadow=!0,n.add(p);let m=new vp({color:0xbfe6f0,roughness:.1,transparent:!0,opacity:.55,emissive:2113608,emissiveIntensity:.3});for(let e of u.spouts){let t=new hc(new su(.045,.07,e.y-f.y,6,1,!0),m);t.position.set(e.x,(e.y+f.y)/2,e.z),n.add(t)}vx(u,[{x:20,z:14},{x:-20,z:-14.5,r:4},{x:-54,z:-10.5,r:3.8},{x:8,z:-70,r:3.4,chautara:!0},{x:37,z:1.5,r:3,chautara:!1}]),await a(`Stringing the wires…`,.75),bx(u),f5(u),e.shrines=u.shrines;let h=g3(9);for(let e of u.houses){if(!h.chance(.06)||e.isHome)continue;let t=u.houses[h.int(0,u.houses.length-1)],n=Math.hypot(t.cx-e.cx,t.cz-e.cz);n<8||n>22||cx(u.inst,u.strings,new H(e.cx,e.H+1.5,e.cz),new H(t.cx,t.H+1.2,t.cz),1)}let g=u.strings.build();g.name=`strings`,n.add(g),e.inst=u.inst.finalize(n),e.chunks=u.chunks.finalize(n,{w:s}),e.anchors=u.anchors,e.houses=u.houses,e.home=u.home,e.spouts=u.spouts,e.water=u.water,e.worldCtx=u,await a(`Painting the sky and the Himalaya…`,.85),e.sky=Cx(),n.add(e.sky.mesh),e.terrain=e5(n),T8(n,s,g3(55),Eb);let _=u.collision;_.add(Eb.x0-5,Eb.z0-5,Eb.x1+5,Eb.z0,50,-5,`bound`),_.add(Eb.x0-5,Eb.z1,Eb.x1+5,Eb.z1+5,50,-5,`bound`),_.add(Eb.x0-5,Eb.z0,Eb.x0,Eb.z1,50,-5,`bound`),_.add(Eb.x1,Eb.z0,Eb.x1+5,Eb.z1,50,-5,`bound`);for(let e of _.boxes)e.tag===`bound`&&(e.cam=!1);return u}function h5(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=e=>{n(e),e.uniforms.uTime=t.uTime,e.uniforms.uWind=t.uWind,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime; uniform float uWind;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
{
  #ifdef USE_INSTANCING
  vec3 ip = instanceMatrix[3].xyz;
  #else
  vec3 ip = vec3(0.0);
  #endif
  float hang = clamp( -position.y / 0.32, 0.0, 1.0 );
  float w = sin( uTime * 6.0 + ip.x * 0.7 + ip.z * 0.9 + position.x * 9.0 ) * 0.07 + sin( uTime * 11.0 + ip.x * 1.3 ) * 0.025;
  transformed.z += w * hang * ( 0.6 + uWind );
  transformed.x += cos( uTime * 4.0 + ip.z ) * 0.02 * hang * uWind;
}`)},e.customProgramCacheKey=()=>`edk-flag`}var g5=[{h:5.5,el:-4,sun:[1,.45,.3],si:.4,zen:[.1,.14,.3],hor:[.6,.42,.45],hs:[.45,.5,.7],hg:[.3,.25,.25],hi:.7,fog:[.55,.45,.5],fd:.0058,exp:1,night:.6,cl:.45},{h:6.2,el:3,sun:[1,.58,.34],si:1.6,zen:[.28,.38,.62],hor:[1,.7,.52],hs:[.6,.62,.78],hg:[.5,.38,.3],hi:.8,fog:[.94,.74,.6],fd:.0062,exp:1,night:.1,cl:.45},{h:7.5,el:16,sun:[1,.8,.56],si:2.9,zen:[.22,.45,.88],hor:[1,.86,.7],hs:[.62,.7,.85],hg:[.55,.45,.35],hi:.85,fog:[.95,.85,.74],fd:.0052,exp:1,night:0,cl:.4},{h:10,el:42,sun:[1,.95,.86],si:3.3,zen:[.16,.42,.9],hor:[.72,.84,.96],hs:[.62,.72,.9],hg:[.55,.48,.4],hi:.85,fog:[.8,.86,.93],fd:.0042,exp:.95,night:0,cl:.5},{h:12.5,el:58,sun:[1,.97,.92],si:3.4,zen:[.14,.38,.86],hor:[.7,.82,.95],hs:[.62,.72,.9],hg:[.56,.5,.42],hi:.85,fog:[.78,.85,.93],fd:.004,exp:.92,night:0,cl:.55},{h:15,el:38,sun:[1,.92,.78],si:3.2,zen:[.16,.4,.84],hor:[.8,.85,.92],hs:[.62,.7,.86],hg:[.56,.48,.4],hi:.85,fog:[.85,.85,.88],fd:.0044,exp:.95,night:0,cl:.5},{h:16.6,el:16,sun:[1,.74,.46],si:2.8,zen:[.32,.46,.78],hor:[1,.76,.54],hs:[.6,.62,.78],hg:[.56,.42,.32],hi:.8,fog:[.96,.76,.6],fd:.005,exp:1,night:0,cl:.45},{h:17.5,el:4,sun:[1,.46,.18],si:2.6,zen:[.3,.32,.6],hor:[1,.55,.32],hs:[.55,.5,.7],hg:[.5,.34,.28],hi:.75,fog:[.95,.6,.45],fd:.0058,exp:1.05,night:.15,cl:.4},{h:18.2,el:-3,sun:[.95,.38,.3],si:.5,zen:[.16,.18,.42],hor:[.75,.4,.42],hs:[.4,.42,.65],hg:[.3,.24,.26],hi:.7,fog:[.55,.38,.45],fd:.006,exp:1.1,night:.55,cl:.35},{h:19,el:-10,sun:[.5,.6,1],si:.28,zen:[.04,.07,.2],hor:[.16,.18,.36],hs:[.3,.36,.62],hg:[.16,.14,.2],hi:.7,fog:[.12,.14,.28],fd:.0058,exp:1.2,night:.92,cl:.25},{h:20,el:-20,sun:[.5,.6,1],si:.26,zen:[.025,.045,.14],hor:[.1,.12,.27],hs:[.26,.32,.58],hg:[.14,.12,.18],hi:.7,fog:[.08,.1,.22],fd:.0055,exp:1.25,night:1,cl:.2},{h:23.5,el:-30,sun:[.5,.6,1],si:.24,zen:[.02,.035,.11],hor:[.08,.1,.22],hs:[.24,.3,.54],hg:[.12,.1,.16],hi:.65,fog:[.07,.08,.19],fd:.0055,exp:1.25,night:1,cl:.2}];function _5(e){let t=0;for(;t<g5.length-2&&e>g5[t+1].h;)t++;let n=g5[t],r=g5[t+1],i=t3(0,1,E4((e-n.h)/(r.h-n.h),0,1)),a={};for(let e in n)a[e]=Array.isArray(n[e])?n[e].map((t,n)=>t+(r[e][n]-t)*i):n[e]+(r[e]-n[e])*i;return a}var v5=class{constructor(e){this.game=e;let{scene:t}=e;this.sun=new oh(0xffffff,3),this.sun.castShadow=!0,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.035,t.add(this.sun,this.sun.target),this.hemi=new gm(0xbcd0ff,8413248,.8),t.add(this.hemi),t.fog=new ra(0xc8d4e0,.004),this.sunDir=new H,this.moonDir=new H(-.4,.55,.35).normalize(),this.night=0,this.override=null,this._p=null,this.pmrem=new Tg(e.renderer),this.envScene=new ia;let n=new hc(new ap(10,24,12),e.sky.mesh.material);this.envScene.add(n),this.envHour=-10,this.envRT=null}refreshEnv(e){if(Math.abs(e-this.envHour)<.2&&this.envRT)return;this.envHour=e;let t=this.envRT;this.envRT=this.pmrem.fromScene(this.envScene,0,.5,100,{size:128}),this.game.scene.environment=this.envRT.texture,t&&t.dispose()}setShadowQuality(e){let t=this.sun.shadow;t.mapSize.set(e.shadowSize,e.shadowSize),t.radius=e.shadowRadius,t.blurSamples=8;let n=e.shadowRange;Object.assign(t.camera,{left:-n,right:n,top:n,bottom:-n,near:1,far:400}),t.camera.updateProjectionMatrix(),this.range=n,t.map&&(t.map.dispose(),t.map=null),this.sun.castShadow=e.shadows}update(e,t,n){let r=_5(e);this._p=r;let i=this.game,a=Tn.degToRad(r.el),o=Tn.lerp(.05,Math.PI-.05,E4((e-5.8)/(18.4-5.8),0,1));this.sunDir.set(Math.cos(a)*Math.cos(o)*.9,Math.sin(a),Math.cos(a)*Math.sin(o)*.9+.25).normalize(),this.night=r.night;let s=r.el>-1?this.sunDir:this.moonDir,c=(r.el,r.si),l=2*(this.range||60)/(this.sun.shadow.mapSize.x||2048),u=Math.round(t.x/l)*l,d=Math.round(t.z/l)*l;this.sun.target.position.set(u,0,d),this.sun.position.set(u+s.x*150,s.y*150+2,d+s.z*150),this.sun.target.updateMatrixWorld(),this.sun.color.setRGB(...r.sun),this.sun.intensity=c,this.hemi.color.setRGB(...r.hs),this.hemi.groundColor.setRGB(...r.hg),this.hemi.intensity=r.hi,i.scene.fog.color.setRGB(...r.fog),i.scene.fog.density=r.fd*(i.fogScale??1)/(1+Math.max(0,i.camera.position.y-15)/30),i.renderer.toneMappingExposure=r.exp*(i.exposureScale??1);let f=i.sky.uniforms;f.uZenith.value.setRGB(...r.zen),f.uHorizon.value.setRGB(...r.hor),f.uGroundCol.value.setRGB(...r.fog),f.uSunDir.value.copy(this.sunDir),f.uSunCol.value.setRGB(...r.sun),f.uSunVis.value=t3(-6,1,r.el),f.uMoonDir.value.copy(this.moonDir),f.uStars.value=t3(.4,1,r.night),f.uCloud.value=r.cl,f.uCloudCol.value.setRGB(...r.hor).lerp(new W(1,1,1),r.night>.5?.1:.55).multiplyScalar(r.night>.5?.45:1);let p=i.terrain.uniforms;p.uSunDir.value.copy(s),p.uSunCol.value.setRGB(...r.sun),p.uSunI.value=c,p.uAmb.value.setRGB(...r.hs).multiplyScalar(r.hi*.55),p.uHaze.value.setRGB(...r.hor).lerp(new W(...r.fog),.5),p.uSnowGlow.value=t3(10,2,Math.abs(r.el-4))*+(r.el>-4),p.uNight.value=r.night,i.uniforms.uNight.value=r.night,i.scene.environmentIntensity=(.32+.48*(1-r.night))*(i.envScale??1),this.refreshEnv(e);let m=i.engine.bloom;m&&(m.threshold=2.6-1.9*r.night,i.engine.bloomStrength=.35+.55*r.night)}};function y5(e,t,n,r,i,a=!1){let o=new au(1,i,1,1,1,1),s=o.attributes.position;for(let o=0;o<s.count;o++){let c=s.getY(o),l=(c+i/2)/i,u=t+(e-t)*l,d=r+(n-r)*l;s.setXYZ(o,s.getX(o)*u,a?c+i/2:c-i/2,s.getZ(o)*d)}return o.computeVertexNormals(),o}function b5(e,t,n,r=!0){let i=new pd,a=e/2,o=n/2,s=Math.min(e,n)*.22;i.moveTo(-a+s,-o),i.lineTo(a-s,-o),i.lineTo(a,-o+s),i.lineTo(a,o-s),i.lineTo(a-s,o),i.lineTo(-a+s,o),i.lineTo(-a,o-s),i.lineTo(-a,-o+s);let c=new Tf(i,{depth:t,bevelEnabled:!1});return c.rotateX(-Math.PI/2),r||c.translate(0,-t,0),c.computeVertexNormals(),c}function x5(e,t,n,r=8,i=!1){let a=new su(e,t,n,r,1,!0);return a.translate(0,i?n/2:-n/2,0),a}function S5(){let e={};return e.pelvis=b5(.34,.2,.2,!1),e.torso=(()=>{let e=b5(.38,.5,.22,!0),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getY(e),r=.82+.18*Math.min(1,n/.38);t.setX(e,t.getX(e)*r)}return e.computeVertexNormals(),e})(),e.neck=y5(.1,.11,.1,.11,.1,!0),e.head=(()=>{let e=new ap(.135,14,10);e.scale(.9,1.1,1);let t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getY(e);if(n<0){let r=1+n*1.6;t.setX(e,t.getX(e)*r),t.setZ(e,t.getZ(e)*(1+n*.8))}}e.computeVertexNormals(),e.translate(0,.14,.01);let n=new ap(.03,6,5);n.scale(.5,1,.8),n.translate(-.122,.14,0);let r=n.clone();return r.translate(.244,0,0),C5([e,n,r])})(),e.nose=(()=>{let e=new cu(.025,.06,4);return e.rotateX(Math.PI/2),e.translate(0,.12,.135),e})(),e.eyes=(()=>{let e=new au(.04,.022,.01);e.translate(-.048,.165,.128);let t=e.clone();return t.translate(.096,0,0),C5([e,t])})(),e.brows=(()=>{let e=new au(.055,.012,.012);e.translate(-.05,.2,.126);let t=e.clone();return t.translate(.1,0,0),C5([e,t])})(),e.mouth=(()=>{let e=new au(.06,.012,.01);return e.translate(0,.075,.122),e})(),e.tika=(()=>{let e=new au(.04,.05,.01);return e.translate(0,.215,.124),e})(),e.hairShort=(()=>{let e=new ap(.146,12,8,0,Math.PI*2,0,Math.PI*.56);return e.scale(.96,1,1.08),e.rotateX(-.26),e.translate(0,.168,-.008),e})(),e.hairLong=(()=>{let e=new ap(.149,12,8,0,Math.PI*2,0,Math.PI*.6);e.scale(.98,1.05,1.08),e.rotateX(-.5),e.translate(0,.16,-.012);let t=y5(.06,.04,.05,.035,.42);return t.translate(0,.12,-.12),C5([e,t])})(),e.hairBun=(()=>{let e=new ap(.148,12,8,0,Math.PI*2,0,Math.PI*.58);e.scale(.96,1,1.06),e.rotateX(-.45),e.translate(0,.16,-.01);let t=new ap(.07,6,5);return t.translate(0,.2,-.14),C5([e,t])})(),e.topi=(()=>{let e=new su(.128,.146,.085,10,1),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e);r>0&&t.setY(e,r+n*.18+.01)}return e.computeVertexNormals(),e.translate(0,.27,-.005),e.rotateX(-.08),e})(),e.upperArm=y5(.1,.085,.1,.085,.3),e.foreArm=y5(.085,.07,.085,.07,.27),e.hand=(()=>{let e=new au(.075,.1,.045);return e.translate(0,-.05,0),e})(),e.thigh=y5(.15,.12,.15,.12,.44),e.shin=y5(.12,.09,.12,.09,.42),e.foot=(()=>{let e=new au(.1,.07,.24);return e.translate(0,-.035,.05),e})(),e.daura=x5(.21,.29,.62,8),e.kurta=x5(.21,.3,.68,8),e.saree=x5(.2,.3,.92,10),e.pallu=(()=>{let e=new au(.1,.62,.25);return e.rotateZ(.55),e.translate(.02,.28,0),e})(),e.vest=b5(.41,.4,.25,!0),e.jacket=b5(.43,.48,.26,!0),e.shawl=(()=>{let e=new sp(.17,.05,5,10,Math.PI*1.4);return e.rotateX(Math.PI/2),e.rotateZ(Math.PI),e.translate(0,.45,.02),e})(),e.garland=(()=>{let e=new sp(.17,.035,5,14);return e.rotateX(Math.PI/2+.35),e.translate(0,.36,.05),e})(),e.cup=(()=>{let e=new su(.035,.028,.08,7);return e.translate(0,-.1,.04),e})(),e.bag=(()=>{let e=new au(.22,.25,.1);return e.translate(0,-.25,0),e})(),e.madal=(()=>{let e=new su(.11,.11,.5,10);e.rotateZ(Math.PI/2);let t=e.attributes.position;for(let e=0;e<t.count;e++){let n=1+.25*(1-(t.getX(e)/.25)**2);t.setY(e,t.getY(e)*n),t.setZ(e,t.getZ(e)*n)}return e.computeVertexNormals(),e.translate(0,.02,.2),e})(),e}function C5(e){let t=[],n=[],r=[],i=0;for(let a of e){let e=(a.index,a),o=e.attributes.position,s=e.attributes.normal;for(let e=0;e<o.count;e++)t.push(o.getX(e),o.getY(e),o.getZ(e)),n.push(s.getX(e),s.getY(e),s.getZ(e));if(e.index)for(let t=0;t<e.index.count;t++)r.push(e.index.getX(t)+i);else for(let e=0;e<o.count;e++)r.push(e+i);i+=o.count}let a=new To;return a.setAttribute(`position`,new G(t,3)),a.setAttribute(`normal`,new G(n,3)),a.setIndex(r),a}var w5=[[`root`,null,[0,0,0]],[`hips`,`root`,[0,.94,0]],[`spine`,`hips`,[0,0,0]],[`neck`,`spine`,[0,.5,0]],[`head`,`neck`,[0,.08,0]],[`shL`,`spine`,[-.215,.46,0]],[`elL`,`shL`,[0,-.3,0]],[`haL`,`elL`,[0,-.27,0]],[`shR`,`spine`,[.215,.46,0]],[`elR`,`shR`,[0,-.3,0]],[`haR`,`elR`,[0,-.27,0]],[`hipL`,`hips`,[-.095,-.06,0]],[`knL`,`hipL`,[0,-.44,0]],[`anL`,`knL`,[0,-.42,0]],[`hipR`,`hips`,[.095,-.06,0]],[`knR`,`hipR`,[0,-.44,0]],[`anR`,`knR`,[0,-.42,0]]],Q=Object.fromEntries(w5.map((e,t)=>[e[0],t])),T5=[[`pelvis`,`hips`,`legs`],[`torso`,`spine`,`top`],[`neck`,`neck`,`skin`],[`head`,`head`,`skin`],[`nose`,`head`,`skin`],[`eyes`,`head`,`dark`],[`brows`,`head`,`hair`],[`mouth`,`head`,`lip`],[`upperArm`,`shL`,`sleeve`],[`foreArm`,`elL`,`arm`],[`hand`,`haL`,`skin`],[`upperArm`,`shR`,`sleeve`],[`foreArm`,`elR`,`arm`],[`hand`,`haR`,`skin`],[`thigh`,`hipL`,`legs`],[`shin`,`knL`,`legs`],[`foot`,`anL`,`shoes`],[`thigh`,`hipR`,`legs`],[`shin`,`knR`,`legs`],[`foot`,`anR`,`shoes`],[`tika`,`head`,`tika`],[`garland`,`spine`,`garland`]],E5={player:{extra:[[`jacket`,`spine`,`jacket`],[`hairShort`,`head`,`hair`]],colors:{top:`#f2f0ea`,sleeve:`#7a2430`,arm:`#7a2430`,legs:`#2f4466`,shoes:`#e8e8e8`,jacket:`#7a2430`}},daura:{extra:[[`daura`,`hips`,`top`],[`vest`,`spine`,`vest`],[`topi`,`head`,`topi`],[`hairShort`,`head`,`hair`]],colors:{top:`#efe6d2`,sleeve:`#efe6d2`,arm:`#efe6d2`,legs:`#e9e0cc`,shoes:`#2a2018`,vest:`#2b2b33`,topi:`#ffffff`}},kurtaW:{extra:[[`kurta`,`hips`,`top`],[`shawl`,`spine`,`shawl`],[`hairLong`,`head`,`hair`]],colors:{shoes:`#6a3a2a`}},saree:{extra:[[`saree`,`hips`,`top`],[`pallu`,`spine`,`top`],[`hairBun`,`head`,`hair`]],colors:{shoes:`#7a4a30`}},jacketM:{extra:[[`jacket`,`spine`,`jacket`],[`hairShort`,`head`,`hair`]],colors:{}},kurtaM:{extra:[[`kurta`,`hips`,`top`],[`hairShort`,`head`,`hair`]],colors:{}},schoolkid:{extra:[[`hairShort`,`head`,`hair`]],colors:{top:`#e8eef8`,sleeve:`#e8eef8`,arm:`#e8eef8`,legs:`#24345a`,shoes:`#222`}}},e7=[`#b98360`,`#a8724f`,`#c89070`,`#8f5f42`,`#b07a58`,`#9c6a4c`,`#c4886a`],t7=[`#141110`,`#1c1714`,`#241c18`,`#3a3a3a`,`#d8d8d8`];function n7(e,t=[]){let n=E5[e],r=T5.slice();for(let e of n.extra)r.push(e);for(let e of t)r.push(e);return r}function r7(e,t,n={}){let r=E5[e],i=[`#c0392b`,`#d35400`,`#8e44ad`,`#16a085`,`#27ae60`,`#2471a3`,`#b03a6a`,`#d4ac0d`,`#a93226`,`#1f618d`,`#7d3c98`,`#e67e22`],a=[`#4a4a52`,`#5a4a3a`,`#2e3a4a`,`#6a5a4a`,`#3a4a3a`,`#505a6a`,`#7a6a5a`,`#334455`],o={skin:t.pick(e7),hair:t.chance(.08)?t7[3+t.int(0,1)]:t.pick(t7.slice(0,3)),dark:`#1a1210`,lip:`#6a3a32`,top:t.pick(i),sleeve:null,arm:null,legs:t.pick(a),shoes:t.pick([`#222`,`#3a2a1a`,`#555`,`#6a4a2a`]),jacket:t.pick(a),vest:t.pick([`#2b2b33`,`#3a2a22`,`#22303a`]),shawl:t.pick(i),topi:`#ffffff`,tika:`#d01818`,garland:`#ff8a10`,prop:`#c8a050`};return Object.assign(o,r.colors,n),(e===`saree`||e===`kurtaW`)&&(o.legs=o.legs||o.top,o.sleeve=o.sleeve||o.top,o.arm=o.arm||o.skin),e===`kurtaW`&&(o.legs=t.pick([`#f0e8d8`,`#2a2a3a`,o.top])),e===`saree`&&(o.legs=o.top),e===`jacketM`&&(o.top=t.pick([`#e8e8e8`,`#335`,`#a33`,`#2a5`]),o.sleeve=o.jacket,o.arm=o.jacket),o.sleeve=o.sleeve||o.top,o.arm=o.arm||o.sleeve,o}function i7(){return{rot:w5.map(()=>[0,0,0]),lift:0,lean:0}}var a7=Math.sin,o7=Math.cos;function s7(e,t,n){let r=e.rot;for(let e of r)e[0]=0,e[1]=0,e[2]=0;e.lift=0;let i=t.phase||0,a=t.speed||0,o=t.action||`auto`,s=n+(t.seed||0)*10,c=a7(s*1.6)*.02;if(r[Q.shL][2]=-.08,r[Q.shR][2]=.08,r[Q.elL][0]=-.12,r[Q.elR][0]=-.12,o===`auto`||o===`walk`||o===`carry`){let t=Math.min(1,a/1.4),n=Math.max(0,Math.min(1,(a-2.2)/2.3)),l=.38*t+.32*n,u=a7(i),d=a7(i+Math.PI);r[Q.hipL][0]=-u*l,r[Q.hipR][0]=-d*l,r[Q.knL][0]=Math.max(0,a7(i-1.2))*(.7*t+.6*n)+.05,r[Q.knR][0]=Math.max(0,a7(i+Math.PI-1.2))*(.7*t+.6*n)+.05,r[Q.anL][0]=-r[Q.hipL][0]*.3,r[Q.anR][0]=-r[Q.hipR][0]*.3,o===`carry`?(r[Q.shR][0]=-.35,r[Q.elR][0]=-.3,r[Q.shL][0]=u*l*.8):(r[Q.shL][0]=u*l*.9,r[Q.shR][0]=d*l*.9,r[Q.elL][0]=-.2-n*.9-Math.max(0,u)*.2,r[Q.elR][0]=-.2-n*.9-Math.max(0,d)*.2),r[Q.spine][0]=.05*t+.22*n,r[Q.spine][1]=a7(i)*.08*t,r[Q.hips][1]=-a7(i)*.1*t,r[Q.hips][2]=a7(i)*.03*t,r[Q.head][0]=-.05*t-.1*n,e.lift=Math.abs(o7(i))*(.035*t+.06*n)-.02*t-n*.05,a<.05&&(r[Q.spine][0]=c,r[Q.hips][2]=a7(s*.5)*.02,r[Q.head][1]=a7(s*.37)*.35*(a7(s*.13)>.3?1:.2),r[Q.head][0]=a7(s*.23)*.06,r[Q.shL][0]=a7(s*1.1)*.03,r[Q.shR][0]=-a7(s*1.1)*.03,r[Q.knL][0]=.04+Math.max(0,a7(s*.5))*.08,r[Q.knR][0]=.04+Math.max(0,-a7(s*.5))*.08)}else if(o===`sit`||o===`sitDrink`||o===`sitEat`||o===`sitCards`||o===`sitTalk`){if(e.lift=-.52,r[Q.hipL][0]=-1.45,r[Q.hipR][0]=-1.45,r[Q.hipL][1]=.55,r[Q.hipR][1]=-.55,r[Q.hipL][2]=.6,r[Q.hipR][2]=-.6,r[Q.knL][0]=2.4,r[Q.knR][0]=2.4,r[Q.spine][0]=.08+c,r[Q.shL][0]=-.35,r[Q.shR][0]=-.35,r[Q.elL][0]=-.9,r[Q.elR][0]=-.9,r[Q.head][1]=a7(s*.3)*.25,o===`sitDrink`){let e=Math.max(0,a7(s*.7))**3;r[Q.shR][0]=-.6-e*.6,r[Q.elR][0]=-1.4-e*.5,r[Q.shR][2]=-.1,r[Q.head][0]=-.12*e}if(o===`sitEat`){let e=Math.max(0,a7(s*2.2));r[Q.shR][0]=-.6-e*.5,r[Q.elR][0]=-1.3-e*.6,r[Q.head][0]=.15}o===`sitCards`&&(r[Q.shL][0]=-.75,r[Q.elL][0]=-1.1,r[Q.shR][0]=-.7-Math.max(0,a7(s*1.3))*.3,r[Q.elR][0]=-.8,r[Q.head][0]=.25),o===`sitTalk`&&(r[Q.shR][0]=-.6+a7(s*2.1)*.25,r[Q.elR][0]=-1+a7(s*3.1)*.3,r[Q.head][1]=a7(s*.9)*.3)}else if(o===`chair`)e.lift=-.45,r[Q.hipL][0]=-1.5,r[Q.hipR][0]=-1.5,r[Q.knL][0]=1.5,r[Q.knR][0]=1.5,r[Q.shL][0]=-.3,r[Q.shR][0]=-.3,r[Q.elL][0]=-.7,r[Q.elR][0]=-.7,r[Q.spine][0]=c-.05,r[Q.head][1]=a7(s*.4)*.3;else if(o===`ride`||o===`ride2`)e.lift=-.45,r[Q.hipL][0]=-1.35,r[Q.hipR][0]=-1.35,r[Q.hipL][2]=.18,r[Q.hipR][2]=-.18,r[Q.knL][0]=1.7,r[Q.knR][0]=1.7,r[Q.spine][0]=o===`ride`?.22:.08,r[Q.shL][0]=-1.1,r[Q.shR][0]=-1.1,r[Q.elL][0]=-.35,r[Q.elR][0]=-.35,r[Q.shL][2]=.2,r[Q.shR][2]=-.2,o===`ride2`&&(r[Q.shL][0]=-.6,r[Q.shR][0]=-.6,r[Q.elL][0]=-1,r[Q.elR][0]=-1,r[Q.head][1]=.4);else if(o===`squat`)e.lift=-.5,r[Q.hipL][0]=-1.9,r[Q.hipR][0]=-1.9,r[Q.knL][0]=2.5,r[Q.knR][0]=2.5,r[Q.anL][0]=-.5,r[Q.anR][0]=-.5,r[Q.spine][0]=.4,r[Q.head][0]=-.3,r[Q.shL][0]=-.6,r[Q.shR][0]=-.6+a7(s*1.5)*.2,r[Q.elL][0]=-.5,r[Q.elR][0]=-.6;else if(o===`wave`||o===`talk`||o===`sell`)r[Q.spine][0]=c,o===`wave`?(r[Q.shR][2]=2.5,r[Q.elR][2]=.3+a7(s*8)*.4,r[Q.shR][0]=-.2):(r[Q.shR][0]=-.5+a7(s*2.3)*.25,r[Q.elR][0]=-.9+a7(s*3.3)*.25,r[Q.shL][0]=-.3+a7(s*1.7)*.15,r[Q.elL][0]=-.6,r[Q.head][1]=a7(s*.8)*.25,r[Q.head][0]=a7(s*2.7)*.05);else if(o===`dance`){let t=s*4.2;r[Q.spine][2]=a7(t)*.12,r[Q.hips][1]=a7(t)*.2,r[Q.shL][2]=-1.3+a7(t)*.4,r[Q.shR][2]=1.3+a7(t)*.4,r[Q.elL][2]=-.8,r[Q.elR][2]=.8,r[Q.hipL][0]=-Math.max(0,a7(t))*.4,r[Q.knL][0]=Math.max(0,a7(t))*.8,r[Q.hipR][0]=-Math.max(0,-a7(t))*.4,r[Q.knR][0]=Math.max(0,-a7(t))*.8,e.lift=Math.abs(a7(t))*.05,r[Q.head][2]=a7(t)*.1}else if(o===`madal`){let t=s*4.2;r[Q.shL][0]=-.5,r[Q.elL][0]=-1+Math.max(0,a7(t*2))*.4,r[Q.shL][1]=.3,r[Q.shR][0]=-.5,r[Q.elR][0]=-1+Math.max(0,a7(t*2+1.5))*.4,r[Q.shR][1]=-.3,r[Q.spine][2]=a7(t)*.05,e.lift=Math.abs(a7(t))*.02}else if(o===`kite`)r[Q.shL][0]=-1.9,r[Q.shR][0]=-1.6-Math.max(0,a7(s*3))*.3,r[Q.elL][0]=-.3,r[Q.elR][0]=-.6,r[Q.head][0]=-.55,r[Q.spine][0]=-.12;else if(o===`swing`)e.lift=-.45,r[Q.hipL][0]=-1.4,r[Q.hipR][0]=-1.4,r[Q.knL][0]=1.2+(t.swingK||0)*.4,r[Q.knR][0]=1.2+(t.swingK||0)*.4,r[Q.shL][0]=-2.7,r[Q.shR][0]=-2.7,r[Q.elL][0]=-.2,r[Q.elR][0]=-.2,r[Q.shL][2]=.15,r[Q.shR][2]=-.15;else if(o===`stand-swing`)r[Q.shL][0]=-2.8,r[Q.shR][0]=-2.8,r[Q.shL][2]=.2,r[Q.shR][2]=-.2,r[Q.knL][0]=.2+(t.swingK||0)*.5,r[Q.knR][0]=.2+(t.swingK||0)*.5,e.lift=-(t.swingK||0)*.1;else if(o===`bless`)r[Q.shR][0]=-1.3,r[Q.elR][0]=-.4+a7(s*1.5)*.1,r[Q.spine][0]=.15,r[Q.head][0]=.2;else if(o===`bow`)r[Q.spine][0]=.45,r[Q.head][0]=.3,r[Q.shL][0]=-.5,r[Q.shR][0]=-.5,r[Q.elL][0]=-1.6,r[Q.elR][0]=-1.6,r[Q.shL][2]=.25,r[Q.shR][2]=-.25;else if(o===`kneel`)e.lift=-.48,r[Q.hipL][0]=-.1,r[Q.hipR][0]=-.1,r[Q.knL][0]=2.6,r[Q.knR][0]=2.6,r[Q.spine][0]=.15+c,r[Q.shL][0]=-.5,r[Q.shR][0]=-.5,r[Q.elL][0]=-1.4,r[Q.elR][0]=-1.4,r[Q.head][0]=.15;else if(o===`lie`)e.lift=-.8,r[Q.root][0]=-1.5;else if(o===`balance`){let n=t.tilt||0;r[Q.spine][2]=-n*.5,r[Q.shL][2]=-1.2+n,r[Q.shR][2]=1.2+n,r[Q.hips][2]=n*.2,r[Q.knL][0]=.3,r[Q.knR][0]=.3,e.lift=-.05}else o===`feed`&&(r[Q.spine][0]=.5,r[Q.shR][0]=-1.1,r[Q.elR][0]=-.2,r[Q.knL][0]=.4,r[Q.knR][0]=.4,r[Q.hipL][0]=-.3,r[Q.hipR][0]=-.3,r[Q.head][0]=.3);return e}var c7=new En,l7=new ii(0,0,0,`YXZ`),u7=new H,d7=new H(1,1,1),f7=new U,p7=new U().makeScale(0,0,0),m7={tika:`tika`,garland:`garland`,topi:`topi`,cup:`cup`,bag:`bag`,madal:`madal`},h7=class{constructor(e,t=120){this.scene=e,this.G=S5(),this.max=t,this.chars=[],this.meshes={},this.cap={},this.used={};let n=new vp({roughness:.82,metalness:0}),r=new vp({roughness:.9,map:ib()}),i=new vp({roughness:.7,emissive:4198400,emissiveIntensity:.4}),a={upperArm:2,foreArm:2,hand:2,thigh:2,shin:2,foot:2};for(let o in this.G){let s=t*(a[o]||1),c=o===`topi`?r:o===`garland`?i:n,l=new el(this.G[o],c,s);l.instanceMatrix.setUsage(Et),l.castShadow=![`eyes`,`brows`,`mouth`,`tika`,`nose`].includes(o),l.receiveShadow=!0,l.frustumCulled=!1,l.count=0,l.name=`crowd-`+o;for(let e=0;e<s;e++)l.setMatrixAt(e,p7);l.setColorAt(0,new W(1,1,1)),e.add(l),this.meshes[o]=l,this.cap[o]=s,this.used[o]=0}this.jw=w5.map(()=>new U),this.time=0,this.cullDist=95,this.camPos=new H}add({outfit:e=`jacketM`,colors:t,scale:n=1,width:r=1,props:i=[],name:a=``}){let o=n7(e,i.map(e=>[e,e===`madal`?`spine`:`haR`,`prop`])),s={name:a,outfit:e,colors:t,scale:n,width:r,pos:new H,yaw:0,visible:!0,alwaysDraw:!1,state:{phase:0,speed:0,action:`auto`,seed:Math.random()*10},pose:i7(),slots:[],flags:{tika:!1,garland:!1,cup:i.includes(`cup`),bag:i.includes(`bag`),madal:i.includes(`madal`),topi:e===`daura`},tilt:0,pitch:0,roll:0};for(let[e,n,r]of o){if(this.used[e]>=this.cap[e])continue;let i=this.used[e]++,a=this.meshes[e];a.count=Math.max(a.count,i+1);let o=new W(t[r]||`#ff00ff`);a.setColorAt(i,o),a.instanceColor&&(a.instanceColor.needsUpdate=!0),s.slots.push({key:e,joint:w5.findIndex(e=>e[0]===n),idx:i,opt:m7[e]})}return this.chars.push(s),s}update(e,t){this.time+=e,this.camPos.copy(t.position);let n=this.jw;for(let e of this.chars){let t=!e.alwaysDraw&&e.pos.distanceToSquared(this.camPos)>this.cullDist*this.cullDist,r=e.pos.x-this.camPos.x,i=e.pos.z-this.camPos.z,a=this.camPos.y-e.pos.y,o=r*r+i*i<1.1025&&a>-.3&&a<2.1*(e.scale||1);if(!e.visible||t||o){if(!e._hidden){for(let t of e.slots)this.meshes[t.key].setMatrixAt(t.idx,p7);e._hidden=!0}continue}e._hidden=!1,e.state.swingK=e.swingK,e.state.tilt=e.tilt;let s=s7(e.pose,e.state,this.time);for(let t=0;t<w5.length;t++){let r=w5[t][2],i=s.rot[t];t===0?(l7.set(i[0]+e.pitch,e.yaw+i[1],i[2]+e.roll),c7.setFromEuler(l7),d7.set(e.scale*e.width,e.scale,e.scale*e.width),n[0].compose(e.pos,c7,d7)):(l7.set(i[0],i[1],i[2]),c7.setFromEuler(l7),u7.set(r[0],r[1]+(t===1?s.lift:0),r[2]),d7.set(1,1,1),f7.compose(u7,c7,d7),n[t].multiplyMatrices(n[w5[t][3]],f7))}for(let t of e.slots){let r=this.meshes[t.key];t.opt&&!e.flags[t.opt]?r.setMatrixAt(t.idx,p7):r.setMatrixAt(t.idx,n[t.joint])}}for(let e in this.meshes)this.meshes[e].instanceMatrix.needsUpdate=!0}};for(let e of w5)e.push(w5.findIndex(t=>t[0]===e[1]));var g7=2,_7=5.4,v7=.32,y7=class{constructor(e){this.game=e;let t=r7(`player`,g3(5),{skin:`#b07a58`,hair:`#16110e`});this.char=e.crowd.add({outfit:`player`,colors:t,scale:1,name:`player`,props:[`cup`]}),this.char.alwaysDraw=!0,this.char.flags.cup=!1,this.pos=this.char.pos,this.vel=new H,this.yaw=0,this.speed=0,this.vy=0,this.grounded=!0,this.locked=!1,this.stepPhase=0,this.onRoof=!1,this._dir=new H}teleport(e,t,n=this.yaw,r){let i=this.game.collision;this.pos.set(e,r??i.groundAt(e,t,100,0),t),r===void 0&&(this.pos.y=i.groundAt(e,t,50,0)),this.yaw=n,this.char.yaw=n,this.speed=0,this.vy=0,this.game.cam?.snap()}update(e){let t=this.game,n=t.input,r=t.collision,i=this.char.state;if(this.scripted){this.speed=0,this.char.yaw=this.yaw;return}let a={x:0,y:0};!this.locked&&!t.paused&&(a=n.moveVec);let o=n.running,s=Math.min(1,Math.hypot(a.x,a.y)),c=s>.05?(o?_7:g7)*(s>.6||o?1:.55+s*.45):0;if(this.speed=n3(this.speed,c,c>this.speed?8:10,e),s>.05){let n=t.cam.yaw,r=-Math.sin(n),i=-Math.cos(n),o=Math.cos(n),s=-Math.sin(n),c=r*a.y+o*a.x,l=i*a.y+s*a.x,u=Math.atan2(c,l);this.yaw=i3(this.yaw,u,12,e),this._dir.set(c,0,l).normalize()}if(this.speed>.01){let t=this.speed*e,n={x:this.pos.x+Math.sin(this.yaw)*t,z:this.pos.z+Math.cos(this.yaw)*t};r.resolve(n,v7,this.pos.y,1.7,.6),this.pos.x=n.x,this.pos.z=n.z}let l=r.groundAt(this.pos.x,this.pos.z,this.pos.y,.6);l>=this.pos.y-.02?(this.pos.y=n3(this.pos.y,l,25,e),Math.abs(this.pos.y-l)<.01&&(this.pos.y=l),this.vy=0,this.grounded=!0):(this.vy-=22*e,this.pos.y=Math.max(l,this.pos.y+this.vy*e),this.grounded=this.pos.y<=l+.01);let u=this.speed>3?2.6:1.45,d=i.phase;i.phase+=this.speed/u*Math.PI*2*e,i.speed=this.speed,this.locked||(i.action=`auto`),this.speed>.3&&Math.floor(d/Math.PI)!==Math.floor(i.phase/Math.PI)&&t.events.emit(`footstep`,{run:this.speed>3,surface:this.surface()}),this.char.yaw=this.yaw}surface(){let{x:e,z:t}=this.pos;return Math.abs(t-48)<5||Math.abs(t+97)<5||Math.abs(e+72)<5||Math.abs(e-72)<5?`road`:this.pos.y>2?`roof`:`stone`}},b7=class{constructor(e){this.game=e,this.cam=e.camera,this.yaw=Math.PI,this.pitch=.32,this.dist=4.6,this.wantDist=4.6,this.curDist=4.6,this.target=new H,this.idle=0,this.mode=`follow`,this.shot=null,this.sens=1,this._p=new H,this._look=new H}snap(){let e=this.game.player;this.target.set(e.pos.x,e.pos.y+1.55,e.pos.z),this.yaw=e.yaw+Math.PI,this.curDist=this.wantDist,this.update(.001,!0)}setShot(e,t,n=1,r){this.mode=`shot`,this.shot={pos:e.clone(),look:t.clone(),t:0,blend:n,fov:r},this._from=this.cam.position.clone(),this._fromLook=this._lastLook?this._lastLook.clone():t.clone()}baseFov(){return this.cam.aspect<.8?72:58}shotFov(e){let t=this.cam.aspect;if(t>=1)return e;let n=2*Math.atan(Math.tan(e*Math.PI/360)*.95/t)*(180/Math.PI);return Math.min(90,Math.max(e,n))}follow(){this.mode=`follow`,this.shot=null,this.cam.fov=this.baseFov(),this.cam.updateProjectionMatrix()}update(e,t=!1){let n=this.game,r=n.input,i=this.cam,a=r.consumeLook(),o=r.consumeZoom();if(this.mode===`shot`){let t=this.shot;t.t+=e;let n=t.blend<=0?1:E4(t.t/t.blend,0,1),r=n*n*(3-2*n);i.position.lerpVectors(this._from,t.pos,r),this._look.lerpVectors(this._fromLook,t.look,r),i.lookAt(this._look),this._lastLook=this._look.clone(),t.fov&&(i.fov=e3(i.fov,this.shotFov(t.fov),r),i.updateProjectionMatrix());return}if(n.paused&&!t)return;Math.abs(i.fov-this.baseFov())>.1&&(i.fov=this.baseFov(),i.updateProjectionMatrix());let s=n.player;Math.abs(a.x)+Math.abs(a.y)>0?(this.yaw-=a.x*.0055*this.sens,this.pitch=E4(this.pitch+a.y*.004*this.sens,-.35,1.25),this.idle=0):this.idle+=e,o&&(this.wantDist=E4(this.wantDist+o*.6,2.2,9)),this.idle>1.4&&s.speed>.5&&(this.yaw=i3(this.yaw,s.yaw+Math.PI,1.6,e));let c=s.pos.y+1.55;this.target.x=n3(this.target.x,s.pos.x,14,e),this.target.z=n3(this.target.z,s.pos.z,14,e),this.target.y=n3(this.target.y,c,10,e),t&&this.target.set(s.pos.x,c,s.pos.z);let l=Math.cos(this.pitch),u=Math.sin(this.pitch),d=Math.sin(this.yaw)*l,f=u,p=Math.cos(this.yaw)*l,m=this.target,h=n.collision.raycast(m.x,m.y,m.z,d,f,p,this.wantDist+.4);h=Math.max(.6,h-.35);let g=Math.min(this.wantDist,h);this.curDist=g<this.curDist?n3(this.curDist,g,30,e):n3(this.curDist,g,3,e),t&&(this.curDist=g),i.position.set(m.x+d*this.curDist,m.y+f*this.curDist,m.z+p*this.curDist);let _=n.collision.groundAt(i.position.x,i.position.z,i.position.y,0)+.25;i.position.y<_&&(i.position.y=_),this._look.set(m.x,m.y-.1+Math.max(0,.35-this.pitch)*.6,m.z),i.lookAt(this._look),this._lastLook=this._look.clone()}};function x7(e,{day:t=.2,night:n=3.5,twinkle:r=0,flicker:i=0,nightOnly:a=!1}={}){let o=new rc({color:0xffffff});return o.onBeforeCompile=o=>{o.uniforms.uNight=e.uNight,o.uniforms.uTime=e.uTime,o.uniforms.uPower=e.uPower,o.vertexShader=o.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uNight; uniform float uTime; uniform float uPower; varying float vGlow;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  float id = float( gl_InstanceID );
  float tw = 1.0;
  ${r?`tw = 0.55 + 0.45 * step( 0.0, sin( uTime * 2.6 - id * 0.9 ) ) + 0.25 * sin( uTime * 7.0 + id );`:``}
  ${i?`float fl = 0.85 + 0.15 * sin( uTime * 13.0 + id * 3.7 ) * sin( uTime * 7.3 + id );
  transformed.y *= fl; tw *= fl;`:``}
  float on = ${a?`smoothstep( 0.25, 0.7, uNight )`:`1.0`};
  ${a?`transformed *= on;`:``}
  vGlow = ( ${t.toFixed(3)} + uNight * ${n.toFixed(3)} * uPower ) * tw;`),o.fragmentShader=o.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vGlow;`).replace(`#include <color_fragment>`,`#include <color_fragment>
 diffuseColor.rgb *= vGlow;`)},o.customProgramCacheKey=()=>`glow-${t}-${n}-${r}-${i}-${a}`,o}function S7(e){let t=new rc({map:ab(`rgba(255,190,110,1)`,`rgba(255,120,30,0)`),transparent:!0,depthWrite:!1,blending:2,color:0xffffff,fog:!0});return t.onBeforeCompile=t=>{t.uniforms.uNight=e.uNight,t.uniforms.uPower=e.uPower,t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uNight; uniform float uPower;`).replace(`#include <map_fragment>`,`#include <map_fragment>
 diffuseColor.rgb *= smoothstep( 0.3, 0.9, uNight ) * uPower * 0.55;`)},t.customProgramCacheKey=()=>`pool`,t}function C7(){return new np(.068,0)}function w7(){let e=new rp(.06,.14);return e.translate(0,-.07,0),e}function T7(){let e=new pb;return e.lathe(0,0,0,[[.055,0],[.075,.04],[.048,.034],[0,.034]],6,Y.brickPave,`#c2703f`),e.build()}function E7(){let e=new cu(.018,.07,5,1,!0);return e.translate(0,.07,0),e}function e9(){return new op(.06,0)}function t9(){let e=new To;return e.setAttribute(`position`,new G([0,.55,0,-.38,.05,0,0,-.45,0,.38,.05,0,0,-.45,0,-.08,-.62,0,.08,-.62,0],3)),e.setIndex([0,1,2,0,2,3,4,5,6]),e.computeVertexNormals(),e}var n9=class{constructor(e){this.game=e;let{scene:t,uniforms:n}=e,r=g3(108);this.rng=r;let i=e.quality,a=e.anchors,o={flower:new vp({roughness:.7,emissive:3806208,emissiveIntensity:.5}),leaf:new vp({roughness:.8,side:2}),diyo:e.mat.world,flame:x7(n,{day:1.2,night:4.5,flicker:1,nightOnly:!0}),bulb:x7(n,{day:.25,night:6,twinkle:1}),kite:new vp({roughness:.8,side:2}),pool:S7(n)};this.mats=o;let s=[],c=[],l=[],u=[],d=[],f=[],p=i.flowersPerGarland,m=()=>new W(r.pick([`#ff8c00`,`#ffa500`,`#ff7a00`,`#ffc21a`,`#ff9500`,`#e8590c`])),h=(e,t,n,i)=>{ox(e,t,n,e.distanceTo(t)/i).forEach((e,t)=>{s.push([e,m()]),t%3==1&&c.push([e.clone().add(new H(0,-.05,0)),r.range(0,6)])});for(let n of[e,t])for(let e=1;e<6;e++)s.push([new H(n.x,n.y-e*.11,n.z),m()])};for(let e of a.doors){let t=Math.cos(e.ry)*(e.w/2+.05),n=-Math.sin(e.ry)*(e.w/2+.05),r=Math.sin(e.ry)*.12,i=Math.cos(e.ry)*.12,a=e.h+.08;h(new H(e.x-t+r,a,e.z-n+i),new H(e.x+t+r,a,e.z+n+i),.22,p)}for(let e of a.shops){if(!r.chance(.65))continue;let t=Math.cos(e.ry)*(e.w/2),n=-Math.sin(e.ry)*(e.w/2),i=Math.sin(e.ry)*.18,a=Math.cos(e.ry)*.18;h(new H(e.x-t+i,2.32,e.z-n+a),new H(e.x+t+i,2.32,e.z+n+a),.3,Math.round(p*1.4))}let g=(e,t,n)=>{l.push(Tb(e,t,n,r()*6)),u.push(Tb(e,t+.02,n,0))};for(let e of a.sills){if(!r.chance(.55)||e.y>9)continue;let t=Math.max(2,Math.round(e.w/.26));for(let n=0;n<t;n++){let r=(n+.5)/t-.5;g(e.x+Math.cos(e.ry)*r*e.w,e.y+.01,e.z-Math.sin(e.ry)*r*e.w)}}for(let e of a.doors)if(!e.house.isHome){for(let t=0;t<4;t++){let n=(t+.5)/4-.5,r=Math.sin(e.ry)*.35,i=Math.cos(e.ry)*.35;g(e.x+Math.cos(e.ry)*n*1.2+r,.15,e.z-Math.sin(e.ry)*n*1.2+i)}r.chance(.7)&&f.push([e.x+Math.sin(e.ry)*.9,.03,e.z+Math.cos(e.ry)*.9,2.4,0])}let _=t8.temple;for(let e=0;e<7;e++){let t=7.5-e*.6-.15;for(let n=0;n<4;n++)for(let r=-6;r<=6;r+=2){if(e%2)continue;let i=r/6*(t-.3),a=n*Math.PI/2;g(_.x+Math.cos(a)*i-Math.sin(a)*t,(e+1)*.55+.005,_.z+Math.sin(a)*i+Math.cos(a)*t)}}f.push([_.x,.04,_.z+8.5,6,0],[_.x,.04,_.z-8.5,6,0],[_.x+8.5,.04,_.z,6,0],[_.x-8.5,.04,_.z,6,0]);let v=t8.stupa;for(let e=0;e<64;e++){let t=e/64*Math.PI*2,n=7.85;g(v.x+Math.cos(t)*n*(Math.abs(Math.cos(t))>.7?1/Math.abs(Math.cos(t))*.98:1),.505,v.z+Math.sin(t)*n)}let y=t8.dabali;for(let e=0;e<2;e++){let t=8-e*1.6,n=5-e*1.6,r=(e+1)*.45+.065;for(let e=0;e<=10;e++){let i=(e/10-.5)*(t-.3);g(y.x+i,r,y.z-n/2+.15),g(y.x+i,r,y.z+n/2-.15)}}f.push([y.x,.04,y.z,9,0]);for(let e=-18;e<=18;e+=9)for(let t=-13;t<=13;t+=8.5)Math.hypot(e-_.x,t-_.z)<9||f.push([e+r.range(-1,1),.035,t+r.range(-1,1),r.range(8.5,10.5),0]);let b=[`#ff3b3b`,`#3bff6a`,`#3b8bff`,`#ffd23b`,`#ff7ad9`,`#fff2c0`];for(let e of a.roofLines){let t=e.house;if(!r.chance(t.isHome?1:.55))continue;let n=r.chance(.35),i=Math.max(3,Math.round(t.W/1.1)),a=Math.min(e.facadeTop-2.4,8);for(let r=0;r<=i;r++){let o=r/i,s=new H().lerpVectors(e.a,e.b,o),c=new H(Math.sin(t.ry)*.12,0,Math.cos(t.ry)*.12),l=a*(.6+.4*Math.abs(Math.sin(r*1.7)));for(let t=0;t<l;t+=.32)d.push([s.x+c.x,e.facadeTop-t,s.z+c.z,n?`#ffd9a0`:b[(r+Math.floor(t/.32))%b.length]])}let o=Math.round(e.a.distanceTo(e.b)/.3);for(let r=0;r<=o;r++){let i=new H().lerpVectors(e.a,e.b,r/o);d.push([i.x+Math.sin(t.ry)*.12,e.facadeTop+.05,i.z+Math.cos(t.ry)*.12,n?`#ffd9a0`:b[r%6]])}f.push([(e.a.x+e.b.x)/2+Math.sin(t.ry)*1.5,.035,(e.a.z+e.b.z)/2+Math.cos(t.ry)*1.5,Math.min(7,t.W*1.2),0])}let x=[],S=(e,t,n,r)=>{x.push([e,t,n]),ox(e,t,n,.38).forEach((e,t)=>d.push([e.x,e.y-.06,e.z,r?`#ffd9a0`:b[t%6]]))},C=(e,t,n)=>{x.push([e,t,n]),ox(e,t,n,.13).forEach(e=>s.push([e,m()]))},w=new H(_.x,e.temple.height-2.5,_.z),T=e.houses.filter(e=>Math.abs(e.cx-_.x)<40&&Math.abs(e.cz-_.z)<32&&e.H>7).sort((e,t)=>Math.atan2(e.cz-_.z,e.cx-_.x)-Math.atan2(t.cz-_.z,t.cx-_.x));for(let e=0;e<T.length;e+=Math.max(1,Math.floor(T.length/12))){let t=T[e];S(w,new H(t.cx+Math.sin(t.ry)*(t.D/2),t.H-.3,t.cz+Math.cos(t.ry)*(t.D/2)),2.2,e%3==0)}[[0,-17.5,6,17.5],[6,-17.5,20,17.5],[20,-17.5,4,17.5],[-2,-17.5,23.5,2],[-3,17.5,23.5,-4]].forEach(([e,t,n,r],i)=>{S(new H(e,7.4,t),new H(n,7.1,r),1.6,i%2==1)});let E=0;for(let e of e8){let[t,n,i,a,o]=e;if(o.endsWith(`Road`)||o===`square`||o===`stupaPlaza`||o===`asan`)continue;let s=i-t>a-n,c=s?i-t:a-n;for(let e=5;e<c-3;e+=9){let o=r.range(5.5,7.5),c=s?new H(t+e,o,n):new H(t,o,n+e),l=s?new H(t+e+r.range(-2,2),o+r.range(-.6,.6),a):new H(i,o+r.range(-.6,.6),n+e+r.range(-2,2));E++%2?S(c,l,.7,r.chance(.3)):C(c,l,.8)}}let D=t8.asan;for(let e=0;e<10;e++){let t=e/10*Math.PI*2,n=new H(D.x+Math.cos(t)*13,7.5,D.z+Math.sin(t)*11);e%2?S(new H(D.x,8.2,D.z),n,1.2,!1):C(new H(D.x,8.2,D.z),n,1.2)}let O=new To,k=[];for(let[e,t,n]of x)for(let r=0;r<12;r++)for(let i of[r/12,(r+1)/12])k.push(e.x+(t.x-e.x)*i,e.y+(t.y-e.y)*i-n*4*i*(1-i),e.z+(t.z-e.z)*i);O.setAttribute(`position`,new G(k,3)),t.add(new yl(O,new sl({color:2366484})));let A=(e,n,r,i,a=!1)=>{let o=new el(e,n,Math.max(1,r.length));return r.forEach((e,t)=>i(o,e,t)),o.count=r.length,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.castShadow=a,o.receiveShadow=!1,o.computeBoundingSphere(),t.add(o),o},j=new U;this.flowers=A(C7(),o.flower,s,(e,[t,n],r)=>{e.setMatrixAt(r,j.makeTranslation(t.x,t.y,t.z)),e.setColorAt(r,n)}),this.leaves=A(w7(),o.leaf,c,(e,[t,n],r)=>{e.setMatrixAt(r,Tb(t.x,t.y,t.z,n)),e.setColorAt(r,new W(`#3d8a2a`))}),this.diyos=A(T7(),o.diyo,l,(e,t,n)=>e.setMatrixAt(n,t)),this.flames=A(E7(),o.flame,u,(e,t,n)=>{e.setMatrixAt(n,t),e.setColorAt(n,new W(1,.62,.22))}),this.bulbs=A(e9(),o.bulb,d,(e,[t,n,r,i],a)=>{e.setMatrixAt(a,j.makeTranslation(t,n,r)),e.setColorAt(a,new W(i))});let M=new rp(1,1);M.rotateX(-Math.PI/2),this.pools=A(M,o.pool,f,(e,[t,n,r,i],a)=>e.setMatrixAt(a,Tb(t,n,r,0,i,1,i))),this.pools.renderOrder=2,this.counts={flowers:s.length,diyos:l.length,bulbs:d.length,pools:f.length},this.buildRangoli(),this.buildKites(),this.buildPing(),this.buildValleyLights()}buildRangoli(){let e=this.game,t=this.rng,n=document.createElement(`canvas`);n.width=512,n.height=512;let r=n.getContext(`2d`),i=[[`#e63946`,`#ffb703`,`#2a9d8f`,`#ffffff`,`#8338ec`],[`#ff006e`,`#fb5607`,`#ffbe0b`,`#3a86ff`,`#ffffff`],[`#d00000`,`#ffba08`,`#3f88c5`,`#136f63`,`#ffffff`],[`#9d4edd`,`#ff9e00`,`#e5383b`,`#38b000`,`#ffffff`]];for(let e=0;e<4;e++){let t=e%2*256,n=Math.floor(e/2)*256,a=t+128,o=n+128,s=i[e],c=(e,t,n,i,s)=>{r.fillStyle=n;for(let n=0;n<t;n++){let c=n/t*Math.PI*2;r.save(),r.translate(a+Math.cos(c)*e,o+Math.sin(c)*e),r.rotate(c),r.beginPath(),s===0?r.ellipse(0,0,i,i*.45,0,0,Math.PI*2):s===1?(r.moveTo(-i,0),r.lineTo(0,-i*.6),r.lineTo(i,0),r.lineTo(0,i*.6)):r.arc(0,0,i*.5,0,Math.PI*2),r.fill(),r.restore()}};r.beginPath(),r.arc(a,o,120.32,0,Math.PI*2),r.fillStyle=s[0],r.fill(),r.beginPath(),r.arc(a,o,102.4,0,Math.PI*2),r.fillStyle=s[2],r.fill(),c(110.08,24,s[1],12.8,1),c(76.8,12,s[3],23.04,0),c(76.8,12,s[4],10.24,2),r.beginPath(),r.arc(a,o,43.52,0,Math.PI*2),r.fillStyle=s[1],r.fill(),c(30.72,8,s[0],12.8,0),r.beginPath(),r.arc(a,o,12.8,0,Math.PI*2),r.fillStyle=s[3],r.fill(),c(121.6,48,`#fffaf0`,3.072,2)}let a=new tu(n);a.colorSpace=bt,a.anisotropy=4;let o=new vp({map:a,transparent:!0,roughness:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),s=[0,1,2,3].map(e=>{let t=new rp(1,1);t.rotateX(-Math.PI/2);let n=t.attributes.uv;for(let t=0;t<n.count;t++)n.setXY(t,e%2*.5+n.getX(t)*.5,(1-Math.floor(e/2))*.5-.5+n.getY(t)*.5+.5);return t}),c=e.anchors.doors.filter(e=>!e.house.isHome&&t.chance(.4));this.rangoli=[];for(let n=0;n<4;n++){let r=c.filter((e,t)=>t%4===n),i=new el(s[n],o,Math.max(1,r.length));r.forEach((e,n)=>{let r=t.range(.9,1.3);i.setMatrixAt(n,Tb(e.x+Math.sin(e.ry)*1.1,.025,e.z+Math.cos(e.ry)*1.1,e.ry,r))}),i.count=r.length,i.receiveShadow=!0,i.renderOrder=1,e.scene.add(i),this.rangoli.push(i)}this.rangoliMat=o,this.rangoliTex=a,this.rangoliCanvas=n}buildKites(){let e=this.game,t=this.rng,n=e.houses.filter(e=>!e.isHome);this.kites=[];let r=new el(t9(),this.mats.kite,34),i=[`#e63946`,`#ffb703`,`#2a9d8f`,`#3a86ff`,`#ff006e`,`#8ac926`,`#ffffff`,`#6a4c93`,`#ff7f11`,`#1982c4`];for(let e=0;e<34;e++){let a=t.pick(n),o={anchor:new H(a.cx,a.H+1.3,a.cz),base:new H(a.cx+t.range(-40,40),t.range(38,75),a.cz+t.range(-60,10)),ph:t()*10,sp:t.range(.6,1.4),pos:new H};this.kites.push(o),r.setColorAt(e,new W(i[e%i.length]))}r.castShadow=!1,r.frustumCulled=!1,e.scene.add(r),this.kiteMesh=r;let a=new To;a.setAttribute(`position`,new G(new Float32Array(1632),3)),this.kiteLines=new yl(a,new sl({color:0xf4efe6,transparent:!0,opacity:.3})),this.kiteLines.frustumCulled=!1,e.scene.add(this.kiteLines)}buildPing(){let e=this.game,{x:t,z:n}=t8.ping,r=new pb,i=9.5,a=2.6,o=1.6,s=`#c8b06a`;for(let c of[-1.6,o])for(let o of[-1,1]){let l=Math.atan2(a,i);r.push(new U().makeTranslation(t+o*a,0,n+c).multiply(new U().makeRotationZ(o*l))),r.cylinder(0,0,0,.09,Math.hypot(i,a),7,Y.woodPlank,s,{rTop:.06});for(let e=1;e<9;e++)r.cylinder(0,e*1.1,0,.1,.05,7,Y.woodPlank,`#9a8048`);r.pop(),e.collision.addCircle(t+o*a,n+c,.2,10,`ping`)}r.cylinder(t,9.4,n-o-.3,.1,1e-4,6,Y.woodPlank,s),r.push(new U().makeTranslation(t,i,n-o-.4).multiply(new U().makeRotationX(Math.PI/2))),r.cylinder(0,0,0,.1,4,7,Y.woodPlank,s),r.pop();let c=new hc(r.build(),e.mat.world);c.castShadow=c.receiveShadow=!0,c.name=`ping`,e.scene.add(c);let l=new Si;l.position.set(t,i,n);let u=new pb,d=8.6;for(let e of[-.32,.32])u.box(0,-8.6,e,.035,d,.035,{layer:Y.cloth,color:`#c8a870`});u.box(0,-8.65,0,.32,.06,.8,{layer:Y.woodPlank,color:`#8a6a4a`});let f=new hc(u.build(),e.mat.world);f.castShadow=!0,l.add(f),e.scene.add(l),this.ping={pivot:l,angle:0,vel:0,ropeL:d,rider:null,x:t,z:n,H:i}}buildValleyLights(){let e=this.game,t=this.rng,n=3800,r=new Float32Array(n*3),i=new Float32Array(n*3);for(let e=0;e<n;e++){let n=t()*Math.PI*2,a=120+t()**.8*230,o=Math.cos(n)*a,s=Math.sin(n)*a-20;r[e*3]=o,r[e*3+1]=t.range(2,13),r[e*3+2]=s;let c=new W().setHSL(t.chance(.75)?t.range(.07,.12):t(),t.chance(.7)?.9:.6,.6);i[e*3]=c.r,i[e*3+1]=c.g,i[e*3+2]=c.b}for(let e=0;e<600;e++){let i=t()*Math.PI*2,a=t.range(380,620),o=3200+e;if(o>=n)break;r[o*3]=Math.cos(i)*a,r[o*3+1]=t.range(20,110),r[o*3+2]=Math.sin(i)*a}let a=new To;a.setAttribute(`position`,new uo(r,3)),a.setAttribute(`color`,new uo(i,3));let o=new bl({size:2.2,vertexColors:!0,transparent:!0,depthWrite:!1,blending:2,sizeAttenuation:!0,fog:!1});o.onBeforeCompile=t=>{t.uniforms.uNight=e.uniforms.uNight,t.uniforms.uPower=e.uniforms.uPower,t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uNight; uniform float uPower;`).replace(`#include <color_fragment>`,`#include <color_fragment>
 float dd = length( gl_PointCoord - 0.5 ); diffuseColor.rgb *= smoothstep( 0.5, 0.0, dd ) * smoothstep( 0.5, 0.95, uNight ) * 2.2 * ( 0.4 + 0.6 * uPower );`)},o.customProgramCacheKey=()=>`valleylights`,this.valley=new Tl(a,o),this.valley.frustumCulled=!1,e.scene.add(this.valley)}update(e){let t=this.game,n=t.time,r=1-t.uniforms.uNight.value,i=this.kiteMesh,a=this.kiteLines.geometry.attributes.position.array,o=r>.3;if(this.kiteMesh.visible=this.kiteLines.visible=o,o){let e=new U,t=new En,r=new ii,o=new H(1.4,1.4,1.4),s=0;this.kites.forEach((c,l)=>{let u=n*c.sp+c.ph;c.pos.set(c.base.x+Math.sin(u*.7)*6+Math.sin(u*1.9)*1.5,c.base.y+Math.sin(u*1.1)*3,c.base.z+Math.cos(u*.5)*4),r.set(.25+Math.sin(u*2.3)*.15,Math.atan2(c.anchor.x-c.pos.x,c.anchor.z-c.pos.z),Math.sin(u*1.7)*.5),t.setFromEuler(r),e.compose(c.pos,t,o),i.setMatrixAt(l,e);for(let e=0;e<8;e++)for(let t of[.6+.4*e/8,.6+.4*(e+1)/8])a[s++]=c.anchor.x+(c.pos.x-c.anchor.x)*t,a[s++]=c.anchor.y+(c.pos.y-c.anchor.y)*t-6*t*(1-t),a[s++]=c.anchor.z+(c.pos.z-c.anchor.z)*t}),i.instanceMatrix.needsUpdate=!0,this.kiteLines.geometry.attributes.position.needsUpdate=!0}let s=this.ping;s.driven||(s.angle=Math.sin(n*.9)*.05),s.pivot.rotation.z=s.angle,this.rangoliMat.opacity=.25+.75*Math.min(1,t.uniforms.uNight.value*1.5+(t.state.hour>16?.4:0))}},r9=[[`daura`,.16],[`kurtaW`,.2],[`saree`,.18],[`jacketM`,.26],[`kurtaM`,.12],[`schoolkid`,.08]],i9=class{constructor(e){this.game=e,this.rng=g3(777),this.walkers=[],this.statics=[],this.pilgrims=[],this.areas=e8.filter(e=>!e[4].endsWith(`Road`)).map(e=>({r:e,links:[]}));for(let e of this.areas)for(let t of this.areas){if(e===t)continue;let n=Math.max(e.r[0],t.r[0])-.6,r=Math.min(e.r[2],t.r[2])+.6,i=Math.max(e.r[1],t.r[1])-.6,a=Math.min(e.r[3],t.r[3])+.6;r>n&&a>i&&e.links.push({to:t,box:[Math.max(n,Math.max(e.r[0],t.r[0])+1),Math.max(i,Math.max(e.r[1],t.r[1])+1),Math.min(r,Math.min(e.r[2],t.r[2])-1),Math.min(a,Math.min(e.r[3],t.r[3])-1)]})}let t=e.quality.npcCount;for(let e=0;e<t;e++)this.spawnWalker();this.spawnPilgrims(Math.round(t*.2)),this.spawnStatics()}person(e,t={}){let n=this.rng;e=e||this.pickOutfit();let r=e===`schoolkid`,i=e===`saree`||e===`kurtaW`,a=r7(e,n,t.colors||{}),o=t.scale??(r?n.range(.66,.78):i?n.range(.92,.98):n.range(.97,1.05)),s=t.props||(n.chance(.15)&&!r?[`bag`]:[]),c=this.game.crowd.add({outfit:e,colors:a,scale:o,width:t.width??n.range(.95,1.1),props:s,name:t.name||e});return c.flags.tika=t.tika??n.chance(.55),c.flags.garland=t.garland??n.chance(.08),c}pickOutfit(){let e=this.rng(),t=0;for(let[n,r]of r9)if(t+=r,e<t)return n;return`jacketM`}randomPoint(e,t=1.3){let n=e.r,r=this.rng,i=this.game.collision;for(let e=0;e<20;e++){let e=r.range(n[0]+t,n[2]-t),a=r.range(n[1]+t,n[3]-t),o={x:e,z:a};if(!i.resolve(o,.4,i.baseGround(e,a),1.7,.6)&&!(i.baseGround(e,a)<-.1))return{x:e,z:a}}return{x:(n[0]+n[2])/2,z:(n[1]+n[3])/2}}spawnWalker(){let e=this.rng,t=this.areas,n=t.reduce((e,t)=>e+(t.r[2]-t.r[0])*(t.r[3]-t.r[1]),0),r=e()*n,i=t[0];for(let e of t)if((r-=(e.r[2]-e.r[0])*(e.r[3]-e.r[1]))<=0){i=e;break}let a=this.person(),o=this.randomPoint(i);a.pos.set(o.x,0,o.z);let s={c:a,area:i,target:this.randomPoint(i),speed:a.scale<.8?e.range(1.2,1.6):e.range(.95,1.4),wait:e.range(0,4),stuck:0,lastD:1e9,yaw:e()*6.28};a.yaw=s.yaw,this.walkers.push(s)}spawnPilgrims(e){let t=t8.stupa;for(let t=0;t<e;t++){let n=this.person(this.rng.pick([`daura`,`saree`,`kurtaW`,`saree`,`jacketM`]));this.rng.chance(.25)&&(n.flags.topi=n.outfit===`daura`),this.pilgrims.push({c:n,a:t/e*Math.PI*2+this.rng.range(-.2,.2),r:this.rng.range(9.6,11.2),speed:this.rng.range(.9,1.15)})}this.stupa=t}place(e,t,n,r,i,a){return e.pos.set(t,a??this.game.collision.groundAt(t,n,5,.6),n),e.yaw=r,e.state.action=i,e.state.speed=0,this.statics.push(e),e}spawnStatics(){let e=this.game,t=this.rng,n=(e.anchors?.shops||[]).filter(e=>e.open&&(r8([-14,-76,14,-50],e.x,e.z)||r8([-26,-20,26,20],e.x,e.z)||r8([-5,-56,5,-16],e.x,e.z)));n.sort((e,t)=>e.x*.37+e.z-(t.x*.37+t.z));let r=n.filter(e=>r8([-12,-74,12,-54],e.x,e.z)&&e.w>1.6),i=[r[0],r[Math.floor(r.length/2)],r[r.length-1]].filter((e,t,n)=>e&&n.indexOf(e)===t),a=n.filter(e=>!i.includes(e)),o=Math.min(a.length,e.quality.npcCount>40?11:5),s=i.concat(Array.from({length:o},(e,t)=>a[Math.floor(t/o*a.length)]));this.market=[];for(let e=0;e<s.length;e++){let n=s[e],r=Math.sin(n.ry),a=Math.cos(n.ry),o=t.pick([`daura`,`jacketM`,`kurtaW`,`saree`,`kurtaM`]),c=this.person(e<i.length?[`saree`,`jacketM`,`daura`][e]:o,{props:[]}),l=t.pick([`squat`,`chair`,`sell`]),u=l===`sell`?-.55:-.75;this.place(c,n.x+r*u,n.z+a*u,n.ry,l,l===`chair`?.5:0),c.role=`shopkeeper`,n.keeper=c,e<i.length&&(c.state.action=`sell`,c.pos.y=0,this.market.push({shop:n,keeper:c,x:n.x+r*1.4,z:n.z+a*1.4,yaw:n.ry}))}let c=t8.dabali;for(let[e,n,r]of[[-2.2,-.9,.3],[-1,-1.1,-.2],[1.6,-.9,.5],[2.6,.2,1.6]]){let i=this.person(t.pick([`daura`,`daura`,`saree`]),{colors:{hair:`#d8d8d8`},tika:!0});this.place(i,c.x+e,c.z+n,r+Math.PI,t.pick([`sitTalk`,`sit`,`sitDrink`]),.96)}let l=t8.temple;[[-3,7,1,0],[2.5,6.4,1.5,.2],[-7,-2,1,-1.57]].forEach(([e,n,r,i])=>{let a=this.person();this.place(a,l.x+e,l.z+n,i,t.pick([`sit`,`sitTalk`]),r)});let u=t8.ping;for(let e=0;e<3;e++){let t=this.person(`schoolkid`,{tika:!0});this.place(t,u.x+3.5+e*1.1,u.z+3+e%2*.9,-2.4+e*.6,e===1?`wave`:`dance`)}for(let n of(e.spouts||[]).slice(0,2)){let e=this.person(t.pick([`saree`,`kurtaW`]));this.place(e,n.x,n.z+1.3,Math.PI,`feed`)}[[1.6,-30],[-6,-62],[7,-68],[-1.6,-44],[20,1.5],[-30,.5]].forEach(([e,t],n)=>{let r=this.person(),i=this.person();this.place(r,e,t,Math.PI/2,`talk`),this.place(i,e+1,t+.2,-Math.PI/2,n%2?`talk`:`auto`)})}update(e){let t=this.game,n=t.collision,r=this.rng,i=t.player.pos,a=t.state.hour>22.3?.4:1;for(let o=0;o<this.walkers.length;o++){let s=this.walkers[o],c=s.c;if(c.visible=o<this.walkers.length*a,!c.visible)continue;let l=c.pos.distanceToSquared(t.camera.position)>12100;if(s.wait>0){s.wait-=e,c.state.speed=0,c.state.action=s.talk?`talk`:`auto`;continue}let u=s.target.x-c.pos.x,d=s.target.z-c.pos.z,f=Math.hypot(u,d);if(f<.5){if(s.wait=r.chance(.4)?r.range(1.5,7):0,s.talk=r.chance(.3),s.via)s.area=s.via,s.via=null,s.target=this.randomPoint(s.area);else if(s.area.links.length&&r.chance(.45)){let e=r.pick(s.area.links);s.via=e.to,s.target={x:r.range(e.box[0],Math.max(e.box[0],e.box[2])),z:r.range(e.box[1],Math.max(e.box[1],e.box[3]))}}else s.target=this.randomPoint(s.area);s.stuck=0,s.lastD=1e9;continue}let p=Math.atan2(u,d);s.yaw=i3(s.yaw,p,5,e);let m=s.speed,h=c.pos.x-i.x,g=c.pos.z-i.z,_=Math.hypot(h,g);_<1.4&&(m*=.4);let v=m*e,y={x:c.pos.x+Math.sin(s.yaw)*v,z:c.pos.z+Math.cos(s.yaw)*v};_<.75&&_>.001&&(y.x+=h/_*(.75-_)*.5,y.z+=g/_*(.75-_)*.5),l||n.resolve(y,.3,c.pos.y,1.7,.6),c.pos.x=y.x,c.pos.z=y.z,l||(c.pos.y=n.groundAt(y.x,y.z,c.pos.y,.6)),c.yaw=s.yaw,c.state.speed=m,c.state.action=`auto`,c.state.phase+=m/1.45*Math.PI*2*e,s.stuck+=e,s.stuck>1.5&&(f>s.lastD-.6&&(s.target=this.randomPoint(s.area),s.via=null),s.lastD=f,s.stuck=0)}for(let t of this.pilgrims){t.a+=t.speed/t.r*e;let n=t.c;n.pos.set(this.stupa.x+Math.cos(t.a)*t.r,0,this.stupa.z+Math.sin(t.a)*t.r),n.yaw=Math.atan2(-Math.sin(t.a),Math.cos(t.a)),n.state.speed=t.speed,n.state.action=`auto`,n.state.phase+=t.speed/1.45*Math.PI*2*e}}};function a9(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new To;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=o9(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=o9(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function o9(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new uo(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function s9(e,t,[n,r,i]=[0,0,0],[a,o,s]=[0,0,0],[c,l,u]=[1,1,1]){(e=e.toNonIndexed?e.toNonIndexed():e).scale(c,l,u),e.rotateX(a),e.rotateY(o),e.rotateZ(s),e.translate(n,r,i);let d=e.attributes.position.count,f=new Float32Array(d*3),p=new W(t);for(let e=0;e<d;e++)f[e*3]=p.r,f[e*3+1]=p.g,f[e*3+2]=p.b;return e.setAttribute(`color`,new uo(f,3)),e.attributes.uv&&e.deleteAttribute(`uv`),e}var c9=(e=6)=>new ap(1,e,Math.max(4,e-2)),l9=(e,t,n,r=6)=>new su(e,t,n,r),u9=(e,t,n=5)=>new cu(e,t,n);function d9(){return a9([s9(c9(8),`#ffffff`,[0,.17,0],[0,0,0],[.32,.17,.22]),s9(c9(7),`#f2f2f2`,[.26,.15,.12],[0,0,0],[.14,.11,.12]),s9(c9(5),`#d8d0c8`,[.36,.12,.2],[0,0,0],[.08,.05,.05]),s9(c9(4),`#222222`,[.43,.13,.22],[0,0,0],[.018,.018,.018]),s9(u9(.04,.09,4),`#e8e0d8`,[.2,.25,.08],[.3,0,-.5]),s9(u9(.04,.09,4),`#e8e0d8`,[.22,.24,.18],[.5,0,-.4]),s9(l9(.035,.02,.4,5),`#ffffff`,[.05,.08,.24],[Math.PI/2,0,1.4]),s9(l9(.035,.03,.2,5),`#f0f0f0`,[.2,.06,.22],[Math.PI/2,0,1.2])])}function f9(){return a9([s9(c9(10),`#ffffff`,[0,.46,0],[0,0,0],[.42,.36,.85]),s9(c9(6),`#ffffff`,[0,.78,.45],[0,0,0],[.2,.16,.22]),s9(new au(1,1,1),`#f4f4f4`,[.38,.12,.35],[0,0,0],[.22,.14,.5]),s9(new au(1,1,1),`#f4f4f4`,[-.38,.12,-.25],[0,0,0],[.22,.14,.55]),s9(l9(.03,.015,.6,4),`#e0e0e0`,[-.2,.25,-.95],[.4,0,.4]),s9(c9(5),`#333333`,[-.32,.06,-1.1],[0,0,0],[.05,.08,.05])])}function p9(){return a9([s9(c9(7),`#ffffff`,[0,0,.1],[0,0,0],[.17,.2,.26]),s9(c9(6),`#d9b8a8`,[0,-.08,.32],[0,0,0],[.12,.1,.1]),s9(u9(.04,.32,5),`#d8cfb0`,[-.15,.22,0],[.2,0,.7]),s9(u9(.04,.32,5),`#d8cfb0`,[.15,.22,0],[.2,0,-.7]),s9(c9(4),`#ffffff`,[-.2,.06,.02],[0,0,0],[.1,.04,.06]),s9(c9(4),`#ffffff`,[.2,.06,.02],[0,0,0],[.1,.04,.06]),s9(c9(4),`#d01818`,[0,.1,.27],[0,0,0],[.04,.05,.02])])}function m9(){return a9([s9(c9(6),`#ffffff`,[0,.1,0],[0,0,0],[.07,.065,.12]),s9(c9(5),`#ffffff`,[0,.18,.09],[0,0,0],[.045,.045,.05]),s9(u9(.015,.05,4),`#d9a04a`,[0,.17,.155],[Math.PI/2,0,0]),s9(new au(1,1,1),`#cccccc`,[0,.1,-.14],[.2,0,0],[.08,.015,.09]),s9(l9(.006,.006,.07,3),`#c05050`,[.025,.035,0],[0,0,0]),s9(l9(.006,.006,.07,3),`#c05050`,[-.025,.035,0],[0,0,0])])}function h9(){let e=new To;return e.setAttribute(`position`,new G([0,0,.06,.2,0,.02,0,0,-.07],3)),e.setAttribute(`color`,new G(Array(9).fill(.85),3)),e.computeVertexNormals(),e}var g9=new U,_9=new En,v9=new ii(0,0,0,`YXZ`),y9=new H,b9=new H,x9=class{constructor(e){this.game=e;let t=this.rng=g3(4242),n=new vp({vertexColors:!0,roughness:.9}),r=new vp({vertexColors:!0,roughness:.9,side:2}),i=e.collision,a=[[20.5,16.5],[-22.5,-16],[2.6,-40],[-9,-56.5],[39.4,20],[60,1.8],[-34,11],[-2.6,30],[10.5,-73],[-50,-36.8],[26,-1.8],[-14.5,4.3]],o=[`#c89a64`,`#3a2e26`,`#e8dcc8`,`#a87040`,`#d8b080`,`#5a4a3a`,`#b8a088`];this.dogs=a.map(([e,n])=>({x:e,z:n,y:i.groundAt(e,n,2,.6),yaw:t()*6.28,ph:t()*6})),this.dogMesh=new el(d9(),n,this.dogs.length),this.dogs.forEach((e,n)=>{this.dogMesh.setColorAt(n,new W(t.pick(o))),i.addCircle(e.x,e.z,.35,.4,`dog`)}),this.cows=[[1.6,25],[-1.6,36.5],[56,-1.2],[-62,.6]].map(([e,n],r)=>({x:e,z:n,yaw:[.15,3,-1.5,1.62][r],ph:t()*6})),this.cowBody=new el(f9(),n,this.cows.length),this.cowHead=new el(p9(),n,this.cows.length);let s=[`#f2efe8`,`#e8e0d4`,`#b89878`,`#f4f0ea`];this.cows.forEach((e,t)=>{let n=new W(s[t%s.length]);this.cowBody.setColorAt(t,n),this.cowHead.setColorAt(t,n),i.addCircle(e.x+Math.sin(e.yaw)*.45,e.z+Math.cos(e.yaw)*.45,.55,1,`cow`),i.addCircle(e.x-Math.sin(e.yaw)*.45,e.z-Math.cos(e.yaw)*.45,.55,1,`cow`)});let c=e.quality.pigeons??40,l=t8.temple;this.birds=[];for(let e=0;e<c;e++){let e=t()*6.28,n=Math.sqrt(t())*6.5,r=l.x+13+Math.cos(e)*n,i=l.z+9+Math.sin(e)*n*.7,a=t.int(0,3),o=t.range(-3.4,3.4),s=t.range(3.7,4.3),c=[s,-s,o,o][a],u=[o,o,s,-s][a];this.birds.push({kind:`pigeon`,home:new H(r,0,i),perch:new H(l.x+c,7.1+(5.3-s)/2.8*2+.02,l.z+u),pos:new H(r,0,i),vel:new H,yaw:t()*6.28,state:`ground`,t:t()*5,ph:t()*6})}let u=(e.houses||[]).filter(e=>!e.isHome&&Math.abs(e.cx)<60&&e.cz>-80&&e.cz<40);for(let e=0;e<10;e++){let e=t.pick(u),n=new H(e.cx+t.range(-1,1),e.H+.05,e.cz+t.range(-1,1));this.birds.push({kind:`crow`,home:n.clone(),perch:n.clone(),pos:n.clone(),vel:new H,yaw:t()*6.28,state:`perch`,t:t()*5,ph:t()*6})}this.birdMesh=new el(m9(),n,this.birds.length),this.wingMesh=new el(h9(),r,this.birds.length*2);let d=[`#9aa0aa`,`#8a909a`,`#b0b4bc`,`#7a7f88`,`#c8c8c8`,`#6a5a50`];this.birds.forEach((e,n)=>{let r=new W(e.kind===`crow`?`#26262a`:t.pick(d));this.birdMesh.setColorAt(n,r),this.wingMesh.setColorAt(n*2,r),this.wingMesh.setColorAt(n*2+1,r)});for(let t of[this.dogMesh,this.cowBody,this.cowHead,this.birdMesh,this.wingMesh])t.castShadow=t!==this.wingMesh,t.receiveShadow=!0,t.frustumCulled=!1,t.instanceMatrix.setUsage(Et),e.scene.add(t);this.time=0,this.scareCooldown=0,this.update(0)}honour(e,t){let n=e===`dog`?this.dogs[t]:this.cows[t];if(!n||n.honoured)return;n.honoured=!0;let r=new Si,i=new vp({color:0xff8a10,roughness:.8,emissive:4198400,emissiveIntensity:.4}),a=e===`dog`?12:16,o=e===`dog`?.12:.24,s=new tp(e===`dog`?.035:.05,0);for(let e=0;e<a;e++){let t=new hc(s,i),n=e/a*Math.PI*2;t.position.set(Math.cos(n)*o,Math.sin(n)*o*.5,Math.sin(n)*o*.3),r.add(t)}let c=new hc(new ap(e===`dog`?.02:.035,6,4),new vp({color:0xd01818}));r.add(c),e===`dog`?(r.position.set(n.x+Math.sin(n.yaw)*.24+Math.cos(n.yaw)*.12,n.y+.16,n.z+Math.cos(n.yaw)*.24-Math.sin(n.yaw)*.12),c.position.set(.02,.08,.05)):(r.position.set(n.x+Math.sin(n.yaw)*.85,.62,n.z+Math.cos(n.yaw)*.85),r.rotation.y=n.yaw,c.position.set(0,.22,.25));let l=new hc(new ou(e===`dog`?.16:.3,10),new vp({color:4885034,side:2}));l.rotation.x=-Math.PI/2;let u=Math.sin(n.yaw)*(e===`dog`?.6:1.6),d=Math.cos(n.yaw)*(e===`dog`?.6:1.6);l.position.set(n.x+u,(n.y||0)+.02,n.z+d),this.game.scene.add(r,l)}callCrow(e,t){let n=this.birds.find(e=>e.kind===`crow`&&e.state===`perch`);return n?(n.home=new H(e,0,t),n.kind=`crowDown`,n.state=`flyDown`,n.t=0,n.vel.set(0,0,0),n):null}scatter(e,t=7){let n=0;for(let r of this.birds)r.kind===`pigeon`&&r.state===`ground`&&(r.pos.distanceTo(e)>t||(r.state=`flyUp`,r.t=0,n++,y9.subVectors(r.pos,e).setY(0).normalize(),r.vel.set(y9.x*2.5,4.5+Math.random()*2,y9.z*2.5)));return n>3&&this.game.events.emit(`pigeons`,{x:e.x,z:e.z,n}),n}update(e){let t=this.game;this.time+=e;let n=this.time;this.dogs.forEach((e,t)=>{let r=1+Math.sin(n*1.6+e.ph)*.03;v9.set(0,e.yaw,0),_9.setFromEuler(v9),b9.set(1,r,1),y9.set(e.x,e.y,e.z),this.dogMesh.setMatrixAt(t,g9.compose(y9,_9,b9))}),this.cows.forEach((e,t)=>{v9.set(0,e.yaw,0),_9.setFromEuler(v9),b9.set(1,1,1),y9.set(e.x,0,e.z),this.cowBody.setMatrixAt(t,g9.compose(y9,_9,b9));let r=Math.sin(n*3.1+e.ph)*.04,i=Math.sin(n*.21+e.ph)*.6,a=Math.sin(e.yaw)*.95,o=Math.cos(e.yaw)*.95;v9.set(.15+r,e.yaw+i,0),_9.setFromEuler(v9),y9.set(e.x+a,.72,e.z+o),this.cowHead.setMatrixAt(t,g9.compose(y9,_9,b9))});let r=t.player.pos;this.scareCooldown-=e,t.player.speed>3&&this.scareCooldown<=0?this.scatter(r,6.5)&&(this.scareCooldown=1):this.scareCooldown<=0&&this.scatter(r,1.6)&&(this.scareCooldown=1),this.birds.forEach((t,r)=>{t.t+=e;let i=0;if(t.state===`ground`||t.state===`perch`){let r=Math.max(0,Math.sin(n*2.4+t.ph*3))**6;t.state===`ground`&&Math.sin(n*.7+t.ph)>.97&&(t.yaw+=e*3,t.pos.x+=Math.sin(t.yaw)*e*.4,t.pos.z+=Math.cos(t.yaw)*e*.4),t.state===`ground`&&(t.pos.x+=(t.home.x-t.pos.x)*e*.05,t.pos.z+=(t.home.z-t.pos.z)*e*.05),t.pitch=r*.7,t.wing=.05,t.state===`perch`&&t.kind===`pigeon`&&t.t>18+t.ph*2&&(t.state=`flyDown`,t.t=0)}else if(t.state===`flyUp`){t.vel.y-=e*1.5,t.pos.addScaledVector(t.vel,e),y9.subVectors(t.perch,t.pos);let n=y9.length();t.vel.lerp(y9.normalize().multiplyScalar(Math.min(6,n*2)),Math.min(1,e*(t.t>.8?2.5:.5))),t.yaw=Math.atan2(t.vel.x,t.vel.z),t.pitch=-.3,i=1,n<.3&&t.t>1&&(t.state=`perch`,t.t=0,t.pos.copy(t.perch))}else if(t.state===`flyDown`){y9.subVectors(t.home,t.pos);let n=y9.length();t.vel.lerp(y9.normalize().multiplyScalar(Math.min(5,n*1.5+.5)),Math.min(1,e*2)),t.pos.addScaledVector(t.vel,e),t.yaw=Math.atan2(t.vel.x,t.vel.z),t.pitch=.2,i=.7,n<.25&&(t.state=`ground`,t.t=0,t.pos.copy(t.home))}let a=t.kind===`pigeon`?1:1.35;v9.set(t.pitch||0,t.yaw,0),_9.setFromEuler(v9),b9.set(a,a,a),this.birdMesh.setMatrixAt(r,g9.compose(t.pos,_9,b9));let o=i?Math.sin(n*22+t.ph)*.9*i:-.1;for(let e=0;e<2;e++)v9.set(t.pitch||0,t.yaw,(e?-1:1)*o),_9.setFromEuler(v9),b9.set(e?-a:a,a,a),y9.set(0,.13*a,0).applyQuaternion(_9).add(t.pos),this.wingMesh.setMatrixAt(r*2+e,g9.compose(y9,_9,b9))});for(let e of[this.dogMesh,this.cowBody,this.cowHead,this.birdMesh,this.wingMesh])e.instanceMatrix.needsUpdate=!0}};function S9(e,t,[n,r,i]=[0,0,0],[a,o,s]=[0,0,0]){(e=e.index?e.toNonIndexed():e).rotateX(a),e.rotateY(o),e.rotateZ(s),e.translate(n,r,i);let c=e.attributes.position.count,l=new Float32Array(c*3),u=new W(t);for(let e=0;e<c;e++)l[e*3]=u.r,l[e*3+1]=u.g,l[e*3+2]=u.b;return e.setAttribute(`color`,new uo(l,3)),e.attributes.uv&&e.deleteAttribute(`uv`),e}var C9=(e,t,n)=>new au(e,t,n),w9=`#1c2430`,T9=`#18181a`,E9=`#8a8a8a`,eS=`#2a2a2a`,tS=`#c8c8c8`;function nS(e,t,n,r){for(let[i,a]of r)e.push(S9(new su(t,t,n,10),T9,[i,t,a],[0,0,Math.PI/2])),e.push(S9(new su(t*.55,t*.55,n+.02,8),E9,[i,t,a],[0,0,Math.PI/2]))}var rS={microbus:{geo:function(){let e=[];return e.push(S9(C9(1.78,1.55,4.7),`#ffffff`,[0,1.13,0])),e.push(S9(C9(1.74,.5,.5),`#ffffff`,[0,.62,2.48])),e.push(S9(C9(1.8,.16,4.72),`#2a5aa8`,[0,.95,0])),e.push(S9(C9(1.8,.5,3.4),w9,[0,1.55,-.45])),e.push(S9(C9(1.6,.62,.06),w9,[0,1.52,2.36],[-.12,0,0])),e.push(S9(C9(1.6,.5,.06),w9,[0,1.55,-2.36])),e.push(S9(C9(1.82,.18,.2),eS,[0,.48,2.7])),e.push(S9(C9(1.82,.18,.2),eS,[0,.48,-2.36])),e.push(S9(C9(1.5,.12,1.8),`#3a3a3a`,[0,1.96,-.4])),e.push(S9(C9(.6,.25,.08),`#f2f2f2`,[0,.7,2.74])),nS(e,.34,.24,[[-.82,1.55],[.82,1.55],[-.82,-1.5],[.82,-1.5]]),a9(e)},len:4.9,half:.95,speed:[8,10],lights:[[.62,.95,2.74],[-.62,.95,2.74]],tail:[[.75,.9,-2.36],[-.75,.9,-2.36]],cols:[`#f4f4f0`,`#e8e8e2`,`#f0f0ea`,`#d8e0e8`]},tempo:{geo:function(){let e=[];return e.push(S9(C9(1.3,1.25,2.3),`#ffffff`,[0,1,-.4])),e.push(S9(new su(.62,.62,1.2,10,1,!1,0,Math.PI),`#ffffff`,[0,1,.75],[Math.PI/2,Math.PI/2,0])),e.push(S9(C9(1.24,.5,.06),w9,[0,1.35,1.28],[-.25,0,0])),e.push(S9(C9(1.34,.42,1.6),w9,[0,1.4,-.6])),e.push(S9(C9(1.36,.12,2.6),`#f2f2f2`,[0,1.7,-.3])),e.push(S9(C9(1.32,.14,2.32),`#f0d020`,[0,.72,-.4])),nS(e,.26,.18,[[0,1.15],[-.58,-1.15],[.58,-1.15]]),a9(e)},len:3.2,half:.7,speed:[6,7.5],lights:[[.3,1,1.36],[-.3,1,1.36]],tail:[[.55,.9,-1.56],[-.55,.9,-1.56]],cols:[`#2f8f4e`,`#3a9a5a`,`#278046`]},taxi:{geo:function(){let e=[];return e.push(S9(C9(1.6,.62,3.7),`#ffffff`,[0,.62,0])),e.push(S9(C9(1.44,.5,2),`#ffffff`,[0,1.17,-.3])),e.push(S9(C9(1.48,.38,1.6),w9,[0,1.17,-.3])),e.push(S9(C9(1.38,.42,.06),w9,[0,1.12,.74],[-.5,0,0])),e.push(S9(C9(.5,.16,.24),`#f6d23a`,[0,1.5,-.3])),e.push(S9(C9(1.62,.16,.16),eS,[0,.38,1.86])),e.push(S9(C9(1.62,.16,.16),eS,[0,.38,-1.86])),nS(e,.3,.2,[[-.74,1.2],[.74,1.2],[-.74,-1.2],[.74,-1.2]]),a9(e)},len:3.8,half:.82,speed:[9,11],lights:[[.55,.62,1.88],[-.55,.62,1.88]],tail:[[.6,.66,-1.86],[-.6,.66,-1.86]],cols:[`#f2f2f2`,`#e8e8e8`,`#202020`]},bike:{geo:function(){let e=[];return e.push(S9(C9(.3,.35,1.1),`#ffffff`,[0,.62,-.05])),e.push(S9(C9(.3,.12,.7),`#1c1c1c`,[0,.84,-.25])),e.push(S9(C9(.7,.04,.04),tS,[0,1.05,.55])),e.push(S9(new su(.025,.025,.6,5),tS,[0,.75,.6],[.35,0,0])),e.push(S9(C9(.2,.2,.12),`#ffffff`,[0,.92,.66])),nS(e,.3,.1,[[0,.72],[0,-.68]]),a9(e)},len:1.9,half:.35,speed:[9,12],lights:[[0,.92,.74]],tail:[[0,.8,-.8]],cols:[`#b02020`,`#1a1a1a`,`#2050a0`,`#202020`,`#c0c0c0`]}},iS={x0:-72,x1:72,z0:-97,z1:46.5,r:6};function aS(e){let t=iS.x0-e,n=iS.x1+e,r=iS.z0-e,i=iS.z1+e,a=iS.r+e,o=[],s=(e,t,n,r)=>{let i=Math.ceil(Math.hypot(n-e,r-t)/.5);for(let a=0;a<i;a++)o.push([e+(n-e)*(a/i),t+(r-t)*(a/i)])},c=(e,t,n)=>{let r=Math.ceil(Math.PI/2*a/.5);for(let i=0;i<r;i++){let s=n+i/r*Math.PI/2;o.push([e+Math.cos(s)*a,t+Math.sin(s)*a])}};return s(t+a,r,n-a,r),c(n-a,r+a,-Math.PI/2),s(n,r+a,n,i-a),c(n-a,i-a,0),s(n-a,i,t+a,i),c(t+a,i-a,Math.PI/2),s(t,i-a,t,r+a),c(t+a,r+a,Math.PI),{pts:o,len:o.length*.5}}var oS=new U,sS=new U,cS=new En,lS=new ii(0,0,0,`YXZ`),uS=new H,dS=new H(1,1,1),fS=class{constructor(e){this.game=e;let t=this.rng=g3(99);this.lanes=[aS(1.8),aS(-1.8)],this.lanes[1].reverse=!0;let n=e.quality.npcCount>40?{microbus:5,tempo:4,taxi:5,bike:9}:{microbus:3,tempo:3,taxi:3,bike:5};this.list=[];let r=new vp({vertexColors:!0,roughness:.55,metalness:.1});this.meshes={};for(let i in n){let a=new el(rS[i].geo(),r,n[i]);a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1,a.instanceMatrix.setUsage(Et),e.scene.add(a),this.meshes[i]=a;for(let e=0;e<n[i];e++){let n=new W(t.pick(rS[i].cols));a.setColorAt(e,n),this.list.push({kind:i,idx:e,lane:0,s:0,v:0,v0:t.range(...rS[i].speed),honkT:t.range(2,12),stopT:0,pos:new H,yaw:0,bob:t()*6})}}this.list.sort(()=>t()-.5),this.list.forEach((e,n)=>{e.lane=n%2;let r=this.lanes[e.lane];e.s=(Math.floor(n/2)+t.range(0,.6))/Math.ceil(this.list.length/2)*r.len,e.v=e.v0});for(let n of this.list)if(n.kind===`bike`){let r=t.pick([`jacketM`,`jacketM`,`kurtaM`]);n.rider=e.crowd.add({outfit:r,colors:r7(r,t),scale:1,name:`rider`}),n.rider.state.action=`ride`,t.chance(.35)&&(n.pillion=e.crowd.add({outfit:`kurtaW`,colors:r7(`kurtaW`,t),scale:.95,name:`pillion`}),n.pillion.state.action=`ride2`)}let i=0;for(let e of this.list)i+=rS[e.kind].lights.length+rS[e.kind].tail.length;this.lightMat=new rc({toneMapped:!0}),this.lights=new el(new ap(.09,6,4),this.lightMat,i),this.lights.frustumCulled=!1,this.lights.instanceMatrix.setUsage(Et),e.scene.add(this.lights),this.update(0)}sample(e,t){let n=this.lanes[e];t=(t%n.len+n.len)%n.len;let r=t/.5;n.reverse&&(r=n.pts.length-r);let i=Math.floor(r)%n.pts.length,a=(i+1)%n.pts.length,o=r-Math.floor(r),s=n.pts[i],c=n.pts[a],l=s[0]+(c[0]-s[0])*o,u=s[1]+(c[1]-s[1])*o,d=c[0]-s[0],f=c[1]-s[1];return n.reverse&&(d=-d,f=-f),{x:l,z:u,yaw:Math.atan2(d,f)}}laneS(e,t,n){let r=0,i=1e9;for(let a=0;a<this.lanes[e].len;a+=.5){let o=this.sample(e,a),s=(o.x-t)**2+(o.z-n)**2;s<i&&(i=s,r=a)}return r}update(e){let t=this.game,n=t.player.pos,r=t.uniforms.uNight.value;for(let r=0;r<2;r++){let i=this.list.filter(e=>e.lane===r).sort((e,t)=>e.s-t.s),a=this.lanes[r].len;for(let o=0;o<i.length;o++){let s=i[o],c=i[(o+1)%i.length],l=c===s?1e9:(c.s-s.s+a)%a-(rS[c.kind].len+rS[s.kind].len)/2,u=s.v0;l<10&&(u=Math.min(u,Math.max(0,(l-2)*1.1)));let d=Math.sin(s.yaw),f=Math.cos(s.yaw),p=n.x-s.pos.x,m=n.z-s.pos.z,h=p*d+m*f,g=Math.abs(p*f-m*d),_=!1;if(!t.player.riding&&n.y<1.2&&h>0&&h<rS[s.kind].len/2+7&&g<rS[s.kind].half+.9&&(u=Math.min(u,Math.max(0,(h-rS[s.kind].len/2-2)*1.2)),_=!0),s.stopAt!==void 0){let e=(s.stopAt-s.s+a)%a;e<40&&(u=Math.min(u,Math.max(0,e*.7-.05))),(e<.4||e>a-2)&&(u=0,s.v=Math.min(s.v,.5),e<.15||e>a-2)&&(s.v=0)}if(s.kind===`microbus`&&r===1&&!s.claimed){let e=Math.abs(s.pos.x-31)+Math.abs(s.pos.z-44.7);e<9&&s.stopT<=0&&!s.stopped&&(u=Math.min(u,Math.max(0,Math.abs(s.pos.x-31)*.8)),Math.abs(s.pos.x-31)<.6&&(s.stopT=4,s.stopped=!0)),e>12&&(s.stopped=!1)}s.stopT>0&&(s.stopT-=e,u=0),s.hold&&(u=0),s.v+=Math.max(-9*e,Math.min(3*e,u-s.v)),s.s=(s.s+s.v*e)%a,s.honkT-=e,(_&&s.v<1&&s.honkT<8||s.honkT<=0)&&(t.events.emit(`honk`,{x:s.pos.x,z:s.pos.z,kind:s.kind}),s.honkT=_?2.5:this.rng.range(8,26));let v=this.sample(r,s.s);s.pos.set(v.x,0,v.z),s.yaw=v.yaw}}for(let e of this.list){let r=rS[e.kind],i=Math.sin(e.yaw),a=Math.cos(e.yaw),o=n.x-e.pos.x,s=n.z-e.pos.z,c=o*i+s*a,l=o*a-s*i,u=r.len/2+.3,d=r.half+.3;if(!t.player.riding&&Math.abs(c)<u&&Math.abs(l)<d&&n.y<2){let e=u-Math.abs(c),t=d-Math.abs(l);if(e<t){let t=Math.sign(c)*e;n.x+=i*t,n.z+=a*t}else{let e=Math.sign(l)*t;n.x+=a*e,n.z-=i*e}}}let i=0,a=new W;for(let e of this.list){let n=rS[e.kind],o=e.v>.5?Math.sin(t.time*9+e.bob)*.012:0;lS.set(0,e.yaw,e.kind===`bike`?0:o*.5),cS.setFromEuler(lS),uS.set(e.pos.x,o,e.pos.z),oS.compose(uS,cS,dS),this.meshes[e.kind].setMatrixAt(e.idx,oS),e.rider&&(e.rider.pos.set(e.pos.x-Math.sin(e.yaw)*.18,.4,e.pos.z-Math.cos(e.yaw)*.18),e.rider.yaw=e.yaw,e.pillion&&(e.pillion.pos.set(e.pos.x-Math.sin(e.yaw)*.62,.42,e.pos.z-Math.cos(e.yaw)*.62),e.pillion.yaw=e.yaw));let s=.6+r*5;for(let[e,t,r]of n.lights)uS.set(e,t,r).applyMatrix4(oS),this.lights.setMatrixAt(i,sS.copy(oS).setPosition(uS)),this.lights.setColorAt(i,a.setRGB(s,s*.92,s*.75)),i++;let c=.5+r*3+(e.v<2?1.5:0);for(let[e,t,r]of n.tail)uS.set(e,t,r).applyMatrix4(oS),this.lights.setMatrixAt(i,sS.copy(oS).setPosition(uS)),this.lights.setColorAt(i,a.setRGB(c,.05,.03)),i++}for(let e in this.meshes)this.meshes[e].instanceMatrix.needsUpdate=!0;this.lights.instanceMatrix.needsUpdate=!0,this.lights.instanceColor&&(this.lights.instanceColor.needsUpdate=!0)}},pS=[0,2,4,7,9],mS=e=>440*2**((e-69)/12),hS=class{constructor(e){this.game=e,this.ctx=null,this.volume=e.settings.volume??.8,this.muted=!!e.settings.muted,this.musicOn=!0,this.listenerPos={x:0,z:0,yaw:0};let t=()=>this.ensure();for(let e of[`pointerdown`,`keydown`,`touchstart`])window.addEventListener(e,t,{passive:!0});e.events.on(`footstep`,e=>this.footstep(e)),e.events.on(`honk`,e=>this.honk(e)),e.events.on(`pigeons`,e=>this.flutter(e)),this.nextBird=2,this.nextBell=4,this.nextChatter=0}ensure(){if(this.ctx)return this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{}),this.ctx;let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;try{this.ctx=new e}catch{return null}let t=this.ctx;this.master=t.createGain(),this.comp=t.createDynamicsCompressor(),this.master.connect(this.comp).connect(t.destination),this.music=t.createGain(),this.music.gain.value=.32,this.music.connect(this.master),this.amb=t.createGain(),this.amb.gain.value=.9,this.amb.connect(this.master),this.sfx=t.createGain(),this.sfx.gain.value=1,this.sfx.connect(this.master),this.verb=t.createConvolver(),this.verb.buffer=this.impulse(2.4);let n=t.createGain();return n.gain.value=.35,this.verb.connect(n).connect(this.master),this.noiseBuf=this.makeNoise(3),this.brownBuf=this.makeNoise(4,!0),this.applyVolume(),this.startBeds(),this.musicT=t.currentTime+1,this.musicStep=0,t}applyVolume(){this.master&&this.master.gain.setTargetAtTime(this.muted?0:this.volume*.9,this.ctx.currentTime,.05)}setVolume(e){this.volume=e,this.game.settings.volume=e,this.applyVolume()}setMuted(e){this.muted=e,this.game.settings.muted=e,this.applyVolume()}makeNoise(e,t=!1){let n=this.ctx,r=n.createBuffer(1,n.sampleRate*e,n.sampleRate),i=r.getChannelData(0),a=0;for(let e=0;e<i.length;e++){let n=Math.random()*2-1;t?(a=(a+.02*n)/1.02,i[e]=a*3.5):i[e]=n}return r}impulse(e){let t=this.ctx,n=t.sampleRate*e,r=t.createBuffer(2,n,t.sampleRate);for(let e=0;e<2;e++){let t=r.getChannelData(e);for(let e=0;e<n;e++)t[e]=(Math.random()*2-1)*(1-e/n)**3}return r}noiseSrc(e=this.noiseBuf,t=!0){let n=this.ctx.createBufferSource();return n.buffer=e,n.loop=t,n}startBeds(){let e=this.ctx,t=(t,n,r,i,a)=>{let o=this.noiseSrc(t),s=e.createBiquadFilter();s.type=n,s.frequency.value=r,s.Q.value=i;let c=e.createGain();return c.gain.value=0,o.connect(s).connect(c).connect(this.amb),o.start(e.currentTime+Math.random()),{g:c,f:s,base:a}};this.murmur=t(this.brownBuf,`bandpass`,520,.9,.5),this.murmur2=t(this.noiseBuf,`bandpass`,1300,2.5,.05),this.traffic=t(this.brownBuf,`lowpass`,180,.7,.6),this.wind=t(this.noiseBuf,`bandpass`,420,.6,.05)}spatial(e,t,n=12){let r=this.ctx,i=this.listenerPos,a=e-i.x,o=t-i.z,s=Math.hypot(a,o),c=r.createGain();c.gain.value=Math.min(1,n/Math.max(n,s));let l=c;if(r.createStereoPanner){let e=r.createStereoPanner(),t=Math.cos(i.yaw),n=-Math.sin(i.yaw);e.pan.value=Math.max(-.85,Math.min(.85,s>.01?(a*t+o*n)/s:0)),c.connect(e),l=e}return{input:c,output:l,dist:s}}tone({f:e=440,f2:t,type:n=`sine`,t:r=0,dur:i=.2,a=.005,vol:o=.3,dest:s=this.sfx,q:c}){let l=this.ctx;if(!l)return;let u=l.currentTime+r,d=l.createOscillator(),f=l.createGain();if(d.type=n,d.frequency.setValueAtTime(e,u),t&&d.frequency.exponentialRampToValueAtTime(t,u+i),f.gain.setValueAtTime(0,u),f.gain.linearRampToValueAtTime(o,u+a),f.gain.exponentialRampToValueAtTime(1e-4,u+i),d.connect(f),c){let e=l.createBiquadFilter();e.type=`lowpass`,e.frequency.value=c,f.connect(e).connect(s)}else f.connect(s);d.start(u),d.stop(u+i+.05)}noise({t:e=0,dur:t=.1,vol:n=.3,type:r=`bandpass`,f:i=1e3,f2:a,q:o=1,dest:s=this.sfx,a:c=.003}){let l=this.ctx;if(!l)return;let u=l.currentTime+e,d=this.noiseSrc(this.noiseBuf,!1),f=l.createBiquadFilter(),p=l.createGain();f.type=r,f.frequency.setValueAtTime(i,u),a&&f.frequency.exponentialRampToValueAtTime(a,u+t),f.Q.value=o,p.gain.setValueAtTime(0,u),p.gain.linearRampToValueAtTime(n,u+c),p.gain.exponentialRampToValueAtTime(1e-4,u+t),d.connect(f).connect(p).connect(s),d.start(u,Math.random()*2),d.stop(u+t+.05)}bell(e,t,n=!0){let r=this.ctx;if(!r)return;let i=e===void 0?null:this.spatial(e,t,25),a=r.createGain();a.gain.value=1,i?(a.connect(i.input),i.output.connect(this.amb),i.output.connect(this.verb)):(a.connect(this.sfx),a.connect(this.verb));let o=n?392:784+Math.random()*200;[[1,.35,3.5],[2.76,.18,2.2],[5.4,.1,1.4],[8.93,.05,.8],[.5,.12,4]].forEach(([e,t,r])=>this.tone({f:o*e,vol:t*(n?.6:.35),dur:r,a:.002,dest:a}))}footstep(e){if(!this.ctx)return;let t=e.run?.16:.09;e.surface===`roof`?this.noise({dur:.06,vol:t,f:900,q:1.5}):e.surface===`road`?this.noise({dur:.05,vol:t*.9,f:1500,q:.8}):(this.noise({dur:.07,vol:t,f:600+Math.random()*300,q:1.2}),this.tone({f:90,dur:.06,vol:t*.5}))}honk(e){if(!this.ctx)return;let t=this.spatial(e.x,e.z,14);if(t.dist>140)return;t.output.connect(this.amb);let n=e.kind===`bike`?520:e.kind===`microbus`?330:e.kind===`tempo`?620:410,r=e.kind===`bike`?2:1+ +(Math.random()<.4);for(let e=0;e<r;e++)for(let r of[1,1.26])this.tone({f:n*r,type:`square`,t:e*.28,dur:.22+Math.random()*.12,a:.01,vol:.05,dest:t.input,q:1800})}flutter(){for(let e=0;e<10;e++)this.noise({t:e*.05+Math.random()*.03,dur:.05,vol:.12,f:2500,q:.7})}bird(e,t){if(!this.ctx)return;let n=this.spatial(e,t,10);n.output.connect(this.amb);let r=2200+Math.random()*1800,i=2+Math.floor(Math.random()*4);for(let e=0;e<i;e++)this.tone({f:r,f2:r*(.7+Math.random()*.8),t:e*.11,dur:.08,vol:.05,dest:n.input})}crow(e,t){if(!this.ctx)return;let n=this.spatial(e,t,12);n.output.connect(this.amb);for(let e=0;e<2;e++)this.tone({f:520,f2:380,type:`sawtooth`,t:e*.35,dur:.22,vol:.05,dest:n.input,q:1400})}play(e){if(!this.ensure())return;let t=e=>this.tone(e),n=e=>this.noise(e);switch(e){case`click`:t({f:900,dur:.05,vol:.1});break;case`coin`:t({f:1320,dur:.08,vol:.15}),t({f:1760,t:.07,dur:.18,vol:.15});break;case`success`:[0,4,7,12].forEach((e,n)=>t({f:mS(72+e),t:n*.09,dur:.35,vol:.14,type:`triangle`}));break;case`moment`:[0,7,12,16,19].forEach((e,n)=>t({f:mS(76+e),t:n*.07,dur:.6,vol:.09,type:`sine`})),this.bell(void 0,void 0,!1);break;case`fail`:t({f:300,f2:180,dur:.4,vol:.12,type:`triangle`});break;case`soft-fail`:t({f:420,f2:330,dur:.25,vol:.08,type:`triangle`});break;case`pop`:t({f:600,f2:1200,dur:.08,vol:.12});break;case`whoosh`:n({dur:.35,vol:.18,f:400,f2:2400,q:.8});break;case`wind`:n({dur:1.2,vol:.18,f:300,f2:900,q:.5,a:.3});break;case`puff`:n({dur:.25,vol:.18,f:900,f2:300,q:.6});break;case`match`:n({dur:.3,vol:.2,f:3e3,q:.5}),t({f:160,dur:.3,vol:.05});break;case`sizzle`:n({dur:.8,vol:.06,f:5e3,q:.4,a:.1});break;case`pour`:n({dur:.9,vol:.08,f:1100,f2:700,q:3,a:.1});break;case`bump`:t({f:90,f2:45,dur:.25,vol:.35}),n({dur:.15,vol:.2,f:300,q:.7});break;case`brake`:n({dur:.5,vol:.08,f:2800,q:8});break;case`cut`:n({dur:.18,vol:.2,f:5e3,q:2}),t({f:1800,f2:900,dur:.15,vol:.06});break;case`cheer`:for(let e=0;e<16;e++)n({t:Math.random()*.6,dur:.25,vol:.06,f:700+Math.random()*900,q:4});break;case`bell`:this.bell();break;case`smallbell`:this.bell(void 0,void 0,!1);break;case`dhin`:this.madal(`dhin`);break;case`ta`:this.madal(`ta`);break;case`tick`:t({f:1500,dur:.03,vol:.06});break;case`cards`:n({dur:.08,vol:.12,f:3500,q:.8});break;case`powercut`:t({f:120,f2:40,dur:.6,vol:.2,type:`sawtooth`,q:600});break;case`cow`:t({f:140,f2:110,dur:1.1,vol:.12,type:`sawtooth`,a:.1,q:700});break;case`dog`:t({f:500,f2:380,dur:.12,vol:.12,type:`sawtooth`,q:1500}),t({f:500,f2:360,t:.2,dur:.12,vol:.1,type:`sawtooth`,q:1500});break;case`crow`:this.crow(this.listenerPos.x,this.listenerPos.z)}}madal(e,t=0,n=1){this.ensure()&&(e===`dhin`?(this.tone({f:150,f2:70,t,dur:.38,vol:.45*n}),this.noise({t,dur:.03,vol:.08*n,f:1200})):(this.tone({f:420,f2:360,t,dur:.12,vol:.18*n,type:`triangle`}),this.noise({t,dur:.05,vol:.12*n,f:3e3,q:1.5})))}scheduleMusic(){let e=this.ctx;if(this.musicOn)for(;this.musicT<e.currentTime+.6;){let t=this.musicStep++,n=.42,r=this.musicT-e.currentTime;t%4==0&&[43,50,55,55].forEach((e,t)=>this.tone({f:mS(e),t:r+t*n,dur:n*3.5,a:.2,vol:.05,type:`sawtooth`,dest:this.music,q:900}));let i=Math.floor(t/8)%4;if(i<3&&t%2==0&&Math.random()<.75){let e=mS(67+(pS[Math.floor(Math.abs(Math.sin(t*1.7+i))*5)]+(Math.random()<.3?12:0)));this.flute(e,r,n*(Math.random()<.3?3:1.8))}let a=this.game.uniforms.uNight.value,o=[`dhin`,null,`ta`,`ta`,`dhin`,null,`ta`,null];o[t%8]&&a<.8&&this.madalTo(o[t%8],r,.25),this.musicT+=n}}madalTo(e,t,n){e===`dhin`?this.tone({f:140,f2:70,t,dur:.3,vol:.4*n,dest:this.music}):this.tone({f:420,f2:360,t,dur:.1,vol:.2*n,type:`triangle`,dest:this.music})}flute(e,t,n){let r=this.ctx,i=r.currentTime+t,a=r.createOscillator(),o=r.createGain(),s=r.createOscillator(),c=r.createGain();a.type=`sine`,a.frequency.value=e,s.frequency.value=5.2,c.gain.value=e*.008,s.connect(c).connect(a.frequency),o.gain.setValueAtTime(0,i),o.gain.linearRampToValueAtTime(.09,i+.08),o.gain.setValueAtTime(.08,i+n*.7),o.gain.exponentialRampToValueAtTime(1e-4,i+n),a.connect(o),o.connect(this.music),o.connect(this.verb),a.start(i),s.start(i),a.stop(i+n+.1),s.stop(i+n+.1),this.noise({t,dur:n*.8,vol:.012,f:e*2,q:6,dest:this.music,a:.05})}update(e){let t=this.game,n=t.camera.position;if(this.listenerPos.x=n.x,this.listenerPos.z=n.z,this.listenerPos.yaw=t.cam?.yaw??0,!this.ctx||this.ctx.state!==`running`)return;let r=this.ctx.currentTime,i=t.state.hour,a=t.uniforms.uNight.value,o=t.player.pos,s=!!t.indoor,c=Math.max(0,1-Math.hypot(o.x,o.z)/45),l=Math.max(0,1-Math.hypot(o.x,o.z+64)/30),u=(s?.15:.35+.65*Math.max(c,l))*(i>22?.4:1),d=Math.min(Math.abs(o.z-46.5),Math.abs(o.z+97),Math.abs(o.x-72),Math.abs(o.x+72)),f=(s?.1:1)*Math.max(.15,1-d/40)*(i>21.5?.5:1),p=.15+(o.y>3?.6:0)+(t.windBoost||0);if(this.murmur.g.gain.setTargetAtTime(this.murmur.base*u,r,.5),this.murmur2.g.gain.setTargetAtTime(this.murmur2.base*u*(.6+.4*Math.sin(r*2.7)*Math.sin(r*1.3)),r,.15),this.traffic.g.gain.setTargetAtTime(this.traffic.base*f,r,.5),this.wind.g.gain.setTargetAtTime(this.wind.base*p*(.7+.3*Math.sin(r*.5)),r,.4),this.wind.f.frequency.setTargetAtTime(350+200*Math.sin(r*.37),r,.5),!s&&(this.nextBird-=e,this.nextBird<=0&&(Math.random()<(i<10?1:i<17?.5:.05)?this.bird(o.x+(Math.random()-.5)*30,o.z+(Math.random()-.5)*30):Math.random()<.15&&a<.5&&this.crow(o.x+(Math.random()-.5)*30,o.z+(Math.random()-.5)*30),this.nextBird=1+Math.random()*4),this.nextBell-=e,this.nextBell<=0)){let e={x:-10,z:-3};Math.hypot(o.x-e.x,o.z-e.z)<70&&i<22&&this.bell(e.x+(Math.random()-.5)*6,e.z+(Math.random()-.5)*6,Math.random()<.6),this.nextBell=6+Math.random()*14}this.scheduleMusic()}},gS=class{constructor(e){this.game=e;let t=this.ui=document.getElementById(`ui`);this.root=q(`div`,`hud`),t.appendChild(this.root),this.top=q(`div`,`hud-top`),this.left=q(`div`,`hud-left`),this.clock=q(`div`,`hud-chip hud-clock`),this.stats=q(`div`,`hud-chip hud-stats`),this.obj=q(`div`,`hud-chip hud-obj`),this.obj.style.display=`none`,this.left.append(this.clock,this.stats,this.obj),this.right=q(`div`,`hud-right`),this.btnRow=q(`div`,`hud-btns`),this.pauseBtn=q(`button`,`icon-btn`,`⏸`),this.pauseBtn.title=`Pause (Esc)`,this.pauseBtn.setAttribute(`aria-label`,`Pause`),this.muteBtn=q(`button`,`icon-btn`,`🔊`),this.muteBtn.title=`Sound`,this.muteBtn.setAttribute(`aria-label`,`Sound on/off`),this.btnRow.append(this.muteBtn,this.pauseBtn),this.minimap=q(`canvas`),this.minimap.id=`minimap`,this.minimap.width=340,this.minimap.height=340,this.right.append(this.btnRow,this.minimap),this.top.append(this.left,this.right),this.prompt=q(`div`,`prompt`),this.prompt.style.opacity=0,this.toasts=q(`div`,`toast-wrap`),this.fadeEl=q(`div`,`fade`),this.root.append(this.top,this.prompt,this.toasts),t.appendChild(this.fadeEl),this.muteBtn.onclick=()=>{let t=e.audio;t.ensure(),t.setMuted(!t.muted),e.saveSettings(),this.refresh()},this.pauseBtn.onclick=()=>e.events.emit(`pause-toggle`),e.events.on(`rupees`,e=>{this.refresh(),e.delta&&this.floatText((e.delta>0?`+`:`−`)+`Rs `+h3(Math.abs(e.delta)),this.stats)}),e.events.on(`khusi`,e=>{this.refresh(),e.delta>0&&this.floatText(`+`+h3(e.delta)+` `+J(`khusi`),this.stats,`#ffd23f`)}),e.events.on(`state`,()=>this.refresh()),p3(()=>{this.refresh(),this._objKey&&this.setObjective(this._objKey,this._objVars)}),this.visible=!0,this._lastMin=-1,this.refresh()}show(e){this.visible=e,this.root.style.display=e?``:`none`}refresh(){let e=this.game.state.s;this.stats.innerHTML=`<span class="rs">Rs ${h3(e.rupees)}</span><span class="khusi">😊 <span class="khusi-bar"><span class="khusi-fill" style="width:${e.khusi}%"></span></span></span><span title="${J(`moments`)}">✨ ${h3(e.moments.length)}</span>`,this.muteBtn.textContent=this.game.audio?.muted?`🔇`:`🔊`,this._lastMin=-1}update(){let e=this.game.state.s.hour,t=Math.floor(e*60);if(t!==this._lastMin){this._lastMin=t;let n=J(e<11?`morning`:e<16?`afternoon`:e<18.5?`evening`:`night`);this.clock.innerHTML=`${h3(a3(e))} <small>${n}</small>`}}setObjective(e,t){this._objKey=e,this._objVars=t,e?(this.obj.style.display=``,this.obj.innerHTML=`<b>${J(`objective`)}</b>${J(e,t)}`):this.obj.style.display=`none`}setPrompt(e){if(e===this._prompt)return;if(this._prompt=e,!e){this.prompt.style.opacity=0;return}let t=this.game.input.isTouch?``:`<kbd>E</kbd>`;this.prompt.innerHTML=t+e,this.prompt.style.opacity=1}toast(e,t=``,n=3200){let r=q(`div`,`toast`,`${e?`<span class="big">${e}</span>`:``}${t}`);this.toasts.appendChild(r),setTimeout(()=>r.remove(),n+200)}floatText(e,t,n){let r=t.getBoundingClientRect(),i=q(`div`,`float-num`,e);i.style.left=r.left+10+`px`,i.style.top=r.bottom+4+`px`,n&&(i.style.color=n),document.getElementById(`ui`).appendChild(i),setTimeout(()=>i.remove(),1500)}async fade(e,t=450){this.fadeEl.style.transitionDuration=t+`ms`,this.fadeEl.classList.toggle(`on`,e),await this.game.wait(t/1e3+.05)}letterbox(e){document.body.classList.toggle(`letterbox`,e),this.top.style.visibility=e?`hidden`:``}say(e,t,n={}){let r=this.game;return new Promise(i=>{let a=q(`div`,`dialogue`),o=e?J(`name_`+e):``,s=typeof t==`string`?J(t,n.vars):t.map(e=>J(e,n.vars)).join(` `);a.innerHTML=`${o?`<div class="who">${o}</div>`:``}<div class="line"></div>`;let c=a.querySelector(`.line`),l=n.choices||null,u=0,d=!1,f=!1,p=q(`div`,`hint`,r.input.isTouch?J(`tap_continue`):J(`press_continue`)),m=()=>{u=s.length,c.textContent=s,f=!0,l?g():a.appendChild(p)},h=e=>{d||(d=!0,a.remove(),r.events.off(`dialogue-advance`,_),window.removeEventListener(`keydown`,v),r.audio?.play(`click`),i(e))},g=()=>{let e=q(`div`,`choices`);l.forEach((t,r)=>{let i=q(`button`,`btn`+(r?` secondary`:``),J(t,n.vars));i.onclick=e=>{e.stopPropagation(),h(r)},e.appendChild(i)}),a.appendChild(e),this._choiceRow=e},_=()=>{f?l||h(0):m()},v=e=>{if([`KeyE`,`Space`,`Enter`].includes(e.code))e.preventDefault(),_();else if(l&&/^Digit[1-4]$/.test(e.code)){let t=e.code.slice(5)-1;t<l.length&&f&&h(t)}};a.addEventListener(`click`,_),window.addEventListener(`keydown`,v),r.events.on(`dialogue-advance`,_),this.ui.appendChild(a),r.audio?.play(`tick`);let y=f3()===`ne`?55:70,b=0;r.addTicker(e=>{if(d)return!1;if(!f){b+=e*y;let t=Math.min(s.length,Math.floor(b));t!==u&&(u=t,c.textContent=s.slice(0,t)),t>=s.length&&m()}return r.autoplay&&f&&(this._autoT=(this._autoT||0)+e,this._autoT>.35&&(this._autoT=0,h(n.autoChoice??0))),!d})})}},_S={x:0,y:-60,z:0,w:8,d:6,h:2.8},vS=class{constructor(e){this.game=e;let t=new pb,{x:n,y:r,z:i,w:a,d:o,h:s}=_S,c=n-a/2,l=n+a/2,u=i-o/2,d=i+o/2,f=`#6a4a32`,p=`#3a2618`;t.box(n,r-.1,i,a,.1,o,{layer:Y.woodPlank,color:`#a07850`});let m=(e,n,i,a)=>{t.box(e,r,n,i,.85,a,{layer:Y.plaster,color:`#b0603e`}),t.box(e,r+.85,n,i,s-.85,a,{layer:Y.plaster,color:`#e8d2a8`})};m(n,u-.1,a+.4,.2),m(n,d+.1,a+.4,.2),m(c-.1,i,.2,o),m(l+.1,i,.2,o),t.box(n,r+s,i,a+.4,.12,o+.4,{layer:Y.woodPlank,color:`#8a6040`});for(let e=-3;e<=3;e++)t.box(n+e*1.15,r+s-.16,i,.16,.16,o,{layer:Y.woodPlank,color:p});let h=n+1.2,g=r+1,_=1.6,v=1.2;t.box(h,g-.12,u+.02,2.1,.14,.3,{layer:Y.woodCarved,color:f}),t.box(h,g+v,u+.02,2.1,.18,.3,{layer:Y.woodCarved,color:f}),t.box(h-_/2-.12,g,u+.02,.16,v,.3,{layer:Y.woodCarved,color:f}),t.box(h+_/2+.12,g,u+.02,.16,v,.3,{layer:Y.woodCarved,color:f});for(let e=1;e<8;e++)t.box(h-_/2+e*_/8,g,u+.05,.035,v,.04,{layer:Y.woodCarved,color:p});for(let e=1;e<6;e++)t.box(h,g+e*v/6,u+.05,_,.035,.04,{layer:Y.woodCarved,color:p});t.box(c+.7,r,u+.6,1,.45,.8,{layer:Y.plaster,color:`#9a5a3a`}),t.cylinder(c+.55,r+.45,u+.6,.22,.26,10,Y.tin,`#2a2420`,{cap:!0}),t.box(c+2.2,r,u+.4,1.6,.85,.6,{layer:Y.concrete,color:`#c8c0b0`}),t.box(c+2.2,r+.85,u+.4,.8,.08,.4,{layer:Y.tin,color:`#303030`}),t.cylinder(c+1.95,r+.93,u+.4,.14,.24,10,Y.tin,`#b8b8b8`,{cap:!0}),t.cylinder(c+2.45,r+.93,u+.4,.11,.16,10,Y.gold,`#d0a060`,{cap:!0}),t.box(c+.2,r+1.5,i,.3,.05,2.2,{layer:Y.woodPlank,color:f}),t.box(c+.2,r+1.95,i,.3,.05,2.2,{layer:Y.woodPlank,color:f});for(let e=0;e<7;e++){let n=i-.95+e*.32;t.cylinder(c+.2,r+1.55,n,.1+e%3*.02,.2+e%2*.08,8,Y.gold,e%2?`#d09050`:`#e0b060`,{cap:!0,rTop:.07}),t.cylinder(c+.2,r+2,n,.08,.14,8,Y.gold,e%3?`#c87a48`:`#e0b060`,{cap:!0})}t.cylinder(c+1.4,r,u+1.4,.22,.09,12,Y.tin,`#c8c8c8`,{cap:!0}),[`#e8b020`,`#b03010`,`#6a3a1a`,`#d8c070`,`#3a6a20`,`#8a2a10`,`#f0e0b0`].forEach((e,n)=>{let i=n/7*Math.PI*2;t.cylinder(c+1.4+Math.cos(i)*.12,r+.09,u+1.4+Math.sin(i)*.12,.045,.012,6,Y.cloth,e,{cap:!0})}),t.box(n+1,r,i+.8,3.2,.03,2.2,{layer:Y.cloth,color:`#c8a060`}),t.box(n+1,r+.03,i+.8,1.2,.3,.7,{layer:Y.woodPlank,color:`#7a5030`});for(let[e,a]of[[n+1,i+.05],[n+1,i+1.55],[n-.05,i+.8],[n+2.05,i+.8]])t.box(e,r+.03,a,.6,.1,.6,{layer:Y.cloth,color:`#a03030`});t.box(l-.55,r,i+1.6,1,.42,2,{layer:Y.woodPlank,color:`#5a3a24`}),t.box(l-.55,r+.42,i+1.6,.95,.12,1.95,{layer:Y.cloth,color:`#d04848`}),t.box(l-.55,r+.54,i+2.35,.8,.12,.35,{layer:Y.cloth,color:`#f0e8d0`}),t.box(l-.2,r+1.2,i-1.2,.35,.06,.9,{layer:Y.woodCarved,color:f}),t.box(l-.2,r+1.26,i-1.2,.2,.3,.2,{layer:Y.gold,color:`#e0b060`}),t.box(n-1.2,r+1.4,d-.02,.5,.7,.03,{layer:Y.signs,color:`#ffffff`}),t.box(n+.4,r+1.6,d-.02,.6,.45,.04,{layer:Y.woodCarved,color:`#4a3020`}),t.box(n+2.6,r,d-.02,.9,1.9,.06,{layer:Y.woodCarved,color:f});let y=new hc(t.build(),e.mat.world);y.receiveShadow=!0,y.castShadow=!0,e.scene.add(y),this.mesh=y,this.windowMat=new rc({color:0xffffff});let b=new hc(new rp(_,v),this.windowMat);b.position.set(h,g+v/2,u-.02),e.scene.add(b),this.bulb=new rh(0xffc27a,0,9,1.6),this.bulb.position.set(n+.3,r+s-.45,i+.3),this.daylight=new rh(0xcfe0ff,0,7,1.5),this.daylight.position.set(h,g+.6,u+.7),this.bulbMesh=new hc(new ap(.07,8,6),new rc({color:new W(3,2.4,1.4)})),this.bulbMesh.position.copy(this.bulb.position),e.scene.add(this.bulb,this.daylight,this.bulbMesh),this.candles=[];let x=new vp({color:0xf4ecd8,roughness:.6}),S=new rc({color:new W(4,2.2,.6)});[[n+.75,i+.7],[n+1.25,i+.95],[c+2,u+.45],[l-.2,i-1]].forEach(([t,n],i)=>{let a=i===2?r+.85:i===3?r+1.26:r+.33,o=new hc(new su(.025,.025,.14,8),x);o.position.set(t,a+.07,n);let s=new hc(new ap(.018,6,5),S);s.scale.set(1,1.8,1),s.position.set(t,a+.17,n);let c=new rh(0xff9a40,0,4,2);c.position.set(t,a+.25,n),e.scene.add(o,s,c),this.candles.push({c:o,f:s,l:c,lit:!1})}),this.props={},this.buildProps(),this.lightsOn=!0,this.active=!1,this.setActive(!1)}buildProps(){let{x:e,y:t,z:n}=_S,r=e+1,i=n+.8,a=t+.33,o=(e,t={})=>new vp({color:e,roughness:t.r??.7,metalness:t.m??0}),s=o(`#d8d8dc`,{r:.25,m:.8}),c=o(`#d9a441`,{r:.3,m:.85}),l=(e,t,n,r,i,a,o=1)=>{let s=new hc(t,n);return s.position.set(r,i,a),s.scale.y=o,s.castShadow=!0,e.add(s),s},u=new su(.15,.13,.02,16),d=new su(.05,.035,.04,10),f=new ap(.07,10,6,0,6.3,0,1.6),p=new Si;for(let[e,t]of[[0,-.27],[0,.27],[-.45,0],[.45,0],[.42,-.25],[-.42,-.25]])l(p,u,s,r+e,a+.01,i+t),l(p,f,o(`#f6f2e8`),r+e-.03,a+.02,i+t,.7),l(p,d,s,r+e+.08,a+.03,i+t-.05),l(p,new su(.042,.042,.005,10),o(`#d8a020`),r+e+.08,a+.05,i+t-.05),l(p,new ap(.03,6,4),o(`#3a7a2a`),r+e+.06,a+.03,i+t+.07,.5),l(p,new ap(.022,6,4),o(`#b03010`),r+e-.09,a+.03,i+t+.06,.6);l(p,new su(.13,.1,.16,12),c,r,a+.08,i);let m=new Si;l(m,new su(.22,.2,.02,18),s,r+.1,a+.01,i);let h=new ap(.035,8,6);h.scale(1,.8,1);for(let e=0;e<12;e++){let t=e*2.4,n=Math.sqrt(e/12)*.16;l(m,h,o(`#f2ead8`),r+.1+Math.cos(t)*n,a+.045,i+Math.sin(t)*n)}l(m,new su(.1,.07,.08,12),s,r-.3,a+.04,i+.1),l(m,new su(.09,.09,.01,12),o(`#7a5038`),r-.3,a+.08,i+.1);let g=new Si;l(g,new su(.2,.18,.02,18),c,r,a+.01,i),l(g,new ap(.07,10,6),o(`#c8101a`,{r:.9}),r-.06,a+.02,i,.5);for(let e=0;e<26;e++){let t=e*2.4,n=.04+e%5*.012,s=l(g,new su(.004,.006,.22,3),o(`#e8d23a`),r+.08+Math.cos(t)*n,a+.12,i+Math.sin(t)*n);s.rotation.z=Math.cos(t)*.25,s.rotation.x=Math.sin(t)*.25}l(g,new au(.4,.005,.16),o(`#3a7a2a`),r,a+.002,i+.27),l(g,new au(.12,.01,.06),o(`#8ab080`),r+.25,a+.01,i-.2);let _=new Si;l(_,new su(.2,.18,.02,18),c,r,a+.01,i),[`#e01818`,`#f2c018`,`#1a8a3a`,`#1a4ac8`,`#f2f2f2`,`#d8308a`,`#f07818`].forEach((e,t)=>{let n=t/7*Math.PI*2;l(_,new ap(.03,8,5),o(e,{r:.95}),r+Math.cos(n)*.12,a+.02,i+Math.sin(n)*.12,.6)});for(let e=0;e<18;e++){let t=e/18*Math.PI*2;l(_,new ap(.022,6,4),o(e%2?`#8a1a6a`:`#b02a8a`),r+.38+Math.cos(t)*.12,a+.02,i+Math.sin(t)*.08)}l(_,new ap(.03,7,5),o(`#7a5a3a`),r-.35,a+.03,i+.15);let v=new Si;for(let e=0;e<9;e++){let t=l(v,new au(.06,.003,.09),o(e%4?`#f4f0e6`:`#a5262e`),r-.2+e%5*.1,a+.002+e*.001,i-.1+Math.floor(e/5)*.2);t.rotation.y=e*.7%1-.5}l(v,new su(.025,.025,.03,10),c,r+.35,a+.015,i),this.props={meal:p,momo:m,tika:g,bhai:_,cards:v};for(let e in this.props)this.props[e].visible=!1,this.game.scene.add(this.props[e])}setProps(e){for(let t in this.props)this.props[t].visible=t===e}p(e,t,n=0){return new H(_S.x+e,_S.y+n,_S.z+t)}setActive(e){this.active=e,this.game.indoor=e,this.update()}setPower(e){this.lightsOn=e,this.update()}lightCandle(e,t=!0){this.candles[e].lit=t,this.update()}update(){let e=this.active,t=this.game.uniforms.uNight.value;this.bulb.visible=this.daylight.visible=e,this.bulb.intensity=e&&this.lightsOn?9+t*5:0,this.bulbMesh.visible=this.lightsOn,this.daylight.intensity=e?6*(1-t):0;let n=this.game.day?.skyColor,r=Math.max(.05,1-t);n?this.windowMat.color.copy(n).multiplyScalar(1.6*r+.1):this.windowMat.color.setRGB(1.6*r,1.5*r,1.3*r);for(let t of this.candles)t.c.visible=!this.lightsOn||t.lit,t.f.visible=t.lit,t.l.visible=e,t.l.intensity=t.lit?2.5:0}tick(e){if(!this.active)return;let t=this.game.time;this.candles.forEach((e,n)=>{e.lit&&(e.l.intensity=2.2+Math.sin(t*13+n)*.25+Math.sin(t*29+n*2)*.15,e.f.scale.y=1.8+Math.sin(t*17+n)*.2)}),(this._u=(this._u||0)+e)>.5&&(this._u=0,this.update())}},yS={aama:{outfit:`saree`,scale:.95,colors:{top:`#a5262e`,skin:`#b07a58`,hair:`#16110e`}},buwa:{outfit:`daura`,scale:1.02,colors:{skin:`#a8724f`,hair:`#241c18`,vest:`#2b2b33`}},didi:{outfit:`kurtaW`,scale:.95,colors:{top:`#d4508a`,shawl:`#f2b53a`,skin:`#b98360`,hair:`#141110`}},hajurba:{outfit:`daura`,scale:.97,colors:{skin:`#9c6a4c`,hair:`#d8d8d8`,vest:`#3a2a22`}},hajurama:{outfit:`saree`,scale:.9,colors:{top:`#2a6a3a`,skin:`#a8724f`,hair:`#d8d8d8`}},kid1:{outfit:`schoolkid`,scale:.78,colors:{top:`#f2b53a`,legs:`#2a2a3a`},props:[`madal`]},kid2:{outfit:`kurtaW`,scale:.8,colors:{top:`#2a9d8f`}},kid3:{outfit:`jacketM`,scale:.82,colors:{jacket:`#3a4a8a`}},neighbour:{outfit:`saree`,scale:.94,colors:{top:`#7d3c98`,hair:`#241c18`},props:[`cup`]}},bS=class{constructor(e){this.game=e;let t=g3(31);this.m={};for(let n in yS){let r=yS[n],i=e.crowd.add({outfit:r.outfit,colors:r7(r.outfit,t,r.colors),scale:r.scale,name:n,props:r.props||[`cup`]});i.flags.cup=!1,i.flags.tika=n.startsWith(`kid`),i.visible=!1,i.alwaysDraw=!0,this.m[n]=i}}get(e){return this.m[e]}place(e,t,n=0,r=`auto`){let i=this.m[e];return i.pos.copy(t),i.yaw=n,i.state.action=r,i.state.speed=0,i.visible=!0,i}hide(...e){for(let t of e.length?e:Object.keys(this.m))this.m[t].visible=!1}},xS=class{constructor(e){this.game=e,this.group=new Si;let t=new hc(new np(.42,0),new rc({color:new W(2.2,1.5,.35),toneMapped:!0}));t.scale.set(.8,1.25,.8);let n=new gp({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{uTime:e.uniforms.uTime,uNight:e.uniforms.uNight},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`varying vec2 vUv; uniform float uTime; uniform float uNight;
        void main(){ float a = (1.0 - vUv.y) * (1.0 - vUv.y) * 0.5; a *= 0.75 + 0.25 * sin(uTime * 2.0 + vUv.y * 10.0);
          gl_FragColor = vec4(vec3(1.0, 0.75, 0.25) * a * (0.6 + uNight * 0.6), 1.0); }`}),r=new hc(new su(.35,.6,14,12,1,!0),n);r.position.y=7;let i=new hc(new ip(.7,.95,32),new rc({color:new W(1.6,1.1,.3),transparent:!0,opacity:.8,depthWrite:!1,side:2}));i.rotation.x=-Math.PI/2,i.position.y=.05,this.gem=t,this.beam=r,this.ring=i,this.group.add(t,r,i),this.group.visible=!1;for(let e of[t,r,i])e.castShadow=!1,e.renderOrder=5;e.scene.add(this.group),this.target=null}set(e){this.target=e,this.group.visible=!!e,e&&this.group.position.set(e.x,e.y??this.game.collision.groundAt(e.x,e.z,50,0),e.z)}update(e){if(!this.target)return;let t=this.game.time;this.gem.position.y=2.6+Math.sin(t*2.2)*.18,this.gem.rotation.y+=e*1.6;let n=1+Math.sin(t*3)*.08;this.ring.scale.set(n,n,n);let r=Math.hypot(this.game.player.pos.x-this.target.x,this.game.player.pos.z-this.target.z),i=this.game.camera.position,a=Math.hypot(i.x-this.target.x,i.z-this.target.z);this.beam.visible=r>3&&a>3,this.gem.visible=a>1.5}},SS=class{constructor(e,t){this.game=e,this.id=t,this.done=!1}get auto(){return!!this.game.autoplay}open({canvas:e=!1,buttons:t=[],meter:n=!1}={}){let r=this.game;this.root=q(`div`,`mg`),this.hud=q(`div`,`mg-hud hud-chip`),this.titleEl=q(`span`,`mg-title`,J(this.id+`_title`)),this.info=q(`span`,`mg-info`,``),this.hud.append(this.titleEl,this.info),n&&(this.meter=q(`div`,`meter`,`<div style="width:0%"></div>`),this.hud.appendChild(this.meter)),this.help=q(`div`,`mg-help`,J(this.id+`_help`+(r.input.isTouch?`_touch`:``))),this.root.append(this.hud,this.help),e&&(this.canvas=q(`canvas`,`mg-canvas`),this.ctx=this.canvas.getContext(`2d`),this.root.appendChild(this.canvas),this.resize=()=>{let e=Math.min(2,devicePixelRatio||1);this.canvas.width=innerWidth*e,this.canvas.height=innerHeight*e,this.dpr=e},this.resize(),addEventListener(`resize`,this.resize),this.canvas.addEventListener(`pointerdown`,e=>this.onPointer?.(e.clientX,e.clientY,`down`,e)),this.canvas.addEventListener(`pointermove`,e=>this.onPointer?.(e.clientX,e.clientY,`move`,e)),addEventListener(`pointerup`,this._pu=e=>this.onPointer?.(e.clientX,e.clientY,`up`,e))),t.length&&(this.btns=q(`div`,`mg-btns`),this.buttons=t.map(e=>{let t=q(`button`,`btn`+(e.cls?` `+e.cls:``),J(e.label));return t.addEventListener(`pointerdown`,t=>{t.preventDefault(),e.down?.()}),t.addEventListener(`pointerup`,t=>{t.preventDefault(),e.up?.()}),t.addEventListener(`pointerleave`,()=>e.up?.()),t.addEventListener(`click`,t=>{t.preventDefault(),e.click?.()}),this.btns.appendChild(t),t}),this.root.appendChild(this.btns)),document.getElementById(`ui`).appendChild(this.root),r.hud.show(!1)}setInfo(e){this.info.innerHTML=e}setMeter(e){this.meter&&(this.meter.firstChild.style.width=Math.round(Math.max(0,Math.min(1,e))*100)+`%`)}close(){this.root?.remove(),this.resize&&removeEventListener(`resize`,this.resize),this._pu&&removeEventListener(`pointerup`,this._pu),this.game.hud.show(!0)}async run(e){return await this.card(J(this.id+`_title`),J(this.id+`_intro`),J(`mg_start`)),new Promise(t=>{this._resolve=t,e(),this.game.addTicker(e=>!this.done&&(this.game.paused||this.tick(e),!this.done))})}finish(e){this.done||(this.done=!0,this.close(),this._resolve(e))}card(e,t,n){let r=this.game;return new Promise(i=>{let a=q(`div`,`overlay`),o=q(`div`,`panel mg-card`,`<h2>${e}</h2><p>${t}</p>`),s=q(`button`,`btn`,n),c=()=>{a.remove(),removeEventListener(`keydown`,l),r.audio?.play(`click`),i()},l=e=>{[`Enter`,`Space`,`KeyE`].includes(e.code)&&(e.preventDefault(),c())};s.onclick=c,addEventListener(`keydown`,l),o.appendChild(s),a.appendChild(o),document.getElementById(`ui`).appendChild(a),r.autoplay&&r.wait(.4).then(()=>{a.isConnected&&c()})})}begin(){let e=this.ctx;return e.setTransform(this.dpr,0,0,this.dpr,0,0),e.clearRect(0,0,innerWidth,innerHeight),e}};function CS(e){let t=e>.85?3:e>.55?2:1;return`★`.repeat(t)+`☆`.repeat(3-t)}var wS=[{id:`besar`,col:`#e8b020`,shape:`powder`},{id:`jeera`,col:`#8a6a3a`,shape:`seeds`},{id:`lasun`,col:`#f2ead8`,shape:`cloves`},{id:`aduwa`,col:`#d8b070`,shape:`root`},{id:`khursani`,col:`#c82010`,shape:`chili`},{id:`nun`,col:`#f8f8f8`,shape:`powder`},{id:`dhaniya`,col:`#4a8a2a`,shape:`leaves`},{id:`methi`,col:`#c89030`,shape:`seeds`},{id:`tejpat`,col:`#6a7a3a`,shape:`leaf`}],TS=class extends SS{constructor(e){super(e,`mg_kitchen`)}play(){return this.run(()=>{this.open({canvas:!0,meter:!0}),this.rounds=8,this.round=0,this.correct=0,this.time=0,this.order=[];let e=wS.slice();for(let t=0;t<this.rounds;t++)this.order.push(e[(t*4+1)%e.length]);this.layout(),this.next(),this.onPointer=(e,t,n)=>{if(n!==`down`)return;let r=this.hitTest(e,t);r&&this.pick(r)},this.keys=e=>{let t=+e.key;t>=1&&t<=this.slots.length&&this.pick(this.slots[t-1])},addEventListener(`keydown`,this.keys)})}layout(){let e=innerWidth,t=innerHeight,n=e/2,r=t*.52,i=Math.min(e*.36,t*.27);this.R=i,this.cx=n,this.cy=r,this.slots=wS.map((e,t)=>{let a=-Math.PI/2+t/wS.length*Math.PI*2;return{...e,x:n+Math.cos(a)*i,y:r+Math.sin(a)*i*.78,r:Math.max(30,i*.24),flash:0}})}next(){if(this.round>=this.rounds){let e=this.correct/this.rounds;this.finish({score:e,stars:CS(e),correct:this.correct})}else this.want=this.order[this.round],this.limit=6,this.left=this.limit,this.game.audio?.play(`pop`),this.autoT=.9+this.round%3*.3}pick(e){this.wait>0||(e.id===this.want.id?(this.correct++,e.flash=1,this.game.audio?.play(`coin`),this.say=J(`kitchen_good`)):(e.flash=-1,this.game.audio?.play(`soft-fail`),this.say=J(`kitchen_wrong`,{x:this.label(this.want)})),this.round++,this.wait=.8)}label(e){return J(`sp_`+e.id)}tick(e){this.time+=e,this.wait>0?(this.wait-=e,this.wait<=0&&(this.say=``,this.next())):(this.left-=e,this.auto&&(this.autoT-=e,this.autoT<=0&&this.pick(this.slots.find(e=>e.id===this.want.id))),this.left<=0&&(this.game.audio?.play(`soft-fail`),this.say=J(`kitchen_slow`,{x:this.label(this.want)}),this.round++,this.wait=1)),this.setInfo(`${h3(Math.min(this.round+1,this.rounds))}/${h3(this.rounds)}`),this.setMeter(this.wait>0?0:this.left/this.limit),this.draw()}hitTest(e,t){return this.slots.find(n=>Math.hypot(n.x-e,n.y-t)<n.r*1.1)}draw(){let e=this.begin(),t=innerWidth,n=innerHeight,r=e.createRadialGradient(this.cx,this.cy,this.R*.3,this.cx,this.cy,this.R*1.6);r.addColorStop(0,`rgba(30,14,8,0.55)`),r.addColorStop(1,`rgba(30,14,8,0)`),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`#9a9a9a`,e.beginPath(),e.ellipse(this.cx,this.cy,this.R*1.32,this.R*1.05,0,0,7),e.fill(),e.fillStyle=`#c8c8c8`,e.beginPath(),e.ellipse(this.cx,this.cy-4,this.R*1.28,+this.R,0,0,7),e.fill(),this.want&&this.wait<=0?(e.fillStyle=`rgba(255,244,224,0.95)`,eC(e,this.cx-150,this.cy-46,300,92,18),e.fill(),e.fillStyle=`#5a1621`,e.textAlign=`center`,e.font=`700 15px ${ES()}`,e.fillText(J(`kitchen_ask`),this.cx,this.cy-18),e.font=`800 26px ${ES()}`,e.fillStyle=`#a5262e`,e.fillText(J(`spn_`+this.want.id),this.cx,this.cy+14),f3()===`en`&&(e.font=`500 13px ${ES()}`,e.fillStyle=`#5a4030`,e.fillText(J(`spe_`+this.want.id),this.cx,this.cy+34))):this.say&&(e.fillStyle=`rgba(255,244,224,0.95)`,eC(e,this.cx-160,this.cy-30,320,60,18),e.fill(),e.fillStyle=`#5a1621`,e.textAlign=`center`,e.font=`700 17px ${ES()}`,e.fillText(this.say,this.cx,this.cy+6)),this.slots.forEach((t,n)=>{t.flash*=.92,e.fillStyle=`#b8b8b8`,e.beginPath(),e.arc(t.x,t.y+4,t.r,0,7),e.fill(),e.fillStyle=`#e4e4e4`,e.beginPath(),e.arc(t.x,t.y,t.r,0,7),e.fill(),tC(e,t),Math.abs(t.flash)>.05&&(e.strokeStyle=t.flash>0?`rgba(90,220,90,${t.flash})`:`rgba(240,60,60,${-t.flash})`,e.lineWidth=6,e.beginPath(),e.arc(t.x,t.y,t.r+4,0,7),e.stroke()),e.fillStyle=`#fff4e0`,e.textAlign=`center`,e.font=`700 13px ${ES()}`,e.shadowColor=`#000`,e.shadowBlur=4,e.fillText((this.game.input.isTouch?``:`${n+1} · `)+J(`spn_`+t.id),t.x,t.y+t.r+18),e.shadowBlur=0})}close(){removeEventListener(`keydown`,this.keys),super.close()}};function ES(){return getComputedStyle(document.documentElement).getPropertyValue(`--font`)||`sans-serif`}function eC(e,t,n,r,i,a){e.beginPath(),e.moveTo(t+a,n),e.arcTo(t+r,n,t+r,n+i,a),e.arcTo(t+r,n+i,t,n+i,a),e.arcTo(t,n+i,t,n,a),e.arcTo(t,n,t+r,n,a),e.closePath()}function tC(e,t){let n=t.r*.78,r=t.id.length*13,i=e=>{let t=Math.sin(r*9.1+e*12.9898)*43758.5;return t-Math.floor(t)};if(e.save(),e.beginPath(),e.arc(t.x,t.y,n,0,7),e.clip(),t.shape===`powder`){let r=e.createRadialGradient(t.x-n*.3,t.y-n*.3,2,t.x,t.y,n);r.addColorStop(0,nC(t.col,.25)),r.addColorStop(1,t.col),e.fillStyle=r,e.fillRect(t.x-n,t.y-n,n*2,n*2);for(let r=0;r<40;r++)e.fillStyle=`rgba(0,0,0,${.06*i(r)})`,e.fillRect(t.x-n+i(r+1)*n*2,t.y-n+i(r+2)*n*2,2,2)}else{e.fillStyle=t.shape===`leaves`||t.shape===`leaf`?`#3a2a1a`:`#2a1a10`,e.fillRect(t.x-n,t.y-n,n*2,n*2);let r=t.shape===`seeds`?70:t.shape===`cloves`?9:t.shape===`chili`?7:t.shape===`root`?4:10;for(let a=0;a<r;a++){let r=t.x-n+i(a)*n*2,o=t.y-n+i(a+50)*n*2,s=i(a+99)*6.28;e.save(),e.translate(r,o),e.rotate(s),e.fillStyle=a%3?t.col:nC(t.col,.15),e.beginPath(),t.shape===`seeds`?e.ellipse(0,0,n*.08,n*.035,0,0,7):t.shape===`cloves`?e.ellipse(0,0,n*.22,n*.14,0,0,7):t.shape===`chili`?e.ellipse(0,0,n*.45,n*.09,0,0,7):t.shape===`root`?e.ellipse(0,0,n*.5,n*.2,0,0,7):e.ellipse(0,0,n*.35,n*.16,0,0,7),e.fill(),e.restore()}}e.restore()}function nC(e,t){let n=parseInt(e.slice(1),16),r=n>>16&255,i=n>>8&255,a=n&255,o=e=>Math.round(e+(255-e)*t);return`rgb(${o(r)},${o(i)},${o(a)})`}var rC=class extends SS{constructor(e,t,n){super(e,`mg_bus`),this.bus=t,this.stopS=n}play(){return this.run(()=>{this.game,this.open({buttons:[{label:`mb_left`,down:()=>this.push=-1,up:()=>this.push===-1&&(this.push=0)},{label:`mb_right`,down:()=>this.push=1,up:()=>this.push===1&&(this.push=0)}]}),this.bar=q(`div`,`mb-bar`,`<div class="mb-zone"></div><div class="mb-man">🧍</div>`),this.root.appendChild(this.bar),this.man=this.bar.querySelector(`.mb-man`),this.caption=q(`div`,`mb-caption`,``),this.root.appendChild(this.caption),this.lean=0,this.vel=0,this.push=0,this.stumbles=0,this.time=0,this.lastYaw=this.bus.yaw,this.nextBump=3,this.nextBrake=9,this.nextShout=1.5,this.shoutI=0,this.brakeT=0,this.bus.claimed=!0,this.bus.hold=!1,this.bus.v0=11,this.bus.stopAt=this.stopS,this.started=!1,this.camPos=new H,this.camLook=new H})}tick(e){let t=this.game,n=this.bus,r=t.input;this.time+=e;let i=n.yaw-this.lastYaw;i=Math.atan2(Math.sin(i),Math.cos(i)),this.lastYaw=n.yaw;let a=-(e>0?i/e*n.v:0)*.16;this.nextBump-=e,this.nextBump<=0&&n.v>3&&(this.vel+=(Math.random()<.5?-1:1)*(1.6+Math.random()),this.nextBump=2.2+Math.random()*2.5,t.audio?.play(`bump`),this.flashCaption(J(`mb_pothole`))),this.nextBrake-=e,this.nextBrake<=0&&n.v>6&&this.time>6&&(this.brakeT=1.1,this.nextBrake=8+Math.random()*5,t.audio?.play(`brake`),this.flashCaption(J(`mb_brake`)),this.vel+=(Math.random()<.5?-1:1)*2.4),this.brakeT>0&&(this.brakeT-=e,n.hold=this.brakeT>.3,this.brakeT<=0&&(n.hold=!1)),this.nextShout-=e,this.nextShout<=0&&(this.flashCaption(J(`mb_shout_`+this.shoutI++%4),2.2),this.nextShout=7+Math.random()*4);let o=this.push;r.down(`KeyA`,`ArrowLeft`)&&(o=-1),r.down(`KeyD`,`ArrowRight`)&&(o=1),this.auto&&(o=Math.abs(this.lean)>.15||Math.abs(this.vel)>.4?-Math.sign(this.lean+this.vel*.3):0),this.vel+=(a+this.lean*1.2+o*2.6)*e,this.vel*=Math.exp(-1.6*e),this.lean+=this.vel*e,Math.abs(this.lean)>1&&(this.stumbles++,this.lean=0,this.vel=0,t.audio?.play(`soft-fail`),this.flashCaption(J(`mb_stumble`),1.6)),this.man.style.left=50+this.lean*45+`%`,this.man.style.transform=`translateX(-50%) rotate(${this.lean*35}deg)`,this.setInfo(`${J(`mb_stumbles`)} ${h3(this.stumbles)}`);let s=Math.sin(n.yaw),c=Math.cos(n.yaw);this.camPos.set(n.pos.x-s*9+c*1.5,4.2,n.pos.z-c*9-s*1.5),this.camLook.set(n.pos.x+s*6,1.3,n.pos.z+c*6),t.cam.setShot(this.camPos,this.camLook,.12,60),t.player.pos.set(n.pos.x,0,n.pos.z),n.v>1&&(this.started=!0);let l=this.game.traffic.lanes[n.lane].len,u=((this.stopS-n.s)%l+l)%l;if(this.started&&n.v<.05&&(u<1.2||u>l-1.2)||this.time>120){let e=Math.max(0,1-this.stumbles*.2);this.finish({score:e,stars:CS(e),stumbles:this.stumbles})}}flashCaption(e,t=1.2){this.caption.textContent=e,this.caption.style.opacity=1,clearTimeout(this._ct),this._ct=setTimeout(()=>this.caption.style.opacity=0,t*1e3)}close(){clearTimeout(this._ct),super.close()}},iC=class extends SS{constructor(e,t){super(e,`mg_bargain`),this.item=t}play(){return this.run(()=>{let e=this.item;this.open({}),this.titleEl.textContent=J(`mg_bargain_title`)+` · `+J(`item_`+e.id),this.counter=e.ask,this.mood=.75,this.roundN=0,this.final=!1,this.offer=aC(e.floor*.8,10),this.panel=q(`div`,`panel bargain`),document.getElementById(`ui`).appendChild(this.panel),this.render(J(`bg_open`,{item:J(`item_`+e.id),p:h3(e.ask)})),this.autoT=.6})}render(e){let t=this.item,n=this.game.state.s,r=this.mood>.6?`😊`:this.mood>.35?`🙂`:`😐`;this.panel.innerHTML=`
      <div class="bg-top"><div class="bg-face">${r}</div><div><div class="who">${J(`name_`+t.keeper)}</div><div class="line">${e}</div></div></div>
      <div class="bg-prices"><span>${J(`bg_asking`)}</span><b>Rs ${h3(this.counter)}</b><span>${J(`bg_wallet`)}</span><b>Rs ${h3(n.rupees)}</b></div>
      <div class="bg-offer">${this.final?``:`<button class="btn secondary" data-a="minus">−50</button><div class="bg-offer-val">${J(`bg_your_offer`)}<b>Rs ${h3(this.offer)}</b></div><button class="btn secondary" data-a="plus">+50</button>`}</div>
      <div class="bg-actions">${this.final?`<button class="btn" data-a="accept">${J(`bg_pay`,{p:h3(Math.min(this.counter,n.rupees))})}</button>`:`<button class="btn" data-a="ask">🙏 ${J(`bg_ask`)}</button><button class="btn secondary" data-a="walk">🚶 ${J(`bg_walk`)}</button><button class="btn secondary" data-a="accept">${J(`bg_accept`,{p:h3(this.counter)})}</button>`}</div>`,this.panel.querySelectorAll(`button`).forEach(e=>e.onclick=()=>this.act(e.dataset.a))}act(e){let t=this.item,n=this.game,r;if(n.audio?.play(`click`),e===`minus`)return this.offer=Math.max(10,this.offer-50),this.render(this.lastLine||``);if(e===`plus`)return this.offer=Math.min(this.counter,this.offer+50),this.render(this.lastLine||``);if(e===`accept`)return this.deal(Math.min(this.counter,n.state.s.rupees));if(this.roundN++,e===`ask`){if(this.offer>=this.counter)return this.deal(this.offer);if(this.offer<t.floor*.75)this.mood-=.2,r=J(`bg_too_low`),n.audio?.play(`soft-fail`);else if(this.offer>=t.floor&&this.mood>.45&&Math.random()<.35+this.mood*.4)return this.deal(this.offer,J(`bg_ok_offer`));else this.counter=Math.max(t.floor,aC(this.counter-(this.counter-this.offer)*(.25+.35*this.mood),10)),this.mood-=.08,r=J(`bg_counter`,{p:h3(this.counter)})}else e===`walk`&&(Math.random()<.3+this.mood*.5?(this.counter=Math.max(t.floor,aC(this.counter*.88,10)),r=J(`bg_callback`,{p:h3(this.counter)}),this.mood-=.1):(this.mood-=.2,r=J(`bg_callback_same`,{p:h3(this.counter)})));(this.mood<.25||this.roundN>=5)&&(this.final=!0,r+=` `+J(`bg_final`)),this.offer=Math.min(this.offer,this.counter),this.lastLine=r,this.render(r)}async deal(e,t){let n=this.item,r=this.game;e=Math.min(e,r.state.s.rupees);let i=e<this.counter&&e===r.state.s.rupees&&e<n.floor?J(`bg_festival_discount`):``;this.panel.innerHTML=`<div class="bg-top"><div class="bg-face">😄</div><div><div class="who">${J(`name_`+n.keeper)}</div><div class="line">${t||J(`bg_deal`,{p:h3(e)})} ${i}</div></div></div>`,r.state.addRupees(-e,n.id),r.audio?.play(`coin`),this.paid=e,await r.wait(this.auto?.3:1.6);let a=Math.max(0,Math.min(1,(n.ask-e)/(n.ask-n.floor)));this.panel.remove(),this.finish({score:a,stars:CS(a),paid:e,saved:n.ask-e})}tick(e){if(this.auto&&this.panel.querySelector(`.bg-face`)?.textContent!==`😄`&&(this.autoT-=e,!(this.autoT>0))){if(this.autoT=.5,this.final||this.roundN>=3)return this.act(`accept`);this.offer=aC(this.item.floor*1.02,10),this.act(`ask`)}}close(){this.panel?.remove(),super.close()}},aC=(e,t)=>Math.round(e/t)*t,oC=class extends SS{constructor(e){super(e,`mg_momo`)}play(){return this.run(()=>{this.open({canvas:!0}),this.count=6,this.made=[],this.pleats=7,this.newMomo(),this.onPointer=(e,t,n)=>{n===`down`&&this.pinch()},this.keys=e=>{(e.code===`Space`||e.code===`KeyE`)&&(e.preventDefault(),this.pinch())},addEventListener(`keydown`,this.keys)})}newMomo(){this.cur={k:0,acc:[],ring:1.6,pause:.5}}pinch(){let e=this.cur;if(!e||e.pause>0||e.k>=this.pleats)return;let t=Math.abs(e.ring-1);this.advance(Math.max(0,1-t/.45))}advance(e){let t=this.cur;if(t.acc.push(e),this.game.audio?.play(e>.6?`pop`:`soft-fail`),this.flash={a:e,t:.5},t.k++,t.ring=1.6,t.k>=this.pleats){let e=t.acc.reduce((e,t)=>e+t,0)/t.acc.length;this.made.push(e),this.game.audio?.play(e>.7?`coin`:`click`),this.say=J(e>.8?`momo_great`:e>.55?`momo_ok`:`momo_funny`),t.pause=1.1,t.doneQ=e}}tick(e){let t=this.cur;if(this.flash&&(this.flash.t-=e,this.flash.t<=0&&(this.flash=null)),t.pause>0){if(t.pause-=e,t.pause<=0&&t.k>=this.pleats){if(this.made.length>=this.count){let e=this.made.reduce((e,t)=>e+t,0)/this.made.length;return this.finish({score:e,stars:CS(e),made:this.made.length})}this.say=``,this.newMomo()}}else t.ring-=e*(.8+this.made.length*.08),t.ring<.45&&this.advance(0),this.auto&&Math.abs(t.ring-1)<.06&&this.pinch();this.setInfo(`${J(`momo_count`)} ${h3(this.made.length)}/${h3(this.count)}`),this.draw()}draw(){let e=this.begin(),t=innerWidth,n=innerHeight,r=this.cur,i=t/2,a=n*.5,o=Math.min(t,n)*.24;e.fillStyle=`rgba(25,12,8,0.45)`,e.fillRect(0,0,t,n),e.fillStyle=`#8a5a34`,eC(e,i-o*1.6,a-o*1.3,o*3.2,o*2.6,24),e.fill(),e.strokeStyle=`rgba(0,0,0,0.12)`,e.lineWidth=2;for(let t=1;t<8;t++)e.beginPath(),e.moveTo(i-o*1.6,a-o*1.3+t*o*.33),e.lineTo(i+o*1.6,a-o*1.3+t*o*.33+6),e.stroke();e.fillStyle=`#f6efe2`,e.beginPath(),e.arc(i,a,o,0,7),e.fill(),e.fillStyle=`#e8dcc8`,e.beginPath(),e.arc(i,a,o*.96,0,7),e.fill();let s=e.createRadialGradient(i-o*.1,a-o*.1,2,i,a,o*.45);s.addColorStop(0,`#9a6a4a`),s.addColorStop(.7,`#7a5038`),s.addColorStop(1,`#5a7a3a`),e.fillStyle=s,e.beginPath(),e.arc(i,a,o*.42,0,7),e.fill();for(let t=0;t<24;t++){let n=t*2.4,r=t%7/7*o*.38;e.fillStyle=t%3?`#4a8a2a`:`#c8a060`,e.fillRect(i+Math.cos(n)*r,a+Math.sin(n)*r,4,3)}for(let t=0;t<this.pleats;t++){let n=-Math.PI+.25+t/(this.pleats-1)*(Math.PI*2-.5),s=i+Math.cos(n)*o*.92,c=a+Math.sin(n)*o*.92;t<r.k?(e.strokeStyle=r.acc[t]>.6?`#c8b898`:`#d8a090`,e.lineWidth=5,e.beginPath(),e.moveTo(s,c),e.lineTo(i+Math.cos(n)*o*.5,a+Math.sin(n)*o*.5),e.stroke()):t===r.k&&r.pause<=0?(e.fillStyle=`#f2b53a`,e.beginPath(),e.arc(s,c,9,0,7),e.fill(),e.strokeStyle=Math.abs(r.ring-1)<.15?`#7ae07a`:`#fff4e0`,e.lineWidth=3,e.beginPath(),e.arc(s,c,9+(r.ring-1)*90+12,0,7),e.stroke()):(e.fillStyle=`rgba(160,140,110,0.6)`,e.beginPath(),e.arc(s,c,6,0,7),e.fill())}let c=n*.86;this.made.forEach((t,n)=>{let r=i+(n-(this.count-1)/2)*56;e.fillStyle=`#f4ecdc`,e.beginPath(),e.ellipse(r,c,22,17,0,0,7),e.fill(),e.strokeStyle=t>.6?`#c8b898`:`#d8a090`,e.lineWidth=2;for(let t=-2;t<=2;t++)e.beginPath(),e.moveTo(r,c-15),e.lineTo(r+t*7,c+4),e.stroke();e.fillStyle=`#e0d4c0`,e.beginPath(),e.arc(r,c-15,4,0,7),e.fill()}),this.say&&(e.fillStyle=`#fff4e0`,e.textAlign=`center`,e.font=`800 22px ${ES()}`,e.shadowColor=`#000`,e.shadowBlur=6,e.fillText(this.say,i,a-o*1.4),e.shadowBlur=0),this.flash&&(e.fillStyle=this.flash.a>.6?`rgba(120,230,120,0.9)`:`rgba(255,170,140,0.9)`,e.textAlign=`center`,e.font=`800 20px ${ES()}`,e.fillText(this.flash.a>.85?J(`perfect`):this.flash.a>.6?J(`good`):J(`oops`),i,a+o*1.45))}close(){removeEventListener(`keydown`,this.keys),super.close()}};function sC(){let e=new To;return e.setAttribute(`position`,new G([0,1,0,-.8,0,0,0,-1.1,0,.8,0,0,-.15,-1.1,.01,.15,-1.1,.01,0,-1.75,.01],3)),e.setIndex([0,1,2,0,2,3,4,5,6]),e.computeVertexNormals(),e}function cC(e,t,n,r){let i={x:t.x-e.x,y:t.y-e.y},a={x:r.x-n.x,y:r.y-n.y},o=i.x*a.y-i.y*a.x;if(Math.abs(o)<1e-6)return-1;let s=((n.x-e.x)*a.y-(n.y-e.y)*a.x)/o,c=((n.x-e.x)*i.y-(n.y-e.y)*i.x)/o;return s>0&&s<1&&c>0&&c<1?s:-1}var lC=class extends SS{constructor(e,t,n){super(e,`mg_kite`),this.roof=t,this.facing=n}play(){return this.run(()=>{let e=this.game;this.open({buttons:[{label:`kt_left`,down:()=>this.steer=-1,up:()=>this.steer===-1&&(this.steer=0)},{label:`kt_pull`,cls:`red`,down:()=>this.pulling=!0,up:()=>this.pulling=!1},{label:`kt_right`,down:()=>this.steer=1,up:()=>this.steer===1&&(this.steer=0)}]}),this.shout=q(`div`,`mb-caption`,``),this.root.appendChild(this.shout),this.steer=0,this.pulling=!1,this.time=45,this.cuts=0,this.lost=0;let t=this.facing.clone().setY(0).normalize();this.right=new H(-t.z,0,t.x),this.origin=new H(this.roof.x+t.x*42,0,this.roof.z+t.z*42);let n=new vp({side:2,roughness:.6,vertexColors:!1});this.group=new Si,e.scene.add(this.group);let r=(e,t)=>{let r=new hc(sC(),n.clone());return r.material.color.set(e),r.scale.setScalar(t),this.group.add(r),r};this.me={u:0,v:26,vu:0,vv:0,mesh:r(`#ffd23f`,1.4),anchor:new H(this.roof.x,this.roof.y+1.4,this.roof.z)};let i=[`#e63946`,`#3a86ff`,`#2a9d8f`,`#ff006e`,`#8ac926`];this.rivals=[];for(let e=0;e<5;e++){let n=e%2?1:-1,a=new H(this.origin.x+this.right.x*n*(18+e*4)-t.x*30,this.roof.y+2+e,this.origin.z+this.right.z*n*(18+e*4)-t.z*30);this.rivals.push({mesh:r(i[e],1.3),anchor:a,ph:e*1.7,cu:n*(6+e*3),cv:24+e%3*7,u:n*(6+e*3),v:24+e%3*7,alive:e<3,cut:0,fall:null,saw:0})}this.reserve=this.rivals.slice(3);let a=new To;a.setAttribute(`position`,new G(new Float32Array(360),3)),this.lines=new yl(a,new sl({color:0xf8f0e0})),this.lines.frustumCulled=!1,this.group.add(this.lines),this.camPos=new H(this.roof.x-t.x*3.5+this.right.x*1.2,this.roof.y+2.2,this.roof.z-t.z*3.5+this.right.z*1.2),this.wp=new H})}world(e,t,n=new H){return n.set(this.origin.x+this.right.x*e,this.roof.y+t,this.origin.z+this.right.z*e)}tick(e){let t=this.game,n=t.input,r=this.me;this.time-=e;let i=this.steer,a=this.pulling;if(n.down(`KeyA`,`ArrowLeft`)&&(i=-1),n.down(`KeyD`,`ArrowRight`)&&(i=1),n.down(`KeyW`,`ArrowUp`,`Space`)&&(a=!0),this.auto){let e=this.rivals.find(e=>e.alive);e&&(i=Math.sign(e.u-r.u+4)*+(Math.abs(e.u-r.u+4)>1),a=r.v<e.v+4||e.saw>0)}let o=Math.sin(t.time*.7)*2+Math.sin(t.time*1.9)*.8;r.vu+=(i*14+o-r.vu*1.5)*e,r.vv+=((a?9:-5)-r.vv*1.2)*e,r.u=Math.max(-30,Math.min(30,r.u+r.vu*e)),Number.isFinite(r.u+r.v+r.vu+r.vv)||(r.u=0,r.v=26,r.vu=r.vv=0),r.v=Math.max(10,Math.min(52,r.v+r.vv*e));for(let n of this.rivals){if(n.fall){n.fall.v-=e*3,n.u+=e*4,n.v+=n.fall.v*e,n.v<-5&&(n.fall=null);continue}if(!n.alive)continue;let r=t.time*.6+n.ph;n.u=n.cu+Math.sin(r)*9+Math.sin(r*2.3)*3,n.v=n.cv+Math.cos(r*.8)*7}let s=this.me.anchor,c=this.world(r.u,r.v),l={x:0,y:s.y},u={x:r.u,y:c.y},d=!1;for(let n of this.rivals)if(n.alive){if(cC(l,u,{x:(n.anchor.x-this.origin.x)*this.right.x+(n.anchor.z-this.origin.z)*this.right.z,y:n.anchor.y},{x:n.u,y:this.roof.y+n.v})>.35){if(d=!0,n.saw+=e*(a?1.2:.15),a||(this.tangle=(this.tangle||0)+e),n.saw>.9){n.alive=!1,n.fall={v:2},this.cuts++,t.audio?.play(`cut`),t.audio?.play(`cheer`),this.say(J(`kt_cut`));let e=this.reserve.shift();e&&(e.alive=!0)}}else n.saw=Math.max(0,n.saw-e*.5)}(this.tangle||0)>2.5&&(this.tangle=0,this.lost++,this.say(J(`kt_lost`)),t.audio?.play(`soft-fail`),r.v=18,r.u=0),d&&a&&Math.random()<e*8&&t.audio?.play(`tick`);let f=this.wp,p=(e,n)=>{this.world(e.u,e.v,f),n.position.copy(f),n.lookAt(this.camPos),n.rotateZ(Math.sin(t.time*3+(e.ph||0))*.15),n.visible=e===r||e.alive||!!e.fall};p(r,r.mesh);for(let e of this.rivals)p(e,e.mesh);let m=this.lines.geometry.attributes.position.array,h=0,g=(e,t,n,r)=>{for(let i=0;i<10;i++)for(let a of[i/10,(i+1)/10])m[h++]=r?e.x+(t.x-e.x)*a:0,m[h++]=r?e.y+(t.y-e.y)*a-n*4*a*(1-a):-999,m[h++]=r?e.z+(t.z-e.z)*a:0};g(r.anchor,r.mesh.position,3,!0);for(let e of this.rivals)g(e.anchor,e.mesh.position,4,e.alive);if(this.lines.geometry.attributes.position.needsUpdate=!0,t.cam.setShot(this.camPos,this.world(r.u*.6,r.v*.8,new H),.25,62),t.player.char.state.action=`kite`,t.player.yaw=Math.atan2(this.facing.x,this.facing.z),this.setInfo(`✂ ${h3(this.cuts)} · ⏱ ${h3(Math.max(0,Math.ceil(this.time)))}`),this.cuts>=3||this.time<=0){let e=Math.min(1,this.cuts/3)*(1-Math.min(.4,this.lost*.15));this.finish({score:e,stars:CS(e),cuts:this.cuts})}}say(e){this.shout.textContent=e,this.shout.style.opacity=1,clearTimeout(this._st),this._st=setTimeout(()=>this.shout.style.opacity=0,1500)}close(){clearTimeout(this._st),this.group?.removeFromParent(),super.close()}},uC=class extends SS{constructor(e){super(e,`mg_ping`)}play(){return this.run(()=>{let e=this.game.festival.ping;this.open({buttons:[{label:`pg_pump`,down:()=>this.pump()}],meter:!0}),this.p=e,e.driven=!0,e.angle=.05,e.vel=0,this.time=40,this.best=0,this.good=0,this.pumps=0,this.goal=1.05,this.keys=e=>{(e.code===`Space`||e.code===`KeyE`)&&(e.preventDefault(),this.pump())},addEventListener(`keydown`,this.keys),this.fb=q(`div`,`mb-caption`,``),this.root.appendChild(this.fb);let t=new H(Math.cos(0),0,-Math.sin(0));this.camPos=new H(e.x+t.z*0+0,e.H*.45,e.z+11),this.look=new H(e.x,e.H*.5,e.z),this.autoCd=0})}pump(){let e=this.p;this.cd>0||(this.cd=.35,this.pumps++,Math.abs(e.angle)<.22?(e.vel+=Math.sign(e.vel||1)*.55,this.good++,this.game.audio?.play(`whoosh`),this.say(J(`good`))):(e.vel*=.92,this.game.audio?.play(`soft-fail`),this.say(J(`pg_bad`))))}tick(e){let t=this.game,n=this.p;this.time-=e,this.cd=(this.cd||0)-e;let r=n.ropeL||6;n.vel+=-9.8/r*Math.sin(n.angle)*e,n.vel*=Math.exp(-.08*e),n.angle+=n.vel*e;let i=Math.abs(n.angle);this.best=Math.max(this.best,i),this.auto&&(this.autoCd-=e,this.autoCd<=0&&Math.abs(n.angle)<.15&&(this.pump(),this.autoCd=.5));let a=t.player.char,o=n.H-r*Math.cos(n.angle),s=n.x+r*Math.sin(n.angle);if(a.pos.set(s,o-.05,n.z),a.yaw=Math.PI/2,a.pitch=0,a.roll=0,a.state.action=`stand-swing`,a.swingK=Math.max(0,Math.cos(n.angle*3)),t.player.yaw=Math.PI/2,this.look.set(n.x,n.H*.45,n.z),t.cam.setShot(this.camPos,this.look,.3,60),this.setMeter(this.best/this.goal),this.setInfo(`⏱ ${h3(Math.max(0,Math.ceil(this.time)))}`),this.best>=this.goal||this.time<=0){n.driven=!1,a.roll=0;let e=Math.min(1,this.best/this.goal);this.best>=this.goal&&(t.audio?.play(`smallbell`),t.audio?.play(`cheer`)),this.finish({score:e,stars:CS(e),touched:this.best>=this.goal})}}say(e){this.fb.textContent=e,this.fb.style.opacity=1,clearTimeout(this._st),this._st=setTimeout(()=>this.fb.style.opacity=0,600)}close(){removeEventListener(`keydown`,this.keys),clearTimeout(this._st),super.close()}},dC=class extends SS{constructor(e,t,n){super(e,`mg_diyo`),this.spots=t,this.camDef=n}play(){return this.run(()=>{let e=this.game;this.open({buttons:[{label:`dy_shield`,down:()=>this.shieldBtn=!0,up:()=>this.shieldBtn=!1}],meter:!0}),this.warn=q(`div`,`mb-caption`,``),this.root.appendChild(this.warn),this.group=new Si,e.scene.add(this.group);let t=new vp({color:0x9a4a28,roughness:.9}),n=new su(.075,.045,.05,10),r=new rc({color:new W(4,2.2,.6)}),i=new ls({map:ab(),transparent:!0,depthWrite:!1,blending:2,color:0xffb060});this.diyos=this.spots.map(e=>{let a=new hc(n,t);a.position.copy(e).add(new H(0,.025,0)),a.castShadow=!0;let o=new hc(new ap(.022,6,5),r);o.scale.set(1,2,1),o.position.set(0,.06,0),a.add(o);let s=new Cs(i);s.scale.set(.7,.7,.7),s.position.set(0,.08,0),a.add(s);let c=new hc(new ap(.22,6,4),new rc({visible:!1}));a.add(c),this.group.add(a);let l={mesh:a,flame:o,glow:s,hit:c,lit:!1};return c.userData.diyo=l,l}),this.time=50,this.bestLit=0,this.nextGust=5,this.gustIn=-1,this.blown=0,this.ray=new Eh,this.onClick=e=>this.click(e.clientX,e.clientY),e.renderer.domElement.addEventListener(`pointerdown`,this.onClick),this.root.addEventListener(`pointerdown`,e=>{e.target===this.root&&this.onClick(e)}),this.keys=e=>{e.code===`KeyE`&&this.lightNext()},addEventListener(`keydown`,this.keys),e.cam.setShot(this.camDef.pos,this.camDef.look,0,55),this.autoT=.6,this.update()})}click(e,t){let n=this.game;this.ray.setFromCamera(new V(e/innerWidth*2-1,-(t/innerHeight)*2+1),n.camera);let r=this.ray.intersectObjects(this.diyos.map(e=>e.hit),!1);r.length&&this.light(r[0].object.userData.diyo)}lightNext(){let e=this.diyos.find(e=>!e.lit);e&&this.light(e)}light(e){e.lit||(e.lit=!0,this.game.audio?.play(`match`),this.update())}update(){for(let e of this.diyos)e.flame.visible=e.glow.visible=e.lit}tick(e){let t=this.game,n=t.input;this.time-=e;let r=this.shieldBtn||n.down(`Space`)||this.auto&&this.gustIn>0;if(this.nextGust-=e,this.nextGust<=0&&this.gustIn<0&&(this.gustIn=1.2,this.say(J(`dy_wind_coming`))),this.gustIn>0&&(this.gustIn-=e,this.gustIn<=0)){t.audio?.play(`wind`),t.uniforms.uWind.value=2.5;for(let e of this.diyos)e.lit&&Math.random()<(r?.06:.4)&&(e.lit=!1,this.blown++,t.audio?.play(`puff`));this.say(J(r?`dy_saved`:`dy_blown`)),this.update(),this.gustIn=-1,this.nextGust=3.5+Math.random()*3}t.uniforms.uWind.value+=(.5-t.uniforms.uWind.value)*e,this.auto&&(this.autoT-=e,this.autoT<=0&&this.gustIn<0&&(this.lightNext(),this.autoT=.35));let i=this.diyos.filter(e=>e.lit).length;this.bestLit=Math.max(this.bestLit,i);for(let e of this.diyos)if(e.lit){let n=1+Math.sin(t.time*17+e.mesh.position.x*9)*.12;e.flame.scale.set(1,2*n,1),e.glow.scale.setScalar(.7*n)}if(this.setMeter(i/this.diyos.length),this.setInfo(`🪔 ${h3(i)}/${h3(this.diyos.length)} · ⏱ ${h3(Math.max(0,Math.ceil(this.time)))}`),i===this.diyos.length||this.time<=0){let e=this.bestLit/this.diyos.length;for(let e of this.diyos)e.lit=!0;this.update(),t.audio?.play(`success`),this.finish({score:e,stars:CS(e)})}}say(e){this.warn.textContent=e,this.warn.style.opacity=1,clearTimeout(this._st),this._st=setTimeout(()=>this.warn.style.opacity=0,1100)}close(){this.game.renderer.domElement.removeEventListener(`pointerdown`,this.onClick),removeEventListener(`keydown`,this.keys),clearTimeout(this._st),super.close()}},fC=[`#e8202a`,`#f2b51a`,`#1f9a4a`,`#2a5ad8`,`#f6f2ea`,`#d8308a`],pC=[[0,0],[1,0],[1,1],[2,0],[2,1],[3,0],[3,1],[4,0],[4,1]],mC=[1,0,4,5,1,2,3,0,1],hC=class extends SS{constructor(e){super(e,`mg_rangoli`)}play(){return this.run(()=>{this.open({canvas:!0}),this.fill=pC.map(()=>-1),this.sel=0,this.time=0,this.pour=[],this.onPointer=(e,t,n)=>{n===`down`&&this.tap(e,t)},this.keys=e=>{let t=+e.key;t>=1&&t<=fC.length&&(this.sel=t-1)},addEventListener(`keydown`,this.keys),this.autoT=.5})}geom(){let e=innerWidth,t=innerHeight,n=e<700;return{W:e,H:t,cx:n?e/2:e*.46,cy:n?t*.44:t*.52,R:Math.min(e*(n?.42:.3),t*.34),small:n}}groupAt(e,t){let{cx:n,cy:r,R:i}=this.geom(),a=e-n,o=t-r,s=Math.hypot(a,o)/i;if(s>1.02)return-1;if(s<.18)return 0;let c=Math.min(4,1+Math.floor((s-.18)/.21)),l=Math.floor((Math.atan2(o,a)+Math.PI*2+Math.PI/8)%(Math.PI*2)/(Math.PI/4));return pC.findIndex(e=>e[0]===c&&e[1]===l%2)}tap(e,t){let{cx:n,cy:r,R:i,small:a,W:o,H:s}=this.geom(),c=this.palette().find(n=>Math.hypot(n.x-e,n.y-t)<n.r+6);if(c){this.sel=c.i,this.game.audio?.play(`click`);return}let l=this.groupAt(e,t);l<0||(this.fill[l]=this.sel,this.pour.push({gi:l,t:.4}),this.game.audio?.play(`pour`),this.fill.every(e=>e>=0)&&!this.ending&&(this.ending=1.4))}palette(){let{W:e,H:t,small:n,cx:r,R:i}=this.geom();return fC.map((a,o)=>n?{i:o,c:a,x:e/2+(o-2.5)*54,y:t-150,r:22}:{i:o,c:a,x:r+i*1.35+40,y:t*.26+o*62,r:24})}tick(e){if(this.time+=e,this.auto&&(this.autoT-=e,this.autoT<=0&&!this.ending)){let e=this.fill.findIndex((e,t)=>e!==mC[t]);e>=0&&(this.sel=mC[e],this.fill[e]=this.sel,this.game.audio?.play(`pour`),this.fill.every(e=>e>=0)&&(this.ending=1.4)),this.autoT=.4}for(let t of this.pour)t.t-=e;this.pour=this.pour.filter(e=>e.t>0);let t=this.fill.filter((e,t)=>e===mC[t]).length;if(this.setInfo(`${J(`rg_match`)} ${h3(t)}/${h3(pC.length)}`),this.draw(),this.ending&&(this.ending-=e,this.ending<=0)){let e=t/pC.length;this.finish({score:e,stars:CS(e),match:t})}}drawMandala(e,t,n,r,i,a){e.save(),e.fillStyle=a?`rgba(60,40,30,0.85)`:`rgba(70,46,34,0.92)`,e.beginPath(),e.arc(t,n,r*1.06,0,7),e.fill();for(let o=pC.length-1;o>=0;o--){let[s,c]=pC[o],l=i[o]>=0?fC[i[o]]:null;if(e.fillStyle=l||`rgba(255,255,255,0.06)`,e.strokeStyle=l?`rgba(0,0,0,0.25)`:`rgba(255,244,224,0.45)`,e.lineWidth=a?1:2,s===0){e.beginPath(),e.arc(t,n,r*.18,0,7),e.fill(),e.stroke();continue}let u=r*(.18+(s-1)*.21),d=u+r*.21;for(let i=0;i<8;i++){if(i%2!==c)continue;let a=i/8*Math.PI*2,o=Math.PI/8;e.beginPath(),e.moveTo(t+Math.cos(a-o)*u,n+Math.sin(a-o)*u),e.quadraticCurveTo(t+Math.cos(a-o)*d,n+Math.sin(a-o)*d,t+Math.cos(a)*(d+r*.02),n+Math.sin(a)*(d+r*.02)),e.quadraticCurveTo(t+Math.cos(a+o)*d,n+Math.sin(a+o)*d,t+Math.cos(a+o)*u,n+Math.sin(a+o)*u),e.arc(t,n,u,a+o,a-o,!0),e.fill(),e.stroke()}}if(!a){e.fillStyle=`rgba(255,244,224,0.6)`;for(let i=0;i<48;i++){let a=i/48*Math.PI*2;e.beginPath(),e.arc(t+Math.cos(a)*r*1.03,n+Math.sin(a)*r*1.03,2,0,7),e.fill()}}e.restore()}draw(){let e=this.begin(),{W:t,H:n,cx:r,cy:i,R:a,small:o}=this.geom();e.fillStyle=`rgba(20,10,8,0.35)`,e.fillRect(0,0,t,n),this.drawMandala(e,r,i,a,this.fill,!1);for(let t of this.pour)e.fillStyle=`rgba(255,240,200,${t.t})`,e.beginPath(),e.arc(r,i,a*(1.1-t.t),0,7),e.fill();let s=o?70:r-a*1.35-70,c=o?120:n*.3,l=o?50:70;e.fillStyle=`rgba(30,16,24,0.8)`,eC(e,s-l-12,c-l-34,l*2+24,l*2+46,14),e.fill(),e.fillStyle=`#f2b53a`,e.font=`700 13px ${ES()}`,e.textAlign=`center`,e.fillText(J(`rg_design`),s,c-l-14),this.drawMandala(e,s,c,l,mC,!0);for(let t of this.palette())e.fillStyle=t.c,e.beginPath(),e.arc(t.x,t.y,t.r,0,7),e.fill(),e.lineWidth=t.i===this.sel?5:2,e.strokeStyle=t.i===this.sel?`#fff4e0`:`rgba(0,0,0,0.4)`,e.stroke(),!o&&!this.game.input.isTouch&&(e.fillStyle=`#fff4e0`,e.font=`700 12px ${ES()}`,e.fillText(String(t.i+1),t.x+t.r+12,t.y+4))}close(){removeEventListener(`keydown`,this.keys),super.close()}},gC=[{id:`rato`,c:`#e01818`},{id:`pahelo`,c:`#f2c018`},{id:`hariyo`,c:`#1a8a3a`},{id:`nilo`,c:`#1a4ac8`},{id:`seto`,c:`#f2f2f2`},{id:`gulabi`,c:`#d8308a`},{id:`suntala`,c:`#f07818`}],_C=[4,0,1,2,3,5,6],vC=class extends SS{constructor(e){super(e,`mg_bhai`)}play(){return this.run(()=>{this.open({canvas:!0}),this.phase=`show`,this.showI=-1,this.showT=.6,this.k=0,this.mistakes=0,this.flash=null,this.onPointer=(e,t,n)=>{n===`down`&&this.tap(e,t)},this.keys=e=>{let t=+e.key;t>=1&&t<=7&&this.pick(t-1)},addEventListener(`keydown`,this.keys),this.autoT=.5})}pos(){let e=innerWidth,t=innerHeight,n=Math.min(e*.34,t*.3);return gC.map((r,i)=>{let a=Math.PI+.14+i/6*(Math.PI-.28);return{i,x:e/2+Math.cos(a)*n,y:t*.62+Math.sin(a)*n*.75,r:Math.max(24,n*.13)}})}tap(e,t){let n=this.pos().find(n=>Math.hypot(n.x-e,n.y-t)<n.r+8);n&&this.pick(n.i)}pick(e){this.phase===`play`&&(e===_C[this.k]?(this.k++,this.flash={i:e,ok:!0,t:.4},this.game.audio?.play(`pop`),this.k>=_C.length&&(this.phase=`done`,this.endT=1.2,this.game.audio?.play(`success`))):(this.mistakes++,this.flash={i:e,ok:!1,t:.5},this.game.audio?.play(`soft-fail`),this.phase=`show`,this.showI=this.k-1,this.showT=.9))}tick(e){if(this.flash&&(this.flash.t-=e,this.flash.t<=0&&(this.flash=null)),this.phase===`show`)this.showT-=e,this.showT<=0&&(this.showI++,this.showT=.65,this.showI<_C.length?this.game.audio?.play(`tick`):(this.phase=`play`,this.showI=-1));else if(this.phase===`play`&&this.auto)this.autoT-=e,this.autoT<=0&&(this.pick(_C[this.k]),this.autoT=.35);else if(this.phase===`done`&&(this.endT-=e,this.endT<=0)){let e=Math.max(0,1-this.mistakes*.15);return this.finish({score:e,stars:CS(e),mistakes:this.mistakes})}this.setInfo(`${h3(this.k)}/${h3(_C.length)}`),this.draw()}draw(){let e=this.begin(),t=innerWidth,n=innerHeight;e.fillStyle=`rgba(20,10,8,0.3)`,e.fillRect(0,0,t,n);let r=this.pos(),i=Math.min(t*.34,n*.3),a=e.createRadialGradient(t/2,n*.62,10,t/2,n*.62,i*1.3);a.addColorStop(0,`#f0c860`),a.addColorStop(1,`#a8741c`),e.fillStyle=a,e.beginPath(),e.ellipse(t/2,n*.62,i*1.25,i*.95,0,Math.PI,0),e.lineTo(t/2+i*1.25,n*.62+30),e.lineTo(t/2-i*1.25,n*.62+30),e.fill();let o=this.phase===`show`&&this.showI>=0&&this.showI<_C.length?_C[this.showI]:-1;for(let t of r){let n=gC[t.i].c,r=o===t.i||this.flash&&this.flash.i===t.i;e.shadowColor=r?`#fff4e0`:`transparent`,e.shadowBlur=r?24:0,e.fillStyle=n,e.beginPath(),e.arc(t.x,t.y,t.r*(r?1.2:1),0,7),e.fill(),e.shadowBlur=0,this.flash&&this.flash.i===t.i&&!this.flash.ok&&(e.strokeStyle=`#ff6060`,e.lineWidth=4,e.stroke()),e.fillStyle=`#fff4e0`,e.textAlign=`center`,e.font=`700 12px ${ES()}`,e.shadowColor=`#000`,e.shadowBlur=4,e.fillText((this.game.input.isTouch?``:t.i+1+` · `)+J(`tk_`+gC[t.i].id),t.x,t.y+t.r+16),e.shadowBlur=0}let s=t/2-91;e.fillStyle=`rgba(30,16,24,0.8)`,eC(e,s-16,n*.17-26,214,52,14),e.fill();for(let t=0;t<_C.length;t++)e.fillStyle=t<this.k?gC[_C[t]].c:`rgba(255,255,255,0.12)`,e.beginPath(),e.ellipse(s+t*26+13,n*.17,8,16,0,0,7),e.fill();e.fillStyle=`#fff4e0`,e.font=`700 16px ${ES()}`,e.textAlign=`center`,e.fillText(this.phase===`show`?J(`bt_watch`):this.phase===`play`?J(`bt_your_turn`):J(`bt_done`),t/2,n*.17+48)}close(){removeEventListener(`keydown`,this.keys),super.close()}},yC=[0,null,1,1,0,1,null,1,0,0,1,null,0,1,1,null],bC=class extends SS{constructor(e,t=0){super(e,`mg_deusi`),this.round=t}play(){return this.run(()=>{this.open({canvas:!0,buttons:[{label:`ds_dhin`,down:()=>this.hit(0)},{label:`ds_ta`,down:()=>this.hit(1)}]}),this.lyric=q(`div`,`mb-caption`,``),this.root.appendChild(this.lyric);let e=60/(96+this.round*8)/2;this.notes=[];for(let t=0;t<4;t++)yC.forEach((n,r)=>{n!==null&&this.notes.push({t:2+(t*yC.length+r)*e,lane:n,done:!1})});this.len=2+4*yC.length*e+1,this.time=0,this.score=0,this.hits=0,this.misses=0,this.combo=0,this.fx=[],this.keys=e=>{[`KeyF`,`ArrowLeft`,`KeyA`].includes(e.code)&&this.hit(0),[`KeyJ`,`ArrowRight`,`KeyD`].includes(e.code)&&this.hit(1)},addEventListener(`keydown`,this.keys),this.onPointer=(e,t,n)=>{n===`down`&&this.hit(e<innerWidth/2?0:1)},this.lyricI=0,this.nextLyric=.5})}hit(e){this.game.audio?.madal(e?`ta`:`dhin`);let t=null,n=1;for(let r of this.notes){if(r.done||r.lane!==e)continue;let i=Math.abs(r.t-this.time);i<n&&(n=i,t=r)}if(t&&n<.16){t.done=!0,this.hits++,this.combo++;let r=n<.07?1:.6;this.score+=r,this.fx.push({lane:e,txt:J(r===1?`perfect`:`good`),t:.5})}else this.combo=0,this.fx.push({lane:e,txt:`·`,t:.3})}tick(e){this.time+=e;for(let e of this.notes)!e.done&&this.time-e.t>.18&&(e.done=!0,e.miss=!0,this.misses++,this.combo=0),this.auto&&!e.done&&Math.abs(e.t-this.time)<.03&&this.hit(e.lane);for(let t of this.fx)t.t-=e;if(this.fx=this.fx.filter(e=>e.t>0),this.nextLyric-=e,this.nextLyric<=0){let e=this.lyricI++%4;this.lyric.textContent=J(`ds_lyric_`+e),this.lyric.style.opacity=1,this.nextLyric=2.2}if(this.setInfo(`🥁 ${h3(this.hits)}/${h3(this.notes.length)}${this.combo>3?` · ×`+h3(this.combo):``}`),this.draw(),this.time>this.len){let e=this.score/this.notes.length;this.finish({score:e,stars:CS(e),hits:this.hits})}}draw(){let e=this.begin(),t=innerWidth,n=innerHeight,r=Math.min(110,t*.22),i=t/2-r-8,a=t/2+8,o=n*.72,s=n*.42;e.fillStyle=`rgba(20,10,8,0.45)`,e.fillRect(i-10,0,r*2+36,n),[[i,`#a5262e`,`ds_dhin`],[a,`#f2b53a`,`ds_ta`]].forEach(([t,i,a],s)=>{e.fillStyle=`rgba(255,255,255,0.06)`,e.fillRect(t,0,r,n),e.strokeStyle=i,e.lineWidth=4,e.beginPath(),e.ellipse(t+r/2,o,r*.42,16,0,0,7),e.stroke(),e.fillStyle=`#fff4e0`,e.font=`800 15px ${ES()}`,e.textAlign=`center`,e.fillText(J(a)+(this.game.input.isTouch?``:s?`  (J)`:`  (F)`),t+r/2,o+44);for(let n of this.fx)n.lane===s&&(e.fillStyle=`rgba(255,240,200,${n.t*2})`,e.font=`800 18px ${ES()}`,e.fillText(n.txt,t+r/2,o-40-(.5-n.t)*40))});for(let t of this.notes){if(t.done&&!t.miss)continue;let c=o-(t.t-this.time)*s;if(c<-30||c>n+30)continue;let l=(t.lane?a:i)+r/2;e.globalAlpha=t.miss?.25:1,e.fillStyle=t.lane?`#f2b53a`:`#d8402e`,e.beginPath(),e.ellipse(l,c,r*.36,13,0,0,7),e.fill(),e.fillStyle=`rgba(255,255,255,0.5)`,e.beginPath(),e.ellipse(l,c-4,r*.22,4,0,0,7),e.fill(),e.globalAlpha=1}}close(){removeEventListener(`keydown`,this.keys),super.close()}},xC=[`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`J`,`Q`,`K`,`A`],SC=[`♠`,`♥`,`♦`,`♣`],CC=class extends SS{constructor(e){super(e,`mg_cards`)}play(){return this.run(()=>{this.open({canvas:!0});let e=g3(Math.floor(Math.random()*1e6)),t=[];for(let e=0;e<4;e++)for(let n=0;n<13;n++)t.push({r:n,s:e});for(let n=t.length-1;n>0;n--){let r=Math.floor(e()*(n+1));[t[n],t[r]]=[t[r],t[n]]}this.hand=t.splice(0,5).sort((e,t)=>e.r-t.r),this.buwa=t.splice(0,5),this.didi=t.splice(0,5),this.trick=0,this.won=0,this.table=null,this.msg=``,this.wait=.6,this.onPointer=(e,t,n)=>{n===`down`&&this.tap(e,t)},this.keys=e=>{let t=+e.key;t>=1&&t<=this.hand.length&&this.play_(t-1)},addEventListener(`keydown`,this.keys),this.deal()})}deal(){let e=e=>e.splice(Math.floor(Math.random()*e.length),1)[0];this.table={buwa:e(this.buwa),didi:e(this.didi),me:null},this.game.audio?.play(`cards`),this.msg=J(`cd_your_turn`)}cardRects(){let e=innerWidth,t=innerHeight,n=Math.min(86,e/6.5),r=n*1.45;return this.hand.map((i,a)=>({i:a,x:e/2+(a-(this.hand.length-1)/2)*(n+10)-n/2,y:t-r-110,w:n,h:r}))}tap(e,t){let n=this.cardRects().find(n=>e>n.x&&e<n.x+n.w&&t>n.y&&t<n.y+n.h);n&&this.play_(n.i)}play_(e){if(!this.table||this.table.me||this.wait>0||this.trick>=5)return;let t=this.hand.splice(e,1)[0];this.table.me=t,this.game.audio?.play(`cards`);let n=Math.max(this.table.buwa.r,this.table.didi.r);t.r>=n?(this.won++,this.msg=J(`cd_win`),this.game.audio?.play(`coin`)):this.msg=this.table.buwa.r>=this.table.didi.r?J(`cd_buwa_wins`):J(`cd_didi_wins`),this.trick++,this.wait=1.4}tick(e){if(this.wait>0){if(this.wait-=e,this.wait<=0&&this.table?.me){if(this.trick>=5){let e=this.won/5;return this.finish({score:Math.min(1,e+.2),stars:CS(Math.min(1,e+.2)),won:this.won})}this.deal()}}else if(this.auto&&this.table&&!this.table.me){let e=Math.max(this.table.buwa.r,this.table.didi.r),t=this.hand.findIndex(t=>t.r>=e);t<0&&(t=0),this.play_(t)}this.setInfo(`${J(`cd_tricks`)} ${h3(this.won)}/${h3(this.trick)}`),this.draw()}drawCard(e,t,n,r,i,a,o=!0){e.save(),e.shadowColor=`rgba(0,0,0,0.4)`,e.shadowBlur=8,e.shadowOffsetY=3,e.fillStyle=o?`#fbf7ee`:`#a5262e`,eC(e,t,n,r,i,8),e.fill(),e.restore(),o?(e.fillStyle=a.s===1||a.s===2?`#c8202a`:`#1a1a1a`,e.textAlign=`left`,e.font=`800 ${Math.round(r*.24)}px ${ES()}`,e.fillText(xC[a.r],t+7,n+r*.3),e.font=`${Math.round(r*.2)}px ${ES()}`,e.fillText(SC[a.s],t+7,n+r*.52),e.textAlign=`center`,e.font=`${Math.round(r*.55)}px ${ES()}`,e.fillText(SC[a.s],t+r/2,n+i*.68)):(e.strokeStyle=`#f2b53a`,e.lineWidth=2,eC(e,t+5,n+5,r-10,i-10,6),e.stroke())}draw(){let e=this.begin(),t=innerWidth,n=innerHeight;e.fillStyle=`rgba(20,10,8,0.3)`,e.fillRect(0,0,t,n);let r=Math.min(86,t/6.5),i=r*1.45;if(this.table){let a=n*.3;[[`buwa`,t/2-r*1.7],[`didi`,t/2+r*.7]].forEach(([t,n])=>{this.drawCard(e,n,a,r,i,this.table[t]),e.fillStyle=`#fff4e0`,e.font=`700 14px ${ES()}`,e.textAlign=`center`,e.fillText(J(`name_`+t),n+r/2,a-10)}),this.table.me&&this.drawCard(e,t/2-r/2,a+i*.55,r,i,this.table.me)}for(let t of this.cardRects())this.drawCard(e,t.x,t.y,t.w,t.h,this.hand[t.i]);e.fillStyle=`#ffe2a6`,e.font=`800 20px ${ES()}`,e.textAlign=`center`,e.shadowColor=`#000`,e.shadowBlur=6,e.fillText(this.msg,t/2,n*.22),e.shadowBlur=0}close(){removeEventListener(`keydown`,this.keys),super.close()}},wC=[`chiya`,`little_chef`,`microbus`,`balance`,`asan`,`bargain_master`,`dalbhat`,`momo_master`,`changa_chet`,`ping_high`,`dashain_tika`,`diyos`,`rangoli`,`tihar_animals`,`bhai_tika`,`deusi`,`loadshedding`],TC=[`kitchen`,`microbus`,`bargain_veg`,`bargain_tika`,`bargain_clothes`,`momo`,`kites`,`ping`,`diyos`,`rangoli`,`bhaitika`,`deusi0`,`deusi1`,`cards`];function EC(e){return new Promise(t=>{let n=e.state.s,r=(n.purchases||[]).reduce((e,t)=>e+t.paid,0),i=n.khusi,a=J(i>85?`sum_mood_4`:i>70?`sum_mood_3`:i>55?`sum_mood_2`:`sum_mood_1`),o=q(`div`,`overlay summary`),s=TC.filter(e=>n.scores[e]!==void 0).map(e=>`<span>${J(`sg_`+e)}</span><span>${CS(n.scores[e])}</span>`).join(``),c=[...wC.filter(e=>n.moments.includes(e)),...wC.filter(e=>!n.moments.includes(e))].map(e=>`<span class="moment-pill ${n.moments.includes(e)?``:`missing`}">${n.moments.includes(e)?`✨ `+J(`mo_`+e):`· · ·`}</span>`).join(``),l=q(`div`,`panel`,`
      <h2>${J(`sum_title`)}</h2>
      <p>${a}</p>
      <div class="summary-list">
        <span>${J(`sum_khusi`)}</span><span>${h3(i)} / ${h3(100)}</span>
        <span>${J(`sum_spent`)}</span><span>Rs ${h3(r)}</span>
        <span>${J(`sum_left`)}</span><span>Rs ${h3(n.rupees)}</span>
        <span>${J(`sum_selroti`)}</span><span>${h3(n.flags.selroti||0)}</span>
        <span>${J(`sum_moments`)}</span><span>${h3(n.moments.length)} / ${h3(wC.length)}</span>
      </div>
      <h3>${J(`sum_games`)}</h3>
      <div class="summary-list games">${s}</div>
      <h3>${J(`moments`)}</h3>
      <div class="moments">${c}</div>
      <p class="sum-thanks">${J(`sum_thanks`)}</p>
    `),u=q(`div`,`menu-row`),d=q(`button`,`btn`,J(`sum_again`)),f=q(`button`,`btn secondary`,J(`sum_roam`));u.append(f,d),l.appendChild(u),o.appendChild(l),document.getElementById(`ui`).appendChild(o),e.audio?.play(`moment`),e.hud.letterbox(!1),e.hud.fade(!1,600),d.onclick=()=>{e.state.reset(),location.href=location.pathname},f.onclick=()=>{o.remove(),t()},e.autoplay&&e.wait(1.5).then(()=>{o.isConnected&&f.onclick()})})}var ew=(e,t,n)=>new H(e,t,n),tw=(e,t,n=0)=>ew(_S.x+e,_S.y+n,_S.z+t),nw=e=>e.houses.find(e=>e.isHome),rw={x:46,z:-2},iw={x:45,z:.9,yaw:-Math.PI/2};async function aw(e,t,n){e.interior.setActive(!0),n&&e.state.setHour(Math.max(e.state.s.hour,n)),e.hud.letterbox(!0)}async function ow(e,t,n=iw){e.family.hide(),e.interior.setProps(null),t.freePlayer(n.x,n.z,n.yaw)}var sw=(e,t,n,r)=>e.hud.say(t,n,r);function cw(e){let t=(e.anchors?.doors||[]).filter(e=>!e.house.isHome&&Math.abs(e.z)<4.5&&e.x>26&&e.x<64);return t.sort((e,t)=>Math.abs(e.x-46)-Math.abs(t.x-46)),t.slice(0,2)}var lw=(e,t=1.6)=>({x:e.x+Math.sin(e.ry)*t,z:e.z+Math.cos(e.ry)*t});function uw(e,t,n,r,i){let a=e.player.pos,o=n-a.x,s=r-a.z,c=Math.hypot(o,s)||1,l=o/c,u=s/c,d=u,f=-l;Math.abs(a.z+f)>Math.abs(a.z-f)&&(d=-d,f=-f),t.shot(ew(a.x-l*2+d*1.2,1.7,Math.max(-2.4,Math.min(2.4,a.z-u*2+f*1.2))),ew(n,i,r),55)}function dw(e){return e.animals.dogs.slice().sort((e,t)=>Math.hypot(e.x-46,e.z)-Math.hypot(t.x-46,t.z))[0]}async function fw(e,t,n){let r=cw(e)[n],i=lw(r,2),a=Math.sin(r.ry),o=Math.cos(r.ry),s=Math.cos(r.ry),c=-Math.sin(r.ry),l=Math.atan2(-a,-o);e.family.place(`kid1`,ew(i.x+s*.9,0,i.z+c*.9),l,`madal`),e.family.place(`kid2`,ew(i.x-s*.9,0,i.z-c*.9),l,`dance`),e.family.place(`kid3`,ew(i.x-a*.6+s*1.8,0,i.z-o*.6+c*1.8),l,`dance`),e.family.place(`neighbour`,ew(r.x+a*.5,0,r.z+o*.5),Math.atan2(a,o),`auto`),t.posePlayer(ew(i.x,0,i.z),l,`dance`),t.shot(ew(i.x+a*2+s*1.4,1.65,i.z+o*2+c*1.4),ew(r.x-s*.3,1,r.z-c*.3),62),e.hud.letterbox(!0),await sw(e,`neighbour`,n===0?`m6_deusi_1`:`m6_deusi_b1`),e.hud.letterbox(!1);let u=await new bC(e,n).play();e.state.setScore(`deusi`+n,u.score),e.hud.letterbox(!0),e.family.get(`neighbour`).state.action=`bless`;let d=Math.round(101+u.score*200);await sw(e,`neighbour`,u.score>.7?`m6_deusi_good`:`m6_deusi_ok`,{vars:{n:d}}),e.state.addRupees(d,`deusi`),e.state.flag(`selroti`,(e.state.s.flags.selroti||0)+2),e.state.addKhusi(u.score>.7?7:4),e.family.hide(`kid1`,`kid2`,`kid3`,`neighbour`),e.hud.letterbox(!1),t.freePlayer(i.x,i.z,l+Math.PI)}async function pw(e,t){e.hud.letterbox(!1),e.hud.setPrompt(null);let n=document.createElement(`div`);n.className=`mg-help`,n.textContent=e.t(e.input.isTouch?`cn_help_touch`:`cn_help`),document.getElementById(`ui`).appendChild(n);let r=new Eh,i=e.interior.candles.map(e=>e.c);await new Promise(t=>{let a=.5,o=n=>{n>=0&&!e.interior.candles[n].lit&&(e.interior.lightCandle(n,!0),e.audio?.play(`match`)),e.interior.candles.every(e=>e.lit)&&(l(),t())},s=t=>{r.setFromCamera(new V(t.clientX/innerWidth*2-1,-(t.clientY/innerHeight)*2+1),e.camera);let n=r.intersectObjects(i,!1)[0];o(n?i.indexOf(n.object):e.interior.candles.findIndex(e=>!e.lit))},c=t=>{(t.code===`KeyE`||t.code===`Space`)&&o(e.interior.candles.findIndex(e=>!e.lit))},l=()=>{e.renderer.domElement.removeEventListener(`pointerdown`,s),removeEventListener(`keydown`,c),n.remove()};e.renderer.domElement.addEventListener(`pointerdown`,s),addEventListener(`keydown`,c),e.addTicker(t=>n.isConnected?(e.autoplay&&(a-=t)<=0&&(a=.4,o(e.interior.candles.findIndex(e=>!e.lit))),!0):!1)}),e.hud.letterbox(!0)}var mw=[{id:`dashain`,title:`m5_title`,steps:[{id:`kites`,obj:`m5_obj_kites`,prompt:`prompt_climb`,target:rw,hourMax:14.3,hourAfter:15,async run(e,t){let n=nw(e),r=ew(n.cx-.5,n.H,n.cz-1.5);await t.scene(async()=>{e.state.setHour(Math.max(e.state.s.hour,14.3)),t.posePlayer(r,0,`kite`),e.family.place(`didi`,ew(n.cx+1.2,n.H,n.cz-.6),-2.6,`wave`),t.shot(ew(n.cx+3,n.H+2,n.cz+2.5),ew(n.cx-20,n.H+14,n.cz-30),60),e.hud.letterbox(!0)}),await sw(e,`didi`,`m5_kite_1`),await sw(e,`player`,`m5_kite_2`),e.hud.letterbox(!1),e.festival.kiteMesh.visible=!1;let i=await new lC(e,r,ew(-.55,0,-1).normalize()).play();e.state.setScore(`kites`,i.score),e.hud.letterbox(!0),t.shot(ew(n.cx+3,n.H+2,n.cz+2.5),ew(n.cx-20,n.H+14,n.cz-30),60),await sw(e,`didi`,i.cuts>=3?`m5_kite_win`:`m5_kite_ok`),i.cuts>=3&&t.moment(`changa_chet`),e.state.addKhusi(i.cuts>=3?9:5),await sw(e,`didi`,`m5_to_ping`),await t.scene(async()=>{await ow(e,t)})}},{id:`ping`,obj:`m5_obj_ping`,prompt:`prompt_ping`,target:{x:t8.ping.x+3.2,z:t8.ping.z+.5,r:2.4},hourMax:15.5,hourAfter:15.9,async run(e,t){e.player.scripted=!0,await sw(e,`player`,`m5_ping_1`);let n=await new uC(e).play();e.state.setScore(`ping`,n.score),await t.scene(async()=>{t.freePlayer(t8.ping.x+3.2,t8.ping.z+.5,-Math.PI/2)}),await sw(e,`player`,n.touched?`m5_ping_win`:`m5_ping_ok`),n.touched&&t.moment(`ping_high`),e.state.addKhusi(n.touched?8:4)}},{id:`tika`,obj:`m5_obj_tika`,prompt:`prompt_tika`,target:rw,hourMax:16.4,hourAfter:17.1,async run(e,t){await t.scene(async()=>{await aw(e,t,16.5),e.interior.setProps(`tika`),e.family.place(`hajurba`,tw(.7,.05,-.18),Math.PI,`sit`),e.family.place(`hajurama`,tw(1.4,.05,-.18),Math.PI,`sit`),e.family.place(`aama`,tw(-.2,.3),Math.PI-.6,`auto`),e.family.place(`buwa`,tw(2.4,.2),Math.PI+.6,`auto`),t.posePlayer(tw(1,-.75),0,`kneel`),t.shot(tw(-1.5,-2.2,1.5),tw(1,-.2,.55),50)}),await sw(e,`hajurba`,`m5_tika_1`),e.family.get(`hajurba`).state.action=`bless`,e.audio?.play(`smallbell`),await e.wait(1.2),e.player.char.flags.tika=!0,await sw(e,`hajurba`,`m5_tika_2`),e.family.get(`hajurama`).state.action=`bless`,await sw(e,`hajurama`,`m5_tika_3`),e.family.get(`hajurama`).state.action=`sit`,e.family.get(`hajurba`).state.action=`sit`,t.posePlayer(tw(1,-.75),0,`bow`),await sw(e,`hajurba`,await sw(e,`hajurama`,`m5_tika_4`,{choices:[`m5_tika_c1`,`m5_tika_c2`]})===0?`m5_tika_5a`:`m5_tika_5b`),e.state.addRupees(1001,`dakshina`),await sw(e,`buwa`,`m5_tika_6`);for(let t of[`aama`,`buwa`,`didi`,`hajurba`,`hajurama`])e.family.get(t).flags.tika=!0;t.moment(`dashain_tika`),e.state.addKhusi(10),await t.scene(async()=>{await ow(e,t)})}}]},{id:`tihar`,title:`m6_title`,steps:[{id:`diyos`,obj:`m6_obj_diyos`,prompt:`prompt_diyo`,target:{x:46,z:-.6,r:2.4},hourMax:17.6,hourAfter:18.2,async run(e,t){e.state.setHour(Math.max(e.state.s.hour,17.8)),t.posePlayer(ew(46,0,.4),Math.PI,`kneel`),e.family.place(`aama`,ew(47.6,0,-1),-2.4,`auto`),await sw(e,`aama`,`m6_diyo_1`);let n=[];for(let e=0;e<6;e++)n.push(ew(44.2+e*.72,.02,-2.6));for(let e=0;e<6;e++)n.push(ew(44.2+e*.72,.02,-1.6));let r=await new dC(e,n,{pos:ew(46,2.1,1.6),look:ew(46,.1,-2)}).play();e.state.setScore(`diyos`,r.score),await sw(e,`aama`,r.score>.95?`m6_diyo_win`:`m6_diyo_ok`),r.score>.95&&t.moment(`diyos`),e.state.addKhusi(6)}},{id:`rangoli`,hourAfter:18.6,async run(e,t){e.family.place(`didi`,ew(44.6,0,-.2),1.2,`kneel`),t.posePlayer(ew(46.6,0,.6),-2.6,`kneel`),t.shot(ew(46,3.6,2.6),ew(45.9,0,-.3),55),await sw(e,`didi`,`m6_rangoli_1`);let n=await new hC(e).play();e.state.setScore(`rangoli`,n.score),await sw(e,`didi`,n.score>.85?`m6_rangoli_win`:`m6_rangoli_ok`),n.score>.85&&t.moment(`rangoli`),e.state.addKhusi(6),await sw(e,`aama`,`m6_feed_intro`),e.family.hide(),t.freePlayer(46.8,1.2,Math.PI/2)}},{id:`crow`,obj:`m6_obj_crow`,prompt:`prompt_feed`,target:{x:50.5,z:1.2,r:2.2},hourMax:18.9,async run(e,t){e.player.scripted=!0,e.player.char.state.action=`feed`,e.player.yaw=-Math.PI/2+.3,e.animals.callCrow(52.2,.4),t.shot(ew(48.2,1.9,2.3),ew(52.2,.4,.4),55),await e.wait(2.5),e.audio?.play(`crow`),await sw(e,null,`m6_crow_1`),e.state.addKhusi(3),e.player.scripted=!1,e.cam.follow(),e.cam.snap()}},{id:`dog`,obj:`m6_obj_dog`,prompt:`prompt_feed`,target:e=>{let t=dw(e);return{x:t.x+Math.sin(t.yaw)*1.1,z:t.z+Math.cos(t.yaw)*1.1,r:2.2}},hourMax:19.2,async run(e,t){let n=dw(e),r=e.animals.dogs.indexOf(n);e.player.scripted=!0,e.player.char.state.action=`feed`,e.player.yaw=Math.atan2(n.x-e.player.pos.x,n.z-e.player.pos.z),uw(e,t,n.x,n.z,.3),await e.wait(.6),e.animals.honour(`dog`,r),e.audio?.play(`dog`),await sw(e,null,`m6_dog_1`),e.state.addKhusi(4),e.player.scripted=!1,e.cam.follow(),e.cam.snap()}},{id:`cow`,obj:`m6_obj_cow`,prompt:`prompt_feed`,target:e=>{let t=e.animals.cows[2];return{x:t.x+Math.sin(t.yaw)*2+.6,z:t.z+Math.cos(t.yaw)*2+1,r:2.4}},hourMax:19.4,hourAfter:19.5,async run(e,t){let n=e.animals.cows[2];e.player.scripted=!0,e.player.char.state.action=`feed`,e.player.yaw=Math.atan2(n.x-e.player.pos.x,n.z-e.player.pos.z),uw(e,t,n.x,n.z,.6),await e.wait(.6),e.animals.honour(`cow`,2),e.audio?.play(`cow`),await sw(e,null,`m6_cow_1`),t.moment(`tihar_animals`),e.state.addKhusi(4),e.player.scripted=!1,e.cam.follow(),e.cam.snap()}},{id:`bhaitika`,obj:`m6_obj_bhai`,prompt:`prompt_home_in`,target:rw,hourMax:19.7,hourAfter:20.2,async run(e,t){await t.scene(async()=>{await aw(e,t,19.7),e.interior.setProps(`bhai`),e.family.place(`didi`,tw(1,1.4,-.18),Math.PI,`sit`),e.family.place(`aama`,tw(-.5,1.9),2.4,`auto`),e.family.place(`hajurama`,tw(2.4,1,-.18),-2,`sit`),t.posePlayer(tw(1,.3,-.18),0,`sit`),t.shot(tw(-1,-1.3,1.4),tw(1,1,.6),50)}),await sw(e,`didi`,`m6_bhai_1`),await sw(e,`didi`,`m6_bhai_2`),e.family.get(`didi`).state.action=`bless`;let n=await new vC(e).play();e.state.setScore(`bhaitika`,n.score),e.family.get(`didi`).state.action=`sit`,e.player.char.flags.tika=!0,e.player.char.flags.garland=!0,await sw(e,`didi`,`m6_bhai_3`);let r=await sw(e,`didi`,`m6_bhai_4`,{choices:[`m6_bhai_c1`,`m6_bhai_c2`]});if(r===0){let t=Math.min(500,e.state.s.rupees);e.state.addRupees(-t,`gift`),e.state.flag(`gift`,`money`)}else e.state.flag(`gift`,`bangles`);await sw(e,`didi`,r===0?`m6_bhai_5a`:`m6_bhai_5b`),t.moment(`bhai_tika`),e.state.addKhusi(10),await t.scene(async()=>{await ow(e,t)})}},{id:`deusi1`,obj:`m6_obj_deusi`,prompt:`prompt_deusi`,target:e=>({...lw(cw(e)[0]),r:2.4}),hourMax:20.5,hourAfter:20.7,async run(e,t){await fw(e,t,0)}},{id:`deusi2`,obj:`m6_obj_deusi2`,prompt:`prompt_deusi`,target:e=>({...lw(cw(e)[1]),r:2.4}),hourMax:20.9,hourAfter:21.2,async run(e,t){await fw(e,t,1),t.moment(`deusi`)}}]},{id:`night`,title:`m7_title`,steps:[{id:`cards`,obj:`m7_obj_home`,prompt:`prompt_home_in`,target:rw,hourMax:21.4,hourAfter:21.8,async run(e,t){await t.scene(async()=>{await aw(e,t,21.3),e.interior.setProps(`cards`),e.family.place(`buwa`,tw(2.05,.8,-.18),-Math.PI/2,`sitCards`),e.family.place(`didi`,tw(-.05,.8,-.18),Math.PI/2,`sitCards`),e.family.place(`hajurba`,tw(1,1.55,-.18),Math.PI,`sitTalk`),e.family.place(`aama`,tw(3.3,1.4,.32),-1.6,`sitDrink`),e.family.place(`hajurama`,tw(3.3,2.1,.32),-1.6,`sit`),t.posePlayer(tw(1,.05,-.18),0,`sitCards`),t.shot(tw(-.8,-1.6,1.6),tw(1,.8,.3),55)}),await sw(e,`buwa`,`m7_cards_1`);let n=await new CC(e).play();e.state.setScore(`cards`,n.score),await sw(e,n.won>=3?`didi`:`buwa`,n.won>=3?`m7_cards_win`:`m7_cards_ok`),e.state.addKhusi(5)}},{id:`powercut`,hourAfter:22.4,async run(e,t){e.audio?.play(`powercut`),e.interior.setPower(!1),e.uniforms.uPower.value=.15,await e.wait(1),await sw(e,`didi`,`m7_cut_1`),await sw(e,`aama`,`m7_cut_2`),await pw(e,t),await sw(e,`hajurba`,`m7_cut_3`),await sw(e,`hajurba`,`m7_cut_4`),await sw(e,`player`,`m7_cut_5`),t.moment(`loadshedding`),e.state.addKhusi(6),await e.wait(.6),e.interior.setPower(!0),e.uniforms.uPower.value=1;for(let t=0;t<4;t++)e.interior.lightCandle(t,!1);e.audio?.play(`cheer`),await sw(e,`didi`,`m7_cut_6`)}},{id:`sleep`,hourAfter:23,async run(e,t){await t.scene(async()=>{e.state.setHour(22.9),e.hud.letterbox(!0),e.family.hide(),e.interior.setProps(null),t.posePlayer(tw(3.45,1.55,.62),Math.PI,`lie`),t.shot(tw(1.4,.6,1.7),tw(3.45,1.55,.6),55)}),await sw(e,`player`,`m7_sleep`),await e.hud.fade(!0,1500),e.state.s.finished=!0,e.state.save(),await EC(e),await t.scene(async()=>{await ow(e,t),e.state.setHour(22.95)})}}]}],hw=(e,t,n)=>new H(e,t,n),gw=(e,t,n=0)=>hw(_S.x+e,_S.y+n,_S.z+t),_w=e=>e.houses.find(e=>e.isHome),vw={x:45,z:.9,yaw:-Math.PI/2};function yw(e,t,n=`sit`){let r=e.family;r.place(`aama`,gw(1,1.55,-.18),Math.PI,n),r.place(`buwa`,gw(2.05,.8,-.18),-Math.PI/2,n),r.place(`didi`,gw(-.05,.8,-.18),Math.PI/2,n),r.place(`hajurba`,gw(2.15,-.2,-.18),-.85,n),r.place(`hajurama`,gw(-.1,-.15,-.18),.85,n),t.posePlayer(gw(1,.05,-.18),0,n)}async function bw(e,t,n){e.interior.setActive(!0),n&&e.state.setHour(n),e.hud.letterbox(!0)}async function xw(e,t,n=vw){e.family.hide(),e.interior.setProps(null),t.freePlayer(n.x,n.z,n.yaw)}var Sw={id:`morning`,title:`m1_title`,steps:[{id:`wake`,hourAfter:6.25,async run(e,t){let n=t=>e.hud.say(...t);await e.hud.fade(!0,10),await bw(e,t,6),t.posePlayer(gw(3.45,1.55,.62),Math.PI,`lie`),e.family.place(`aama`,gw(1.6,-1.6),.9,`auto`),t.shot(gw(1.2,.4,1.9),gw(3.45,1.55,.6),55),await e.hud.fade(!1,1200),e.audio?.play(`bell`),await e.wait(1),e.hud.toast(e.t(`title`),e.t(`day_intro`),4200),await e.wait(2.6),e.audio?.play(`smallbell`),await n([`aama`,`m1_wake_1`]),t.posePlayer(gw(2.4,.9),-1.9,`auto`),t.shot(gw(.4,2.2,1.6),gw(2.6,1.1,.4),55),await n([`player`,`m1_wake_2`]),await n([`aama`,`m1_wake_3`]),await t.scene(async()=>{await xw(e,t)}),e.hud.toast(``,e.t(`controls_hint`),5e3)}},{id:`roof`,obj:`m1_obj_roof`,prompt:`prompt_climb`,target:{x:46,z:-2,r:2.2},hourMax:6.6,hourAfter:6.9,async run(e,t){let n=_w(e);await t.scene(async()=>{e.state.setHour(Math.max(e.state.s.hour,6.5)),t.posePlayer(hw(n.cx-1.2,n.H,n.cz+.5),-Math.PI/2+.3,`sitDrink`),e.player.char.flags.cup=!0,e.family.place(`aama`,hw(n.cx-1.2,n.H,n.cz-.5),-Math.PI/2-.2,`sitDrink`).flags.cup=!0,t.shot(hw(n.cx+3.2,n.H+2,n.cz+1.2),hw(n.cx-22,n.H-3,n.cz-6),58),e.hud.letterbox(!0)}),await e.wait(1.2),await e.hud.say(`aama`,`m1_roof_1`),await e.hud.say(`player`,`m1_roof_2`),await e.hud.say(`aama`,`m1_roof_3`);let r=await e.hud.say(`aama`,`m1_roof_4`,{choices:[`m1_roof_c1`,`m1_roof_c2`]});await e.hud.say(`aama`,r===0?`m1_roof_5a`:`m1_roof_5b`),t.moment(`chiya`),e.state.addKhusi(6),e.player.char.flags.cup=!1,e.family.get(`aama`).flags.cup=!1}},{id:`kitchen`,hourAfter:7.4,async run(e,t){await t.scene(async()=>{await bw(e,t,Math.max(e.state.s.hour,6.9)),e.family.hide(),e.family.place(`aama`,gw(-3.2,-1.7),Math.PI,`auto`),t.posePlayer(gw(-1.6,-1),-2.2,`auto`),t.shot(gw(.6,.3,1.7),gw(-2.6,-1.6,.9),55)}),await e.hud.say(`aama`,`m1_kit_1`),e.family.get(`aama`).state.action=`talk`;let n=await new TS(e).play();e.state.setScore(`kitchen`,n.score),e.family.get(`aama`).state.action=`auto`,await e.hud.say(`aama`,n.score>.7?`m1_kit_good`:`m1_kit_ok`),n.score>.85&&t.moment(`little_chef`),e.state.addKhusi(Math.round(4+n.score*6)),await e.hud.say(`aama`,`m1_kit_money`),e.state.addRupees(2e3,`aama`),e.audio?.play(`coin`),await e.hud.say(`aama`,`m1_kit_list`),await t.scene(async()=>{await xw(e,t)})}}]},Cw={id:`microbus`,title:`m2_title`,steps:[{id:`busstop`,obj:`m2_obj_stop`,prompt:`prompt_wait_bus`,target:{x:t8.busStop.x,z:t8.busStop.z,r:2.6},hourMax:8.2,hourAfter:8.3,async run(e,t){let n=e.traffic,r=n.laneS(1,t8.busStop.x,44.7),i=n.list.filter(e=>e.kind===`microbus`)[0];i.lane=1,i.claimed=!0,i.s=(r-45+n.lanes[1].len)%n.lanes[1].len,i.v=7,i.v0=9,i.stopAt=r,e.player.scripted=!0,e.player.char.state.action=`auto`,t.shot(hw(t8.busStop.x+6,2.3,49.5),hw(t8.busStop.x-6,1.3,43.2),58),e.hud.letterbox(!0),await e.hud.say(null,`m2_wait`);let a=0;for(;!(i.v<.05&&Math.abs(i.s-r)<1.5)&&a<25;)await e.wait(.2),a+=.2;i.s=r,i.v=0,await e.hud.say(`kanchha`,`m2_conductor`),await e.hud.say(`player`,`m2_board`),await t.scene(async()=>{e.player.char.visible=!1,e.player.riding=!0,e.hud.letterbox(!1)});let o=await new rC(e,i,n.laneS(1,t8.asanDrop.x,-95.2)).play();e.state.setScore(`microbus`,o.score),e.state.setHour(Math.max(e.state.s.hour,8.9)),await t.scene(async()=>{i.claimed=!1,i.stopAt=void 0,i.hold=!1,i.v0=9,t.freePlayer(0,-90.5,Math.PI),e.player.riding=!1}),await e.hud.say(`player`,o.stumbles===0?`m2_arrive_perfect`:`m2_arrive`),o.stumbles===0&&t.moment(`balance`),t.moment(`microbus`),e.state.addKhusi(o.stumbles===0?8:5)}}]},ww=[{id:`veg`,ask:480,floor:320,keeper:`sk_veg`},{id:`tika`,ask:350,floor:230,keeper:`sk_tika`},{id:`clothes`,ask:1900,floor:1250,keeper:`sk_cloth`}];function Tw(e){return{id:`shop`+e,obj:`m3_obj_`+ww[e].id,prompt:`prompt_bargain`,hourMax:9.4+e*.6,hourAfter:9.6+e*.6,target:t=>{let n=t.people.market[e%t.people.market.length];return{x:n.x,z:n.z,r:2.2}},async run(t,n){let r=t.people.market[e%t.people.market.length],i=ww[e];t.player.scripted=!0,t.player.yaw=Math.atan2(r.keeper.pos.x-t.player.pos.x,r.keeper.pos.z-t.player.pos.z);let a=Math.sin(r.yaw),o=Math.cos(r.yaw);n.shot(hw(r.x+a*2.6+o*1.6,2.1,r.z+o*2.6-a*1.6),hw(r.keeper.pos.x,1.2,r.keeper.pos.z),55),r.keeper.state.action=`talk`;let s=await new iC(t,i).play();t.state.setScore(`bargain_`+i.id,s.score),t.state.s.purchases.push({id:i.id,paid:s.paid}),r.keeper.state.action=`sell`,s.score>.6&&t.state.addKhusi(3),e===2&&(ww.reduce((e,t)=>e+t.ask,0)-t.state.s.purchases.reduce((e,t)=>e+t.paid,0)>=600&&n.moment(`bargain_master`),n.moment(`asan`)),t.player.scripted=!1,t.cam.follow(),t.cam.snap()}}}var Ew=[Sw,Cw,{id:`asan`,title:`m3_title`,steps:[{id:`arrive`,hourAfter:9,async run(e){await e.hud.say(`player`,`m3_intro`)}},Tw(0),Tw(1),Tw(2),{id:`gohome`,obj:`m3_obj_home`,prompt:`prompt_home`,target:{x:46,z:-2,r:2.2},hourMax:12,hourAfter:12.3,async run(e,t){await e.hud.say(`player`,`m3_home`)}}]},{id:`lunch`,title:`m4_title`,steps:[{id:`dalbhat`,hourAfter:13,async run(e,t){await t.scene(async()=>{await bw(e,t,Math.max(e.state.s.hour,12.4)),yw(e,t,`sitEat`),e.interior.setProps(`meal`),t.shot(gw(-1.6,2.4,1.7),gw(1,.8,.3),55)}),await e.hud.say(`aama`,`m4_lunch_1`),await e.hud.say(`hajurba`,`m4_lunch_2`),await e.hud.say(`buwa`,`m4_lunch_3`);let n=await e.hud.say(`aama`,`m4_lunch_4`,{choices:[`m4_c1`,`m4_c2`]});await e.hud.say(`aama`,n===0?`m4_lunch_5a`:`m4_lunch_5b`),t.moment(`dalbhat`),e.state.addKhusi(6)}},{id:`momo`,hourAfter:14,async run(e,t){e.family.hide(`buwa`,`hajurba`),e.interior.setProps(`momo`),e.family.place(`didi`,gw(-.05,.8,-.18),Math.PI/2,`sit`),t.posePlayer(gw(1,.05,-.18),-.4,`sit`),t.shot(gw(-.6,-1.4,1.6),gw(.8,.8,.2),55),await e.hud.say(`didi`,`m4_momo_1`),await e.hud.say(`player`,`m4_momo_2`);let n=await new oC(e).play();e.state.setScore(`momo`,n.score),await e.hud.say(`didi`,n.score>.75?`m4_momo_good`:`m4_momo_ok`),n.score>.8&&t.moment(`momo_master`),e.state.addKhusi(Math.round(3+n.score*6)),await e.hud.say(`buwa`,`m4_to_kites`),await t.scene(async()=>{await xw(e,t)})}}]},...mw],eT=class{constructor(e){this.game=e,this.marker=new xS(e),this.busy=!1,this.missions=Ew,this.v=new H,this.v2=new H}get mission(){return this.missions[this.game.state.s.mission]}get step(){return this.mission?.steps[this.game.state.s.step]}async start(){let e=this.game,t=e.state.s,n=this.step;if(!n)return this.enter();if(t.player&&n.target&&!n.noResumePos)e.player.teleport(t.player.x,t.player.z,t.player.yaw);else if(n.resumeAt){let t=n.resumeAt(e);e.player.teleport(t.x,t.z,t.yaw??0)}this.enter()}enter(){let e=this.game,t=this.step;if(!t){e.hud.setObjective(e.state.s.finished?`obj_free`:null),this.marker.set(null);return}t.onEnter&&t.onEnter(e,this),e.hud.setObjective(t.obj||null);let n=this.target();this.marker.set(n&&!n.hideMarker?n:null),e.events.emit(`objective`,{mission:e.state.s.mission,step:e.state.s.step,target:n}),n||this.runStep()}target(){let e=this.step;return!e||!e.target?null:typeof e.target==`function`?e.target(this.game):e.target}async runStep(){let e=this.game,t=this.step;if(!this.busy&&t){this.busy=!0,this.marker.set(null),e.hud.setPrompt(null);try{await t.run(e,this)}catch(e){console.error(e)}this.busy=!1,this.advance(t)}}advance(e){let t=this.game,n=t.state.s;e.hourAfter&&t.state.setHour(Math.max(n.hour,e.hourAfter)),n.step++,n.step>=this.mission.steps.length&&(n.mission++,n.step=0),n.mission>=this.missions.length&&(n.finished=!0),this.save(),t.input.pressed.clear(),this.enter()}save(){let e=this.game,t=e.player,n=this.step,r=!t.scripted&&!t.riding&&t.pos.y>-10;e.state.save({player:r&&n?.target?{x:t.pos.x,z:t.pos.z,yaw:t.yaw}:null})}update(e){let t=this.game,n=this.step;if(this.marker.update(e),this.busy||!n||t.paused)return;n.hourMax&&t.state.s.hour<n.hourMax&&t.state.setHour(Math.min(n.hourMax,t.state.s.hour+e/80));let r=this.target();if(!r)return;let i=t.player.pos,a=Math.hypot(i.x-r.x,i.z-r.z)<(r.r??2.2)&&Math.abs(i.y-(r.y??i.y))<2;t.hud.setPrompt(a?J(n.prompt||`prompt_go`):null),a&&(t.input.hit(`KeyE`,`Enter`)||n.auto)&&this.runStep(),this._saveT=(this._saveT||0)+e,this._saveT>5&&(this._saveT=0,this.save())}async scene(e){let t=this.game;await t.hud.fade(!0),await e(),await t.wait(.15),await t.hud.fade(!1)}freePlayer(e,t,n){let r=this.game,i=r.player;i.scripted=!1,i.riding=!1,i.char.visible=!0,i.char.state.action=`auto`,r.interior.setActive(!1),i.teleport(e,t,n),r.cam.follow(),r.cam.snap(),r.hud.letterbox(!1)}posePlayer(e,t,n){let r=this.game.player;r.scripted=!0,r.char.visible=!0,r.pos.copy(e),r.yaw=t,r.char.yaw=t,r.char.state.action=n,r.char.state.speed=0}shot(e,t,n){this.game.cam.setShot(e,t,0,n),this.game.cam.update(.016,!0)}moment(e){let t=this.game;t.state.addMoment(e)&&(t.hud.toast(J(`moment_new`),J(`mo_`+e),3400),t.audio?.play(`moment`))}reward(e,t){let n=this.game;e&&n.state.addKhusi(e),t&&n.hud.toast(``,J(t))}},tT=4,nT=class{constructor(e,t){this.game=e,this.canvas=t,this.ctx=t.getContext(`2d`);let n=(Eb.x1-Eb.x0+80)*tT,r=(Eb.z1-Eb.z0+80)*tT;this.ox=Eb.x0-40,this.oz=Eb.z0-40;let i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`);a.fillStyle=`#5a4a38`,a.fillRect(0,0,n,r);let o=e=>(e-this.ox)*tT,s=e=>(e-this.oz)*tT;for(let[e,t,n,r,i]of e8)a.fillStyle=i.endsWith(`Road`)?`#3a3a40`:i===`square`||i===`stupaPlaza`||i===`asan`?`#c8a878`:`#b09070`,a.fillRect(o(e),s(t),(n-e)*tT,(r-t)*tT);for(let t of e.houses||[])a.save(),a.translate(o(t.cx),s(t.cz)),a.rotate(-t.ry),a.fillStyle=t.isHome?`#f2b53a`:`#8a4a32`,a.fillRect(-t.W/2*tT,-t.D/2*tT,t.W*tT,t.D*tT),a.strokeStyle=`rgba(0,0,0,0.35)`,a.lineWidth=2,a.strokeRect(-t.W/2*tT,-t.D/2*tT,t.W*tT,t.D*tT),a.restore();let c=t8.temple;a.fillStyle=`#a5262e`,a.fillRect(o(c.x-7.5),s(c.z-7.5),60,60),a.fillStyle=`#f2b53a`,a.fillRect(o(c.x-3),s(c.z-3),24,24);let l=t8.stupa;a.fillStyle=`#f4f0e6`,a.beginPath(),a.arc(o(l.x),s(l.z),32,0,7),a.fill(),a.fillStyle=`#f2b53a`,a.beginPath(),a.arc(o(l.x),s(l.z),8,0,7),a.fill(),a.fillStyle=`#3a7a9a`,a.fillRect(o(-21),s(7.5),40,32),this.map=i}draw(){let e=this.game,t=this.ctx,n=this.canvas.width,r=this.canvas.height,i=e.player.pos,a=e.cam.yaw,o=1.35;t.clearRect(0,0,n,r),t.save(),t.beginPath(),t.arc(n/2,r/2,n/2,0,7),t.clip(),t.fillStyle=`#4a3a2a`,t.fillRect(0,0,n,r),t.translate(n/2,r/2),t.rotate(a),t.scale(o,o),t.drawImage(this.map,-(i.x-this.ox)*tT,-(i.z-this.oz)*tT),t.restore();let s=e.missions?.target?.();if(s&&!e.player.scripted){let c=s.x-i.x,l=s.z-i.z,u=Math.cos(a),d=Math.sin(a),f=(c*u-l*d)*tT*o,p=(c*d+l*u)*tT*o,m=n/2-16,h=Math.hypot(f,p),g=e.time;h>m?(f*=m/h,p*=m/h,t.save(),t.translate(n/2+f,r/2+p),t.rotate(Math.atan2(p,f)),t.fillStyle=`#ffd23f`,t.beginPath(),t.moveTo(14,0),t.lineTo(-8,-10),t.lineTo(-8,10),t.closePath(),t.fill(),t.restore()):(t.fillStyle=`#ffd23f`,t.beginPath(),t.arc(n/2+f,r/2+p,9+Math.sin(g*4)*2,0,7),t.fill(),t.strokeStyle=`#5a1621`,t.lineWidth=3,t.stroke())}t.save(),t.translate(n/2,r/2),t.rotate(-(e.player.yaw-a)+Math.PI),t.fillStyle=`#fff4e0`,t.strokeStyle=`#a5262e`,t.lineWidth=3,t.beginPath(),t.moveTo(0,-14),t.lineTo(10,10),t.lineTo(0,5),t.lineTo(-10,10),t.closePath(),t.fill(),t.stroke(),t.restore(),t.save(),t.translate(n/2,r/2),t.rotate(a),t.fillStyle=`#fff4e0`,t.font=`700 22px sans-serif`,t.textAlign=`center`,t.fillText(`N`,0,-r/2+26),t.restore()}},rT=class{constructor(e){this.game=e;let t=e.input;this.root=q(`div`,`touch`),this.joy=q(`div`,`joy`,`<div class="joy-knob"></div>`),this.knob=this.joy.firstChild,this.act=q(`button`,`tbtn act`,`E`),this.act.setAttribute(`aria-label`,`Interact`),this.run=q(`button`,`tbtn run`,J(`run_btn`)),this.run.setAttribute(`aria-label`,`Run`),this.root.append(this.joy,this.act,this.run),document.getElementById(`ui`).appendChild(this.root);let n=null,r=0,i=0,a=(e,n)=>{let a=e-r,o=n-i,s=Math.hypot(a,o);s>50&&(a*=50/s,o*=50/s),this.knob.style.transform=`translate(${a}px, ${o}px)`,t.joy.x=a/50,t.joy.y=-o/50,t.joy.active=!0};this.joy.addEventListener(`pointerdown`,e=>{n=e.pointerId;let t=this.joy.getBoundingClientRect();r=t.left+t.width/2,i=t.top+t.height/2;try{this.joy.setPointerCapture(n)}catch{}a(e.clientX,e.clientY),e.preventDefault()}),this.joy.addEventListener(`pointermove`,e=>{e.pointerId===n&&a(e.clientX,e.clientY)});let o=e=>{e.pointerId===n&&(n=null,t.joy.x=t.joy.y=0,t.joy.active=!1,this.knob.style.transform=``)};this.joy.addEventListener(`pointerup`,o),this.joy.addEventListener(`pointercancel`,o),this.act.addEventListener(`pointerdown`,n=>{n.preventDefault(),t.press(`KeyE`),e.events.emit(`dialogue-advance`)}),this.run.addEventListener(`pointerdown`,e=>{e.preventDefault(),t.touchRun=!t.touchRun,this.run.classList.toggle(`on`,t.touchRun)}),this.show(t.isTouch)}show(e){this.root.style.display=e?``:`none`}update(){let e=this.game,t=e.input.isTouch&&!e.player.scripted&&!e.player.riding&&!e.paused&&!e.titleOpen&&!document.querySelector(`.mg`);this.root.style.display=t?``:`none`}};function iT(e,t){let n=e.settings,r=q(`div`,`overlay`),i=q(`div`,`panel`),a=(t,n,r,i)=>{let a=q(`div`,`row`,`<label>${J(t)}</label>`),o=q(`div`,`seg`);for(let[t,a]of n){let n=q(`button`,t===r?`on`:``,a);n.onclick=()=>{i(t),o.querySelectorAll(`button`).forEach(e=>e.classList.remove(`on`)),n.classList.add(`on`),e.audio?.play(`click`)},o.appendChild(n)}return a.appendChild(o),a},o=(e,t,n)=>{let r=q(`div`,`row`,`<label>${J(e)}</label>`),i=q(`input`);return i.type=`range`,i.min=0,i.max=1,i.step=.05,i.value=t,i.oninput=()=>n(+i.value),r.appendChild(i),r},s=()=>{i.innerHTML=``,i.appendChild(q(`h2`,``,J(`settings`))),i.appendChild(a(`set_quality`,[[`low`,J(`q_low`)],[`medium`,J(`q_medium`)],[`high`,J(`q_high`)]],n.quality,t=>{n.quality=t,e.quality=m4[t],e.engine.applyQuality(e.quality),e.day.setShadowQuality(e.quality),e.saveSettings()})),i.appendChild(q(`p`,`small`,J(`set_quality_note`))),i.appendChild(o(`set_volume`,n.volume??.8,t=>{e.audio.ensure(),e.audio.setVolume(t),e.saveSettings()})),i.appendChild(a(`set_sound`,[[!1,J(`on`)],[!0,J(`off`)]],!!n.muted,t=>{e.audio.ensure(),e.audio.setMuted(t),e.hud.refresh(),e.saveSettings()})),i.appendChild(a(`set_lang`,[[`en`,`English`],[`ne`,`नेपाली`]],f3(),t=>{n.lang=t,d3(t),e.saveSettings(),s()})),i.appendChild(o(`set_sens`,(n.sens??1)/2,t=>{n.sens=Math.max(.2,t*2),e.cam.sens=n.sens,e.saveSettings()}));let c=q(`button`,`btn`,J(`back`));c.onclick=()=>{e.audio?.play(`click`),r.remove(),t?.()},i.appendChild(q(`div`,`menu-row`)).appendChild(c)};return s(),r.appendChild(i),document.getElementById(`ui`).appendChild(r),r}var aT=class{constructor(e){this.game=e,e.events.on(`pause-toggle`,()=>this.open?this.close():this.show()),addEventListener(`keydown`,t=>{t.code===`Escape`&&!e.titleOpen&&!this.sub&&(t.preventDefault(),this.open?this.close():this.show())}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&!e.titleOpen&&!this.open&&this.show()})}show(){let e=this.game;e.paused=!0,this.open=!0,this.ov=q(`div`,`overlay`);let t=q(`div`,`panel`,`<h2>${J(`paused`)}</h2><p>${J(`controls_hint`)}</p>`),n=q(`div`,`menu-col`),r=(t,r,i)=>{let a=q(`button`,`btn`+(r?` `+r:``),J(t));return a.onclick=()=>{e.audio?.play(`click`),i()},n.appendChild(a),a};r(`resume`,``,()=>this.close()),r(`settings`,`secondary`,()=>{this.ov.style.display=`none`,this.sub=iT(e,()=>{this.sub=null,this.ov.remove(),this.show()})}),r(`restart_day`,`red`,()=>{this.confirmT?(e.state.reset(),location.href=location.pathname):(this.confirmT=!0,n.lastChild.textContent=J(`restart_confirm`))}),t.appendChild(n),this.ov.appendChild(t),document.getElementById(`ui`).appendChild(this.ov)}close(){this.ov?.remove(),this.open=!1,this.confirmT=!1,this.game.paused=!1}};function oT(e){return new Promise(t=>{let n=e;n.titleOpen=!0;let r=x4(),i=r&&r.version===1&&(r.mission>0||r.step>0)&&!r.finished,a=n.state.s.hour;n.state.setHour(17.6),n.hud.show(!1);let o=q(`div`,`title-screen`);o.innerHTML=`<div class="logo"><h1>${J(`title`)}</h1><div class="ne">एक दिन काठमाडौंमा</div><div class="tag">${J(`title_tag`)}</div></div>`;let s=q(`div`,`menu`),c=e=>{n.audio?.ensure(),n.audio?.play(`bell`),e?n.state.reset():n.state.load(),o.remove(),n.titleOpen=!1,n.hud.show(!0),(e||!i)&&n.state.setHour(Math.max(6,e?6:a)),t()};if(i){let e=q(`button`,`btn`,J(`continue_day`));e.onclick=()=>c(!1),s.appendChild(e)}let l=q(`button`,`btn`+(i?` secondary`:``),J(i?`new_day`:`start_day`));l.onclick=()=>c(!0),s.appendChild(l);let u=q(`button`,`btn secondary`,J(`settings`)),d=q(`div`,`title-foot`,J(`title_foot`));u.onclick=()=>{s.style.visibility=`hidden`,iT(n,()=>{s.style.visibility=``,o.querySelector(`.tag`).textContent=J(`title_tag`),d.textContent=J(`title_foot`),u.textContent=J(`settings`),l.textContent=J(i?`new_day`:`start_day`),i&&(s.firstChild.textContent=J(`continue_day`))})},s.appendChild(u),o.appendChild(s),o.appendChild(d),document.getElementById(`ui`).appendChild(o);let f=t8.temple,p=new H,m=new H,h=.6;n.addTicker(e=>n.titleOpen?(h+=e*.05,p.set(f.x+Math.cos(h)*34,15+Math.sin(h*.7)*3,f.z+Math.sin(h)*30),m.set(f.x+4,6,f.z),n.cam.setShot(p,m,0,55),!0):!1)})}var sT=new URLSearchParams(location.search),cT=Object.assign({quality:/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&innerWidth<900?`low`:`medium`,volume:.8,muted:!1,lang:`en`,sens:1},w4()||{});sT.get(`quality`)&&m4[sT.get(`quality`)]&&(cT.quality=sT.get(`quality`)),(sT.get(`lang`)===`ne`||sT.get(`lang`)===`en`)&&(cT.lang=sT.get(`lang`));var $={params:sT,settings:cT,systems:[],paused:!1,time:0,uniforms:{uNight:{value:0},uPower:{value:1},uTime:{value:0},uWind:{value:.5}},saveSettings:()=>T4($.settings),t:J,autoplay:sT.get(`auto`)===`1`,tickers:[],addTicker(e){$.tickers.push(e)},wait(e){return new Promise(t=>{let n=e;$.addTicker(e=>(n-=e)<=0?(t(),!1):!0)})}};window.__game=$;function lT(e,t){let n=document.getElementById(`load-fill`),r=document.getElementById(`load-text`);n&&(n.style.width=Math.round(t*100)+`%`),r&&e&&(r.textContent=e)}function uT(e){requestAnimationFrame(uT);let t=$.engine.tick(e),n=performance.now();if($.time+=t,$.uniforms.uTime.value=$.time,$.paused||$.player.update(t),$.tickers.length&&!$.paused){let e=$.tickers;$.tickers=[];for(let n of e)n(t)!==!1&&$.tickers.push(n)}for(let e of $.systems)e.update?.(t);$.cam.update(t),$.crowd.update(t,$.camera),$.day.update($.state.hour,$.player.pos,t),$.sky.mesh.position.copy($.camera.position);let r=performance.now();$.engine.render();let i=$.engine.stats;i.cpuMs=i.cpuMs?i.cpuMs*.9+(r-n)*.1:r-n,$.input.endFrame()}$.debug={setHour:e=>$.state.setHour(e),teleport:(e,t,n)=>$.player.teleport(e,t,n),mission:()=>{let e=$.missions,t=$.state.s;return{mission:t.mission,step:t.step,id:e.step?.id||null,busy:e.busy,target:e.target(),hour:t.hour,rupees:t.rupees,khusi:t.khusi,moments:t.moments.slice(),finished:t.finished}},toTarget:()=>{let e=$.missions.target();return e&&$.player.teleport(e.x+.6,e.z+.6,$.player.yaw),!!e},stats:()=>({...$.engine.stats,x:$.player.pos.x,y:$.player.pos.y,z:$.player.pos.z}),topView:(e=0,t=-10,n=170)=>{$.cam.setShot(new H(e+60,n,t+90),new H(e,0,t),0)},follow:()=>$.cam.follow(),shot:e=>{e.hour!==void 0&&$.state.setHour(e.hour),e.x!==void 0&&$.player.teleport(e.x,e.z,e.yaw??$.player.yaw),e.view===`top`?$.debug.topView(e.tx??$.player.pos.x,e.tz??$.player.pos.z,e.h??150):e.view===`shot`?$.cam.setShot(new H(...e.cam),new H(...e.look),0,e.fov):($.cam.follow(),e.camYaw===void 0?$.cam.yaw=$.player.yaw+Math.PI:$.cam.yaw=e.camYaw,e.pitch!==void 0&&($.cam.pitch=e.pitch),e.dist&&($.cam.wantDist=e.dist),$.cam.update(.016,!0))}},async function(){d3(cT.lang);let e=document.getElementById(`game`);if($.quality=m4[cT.quality],$.engine=new p4(e,$.quality),$.renderer=$.engine.renderer,$.scene=$.engine.scene,$.camera=$.engine.camera,$.events=new g4,$.input=new h4(e),$.state=new s3($.events),await m5($,lT),lT(`Waking up the city…`,.9),$.day=new v5($),$.day.setShadowQuality($.quality),$.crowd=new h7($.scene,180),$.player=new y7($),$.cam=new b7($),lT(`Hanging marigolds and lighting diyos…`,.94),await new Promise(e=>setTimeout(e,0)),$.festival=new n9($),$.systems.push($.festival),lT(`Filling the streets…`,.97),await new Promise(e=>setTimeout(e,0)),$.people=new i9($),$.animals=new x9($),$.traffic=new fS($),$.audio=new hS($),$.systems.push($.people,$.animals,$.traffic,$.audio),$.interior=new vS($),$.family=new bS($),$.hud=new gS($),$.missions=new eT($),$.systems.push({update:e=>$.interior.tick(e)},$.missions,{update:()=>$.hud.update()}),$.minimap=new nT($,$.hud.minimap),$.touch=new rT($),$.pause=new aT($),$.cam.sens=cT.sens??1,$.systems.push({update:()=>{$.touch.update(),$.hud.visible&&$.minimap.draw()}}),sT.get(`new`)===`1`?$.state.reset():$.state.load(),sT.get(`jump`)){let[e,t]=sT.get(`jump`).split(`.`).map(Number);Object.assign($.state.s,{mission:e,step:t||0,player:null});let n=6;$.missions.missions.forEach((r,i)=>r.steps.forEach((r,a)=>{(i<e||i===e&&a<(t||0))&&r.hourAfter&&(n=r.hourAfter)})),$.state.s.hour=n}$.player.teleport(t8.playerStart.x,t8.playerStart.z,Math.PI),sT.get(`hour`)&&$.state.setHour(Number(sT.get(`hour`))),$.hud.refresh(),$.day.update($.state.hour,$.player.pos,0),$.cam.update(.016,!0),$.crowd.update(.016,$.camera),$.renderer.compile($.scene,$.camera),$.interior.setActive(!0),$.renderer.compile($.scene,$.camera),$.interior.setActive(!1),lT(`Ready`,1),document.getElementById(`loading`).classList.add(`done`),$.ready=!0,requestAnimationFrame(uT),sT.get(`missions`)!==`0`&&(!$.autoplay&&!sT.get(`jump`)&&sT.get(`new`)!==`1`&&sT.get(`title`)!==`0`&&await oT($),$.missions.start())}().catch(e=>{console.error(e),lT(`Something went wrong: `+e.message,1)})})();