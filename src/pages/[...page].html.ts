// Byte-exact recovery renderer: preserves the source fragment bytes, without reserializing HTML.
import routes from '../recovered/routes.json';
const htmlFragments = import.meta.glob('../recovered/**/*.html',{query:'?raw',import:'default',eager:true});
export const getStaticPaths=()=>routes.map((route)=>({params:{page:route.page},props:{route}}));
export const GET=({props})=>{const {route}=props;const body=route.fragments.map((name)=>{const fragment=htmlFragments[name];if(typeof fragment!=='string')throw new Error('Missing fragment '+name);return fragment;}).join('');return new Response(body,{headers:{'Content-Type':'text/html; charset=utf-8'}});};
