/**
 * Single source of truth for robots.txt policy.
 * Consumed by app/robots.ts (build) and worker/index.js (production edge).
 */
export const ROBOTS_DISALLOW = ['/api/', '/thank-you', '/?s=']

/**
 * Explicit allow-list for AI search + training crawlers.
 * Cloudflare managed robots.txt must stay Off so this policy is authoritative.
 */
export const AI_CRAWLERS = [
  'GPTBot',
  'ChatGPT-User',
  'OAI-SearchBot',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'anthropic-ai',
  'Google-Extended',
  'PerplexityBot',
  'Perplexity-User',
  'Applebot',
  'Applebot-Extended',
  'Amazonbot',
  'CCBot',
  'Bytespider',
  'meta-externalagent',
  'FacebookBot',
  'Cohere-ai',
  'Diffbot',
  'AI2Bot',
  'Bingbot',
  'Google-CloudVertexBot',
  'DuckAssistBot',
]

export function robotsSitemapUrl(origin) {
  return `${origin.replace(/\/$/, '')}/sitemap.xml`
}

/** Format a robots.txt body matching production Worker output. */
export function formatRobotsTxt(origin) {
  const disallowBlock = ROBOTS_DISALLOW.map((path) => `Disallow: ${path}`).join('\n')
  const aiAgents = AI_CRAWLERS.map((ua) => `User-agent: ${ua}`).join('\n')

  return `# Keep AI search and training crawlers on the same allow policy.
# Cloudflare managed robots.txt (if still prepended) is also disabled via
# npm run cf:sync-ai-crawlers when a token with Bot Management Write is available.

User-agent: *
Allow: /
${disallowBlock}

${aiAgents}
Allow: /
${disallowBlock}

Sitemap: ${robotsSitemapUrl(origin)}
`
}
