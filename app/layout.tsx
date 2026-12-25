import type { Metadata } from 'next';
import { Space_Grotesk } from 'next/font/google';
import Navigation from '@/app/components/features/Navigation';
import Footer from '@/app/components/sections/Footer';
import GradientBackground from '@/app/components/ui/GradientBackground';
import { buildRootMetadata } from '@/app/lib/seo';
import './styles/globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
});

export const metadata: Metadata = buildRootMetadata();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Summary" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="Full LLM Documentation" />
      </head>
      <body className={spaceGrotesk.className}>
        <GradientBackground />
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
