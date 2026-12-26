# Source provenance

- Site: https://a1pslandscape.com/
- Recovered baseline: V53, production Worker version 161.
- Previous Git main parent: `fe9a348b6ec0956a8a17813ccf787749c4d3a19a` (Next.js implementation, retained in normal Git history).
- Original V53 component source was not located. An older authentic Astro review source was available but differed from the V53 public page output, so it was not used as the current-site source.
- The current source was reconstructed into editable Astro route, metadata, main-content and shared fragments directly from public V53 page responses. No user data, contact database, backend secrets or private release logs were used.
- Validation: 110 canonical routes plus public thank-you and 404, byte-equivalent after excluding the two observed ephemeral Cloudflare edge-injected script types. Referenced current static assets were verified independently by byte hash. Previous public `/images` and `/service-icons` files remain in the source history and are retained in the current Git tree unless overlaid by a verified current artifact. Not all historical deployed asset paths were individually compared.
- This is a static front-end source recovery, not the complete production Worker or backend. Existing Cloudflare deployment was not changed, and deployment requires separate review and approval.
