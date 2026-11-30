import { Caveat, IBM_Plex_Sans, Newsreader } from 'next/font/google';
import SiteChrome from './components/site-chrome';
import './globals.css';

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-hand',
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'Chudeep Shankar — Field Notes',
    template: '%s — Chudeep Shankar',
  },
  description:
    'Lead software engineer at Yubi in Chennai, working on YubiOS, distributed systems, and AI experiments. A personal notebook on work, side quests, and interesting things.',
};

export const viewport = {
  themeColor: '#efeadf',
  colorScheme: 'only light',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        {/* The site has one light theme. This asks the Dark Reader extension to leave it
            alone; its edits also break React's hydration. */}
        <meta name="darkreader-lock" />
      </head>
      <body className={`${newsreader.variable} ${plexSans.variable} ${caveat.variable}`}>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
