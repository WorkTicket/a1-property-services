/** Deployment guard for future approved cutover. Inert by default. */
import original from './backend/worker/index.js';
export default { async fetch(request,env,ctx){
 const u=new URL(request.url);
 if(env.A1_RELEASE_MODE!=='production'||!['a1pslandscape.com','www.a1pslandscape.com'].includes(u.hostname))
  return new Response('Release not enabled on this host.',{status:403,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow','X-Content-Type-Options':'nosniff'}});
 return original.fetch(request,env,ctx);
}};
