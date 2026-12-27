export const site = {
  name: 'Ayush Sengar',
  firstName: 'Ayush',
  lastName: 'Sengar',
  handle: 'ayushdev',
  brand: 'ayush.dev',
  email: 'ayushsengar6@gmail.com',
  location: 'India',
  timeZone: 'Asia/New Dehli',
  timeZoneLabel: 'IST',
  url: 'https://ayushsengardev.vercel.app/',
  tagline: 'Full Stack Developer crafting fast, expressive web experiences.',
  roles: [
    'Full Stack Developer',
    'React & Next.js Engineer',
    'MERN Stack Developer',
    'Open to Work Worldwide',
  ],
} as const;

export type SocialKey = 'github' | 'linkedin' | 'instagram' | 'source';

export const socials: Record<SocialKey, { label: string; href: string }> = {
  github: { label: 'GitHub', href: 'https://github.com/CodeWithAyush/' },
  linkedin: { label: 'Linkedin', href: 'https://www.linkedin.com/in/ayush-sengar-a63856166/' },
  instagram: { label: 'Instagram', href: 'https://www.instagram.com/iayushsengar/' },
  source: { label: 'Source Code', href: 'https://github.com/CodeWithAyush/Portfolio-2.0.git' },
};

export const socialList: Array<{ label: string; href: string }> = [
  socials.linkedin,
  socials.instagram,
  socials.github,
  socials.source,
];

export const navLinks = [
  { name: 'Home', href: '/#top', menuOnly: true },
  { name: 'About', href: '/#about' },
  { name: 'Services', href: '/#services' },
  { name: 'Work', href: '/#projects' },
  { name: 'Contact', href: '/#contact' },
] as const;
