import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { portfolioData } from '@/data/portfolio';
import { Analytics } from '@vercel/analytics/next';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(portfolioData.meta.siteUrl),
  title: portfolioData.meta.title,
  description: portfolioData.meta.description,
  authors: [{ name: portfolioData.meta.author }],
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: portfolioData.meta.title,
    description: portfolioData.meta.description,
    url: portfolioData.meta.canonicalUrl,
    siteName: portfolioData.meta.author,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: portfolioData.meta.title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: portfolioData.meta.title,
    description: portfolioData.meta.description,
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: portfolioData.meta.author,
  jobTitle: portfolioData.meta.role,
  url: portfolioData.meta.canonicalUrl,
  image: `${portfolioData.meta.siteUrl}/og-image.png`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Surat',
    addressRegion: 'Gujarat',
    addressCountry: 'India',
  },
  sameAs: [portfolioData.links.linkedin, portfolioData.links.github],
  knowsAbout: [
    'UI/UX Design',
    'Product Design',
    'User Flows',
    'Information Architecture',
    'Mobile App Design',
    'Web Interface Design',
    'Design Systems',
    'Figma',
    'Interactive Prototyping',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-canvas text-ink font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-3 focus:py-1.5 focus:rounded focus:bg-canvas focus:text-ink focus:text-[13px] focus:border focus:border-divider"
        >
          Skip to content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
