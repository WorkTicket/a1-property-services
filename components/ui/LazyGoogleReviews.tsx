/**
 * Formerly a below-fold dynamic import with a guessed min-height placeholder.
 * Under Slow 4G (PSI), the chunk loaded mid-scroll while the placeholder was
 * ~1408px and the real section ~790px — a ~0.43 CLS attributed to <footer>.
 * Render the real reviews section from first paint so height stays stable.
 */
export { default } from '@/components/ui/GoogleReviews'
