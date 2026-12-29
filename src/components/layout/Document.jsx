import { getContent } from '@/data/content';
import { arabicFont, latinFont } from '@/lib/fonts';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';

// Runs before the first paint. `live` turns the page into a moving stage and
// `intro` starts it behind a closed curtain, once per visit. Without this script
// the page is a normal page. If the main script never arrives, `live` is removed.
const stageScript = `(function(){var d=document.documentElement;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('live');try{if(/^\\/(ar\\/?)?$/.test(location.pathname)&&!location.hash&&!sessionStorage.getItem('curtain-seen')){d.classList.add('intro');sessionStorage.setItem('curtain-seen','1')}}catch(e){}setTimeout(function(){if(document.querySelector('.stage:not([data-ready])'))d.classList.remove('live','intro')},8000)})()`;

export default function Document({ lang, children }) {
  const { header } = getContent(lang);
  const font = lang === 'ar' ? arabicFont : latinFont;

  return (
    <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} className={font.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: stageScript }} />
        <a href="#main-content" className="skip-link">
          {header.skip}
        </a>
        <SiteHeader lang={lang} />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter lang={lang} />
      </body>
    </html>
  );
}
