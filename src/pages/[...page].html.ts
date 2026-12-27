// Recovered static route renderer. Default builds and dev previews are intentionally no-send and non-indexable.
import routes from '../recovered/routes.json';
const htmlFragments = import.meta.glob('../recovered/**/*.html',{query:'?raw',import:'default',eager:true});
const release = process.env.A1_RELEASE_BUILD === '1';
export const getStaticPaths = () => routes.map(route=>({params:{page:route.page},props:{route}}));
const previewConsentUI = String.raw`<script data-a1-preview-consent>
(function(){
  if(document.documentElement.dataset.a1Release!=='preview')return;
  var key='a1_cookie_consent';
  var blocked=function(){return navigator.globalPrivacyControl===true||['1','yes'].includes(String(navigator.doNotTrack||'').toLowerCase())||['1','yes'].includes(String(window.doNotTrack||'').toLowerCase());};
  function bind(){
    var banner=document.querySelector('[data-a1-consent]'), settings=document.querySelector('[data-a1-consent-settings]'); if(!banner)return;
    var state=null; try{state=localStorage.getItem(key)}catch(e){}
    banner.hidden=blocked()||state==='accepted'||state==='rejected';
    function choose(value){try{localStorage.setItem(key,blocked()?'rejected':value)}catch(e){}banner.hidden=true; if(settings)settings.focus({preventScroll:true});}
    var accept=banner.querySelector('[data-consent-accept]'),reject=banner.querySelector('[data-consent-reject]');
    if(accept)accept.addEventListener('click',function(){choose('accepted')});
    if(reject)reject.addEventListener('click',function(){choose('rejected')});
    if(settings)settings.addEventListener('click',function(){banner.hidden=false;if(reject)reject.focus({preventScroll:true})});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bind,{once:true});else bind();
})();
</script>`; 
function previewOnly(body:string) {
  return body
    .replace('data-a1-release="production"','data-a1-release="preview"')
    .replace('</head>',previewConsentUI+'</head>')
    .replace(/ data-a1-ga-id="[^"]+"/g,'')
    .replace(/<meta name="robots" content="[^"]*">/,'<meta name="robots" content="noindex,nofollow,noarchive">')
    .replace(/<form\b[^>]*data-a1-release-form[^>]*>/g,tag=>tag.replace(/action="[^"]*"/,'action="/__a1_preview_no_send"').replace(/method="[^"]*"/,'method="dialog"'));
}
export const GET = ({props}) => {
  const {route}=props;
  const body=route.fragments.map(name=>{const part=htmlFragments[name];if(typeof part!=='string')throw new Error('Missing fragment '+name);return part;}).join('');
  return new Response(release?body:previewOnly(body),{headers:{'Content-Type':'text/html; charset=utf-8',...(release?{}:{'X-Robots-Tag':'noindex, nofollow, noarchive'})}});
};
