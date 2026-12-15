const V='modo-v1',ASSET='modo-assets-v1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==ASSET).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
function range(res,h){const m=/bytes=(\d*)-(\d*)/.exec(h);return res.arrayBuffer().then(b=>{const n=b.byteLength;let s=m[1]?+m[1]:0,e=m[2]?+m[2]:n-1;if(e>=n)e=n-1;return new Response(b.slice(s,e+1),{status:206,headers:{'Content-Type':res.headers.get('Content-Type')||'audio/mpeg','Content-Range':'bytes '+s+'-'+e+'/'+n,'Content-Length':e-s+1,'Accept-Ranges':'bytes'}})})}
async function asset(req){const c=await caches.open(ASSET),url=req.url;let hit=await c.match(url);
 if(!hit){const full=await fetch(url);if(!full.ok)return full;c.put(url,full.clone());hit=full}
 const h=req.headers.get('range');return h?range(hit.clone(),h):hit}
async function fresh(req){const c=await caches.open(V);try{const r=await Promise.race([fetch(req),new Promise((_,j)=>setTimeout(j,5000))]);if(r&&r.ok)c.put(req,r.clone());return r}catch(e){const h=await c.match(req,{ignoreSearch:true});if(h)return h;throw e}}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 const p=u.pathname;
 if(/\/(img|a)\//.test(p)||/\/icons\//.test(p)){e.respondWith(asset(r).catch(()=>fetch(r)));return}
 if(r.mode==='navigate'||/\.(html|js|webmanifest)$/.test(p)||p.endsWith('/'))e.respondWith(fresh(r))});
