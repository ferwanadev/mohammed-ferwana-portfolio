import Document from '@/components/layout/Document';
import { getContent } from '@/data/content';
import { siteMetadata } from '@/data/siteMetadata';
import '../site.css';

const { meta } = getContent('en');

export const metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: { default: meta.title, template: '%s | Mohammed Ferwana' },
  description: meta.description,
};

export const viewport = { themeColor: '#3d0714' };

export default function EnglishLayout({ children }) {
  return <Document lang="en">{children}</Document>;
}
