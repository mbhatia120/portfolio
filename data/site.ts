export interface SocialLink {
  name: string;
  href: string;
  label: string;
  primary?: boolean;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  description: string;
  type: 'work' | 'education';
}

export const siteConfig = {
  name: 'Mohit Bhatia',
  shortTitle: 'Software Engineer',
  title: 'Mohit Bhatia | Software Engineer',
  url: 'https://mohitbhatia.com',
  description:
    'Software Engineer at Goldman Sachs, managing transactions for GS Bank. Exploring technology, systems, psychology, and writing.',
  headline: 'Software Engineer at Goldman Sachs, managing transactions for GS Bank.',
  email: 'mbhatia120@gmail.com',
  avatar: '/Mohit_Bhatia.webp',
  avatarFallback: '/Mohit_Bhatia.jpg',
  ogImage: '/image.png',
  social: [
    {
      name: 'GitHub',
      href: 'https://github.com/mbhatia120',
      label: 'GitHub profile',
      primary: true,
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com/in/mbhatia120',
      label: 'LinkedIn profile',
      primary: true,
    },
    {
      name: 'X',
      href: 'https://twitter.com/mbhatia120',
      label: 'Twitter / X profile',
      primary: true,
    },
    {
      name: 'Email',
      href: 'mailto:mbhatia120@gmail.com',
      label: 'Send an email to Mohit Bhatia',
      primary: true,
    },
    {
      name: 'Instagram',
      href: 'https://instagram.com/mbhatia120',
      label: 'Instagram profile',
      primary: false,
    },
    {
      name: 'Facebook',
      href: 'https://facebook.com/mbhatia120',
      label: 'Facebook profile',
      primary: false,
    },
  ] satisfies SocialLink[],
  experience: [
    {
      role: 'Software Engineer',
      organization: 'Goldman Sachs',
      description:
        'Managing banking transactions and reliable financial systems for GS Bank.',
      type: 'work',
    },
    {
      role: 'Alumni — Engineering & Systems',
      organization: 'BITS Pilani',
      description:
        'Built a strong foundation in systems thinking, software design, and problem solving.',
      type: 'education',
    },
  ] satisfies ExperienceItem[],
  aboutParagraphs: [
    "I'm passionate about building at the intersection of technology and society — including re-imagining distribution networks in the civic and political space.",
    'My time at BITS Pilani sparked my curiosity for systems, design, and software engineering.',
    'Lately, I’ve been exploring fitness through Cult.fit and sharing life lessons through a philosophical lens on my blog.',
    'I’ve also developed a strong interest in psychology and love understanding how our minds shape our actions.',
  ],
};
