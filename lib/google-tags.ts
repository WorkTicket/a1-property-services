/** Validate public Google tag IDs before inlining into HTML. */
export function isValidGaId(id: string | undefined): id is string {
  return typeof id === 'string' && /^G-[A-Z0-9]+$/i.test(id)
}

export function isValidAdsId(id: string | undefined): id is string {
  return typeof id === 'string' && /^AW-\d+$/i.test(id)
}

/**
 * Inline bootstrap matching Google's gtag snippet, plus Consent Mode.
 *
 * - analytics_storage granted by default (GA4 measurement + anonymize_ip)
 * - ad_storage / ad_user_data / ad_personalization denied until cookie accept
 * - gtag.js loads on window `load` (not first paint, not gesture, not a fixed delay)
 * - Library URL uses the GA4 ID when present so the Ads-heavy AW- entrypoint
 *   is not the primary fetch
 * - `gtag('config', AW-…)` runs only after ads consent (returning acceptors or
 *   post-banner accept). Calling AW config while ads are denied still downloads
 *   a second ~160KB Ads gtag bundle and tanks mobile TBT / Lighthouse.
 *
 * dataLayer queues consent + GA config before the network script arrives, so
 * short visits after load still count once gtag.js processes the queue.
 */
export function buildGoogleTagsBootstrap(gaId?: string, adsId?: string): string {
  const configs: string[] = []
  if (isValidGaId(gaId)) {
    configs.push(`gtag('config','${gaId}',{anonymize_ip:true});`)
  }
  if (isValidAdsId(adsId)) {
    // String stays in HTML for Ads/tag scanners; execute only when ads consented.
    configs.push(`if(adsGranted){gtag('config','${adsId}');}`)
  }
  if (configs.length === 0) return ''

  // Prefer GA measurement ID as the loader so first network fetch is analytics, not Ads.
  const loaderId = isValidGaId(gaId) ? gaId : adsId

  return `(function(){
  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments);}
  window.gtag=gtag;
  var adsGranted=false;
  try{adsGranted=localStorage.getItem('a1_cookie_consent')==='accepted';}catch(e){}
  var ads=adsGranted?'granted':'denied';
  gtag('consent','default',{
    ad_storage:ads,
    ad_user_data:ads,
    ad_personalization:ads,
    analytics_storage:'granted',
    wait_for_update:0
  });
  gtag('js',new Date());
  ${configs.join('')}
  function loadGtag(){
    if(document.getElementById('gtag-js'))return;
    var s=document.createElement('script');
    s.id='gtag-js';
    s.async=true;
    s.src='https://www.googletagmanager.com/gtag/js?id=${loaderId}';
    document.head.appendChild(s);
  }
  if(document.readyState==='complete')loadGtag();
  else window.addEventListener('load',loadGtag,{once:true});
})();`
}
