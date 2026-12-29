import { getContent } from '@/data/content';
import { siteMetadata } from '@/data/siteMetadata';
import { whatsappUrl } from '@/lib/site.mjs';

/** The main button of the site. With a project name, the message mentions it. */
export default function WhatsAppButton({ lang, project }) {
  const { whatsapp } = getContent(lang);
  const text = project ? whatsapp.project.replace('{name}', project) : whatsapp.home;

  return (
    <a className="button" href={whatsappUrl(siteMetadata.whatsapp, text)} target="_blank" rel="noopener">
      {whatsapp.button}
    </a>
  );
}
