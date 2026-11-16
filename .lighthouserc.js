module.exports = {
  ci: {
    collect: {
      startServerCommand: 'npx serve out -l 3000',
      // Trailing slashes match Worker production URLs and avoid `serve` path quirks.
      url: [
        'http://localhost:3000/',
        'http://localhost:3000/services/',
        'http://localhost:3000/services/landscape-installation/',
        'http://localhost:3000/gallery/',
        'http://localhost:3000/gallery/timber-wall-replacement-cedar-falls/',
        'http://localhost:3000/contact/',
        'http://localhost:3000/about/',
        'http://localhost:3000/blog/',
        'http://localhost:3000/learn/',
        'http://localhost:3000/faqs/',
        'http://localhost:3000/waterloo/',
        'http://localhost:3000/paver-patio-installation/',
        'http://localhost:3000/retaining-wall-in-cedar-falls/',
        'http://localhost:3000/cedar-falls/landscape-installation/',
      ],
      numberOfRuns: 3,
    },
    assert: {
      assertions: {
        // 0.90 error floor — lab mobile swings a few points; aim for 0.95+ in median runs.
        'categories:performance': ['error', { minScore: 0.9 }],
        'categories:accessibility': ['error', { minScore: 0.95 }],
        'categories:best-practices': ['error', { minScore: 0.95 }],
        'categories:seo': ['error', { minScore: 0.95 }],
        'largest-contentful-paint': ['error', { maxNumericValue: 4000 }],
        'total-blocking-time': ['warn', { maxNumericValue: 200 }],
        'cumulative-layout-shift': ['warn', { maxNumericValue: 0.1 }],
        'total-byte-weight': ['warn', { maxNumericValue: 400 * 1024 }],
        'unused-javascript': ['warn', { maxNumericValue: 0 }],
        'uses-responsive-images': ['warn'],
        'uses-optimized-images': ['warn'],
        'offscreen-images': ['warn'],
        'render-blocking-resources': ['warn'],
      },
    },
    upload: {
      target: 'temporary-public-storage',
    },
  },
}
