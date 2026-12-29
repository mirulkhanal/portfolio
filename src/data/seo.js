import { profile } from './profile';
import { curatedProjects } from './projects';

export const SITE_URL = profile.website;

export const seoPages = {
  '/': {
    title: 'Mirul Khanal | Full-Stack Engineer',
    description:
      'Full-stack engineer building scalable SaaS platforms, mobile applications, applied AI systems, and data pipelines.',
  },
  '/portfolio': {
    title: 'Projects | Mirul Khanal',
    description:
      'Selected platform, AI, data, health-tech, mobile, and open-source engineering work by Mirul Khanal.',
  },
  '/resume': {
    title: 'Résumé | Mirul Khanal',
    description:
      'Experience, skills, education, and professional background for full-stack engineer Mirul Khanal.',
  },
  '/contact': {
    title: 'Contact | Mirul Khanal',
    description:
      'Contact Mirul Khanal about full-stack, platform, mobile, and applied AI engineering opportunities.',
  },
  '/gympic/privacy': {
    title: 'GymPic Privacy Policy | Mirul Khanal',
    description:
      'Privacy policy for GymPic, a local-only Android progress photo app by Mirul Khanal.',
  },
};

export const notFoundSeo = {
  title: 'Page not found | Mirul Khanal',
  description: 'The requested page could not be found.',
  robots: 'noindex,follow',
};

export const prerenderRoutes = [
  { path: '/', file: 'index.html' },
  { path: '/portfolio', file: 'portfolio/index.html' },
  { path: '/resume', file: 'resume/index.html' },
  { path: '/contact', file: 'contact/index.html' },
  { path: '/gympic/privacy', file: 'gympic/privacy/index.html' },
];

export const getSeoForPath = (pathname) => seoPages[pathname] || notFoundSeo;

export const getCanonicalUrl = (pathname) =>
  `${SITE_URL}${pathname === '/' ? '' : pathname}`;

export const getStructuredData = (pathname) => {
  if (pathname === '/portfolio') {
    return {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Selected projects by Mirul Khanal',
      itemListElement: curatedProjects.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'CreativeWork',
          name: project.title,
          description: project.summary,
          url: project.liveUrl || project.repoUrl || `${SITE_URL}/portfolio`,
        },
      })),
    };
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.role,
    url: SITE_URL,
    email: `mailto:${profile.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Kathmandu',
      addressCountry: 'NP',
    },
    sameAs: [profile.links.github, profile.links.linkedin],
  };
};
