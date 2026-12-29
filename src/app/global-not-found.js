import Link from 'next/link';
import Document from '@/components/layout/Document';
import { getContent } from '@/data/content';
import './site.css';

const { notFound } = getContent('en');
const arabic = getContent('ar').notFound;

// Each language has its own root layout, so Next.js has no single layout for
// unknown addresses. This file gives them a complete page in both languages.
export const metadata = { title: `${notFound.title} | Mohammed Ferwana`, robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <Document lang="en">
      <section className="finale lost">
        <div className="beam" aria-hidden="true" />
        <h1>{notFound.title}</h1>
        <p>{notFound.text}</p>
        <Link className="button" href="/">
          {notFound.home}
        </Link>
        <p lang="ar" dir="rtl">
          {arabic.title} <Link href="/ar">{arabic.home}</Link>
        </p>
      </section>
    </Document>
  );
}
