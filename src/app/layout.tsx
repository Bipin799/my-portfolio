import type { ReactNode } from 'react';

// third-party
import { AppProviders } from '@/providers/app-providers';
import type { Metadata, Viewport } from 'next';
import { Inter, Outfit } from 'next/font/google';

// assets
import '@/index.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
});

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-heading',
});

export const metadata: Metadata = {
  title: 'Bipin Prajapati | React & Next.js Developer',
  description:
    'Bipin Prajapati is a full-stack developer focused on React, Next.js, TypeScript, Redux Toolkit, Prisma, and PostgreSQL.',
  authors: [{ name: 'Bipin Prajapati' }],
  openGraph: {
    type: 'website',
    title: 'Bipin Prajapati | React & Next.js Developer',
    description:
      'Full-stack developer focused on React, Next.js, TypeScript, Redux Toolkit, Prisma, and PostgreSQL.',
  },
  twitter: {
    card: 'summary',
  },
};

export const viewport: Viewport = {
  themeColor: '#0f172a',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${outfit.variable}`}>
      <body className="font-sans antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
