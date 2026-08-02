import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'CYMATECH — The Intelligence Inside Machines',
  description: 'CYMATECH Pvt Ltd is a deep-tech research and manufacturing company specializing in embedded AI, advanced PCB design, edge computing, robotics, satellite electronics, and autonomous systems.',
  keywords: 'embedded AI, PCB design, edge computing, robotics, satellite electronics, CubeSat, flight computers, autonomous systems, deep tech',
  openGraph: {
    title: 'CYMATECH — The Intelligence Inside Machines',
    description: 'Deep-tech embedded AI company building the future of autonomous systems.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans bg-[#050505] text-white antialiased`}
      >
        <main className="relative flex flex-col min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
