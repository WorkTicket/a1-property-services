import {defineConfig} from 'astro/config';
const release = process.env.A1_RELEASE_BUILD === '1';
export default defineConfig({site:'https://a1pslandscape.com',output:'static',publicDir:'./.a1-release-public',trailingSlash:'never',outDir:release?'./dist-release':'./dist',build:{format:'directory'}});
