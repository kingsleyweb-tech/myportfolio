export const SITE_URL = 'https://kingsleyanaab.vercel.app';

export const profile = {
  name: 'Kingsley Anaab',
  role: 'Software Engineer / Web Developer',
  headline: 'I turn real problems into software people can use.',
  intro:
    'I design and build web, mobile and desktop products, from the first sketch to the live release. I work at Soko Aerial Robotics in Accra and study Information Technology at Knutsford University.',
  philosophy: ['Understand it first.', 'Build it properly.', 'Then make it better.'],
  email: 'kingsleyanaab604@gmail.com',
  phoneDisplay: '+233 50 190 1401',
  phoneHref: 'tel:+233501901401',
  whatsapp: 'https://wa.me/233501901401',
  github: 'https://github.com/kingsleyweb-tech',
  linkedin: 'https://www.linkedin.com/in/kingsley-anaab-998b773a6',
} as const;

export const about = [
  'I’m a software engineer and web developer in Accra, Ghana. Most of what I build starts with something I can see going wrong: files nobody can find, attendance that can be faked, emergency reports that reach the wrong desk.',
  'I like the whole job. I work out the problem, plan the system, design the screens, write the code, then put it in front of people and fix what they trip over. At Soko Aerial I had to present my work every Friday and answer questions on it, which taught me never to ship something I can’t explain.',
  'I use AI heavily and openly. It lets me take on bigger systems and learn faster, and the decisions and the testing stay with me.',
];

export interface Role {
  period: string;
  title: string;
  place: string;
  points: string[];
  tools?: string[];
}

export const experience: Role[] = [
  {
    period: 'September 2026 to present',
    title: 'Software Engineer / Web Developer',
    place: 'Soko Aerial Robotics, Accra',
    points: [
      'Joined the team after completing my internship here.',
      'Design and build web applications, from interface through to backend services.',
      'Built Simplex Stream, a browser-based live production studio with a Rust backend.',
      'Built the official website for Sigtrack, the company’s team awareness platform.',
    ],
    tools: ['React', 'TypeScript', 'Rust', 'Node.js', 'PostgreSQL'],
  },
  {
    period: 'June to August 2026',
    title: 'Software Development Intern',
    place: 'Soko Aerial Robotics, Accra',
    points: [
      'Built working applications for real users, including software used by the military.',
      'Set up live video and supported staff using the company’s systems during field activities.',
      'Presented progress every Friday and defended the technical decisions behind it.',
      'Taught newer interns the basics of React and TypeScript.',
    ],
    tools: ['React', 'TypeScript', 'Node.js', 'Firebase', 'Electron'],
  },
];

export const education = {
  school: 'Knutsford University',
  place: 'Accra, Ghana',
  award: 'BSc Information Technology',
  status: 'Level 300, in progress',
};
