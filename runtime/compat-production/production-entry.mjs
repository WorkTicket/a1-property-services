/** Approved production overlay. Exact canonical GET/HEAD paths use the V54k static artifact.
 * Every other request is delegated intact to the untouched V53 Worker. */
import candidate from './candidate-entry.mjs'
import {mapped} from './paths.mjs'
const exact = new Set(mapped)
export default {async fetch(request,env,ctx){
  const url = new URL(request.url)
  if(url.origin==='https://a1pslandscape.com' &&
     (request.method==='GET'||request.method==='HEAD') &&
     exact.has(url.pathname)) {
    return candidate.fetch(request,{...env,A1_RELEASE_MODE:'production'},ctx)
  }
  return env.V53.fetch(request)
}}
