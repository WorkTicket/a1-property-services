// Recovered static route renderer. Default builds and dev previews are intentionally no-send and non-indexable.
import routes from '../recovered/routes.json';
const htmlFragments = import.meta.glob('../recovered/**/*.html',{query:'?raw',import:'default',eager:true});
const release = process.env.A1_RELEASE_BUILD === '1';
export const getStaticPaths = () => routes.map(route=>({params:{page:route.page},props:{route}}));
function previewOnly(body:string) {
  return body
    .replace('data-a1-release="production"','data-a1-release="preview"')
    .replace(/ data-a1-ga-id="[^"]+"/g,'')
    .replace(/<meta name="robots" content="[^"]*">/,'<meta name="robots" content="noindex,nofollow,noarchive">')
    .replace(/<form\b[^>]*data-a1-release-form[^>]*>/g,tag=>tag.replace(/action="[^"]*"/,'action="/__a1_preview_no_send"').replace(/method="[^"]*"/,'method="dialog"'));
}
export const GET = ({props}) => {
  const {route}=props;
  const body=route.fragments.map(name=>{const part=htmlFragments[name];if(typeof part!=='string')throw new Error('Missing fragment '+name);return part;}).join('');
  return new Response(release?body:previewOnly(body),{headers:{'Content-Type':'text/html; charset=utf-8',...(release?{}:{'X-Robots-Tag':'noindex, nofollow, noarchive'})}});
};
