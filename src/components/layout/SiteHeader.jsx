'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getContent } from '@/data/content';
import { englishPath, otherLang, pathFor } from '@/lib/site.mjs';

export default function SiteHeader({ lang }) {
  const { header } = getContent(lang);
  const pathname = usePathname() ?? '';
  const slug = pathname.match(/\/projects\/([^/]+)/)?.[1];
  const other = otherLang(lang);
  const otherHref = other === 'ar' ? pathFor('ar', slug) : (slug && englishPath(slug)) || '/';

  return (
    <header className="site-header">
      <Link href={pathFor(lang)} className="site-name">
        {header.home}
      </Link>
      <Link href={otherHref} lang={other} hrefLang={other}>
        {header.otherLanguage}
      </Link>
    </header>
  );
}
