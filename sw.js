self.addEventListener('fetch',e=>{if(e.request.method!='GET'||!(e.request.url.startsWith(self.location.origin)||e.request.url.startsWith('https://cdn.jsdelivr.net/')))return;
e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('painel').then(k=>k.put(e.request,c));return r}).catch(()=>caches.match(e.request)))})
