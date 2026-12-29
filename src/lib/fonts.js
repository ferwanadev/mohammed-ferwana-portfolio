import { IBM_Plex_Sans_Arabic } from 'next/font/google';

// One family for both languages. Every page shows both alphabets, because the
// header links to the other language, so both sets are preloaded together.
export const siteFont = IBM_Plex_Sans_Arabic({ subsets: ['arabic', 'latin'], weight: ['500', '700'], display: 'swap', variable: '--font-site' });
