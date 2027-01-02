import RootLayout, { metadata as siteDefaults } from './(en)/layout';
import NotFound, { metadata as notFound } from './(en)/not-found';

// The site has one root layout per language, so Next.js has no single layout for
// an unknown address. It gets the English 404 page, drawn as before.
export const metadata = { ...siteDefaults, ...notFound, title: `${notFound.title} | Mohammed Ferwana` };

export default function GlobalNotFound() {
  return (
    <RootLayout>
      <NotFound />
    </RootLayout>
  );
}
