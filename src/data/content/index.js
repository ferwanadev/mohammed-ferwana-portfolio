import { ar } from './ar.mjs';
import { en } from './en.mjs';

const content = { en, ar };

export function getContent(lang) {
  return content[lang];
}
