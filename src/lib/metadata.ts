import { Metadata } from 'next';

export const siteMetadata: Metadata = {
  title: {
    default: 'Ayush Sengar - Full Stack Developer',
    template: '%s | Ayush Sengar',
  },
  description:
    'Web developer specializing in React, Next.js, and MERN Stack development. Building fast, scalable, and user-focused web applications.',
  keywords: [
    'Ayush Sengar',
    'Web Developer',
    'Frontend Developer',
    'Full Stack Developer',
    'Next.js',
    'React',
    'JavaScript',
    'MERN Stack',
    'Portfolio',
  ],
  authors: [
    {
      name: 'Ayush Sengar Khan',
    },
  ],
  creator: 'Ayush Sengar',
  metadataBase: new URL('https://ayushsengardev.vercel.app/'),
  alternates: {
    canonical: './',
  },
  icons: {
    icon: '/logo.webp',
  },
  openGraph: {
    title: 'Ayush Sengar - Full Stack Developer',
    description:
      'Portfolio of Ayush Sengar, Full Stack Developer specializing in MERN stack, Next.js, and polished web experiences.',
    url: 'https://ayushsengardev.vercel.app/',
    siteName: 'Ayush Sengar Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Ayush Sengar - Full Stack Developer',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ayush Sengar - Full Stack Developer',
    description:
      'Portfolio of Ayush Sengar, Full Stack Developer specializing in MERN stack, Next.js, and polished web experiences.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

