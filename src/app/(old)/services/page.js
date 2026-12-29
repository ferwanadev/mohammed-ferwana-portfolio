import Image from 'next/image';
import { Alexandria, IBM_Plex_Sans_Arabic } from 'next/font/google';
import { EnvelopeSimple, WhatsappLogo, XLogo } from '@phosphor-icons/react/dist/ssr';
import ThemeToggle from '@/components/shared/ThemeToggle';
import { siteMetadata } from '@/data/siteMetadata';

const headingFont = Alexandria({ subsets: ['arabic', 'latin'], weight: ['600', '800'], display: 'swap' });
const bodyFont = IBM_Plex_Sans_Arabic({ subsets: ['arabic', 'latin'], weight: ['400', '600'], display: 'swap' });

const pageTitle = 'خدمات البرمجة | محمد فروانة Mohammed Ferwana';
const pageDescription =
  'محمد فروانة مهندس برمجيات. مواقع شركات وصفحات هبوط وتطبيقات ويب وأنظمة إدارة ومتاجر سلة ومواقع ووردبريس.';

export const metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  keywords: ['محمد فروانة', 'Mohammed Ferwana', siteMetadata.handle, 'مبرمج مواقع', 'تطبيق ويب', 'متجر سلة'],
  alternates: { canonical: '/services' },
  openGraph: {
    type: 'website',
    locale: 'ar_AR',
    url: '/services',
    title: pageTitle,
    description: pageDescription,
    siteName: siteMetadata.name,
  },
  twitter: { card: 'summary_large_image', title: pageTitle, description: pageDescription },
};

const whatsappHref = `https://wa.me/972567551441?text=${encodeURIComponent('السلام عليكم محمد. شفت صفحة خدماتك وعندي مشروع.')}`;
const emailHref = `mailto:${siteMetadata.email}?subject=${encodeURIComponent('مشروع جديد')}`;
const xHref = 'https://x.com/ferwanadev';

const services = [
  ['موقع شركة أو صفحة هبوط', 'صفحة تعرف بنشاطك وفيها وسيلة تواصل واضحة للزائر.'],
  ['تطبيق ويب أو نظام إدارة', 'حسابات وصلاحيات وتقارير بدل ملفات الإكسل المتفرقة.'],
  ['متجر سلة أو ووردبريس', 'تجهيز المتجر أو الموقع وتعديله حسب طريقة شغلك.'],
  [
    'فحص استلام مشروع من مبرمج سابق',
    'أحضر معك التسليم وأتأكد أن الكود والدومين والاستضافة صارت باسمك. بعدها يصلك تقرير مكتوب بالناقص والمخاطر.',
  ],
];

const work = [
  {
    name: 'صون',
    image: '/images/projects/sawn.webp',
    alt: 'لوحة متابعة المطالبات في منصة صون ببيانات تجريبية',
    text: 'منصة لمطالبات تأمين السيارات تعمل عليها عدة شركات وبيانات كل شركة مفصولة.',
    role: 'دوري شريك مؤسس ومطور الخلفية البرمجية. الصورة ببيانات تجريبية.',
  },
  {
    name: 'تيم لاين',
    image: '/images/projects/teamline.webp',
    alt: 'لوحة المهام في نظام تيم لاين',
    text: 'نظام عربي لإدارة مشاريع الفرق ومتابعة المهام على لوحة واحدة.',
    role: 'دوري قائد الفريق ومطور الخلفية البرمجية.',
  },
  {
    name: 'متجر قهوة مختصة. نموذج تجريبي',
    image: '/images/projects/demo-salla-store.webp',
    alt: 'قسم المنتجات في متجر قهوة تجريبي على سلة',
    text: 'متجر جهزته على سلة حتى ترى شكل متجرك بعد التجهيز.',
    role: 'هذا نموذج وليس متجر عميل. المنتجات والأسعار للعرض فقط.',
    width: 1308,
    height: 512,
    wide: true,
  },
];

const steps = [
  'ترسل لي فكرتك ومن سيستعملها.',
  'أكتب لك ما سيدخل في النسخة الأولى وسعرها ومدتها.',
  'تدفع ثلث المبلغ قبل البدء.',
  'تستلم الشغل وتدفع الباقي.',
];

const terms = [
  ['السعر', 'موقع الصفحة الواحدة يبدأ من 150 دولار'],
  ['المدة', 'الصفحة الواحدة خلال 5 أيام من وصول المحتوى'],
  ['الدفع', 'حوالة بنكية أو USDT'],
];

const primaryButton =
  'inline-flex items-center justify-center gap-2.5 min-h-13 px-6 rounded-full bg-btn text-btn-fg font-semibold hover:opacity-90 transition-opacity';
