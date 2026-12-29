import Document from '@/components/layout/Document';
import '../site.css';
import '../home.css';

export const viewport = { themeColor: '#3d0714' };

export default function EnglishLayout({ children }) {
  return <Document lang="en">{children}</Document>;
}
