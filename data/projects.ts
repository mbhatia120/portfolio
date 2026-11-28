export interface Project {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  tags: string[];
  repoUrl: string;
  liveUrl?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 'secure-file-sharing',
    title: 'Secure File Sharing Platform',
    description:
      'A secure, enterprise-grade file sharing platform with end-to-end encryption, multi-factor authentication, and granular access controls.',
    highlights: [
      'End-to-end encrypted file storage and transfer',
      'Multi-factor authentication (MFA) for account protection',
      'Granular role and permission-based access controls',
    ],
    tags: ['Security', 'Encryption', 'Authentication', 'Access Control'],
    repoUrl: 'https://github.com/mbhatia120/FileSharing',
    featured: true,
  },
];