const secondaryButton =
  'inline-flex items-center justify-center gap-2.5 min-h-13 px-6 rounded-full border border-line bg-surface text-ink font-semibold hover:border-violet transition-colors';

function ContactButtons() {
  return (
    <div className="flex flex-col sm:flex-row flex-wrap gap-3">
      <a className={primaryButton} href={whatsappHref} target="_blank" rel="noopener noreferrer">
        <WhatsappLogo size={22} aria-hidden="true" />
        راسلني على واتساب
      </a>
      <a className={secondaryButton} href={emailHref}>
        <EnvelopeSimple size={22} aria-hidden="true" />
        بالبريد
      </a>
      <a className={secondaryButton} href={xHref} target="_blank" rel="noopener noreferrer">
        <XLogo size={20} aria-hidden="true" />
        على إكس
      </a>
    </div>
  );
}

const heading = `${headingFont.className} font-extrabold leading-[1.45]`;
const sectionTitle = `${heading} text-[26px] sm:text-[34px]`;

export default function ServicesPage() {
  return (
    <div lang="ar" dir="rtl" className={`${bodyFont.className} text-right`}>
      <header className="max-w-6xl mx-auto px-5 sm:px-8 pt-6 flex items-center justify-between gap-4">
        <div>
          <p className={`${headingFont.className} font-semibold text-lg`}>محمد فروانة</p>
          <p className="text-sm text-ink-muted">مهندس برمجيات</p>
        </div>
        <ThemeToggle />
      </header>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-16">
        <h1 className={`${heading} text-[34px] sm:text-[52px] max-w-3xl`}>
          أبني موقعك أو تطبيقك من الفكرة حتى الإطلاق
        </h1>
        <p className="mt-5 text-lg sm:text-xl text-ink-muted leading-loose max-w-2xl">
          أنا محمد فروانة مهندس برمجيات. أبني مواقع الشركات وتطبيقات الويب وأنظمة الإدارة ومتاجر سلة ومواقع ووردبريس.
        </p>
        <div className="mt-9">
          <ContactButtons />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
        <h2 className={sectionTitle}>ماذا أبني لك</h2>
        <ul className="mt-8 grid md:grid-cols-2 gap-x-12">
          {services.map(([name, text]) => (
            <li key={name} className="border-t border-line py-7">
              <h3 className={`${headingFont.className} font-semibold text-xl leading-relaxed`}>{name}</h3>
              <p className="mt-2 text-ink-muted leading-loose">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
        <h2 className={sectionTitle}>أعمال اشتغلت عليها</h2>
        <div className="mt-8 grid md:grid-cols-2 gap-10">
          {work.map((item) => (
            <figure key={item.name} className={item.wide ? 'md:col-span-2' : undefined}>
              <div className="rounded-2xl overflow-hidden border border-line bg-surface">
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={item.width ?? 1600}
                  height={item.height ?? 900}
                  sizes={item.wide ? '(min-width: 1152px) 1088px, 100vw' : '(min-width: 768px) 560px, 100vw'}
                  className="w-full h-auto"
                />
              </div>
              <figcaption className="mt-5">
                <h3 className={`${headingFont.className} font-semibold text-xl`}>{item.name}</h3>
                <p className="mt-2 leading-loose">{item.text}</p>
                <p className="mt-1 text-ink-muted leading-loose">{item.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14 grid lg:grid-cols-2 gap-12">
        <div>
          <h2 className={sectionTitle}>كيف نشتغل</h2>
          <ol className="mt-8">
            {steps.map((step, index) => (
              <li key={step} className="flex items-start gap-4 border-t border-line py-5">
                <span
                  aria-hidden="true"
                  className={`${headingFont.className} shrink-0 w-10 h-10 rounded-full border border-line bg-surface text-violet font-semibold flex items-center justify-center`}
                >
                  {index + 1}
                </span>
                <span className="leading-loose pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <dl className="self-start rounded-2xl border border-line bg-surface p-7 sm:p-9">
          {terms.map(([term, value]) => (
            <div key={term} className="py-5 border-b border-line first:pt-0 last:border-b-0 last:pb-0">
              <dt className="text-sm text-ink-muted">{term}</dt>
              <dd className={`${headingFont.className} mt-1 font-semibold text-lg leading-loose`}>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-20">
        <h2 className={sectionTitle}>أرسل لي فكرتك</h2>
        <p className="mt-3 mb-8 text-ink-muted leading-loose max-w-xl">
          اكتب لي شو بدك تبني ومن سيستعمله. برد عليك بالخطوة التالية.
        </p>
        <ContactButtons />
      </section>

      <footer className="border-t border-line">
        <p className="max-w-6xl mx-auto px-5 sm:px-8 py-8 text-sm text-ink-muted">
          محمد فروانة <span dir="ltr">Mohammed Ferwana</span>
        </p>
      </footer>
    </div>
  );
}
