import { about, education, profile, SITE_URL } from '../data/profile';
import { findProject, projects, type Project } from '../data/projects';

export interface PageMeta {
  title: string;
  description: string;
  path: string;
  image: string;
  jsonLd: object[];
  noindex?: boolean;
}

const personId = `${SITE_URL}/#person`;
const siteId = `${SITE_URL}/#website`;

const person = {
  '@type': 'Person',
  '@id': personId,
  name: profile.name,
  givenName: 'Kingsley',
  familyName: 'Anaab',
  alternateName: ['Anaab Kingsley', 'Anaab Technologies'],
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/portrait-1200.webp`,
  jobTitle: 'Software Engineer and Web Developer',
  description: about[0],
  email: `mailto:${profile.email}`,
  worksFor: { '@type': 'Organization', name: 'Soko Aerial Robotics', url: 'https://sokoaerial.com/' },
  affiliation: { '@type': 'CollegeOrUniversity', name: education.school },
  address: { '@type': 'PostalAddress', addressLocality: 'Accra', addressCountry: 'GH' },
  knowsAbout: ['Software engineering', 'Web development', 'React', 'TypeScript', 'Artificial intelligence', 'Cybersecurity', 'Computer networking'],
  sameAs: [profile.github, profile.linkedin],
};

const website = {
  '@type': 'WebSite',
  '@id': siteId,
  url: `${SITE_URL}/`,
  name: profile.name,
  alternateName: ['Anaab Kingsley', 'Anaab Technologies'],
  inLanguage: 'en',
  publisher: { '@id': personId },
};

/** Search results cut titles near 65 characters and descriptions near 160. */
const projectTitle = ({ name, kind }: Project) => {
  const full = `${name}: ${kind} | ${profile.name}`;
  return full.length <= 65 ? full : `${name} | ${profile.name}`;
};

const projectDescription = ({ metaDescription, summary }: Project) => {
  const text = metaDescription ?? summary;
  const signed = `${text} Built by ${profile.name}.`;
  return signed.length <= 160 ? signed : text;
};

const projectMeta = (project: Project): PageMeta => {
  const path = `/work/${project.slug}`;
  return {
    title: projectTitle(project),
    description: projectDescription(project),
    path,
    image: project.image ? `/work/${project.image}-1600.webp` : '/og.jpg',
    jsonLd: [
      {
        '@type': 'CreativeWork',
        name: project.name,
        description: project.summary,
        url: `${SITE_URL}${path}`,
        ...(project.image && { image: `${SITE_URL}/work/${project.image}-1600.webp` }),
        creator: { '@id': personId, '@type': 'Person', name: profile.name },
        keywords: project.stack.join(', '),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: profile.name, item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/work` },
          { '@type': 'ListItem', position: 3, name: project.name, item: `${SITE_URL}${path}` },
        ],
      },
    ],
  };
};

export function metaFor(pathname: string): PageMeta {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') {
    return {
      title: 'Kingsley Anaab | Software Engineer & Web Developer in Accra',
      description:
        'Portfolio of Kingsley Anaab (Anaab Kingsley), a software engineer and web developer in Accra, Ghana. Projects, experience, skills and contact details.',
      path: '/',
      image: '/og.jpg',
      jsonLd: [person, website, { '@type': 'ProfilePage', url: `${SITE_URL}/`, mainEntity: { '@id': personId }, isPartOf: { '@id': siteId } }],
    };
  }
  if (path === '/work') {
    return {
      title: `All projects | ${profile.name}`,
      description: `All ${projects.length} projects by Kingsley Anaab: web apps, desktop software, AI tools, real-time systems and experiments, each with its story and stack.`,
      path,
      image: '/og.jpg',
      jsonLd: [
        {
          '@type': 'CollectionPage',
          name: `Projects by ${profile.name}`,
          url: `${SITE_URL}/work`,
          author: { '@id': personId, '@type': 'Person', name: profile.name },
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: projects.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, url: `${SITE_URL}/work/${item.slug}` })),
          },
        },
      ],
    };
  }
  const project = path.startsWith('/work/') ? findProject(path.slice('/work/'.length)) : undefined;
  if (project) return projectMeta(project);
  return {
    title: `Page not found | ${profile.name}`,
    description: 'This page does not exist.',
    path,
    image: '/og.jpg',
    jsonLd: [],
    noindex: true,
  };
}

const escape = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Head markup written into each page at build time. */
export function renderHead(pathname: string): string {
  const meta = metaFor(pathname);
  const url = `${SITE_URL}${meta.path}`;
  const title = escape(meta.title);
  const description = escape(meta.description);
  const image = `${SITE_URL}${meta.image}`;
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="author" content="${profile.name}" />`,
    meta.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${meta.path === '/' ? 'profile' : 'article'}" />`,
    `<meta property="og:site_name" content="${profile.name}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ];
  if (meta.jsonLd.length) {
    const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': meta.jsonLd }).replace(/</g, '\\u003c');
    tags.push(`<script type="application/ld+json">${json}</script>`);
  }
  return tags.join('\n    ');
}

export const routes = ['/', '/work', ...projects.map((project) => `/work/${project.slug}`)];
export { SITE_URL };
