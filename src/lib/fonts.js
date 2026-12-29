import { El_Messiri } from 'next/font/google';

// One family for both languages. Each page preloads only the letters it needs
// first; the other set still loads on demand.
export const latinFont = El_Messiri({ subsets: ['latin'], display: 'swap', variable: '--font-site' });
export const arabicFont = El_Messiri({ subsets: ['arabic'], display: 'swap', variable: '--font-site' });
