import { Readex_Pro } from 'next/font/google';

// One family for both languages. Every page shows both alphabets, because the
// header links to the other language, so both sets are preloaded together.
export const siteFont = Readex_Pro({ subsets: ['arabic', 'latin'], weight: ['500', '700'], display: 'swap', variable: '--font-site' });
