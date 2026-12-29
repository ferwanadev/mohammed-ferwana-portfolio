import { El_Messiri } from 'next/font/google';

// One family for both languages. Every page shows both alphabets, because the
// header links to the other language, so both sets are preloaded together.
export const siteFont = El_Messiri({ subsets: ['arabic', 'latin'], display: 'swap', variable: '--font-site' });
