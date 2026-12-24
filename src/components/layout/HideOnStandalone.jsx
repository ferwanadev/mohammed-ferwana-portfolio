'use client';

import { usePathname } from 'next/navigation';

// Pages that carry their own header and footer (the Arabic services page).
const standaloneRoutes = ['/services'];

export default function HideOnStandalone({ children }) {
  const pathname = usePathname();
  return standaloneRoutes.includes(pathname) ? null : children;
}
