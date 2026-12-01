import type { Metadata } from 'next';
import { displayFont, sansFont, monoFont } from '@/lib/fonts';
import '@/styles/globals.scss';
import { PERSONAL_INFO } from '@/data/resume';

export const metadata: Metadata = {
  metadataBase: new URL('https://pratikkumawat.dev'),
  title: `${PERSONAL_INFO.name} — ${PERSONAL_INFO.title}`,
  description: `${PERSONAL_INFO.summary} Located in ${PERSONAL_INFO.location}.`,
  keywords: [
    'Pratik Kumawat',
    'Frontend Developer',
    'React.js Developer',
    'Next.js Developer',
    'TypeScript',
    'Indore',
    'Portfolio',
    'UI Architecture',
    'Core Web Vitals',
    'Redux-Saga',
    'React Query',
    'Jest',
    'React Testing Library',
    'WCAG Accessibility',
  ],
  authors: [{ name: PERSONAL_INFO.name, url: 'https://pratikkumawat.dev' }],
  creator: PERSONAL_INFO.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://pratikkumawat.dev',
    title: `${PERSONAL_INFO.name} — ${PERSONAL_INFO.title}`,
    description: PERSONAL_INFO.summary,
    siteName: `${PERSONAL_INFO.name} Portfolio`,
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: `${PERSONAL_INFO.name} — ${PERSONAL_INFO.title}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PERSONAL_INFO.name} — ${PERSONAL_INFO.title}`,
    description: PERSONAL_INFO.summary,
    images: ['/opengraph-image'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: PERSONAL_INFO.name,
    jobTitle: PERSONAL_INFO.title,
    telephone: PERSONAL_INFO.phoneFormatted,
    email: PERSONAL_INFO.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Indore',
      addressRegion: 'Madhya Pradesh',
      addressCountry: 'IN',
    },
    description: PERSONAL_INFO.summary,
    knowsAbout: [
      'React.js',
      'Next.js',
      'TypeScript',
      'Redux Toolkit',
      'Redux-Saga',
      'React Query',
      'Jest',
      'React Testing Library',
      'WCAG Accessibility',
      'SCSS',
      'Core Web Vitals',
      'Web Performance',
    ],
  };

  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${sansFont.variable} ${monoFont.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <div className="paper-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
