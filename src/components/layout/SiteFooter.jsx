import { getContent } from '@/data/content';
import { siteMetadata } from '@/data/siteMetadata';

const { social } = siteMetadata;

const PROFILES = [
  { name: 'LinkedIn', href: social.linkedin },
  { name: 'GitHub', href: social.github },
  { name: 'Khamsat', href: social.khamsat },
  { name: 'Mostaql', href: social.mostaql },
  { name: 'Baaeed', href: social.baaeed },
  { name: 'X', href: social.x },
  { name: 'Instagram', href: social.instagram },
  { name: 'Facebook', href: social.facebook },
];

export default function SiteFooter({ lang }) {
  const { footer } = getContent(lang);

  return (
    <footer className="site-footer">
      <nav aria-label={footer.profiles}>
        <ul>
          {PROFILES.map(({ name, href }) => (
            <li key={name}>
              <a href={href} target="_blank" rel="me noopener" lang="en">
                {name}
              </a>
            </li>
          ))}
          <li>
            <a href="/resume/Mohammed_Ferwana_Resume.pdf" type="application/pdf">
              {footer.cv}
            </a>
          </li>
        </ul>
      </nav>
    </footer>
  );
}
