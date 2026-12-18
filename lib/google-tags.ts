/** Validate public Google tag IDs before inlining into HTML. */
export function isValidGaId(id: string | undefined): id is string {
  return typeof id === 'string' && /^G-[A-Z0-9]+$/i.test(id)
}

export function isValidAdsId(id: string | undefined): id is string {
  return typeof id === 'string' && /^AW-\d+$/i.test(id)
}

/**
 * Inline bootstrap matching Google's gtag snippet, plus Consent Mode.
 * Analytics defaults to granted (measurement); ad storage stays denied until accept.
 * gtag.js loads immediately so short visits are still counted.
 */
export function buildGoogleTagsBootstrap(gaId?: string, adsId?: string): string {
  const configs: string[] = []
  if (isValidGaId(gaId)) {
    configs.push(`gtag('config','${gaId}',{anonymize_ip:true});`)
  }
  if (isValidAdsId(adsId)) {
    configs.push(`gtag('config','${adsId}');`)
  }
  if (configs.length === 0) return ''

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
  var s=document.createElement('script');
  s.src='https://www.googletagmanager.com/gtag/js?id=${isValidAdsId(adsId) ? adsId : gaId}';
  s.async=true;
  document.head.appendChild(s);
})();`
}
