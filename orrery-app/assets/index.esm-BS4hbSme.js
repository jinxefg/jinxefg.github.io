import{b as E,_ as S,C as v,c as k,E as ie,F as ae,g as T,d as Le,e as Be,i as se,f as oe,h as ce,v as ue,j as xe,k as je,l as W}from"./index-Bod_9Lc0.js";const qe=(e,t)=>t.some(n=>e instanceof n);let H,Y;function Ve(){return H||(H=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function ze(){return Y||(Y=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const le=new WeakMap,N=new WeakMap,de=new WeakMap,_=new WeakMap,V=new WeakMap;function Ge(e){const t=new Promise((n,r)=>{const i=()=>{e.removeEventListener("success",a),e.removeEventListener("error",s)},a=()=>{n(w(e.result)),i()},s=()=>{r(e.error),i()};e.addEventListener("success",a),e.addEventListener("error",s)});return t.then(n=>{n instanceof IDBCursor&&le.set(n,e)}).catch(()=>{}),V.set(t,e),t}function Ue(e){if(N.has(e))return;const t=new Promise((n,r)=>{const i=()=>{e.removeEventListener("complete",a),e.removeEventListener("error",s),e.removeEventListener("abort",s)},a=()=>{n(),i()},s=()=>{r(e.error||new DOMException("AbortError","AbortError")),i()};e.addEventListener("complete",a),e.addEventListener("error",s),e.addEventListener("abort",s)});N.set(e,t)}let L={get(e,t,n){if(e instanceof IDBTransaction){if(t==="done")return N.get(e);if(t==="objectStoreNames")return e.objectStoreNames||de.get(e);if(t==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return w(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in e}};function Ke(e){L=e(L)}function We(e){return e===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(t,...n){const r=e.call(M(this),t,...n);return de.set(r,t.sort?t.sort():[t]),w(r)}:ze().includes(e)?function(...t){return e.apply(M(this),t),w(le.get(this))}:function(...t){return w(e.apply(M(this),t))}}function He(e){return typeof e=="function"?We(e):(e instanceof IDBTransaction&&Ue(e),qe(e,Ve())?new Proxy(e,L):e)}function w(e){if(e instanceof IDBRequest)return Ge(e);if(_.has(e))return _.get(e);const t=He(e);return t!==e&&(_.set(e,t),V.set(t,e)),t}const M=e=>V.get(e);function Ye(e,t,{blocked:n,upgrade:r,blocking:i,terminated:a}={}){const s=indexedDB.open(e,t),c=w(s);return r&&s.addEventListener("upgradeneeded",o=>{r(w(s.result),o.oldVersion,o.newVersion,w(s.transaction),o)}),n&&s.addEventListener("blocked",o=>n(o.oldVersion,o.newVersion,o)),c.then(o=>{a&&o.addEventListener("close",()=>a()),i&&o.addEventListener("versionchange",u=>i(u.oldVersion,u.newVersion,u))}).catch(()=>{}),c}const Je=["get","getKey","getAll","getAllKeys","count"],Xe=["put","add","delete","clear"],F=new Map;function J(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t=="string"))return;if(F.get(t))return F.get(t);const n=t.replace(/FromIndex$/,""),r=t!==n,i=Xe.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||Je.includes(n)))return;const a=async function(s,...c){const o=this.transaction(s,i?"readwrite":"readonly");let u=o.store;return r&&(u=u.index(c.shift())),(await Promise.all([u[n](...c),i&&o.done]))[0]};return F.set(t,a),a}Ke(e=>({...e,get:(t,n,r)=>J(t,n)||e.get(t,n,r),has:(t,n)=>!!J(t,n)||e.has(t,n)}));const fe="@firebase/installations",z="0.6.25";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pe=1e4,he=`w:${z}`,me="FIS_v2",Qe="https://firebaseinstallations.googleapis.com/v1",Ze=60*60*1e3,et="installations",tt="Installations";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nt={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"not-registered":"Firebase Installation is not registered.","installation-not-found":"Firebase Installation not found.","request-failed":'{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',"app-offline":"Could not process request. Application offline.","delete-pending-registration":"Can't delete installation while there is a pending registration request."},y=new ie(et,tt,nt);function ge(e){return e instanceof ae&&e.code.includes("request-failed")}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function we({projectId:e}){return`${Qe}/projects/${e}/installations`}function Ie(e){return{token:e.token,requestStatus:2,expiresIn:it(e.expiresIn),creationTime:Date.now()}}async function ye(e,t){const r=(await t.json()).error;return y.create("request-failed",{requestName:e,serverCode:r.code,serverMessage:r.message,serverStatus:r.status})}function be({apiKey:e}){return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":e})}function rt(e,{refreshToken:t}){const n=be(e);return n.append("Authorization",at(t)),n}async function Te(e){const t=await e();return t.status>=500&&t.status<600?e():t}function it(e){return Number(e.replace("s","000"))}function at(e){return`${me} ${e}`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function st({appConfig:e,heartbeatServiceProvider:t},{fid:n}){const r=we(e),i=be(e),a=t.getImmediate({optional:!0});if(a){const u=await a.getHeartbeatsHeader();u&&i.append("x-firebase-client",u)}const s={fid:n,authVersion:me,appId:e.appId,sdkVersion:he},c={method:"POST",headers:i,body:JSON.stringify(s)},o=await Te(()=>fetch(r,c));if(o.ok){const u=await o.json();return{fid:u.fid||n,registrationStatus:2,refreshToken:u.refreshToken,authToken:Ie(u.authToken)}}else throw await ye("Create Installation",o)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ae(e){return new Promise(t=>{setTimeout(t,e)})}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ot(e){return btoa(String.fromCharCode(...e)).replace(/\+/g,"-").replace(/\//g,"_")}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ct=/^[cdef][\w-]{21}$/,B="";function ut(){try{const e=new Uint8Array(17);(self.crypto||self.msCrypto).getRandomValues(e),e[0]=112+e[0]%16;const n=lt(e);return ct.test(n)?n:B}catch{return B}}function lt(e){return ot(e).substr(0,22)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function P(e){return`${e.appName}!${e.appId}`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ee=new Map;function Se(e,t){const n=P(e);ve(n,t),dt(n,t)}function ve(e,t){const n=Ee.get(e);if(n)for(const r of n)r(t)}function dt(e,t){const n=ft();n&&n.postMessage({key:e,fid:t}),pt()}let I=null;function ft(){return!I&&"BroadcastChannel"in self&&(I=new BroadcastChannel("[Firebase] FID Change"),I.onmessage=e=>{ve(e.data.key,e.data.fid)}),I}function pt(){Ee.size===0&&I&&(I.close(),I=null)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ht="firebase-installations-database",mt=1,b="firebase-installations-store";let O=null;function G(){return O||(O=Ye(ht,mt,{upgrade:(e,t)=>{switch(t){case 0:e.createObjectStore(b)}}})),O}async function C(e,t){const n=P(e),i=(await G()).transaction(b,"readwrite"),a=i.objectStore(b),s=await a.get(n);return await a.put(t,n),await i.done,(!s||s.fid!==t.fid)&&Se(e,t.fid),t}async function Ce(e){const t=P(e),r=(await G()).transaction(b,"readwrite");await r.objectStore(b).delete(t),await r.done}async function R(e,t){const n=P(e),i=(await G()).transaction(b,"readwrite"),a=i.objectStore(b),s=await a.get(n),c=t(s);return c===void 0?await a.delete(n):await a.put(c,n),await i.done,c&&(!s||s.fid!==c.fid)&&Se(e,c.fid),c}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function U(e){let t;const n=await R(e.appConfig,r=>{const i=gt(r),a=wt(e,i);return t=a.registrationPromise,a.installationEntry});return n.fid===B?{installationEntry:await t}:{installationEntry:n,registrationPromise:t}}function gt(e){const t=e||{fid:ut(),registrationStatus:0};return De(t)}function wt(e,t){if(t.registrationStatus===0){if(!navigator.onLine){const i=Promise.reject(y.create("app-offline"));return{installationEntry:t,registrationPromise:i}}const n={fid:t.fid,registrationStatus:1,registrationTime:Date.now()},r=It(e,n);return{installationEntry:n,registrationPromise:r}}else return t.registrationStatus===1?{installationEntry:t,registrationPromise:yt(e)}:{installationEntry:t}}async function It(e,t){try{const n=await st(e,t);return C(e.appConfig,n)}catch(n){throw ge(n)&&n.customData.serverCode===409?await Ce(e.appConfig):await C(e.appConfig,{fid:t.fid,registrationStatus:0}),n}}async function yt(e){let t=await X(e.appConfig);for(;t.registrationStatus===1;)await Ae(100),t=await X(e.appConfig);if(t.registrationStatus===0){const{installationEntry:n,registrationPromise:r}=await U(e);return r||n}return t}function X(e){return R(e,t=>{if(!t)throw y.create("installation-not-found");return De(t)})}function De(e){return bt(e)?{fid:e.fid,registrationStatus:0}:e}function bt(e){return e.registrationStatus===1&&e.registrationTime+pe<Date.now()}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Tt({appConfig:e,heartbeatServiceProvider:t},n){const r=At(e,n),i=rt(e,n),a=t.getImmediate({optional:!0});if(a){const u=await a.getHeartbeatsHeader();u&&i.append("x-firebase-client",u)}const s={installation:{sdkVersion:he,appId:e.appId}},c={method:"POST",headers:i,body:JSON.stringify(s)},o=await Te(()=>fetch(r,c));if(o.ok){const u=await o.json();return Ie(u)}else throw await ye("Generate Auth Token",o)}function At(e,{fid:t}){return`${we(e)}/${t}/authTokens:generate`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function K(e,t=!1){let n;const r=await R(e.appConfig,a=>{if(!ke(a))throw y.create("not-registered");const s=a.authToken;if(!t&&vt(s))return a;if(s.requestStatus===1)return n=Et(e,t),a;{if(!navigator.onLine)throw y.create("app-offline");const c=Dt(a);return n=St(e,c),c}});return n?await n:r.authToken}async function Et(e,t){let n=await Q(e.appConfig);for(;n.authToken.requestStatus===1;)await Ae(100),n=await Q(e.appConfig);const r=n.authToken;return r.requestStatus===0?K(e,t):r}function Q(e){return R(e,t=>{if(!ke(t))throw y.create("not-registered");const n=t.authToken;return kt(n)?{...t,authToken:{requestStatus:0}}:t})}async function St(e,t){try{const n=await Tt(e,t),r={...t,authToken:n};return await C(e.appConfig,r),n}catch(n){if(ge(n)&&(n.customData.serverCode===401||n.customData.serverCode===404))await Ce(e.appConfig);else{const r={...t,authToken:{requestStatus:0}};await C(e.appConfig,r)}throw n}}function ke(e){return e!==void 0&&e.registrationStatus===2}function vt(e){return e.requestStatus===2&&!Ct(e)}function Ct(e){const t=Date.now();return t<e.creationTime||e.creationTime+e.expiresIn<t+Ze}function Dt(e){const t={requestStatus:1,requestTime:Date.now()};return{...e,authToken:t}}function kt(e){return e.requestStatus===1&&e.requestTime+pe<Date.now()}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Pt(e){const t=e,{installationEntry:n,registrationPromise:r}=await U(t);return r?r.catch(console.error):K(t).catch(console.error),n.fid}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Rt(e,t=!1){const n=e;return await _t(n),(await K(n,t)).token}async function _t(e){const{registrationPromise:t}=await U(e);t&&await t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mt(e){if(!e||!e.options)throw $("App Configuration");if(!e.name)throw $("App Name");const t=["projectId","apiKey","appId"];for(const n of t)if(!e.options[n])throw $(n);return{appName:e.name,projectId:e.options.projectId,apiKey:e.options.apiKey,appId:e.options.appId}}function $(e){return y.create("missing-app-config-values",{valueName:e})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pe="installations",Ft="installations-internal",Ot=e=>{const t=e.getProvider("app").getImmediate(),n=Mt(t),r=k(t,"heartbeat");return{app:t,appConfig:n,heartbeatServiceProvider:r,_delete:()=>Promise.resolve()}},$t=e=>{const t=e.getProvider("app").getImmediate(),n=k(t,Pe).getImmediate();return{getId:()=>Pt(n),getToken:i=>Rt(n,i)}};function Nt(){S(new v(Pe,Ot,"PUBLIC")),S(new v(Ft,$t,"PRIVATE"))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Nt();E(fe,z);E(fe,z,"esm2020");/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const D="analytics",Lt="firebase_id",Bt="origin",xt=60*1e3,jt="https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig",Re="https://www.googletagmanager.com/gtag/js";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const l=new xe("@firebase/analytics");/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _e(e){return Promise.all(e.map(t=>t.catch(n=>n)))}function qt(e,t){const n=document.createElement("script");je(n,`${Re}?l=${e}&id=${t}`),n.async=!0,document.head.appendChild(n)}function Vt(e){let t=[];return Array.isArray(window[e])?t=window[e]:window[e]=t,t}async function zt(e,t,n,r,i,a){const s=r[i];try{if(s)await t[s];else{const o=(await _e(n)).find(u=>u.measurementId===i);o&&await t[o.appId]}}catch(c){l.error(c)}e("config",i,a)}async function Gt(e,t,n,r,i){try{let a=[];if(i&&i.send_to){let s=i.send_to;Array.isArray(s)||(s=[s]);const c=await _e(n);for(const o of s){const u=c.find(m=>m.measurementId===o),f=u&&t[u.appId];if(f)a.push(f);else{a=[];break}}}a.length===0&&(a=Object.values(t)),await Promise.all(a),e("event",r,i||{})}catch(a){l.error(a)}}function Ut(e,t,n,r){async function i(a,...s){try{if(a==="event"){const[c,o]=s;await Gt(e,t,n,c,o)}else if(a==="config"){const[c,o]=s;await zt(e,t,n,r,c,o)}else if(a==="consent"){const[c,o]=s;e("consent",c,o)}else if(a==="get"){const[c,o,u]=s;e("get",c,o,u)}else if(a==="set"){const[c]=s;e("set",c)}else e(a,...s)}catch(c){l.error(c)}}return i}function Kt(e,t,n,r,i){let a=function(...s){window[r].push(arguments)};return window[i]&&typeof window[i]=="function"&&(a=window[i]),window[i]=Ut(a,e,t,n),{gtagCore:a,wrappedGtag:window[i]}}function Wt(e){const t=window.document.getElementsByTagName("script");for(const n of Object.values(t))if(n.src&&n.src.includes(Re)&&n.src.includes(e))return n;return null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ht={"already-exists":"A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.","already-initialized":"initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the already-initialized instance.","already-initialized-settings":"Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.","interop-component-reg-failed":"Firebase Analytics Interop Component failed to instantiate: {$reason}","invalid-analytics-context":"Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","indexeddb-unavailable":"IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","fetch-throttle":"The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.","config-fetch-failed":"Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}","no-api-key":'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',"no-app-id":'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',"no-client-id":'The "client_id" field is empty.'},d=new ie("analytics","Analytics",Ht);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yt=30,Jt=1e3;class Xt{constructor(t={},n=Jt){this.throttleMetadata=t,this.intervalMillis=n}getThrottleMetadata(t){return this.throttleMetadata[t]}setThrottleMetadata(t,n){this.throttleMetadata[t]=n}deleteThrottleMetadata(t){delete this.throttleMetadata[t]}}const Me=new Xt;function Qt(e){return new Headers({Accept:"application/json","x-goog-api-key":e})}async function Zt(e){var s;const{appId:t,apiKey:n}=e,r={method:"GET",headers:Qt(n)},i=jt.replace("{app-id}",t),a=await fetch(i,r);if(a.status!==200&&a.status!==304){let c="";try{const o=await a.json();(s=o.error)!=null&&s.message&&(c=o.error.message)}catch{}throw d.create("config-fetch-failed",{httpStatus:a.status,responseMessage:c})}return a.json()}async function en(e,t=Me,n){const{appId:r,apiKey:i,measurementId:a}=e.options;if(!r)throw d.create("no-app-id");if(!i){if(a)return{measurementId:a,appId:r};throw d.create("no-api-key")}const s=t.getThrottleMetadata(r)||{backoffCount:0,throttleEndTimeMillis:Date.now()},c=new rn;return setTimeout(async()=>{c.abort()},xt),Fe({appId:r,apiKey:i,measurementId:a},s,c,t)}async function Fe(e,{throttleEndTimeMillis:t,backoffCount:n},r,i=Me){var c;const{appId:a,measurementId:s}=e;try{await tn(r,t)}catch(o){if(s)return l.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${s} provided in the "measurementId" field in the local Firebase config. [${o==null?void 0:o.message}]`),{appId:a,measurementId:s};throw o}try{const o=await Zt(e);return i.deleteThrottleMetadata(a),o}catch(o){const u=o;if(!nn(u)){if(i.deleteThrottleMetadata(a),s)return l.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${s} provided in the "measurementId" field in the local Firebase config. [${u==null?void 0:u.message}]`),{appId:a,measurementId:s};throw o}const f=Number((c=u==null?void 0:u.customData)==null?void 0:c.httpStatus)===503?W(n,i.intervalMillis,Yt):W(n,i.intervalMillis),m={throttleEndTimeMillis:Date.now()+f,backoffCount:n+1};return i.setThrottleMetadata(a,m),l.debug(`Calling attemptFetch again in ${f} millis`),Fe(e,m,r,i)}}function tn(e,t){return new Promise((n,r)=>{const i=Math.max(t-Date.now(),0),a=setTimeout(n,i);e.addEventListener(()=>{clearTimeout(a),r(d.create("fetch-throttle",{throttleEndTimeMillis:t}))})})}function nn(e){if(!(e instanceof ae)||!e.customData)return!1;const t=Number(e.customData.httpStatus);return t===429||t===500||t===503||t===504}class rn{constructor(){this.listeners=[]}addEventListener(t){this.listeners.push(t)}abort(){this.listeners.forEach(t=>t())}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let x;async function an(e,t,n,r,i){if(i&&i.global){e("event",n,r);return}else{const a=await t,s={...r,send_to:a};e("event",n,s)}}async function sn(e,t,n,r){if(r&&r.global)return e("set",{screen_name:n}),Promise.resolve();{const i=await t;e("config",i,{update:!0,screen_name:n})}}async function on(e,t,n,r){if(r&&r.global)return e("set",{user_id:n}),Promise.resolve();{const i=await t;e("config",i,{update:!0,user_id:n})}}async function cn(e,t,n,r){if(r&&r.global){const i={};for(const a of Object.keys(n))i[`user_properties.${a}`]=n[a];return e("set",i),Promise.resolve()}else{const i=await t;e("config",i,{update:!0,user_properties:n})}}async function un(e,t){const n=await t;return new Promise((r,i)=>{e("get",n,"client_id",a=>{a||i(d.create("no-client-id")),r(a)})})}async function ln(e,t){const n=await e;window[`ga-disable-${n}`]=!t}let j;function Oe(e){j=e}function $e(e){x=e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function dn(){if(ce())try{await ue()}catch(e){return l.warn(d.create("indexeddb-unavailable",{errorInfo:e==null?void 0:e.toString()}).message),!1}else return l.warn(d.create("indexeddb-unavailable",{errorInfo:"IndexedDB is not available in this environment."}).message),!1;return!0}async function fn(e,t,n,r,i,a,s){const c=en(e);c.then(g=>{n[g.measurementId]=g.appId,e.options.measurementId&&g.measurementId!==e.options.measurementId&&l.warn(`The measurement ID in the local Firebase config (${e.options.measurementId}) does not match the measurement ID fetched from the server (${g.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)}).catch(g=>l.error(g)),t.push(c);const o=dn().then(g=>{if(g)return r.getId()}),[u,f]=await Promise.all([c,o]);Wt(a)||qt(a,u.measurementId),j&&(i("consent","default",j),Oe(void 0)),i("js",new Date);const m=(s==null?void 0:s.config)??{};return m[Bt]="firebase",m.update=!0,f!=null&&(m[Lt]=f),i("config",u.measurementId,m),x&&(i("set",x),$e(void 0)),u.measurementId}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pn{constructor(t){this.app=t}_delete(){return delete p[this.app.options.appId],Promise.resolve()}}let p={},Z=[];const ee={};let A="dataLayer",Ne="gtag",te,h,q=!1;function Tn(e){if(q)throw d.create("already-initialized");e.dataLayerName&&(A=e.dataLayerName),e.gtagName&&(Ne=e.gtagName)}function hn(){const e=[];if(se()&&e.push("This is a browser extension environment."),oe()||e.push("Cookies are not available."),e.length>0){const t=e.map((r,i)=>`(${i+1}) ${r}`).join(" "),n=d.create("invalid-analytics-context",{errorInfo:t});l.warn(n.message)}}function mn(e,t,n){hn();const r=e.options.appId;if(!r)throw d.create("no-app-id");if(!e.options.apiKey)if(e.options.measurementId)l.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${e.options.measurementId} provided in the "measurementId" field in the local Firebase config.`);else throw d.create("no-api-key");if(p[r]!=null)throw d.create("already-exists",{id:r});if(!q){Vt(A);const{wrappedGtag:a,gtagCore:s}=Kt(p,Z,ee,A,Ne);h=a,te=s,q=!0}return p[r]=fn(e,Z,ee,t,te,A,n),new pn(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function An(e=Le()){e=T(e);const t=k(e,D);return t.isInitialized()?t.getImmediate():gn(e)}function gn(e,t={}){const n=k(e,D);if(n.isInitialized()){const i=n.getImmediate();if(Be(t,n.getOptions()))return i;throw d.create("already-initialized")}return n.initialize({options:t})}async function En(){if(se()||!oe()||!ce())return!1;try{return await ue()}catch{return!1}}function Sn(e,t,n){e=T(e),sn(h,p[e.app.options.appId],t,n).catch(r=>l.error(r))}async function vn(e){return e=T(e),un(h,p[e.app.options.appId])}function Cn(e,t,n){e=T(e),on(h,p[e.app.options.appId],t,n).catch(r=>l.error(r))}function wn(e,t,n){e=T(e),cn(h,p[e.app.options.appId],t,n).catch(r=>l.error(r))}function Dn(e,t){e=T(e),ln(p[e.app.options.appId],t).catch(n=>l.error(n))}function kn(e){h?h("set",e):$e(e)}function In(e,t,n,r){e=T(e),an(h,p[e.app.options.appId],t,n,r).catch(i=>l.error(i))}function Pn(e){h?h("consent","update",e):Oe(e)}const ne="@firebase/analytics",re="0.10.27";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yn(){S(new v(D,(t,{options:n})=>{const r=t.getProvider("app").getImmediate(),i=t.getProvider("installations-internal").getImmediate();return mn(r,i,n)},"PUBLIC")),S(new v("analytics-internal",e,"PRIVATE")),E(ne,re),E(ne,re,"esm2020");function e(t){try{const n=t.getProvider(D).getImmediate();return{logEvent:(r,i,a)=>In(n,r,i,a),setUserProperties:(r,i)=>wn(n,r,i)}}catch(n){throw d.create("interop-component-reg-failed",{reason:n})}}}yn();export{An as getAnalytics,vn as getGoogleAnalyticsClientId,gn as initializeAnalytics,En as isSupported,In as logEvent,Dn as setAnalyticsCollectionEnabled,Pn as setConsent,Sn as setCurrentScreen,kn as setDefaultEventParameters,Cn as setUserId,wn as setUserProperties,Tn as settings};
