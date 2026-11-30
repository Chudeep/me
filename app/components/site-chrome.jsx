'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { contactLinks, navItems } from '../content';
import { Logo } from './ui';

function isExternal(link) {
  return link.external ?? /^https?:\/\//.test(link.href);
}

export default function SiteChrome({ children }) {
  const pathname = usePathname();
  return (
    <div className="min-h-screen">
      <div aria-hidden="true" className="grain" />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[70] focus:bg-[var(--ink)] focus:px-3 focus:py-2 focus:text-[0.65rem] focus:uppercase focus:tracking-[0.14em] focus:text-[var(--paper)]"
      >
        Skip to content
      </a>

      <header className="topbar sticky top-0 z-40">
        <div className="shell flex h-16 items-center justify-between gap-6">
          <Link href="/" className="flex shrink-0 items-center gap-3">
            <Logo className="h-5 w-5 text-[var(--petrol)]" />
            <span className="serif text-lg">
              Chudeep Shankar
            </span>
          </Link>

          <div className="flex items-center">
            <nav className="hidden items-center gap-5 md:flex" aria-label="Primary">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="nav-link"
                  aria-current={pathname === item.href ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="border-t border-[var(--line)] md:hidden">
          <nav className="shell flex gap-4 overflow-x-auto py-2.5" aria-label="Primary mobile">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link shrink-0"
                aria-current={pathname === item.href ? 'page' : undefined}
              >
                {item.shortLabel ?? item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {children}

      <footer className="shell mt-28 md:mt-40">
        <div className="flex flex-col gap-4 border-t border-[var(--line-strong)] pb-14 pt-6 text-sm sm:flex-row sm:items-baseline sm:justify-between">
          <p className="text-[var(--muted)]">
            Crafted in Newsreader, IBM Plex, and Caveat.
          </p>
          <ul className="flex gap-6">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-link"
                  target={isExternal(link) ? '_blank' : undefined}
                  rel={isExternal(link) ? 'noreferrer noopener' : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  );
}
