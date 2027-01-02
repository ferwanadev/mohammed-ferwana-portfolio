import { getContent } from '@/data/content';
import { siteMetadata } from '@/data/siteMetadata';
import { whatsappUrl } from '@/lib/site.mjs';

/**
 * A link that opens WhatsApp with a ready message. With `want`, the message asks
 * for that thing. With a project name, it mentions the project.
 */
export default function WhatsAppButton({ lang, project, want, label, className = 'button' }) {
  const { whatsapp } = getContent(lang);
  const about = (template, name) => template.replace('{name}', name);
  const text = want ? about(whatsapp.want, want) : project ? about(whatsapp.project, project) : whatsapp.home;

  return (
    <a className={className} href={whatsappUrl(siteMetadata.whatsapp, text)} target="_blank" rel="noopener">
      {label ?? whatsapp.button}
    </a>
  );
}
