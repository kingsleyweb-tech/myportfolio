import {
  siClaude, siCloudflare, siCss, siCursor, siElectron, siExpress, siFirebase, siGit, siGithub, siGooglegemini,
  siHtml5, siJavascript, siMongodb, siMysql, siNestjs, siNextdotjs, siNodedotjs, siPhp, siPostgresql, siPrisma,
  siPython, siReact, siRender, siRust, siSocketdotio, siSupabase, siTailwindcss, siTypescript, siVercel, siVite,
  siCloudinary,
} from 'simple-icons';

export interface Tool {
  name: string;
  /** SVG path data on a 24 by 24 grid. Left out when no official mark is available. */
  path?: string;
}

const tool = (name: string, icon?: { path: string }): Tool => ({ name, path: icon?.path });

export const skillGroups: { title: string; note: string; tools: Tool[] }[] = [
  {
    title: 'Languages',
    note: 'TypeScript is where I spend most of my time. The others come in when a project calls for them.',
    tools: [
      tool('TypeScript', siTypescript), tool('JavaScript', siJavascript), tool('PHP', siPhp), tool('Rust', siRust),
      tool('Python', siPython), tool('SQL'), tool('HTML', siHtml5), tool('CSS', siCss),
    ],
  },
  {
    title: 'Interfaces',
    note: 'Web first, then the same skills carried to desktop and Android.',
    tools: [
      tool('React', siReact), tool('Next.js', siNextdotjs), tool('Vite', siVite), tool('Tailwind CSS', siTailwindcss),
      tool('Framer Motion'), tool('Electron', siElectron), tool('Capacitor'),
    ],
  },
  {
    title: 'Servers and data',
    note: 'APIs, sign-in, real-time connections and the databases behind them.',
    tools: [
      tool('Node.js', siNodedotjs), tool('Express', siExpress), tool('NestJS', siNestjs), tool('Socket.IO', siSocketdotio),
      tool('PostgreSQL', siPostgresql), tool('MySQL', siMysql), tool('MongoDB', siMongodb), tool('Prisma', siPrisma),
      tool('Firebase', siFirebase), tool('Supabase', siSupabase),
    ],
  },
  {
    title: 'Shipping',
    note: 'How work gets reviewed, hosted and kept running.',
    tools: [
      tool('Git', siGit), tool('GitHub', siGithub), tool('Vercel', siVercel), tool('Render', siRender),
      tool('Cloudflare', siCloudflare), tool('Cloudinary', siCloudinary), tool('VS Code'),
    ],
  },
];

export const aiTools: Tool[] = [
  tool('Claude', siClaude), tool('ChatGPT'), tool('Google Gemini', siGooglegemini), tool('Antigravity IDE'),
  tool('Cursor', siCursor), tool('OpenAI Codex'),
];
