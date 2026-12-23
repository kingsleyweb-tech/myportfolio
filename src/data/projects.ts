export type Tier = 'feature' | 'standard' | 'compact' | 'exploration';

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  name: string;
  kind: string;
  tier: Tier;
  /** Path under /public. Omitted when the project has no logo of its own. */
  logo?: string;
  /** Base name under /public/work, saved as <image>-800.webp and <image>-1600.webp. */
  image?: string;
  imageAlt?: string;
  summary: string;
  /** Shorter wording for search results, when the summary runs past 160 characters. */
  metaDescription?: string;
  problem: string;
  features: string[];
  contribution: string;
  /** An honest note on how finished the project is. */
  stage: string;
  stack: string[];
  links: ProjectLink[];
}

const repo = (name: string): ProjectLink => ({
  label: 'Source code',
  href: `https://github.com/kingsleyweb-tech/${name}`,
});

export const projects: Project[] = [
  {
    slug: 'simplex-stream',
    name: 'Simplex Stream',
    kind: 'Live production studio',
    tier: 'feature',
    logo: '/logos/simplex.svg',
    image: 'simplex',
    imageAlt: 'Simplex Stream full studio with scenes, layers, the canvas and an audio mixer',
    summary:
      'A live production studio that runs in the browser. Bring in cameras, screens and media, arrange them into scenes, switch between them live, record, and share the stream with a link.',
    metaDescription:
      'A live production studio in the browser: arrange cameras, screens and media into scenes, switch live, record and share a link.',
    problem:
      'Going live usually means installing heavy desktop software and learning it under pressure. Simplex Stream opens in a simple control room, with a full studio one click away for anyone who wants more.',
    features: [
      'Scene editor with layers, transitions, animations and ready-made themes',
      'Camera, screen, image and video sources with an audio mixer',
      'Local recording in the browser, or recording on the server through FFmpeg',
      'Share links with access codes and expiry for viewers',
      'Swappable streaming providers, including LiveKit and direct WebRTC',
    ],
    contribution:
      'I built both sides: the React studio and the Rust server that admits viewers, coordinates streams and handles recording.',
    stage:
      'The studio is live and works on its own. Sharing a stream needs the Rust backend running. Restreaming to other platforms exists in the API but does not have a screen yet.',
    stack: ['React', 'TypeScript', 'Rust', 'Axum', 'LiveKit', 'WebRTC', 'PostgreSQL', 'Tailwind CSS'],
    links: [{ label: 'Open the studio', href: 'https://simplex-stream.vercel.app' }, repo('Simplex-Stream-')],
  },
  {
    slug: 'huddle',
    name: 'Huddle',
    kind: 'Messaging and calls',
    tier: 'feature',
    logo: '/logos/huddle.svg',
    image: 'huddle',
    imageAlt: 'Huddle chat list on a phone, beside the heading Message the people who matter',
    summary:
      'A messaging app for Android and the web, with private chats, groups, voice and video calls, and status updates.',
    problem:
      'Messaging looks simple until you build it. Huddle was my way of taking on the hard parts together: real-time delivery, calls that ring on a locked phone, privacy rules and running costs.',
    features: [
      'One-to-one and group chats, with groups of up to 256 people',
      'Voice and video calls, direct between two people and routed for groups',
      'Status updates, polls, voice notes and shared contact cards',
      'In-chat translation, including Ghanaian languages such as Twi and Ewe',
      'A built-in assistant, plus an admin control centre for support and settings',
    ],
    contribution:
      'I designed and built the product end to end: the web app, the Android build, the backend rules and services, and the public website.',
    stage: 'Live on the web, with an Android download. The source code is private.',
    stack: ['Next.js', 'React', 'TypeScript', 'Firebase', 'Supabase', 'LiveKit', 'Capacitor'],
    links: [
      { label: 'Visit the website', href: 'https://huddleapp-website.vercel.app' },
      { label: 'Open the web app', href: 'https://web-huddleapp.vercel.app' },
    ],
  },
  {
    slug: 'sigtrack-website',
    name: 'Sigtrack Website',
    kind: 'Company product website',
    tier: 'feature',
    logo: '/logos/sigtrack.webp',
    image: 'sigtrack',
    imageAlt: 'Sigtrack website listing seven products beside a laptop showing a map',
    summary:
      'The official website for Sigtrack, Soko Aerial’s team awareness platform. It explains seven connected products to the people who might use them in the field.',
    problem:
      'Sigtrack joins radios, drones, phones, watches and command posts, which is hard to picture from a list of features. The website shows how the parts fit together and lets visitors watch a report being made.',
    features: [
      'A page for each product, across web, mobile, desktop, watch, radios and drones',
      'Animated walkthroughs that show how the system works, built without video',
      'An interactive map of how field teams connect to command',
      'A gallery, contact pages and legal pages',
    ],
    contribution: 'I designed and built the website for Soko Aerial, where I work. The Sigtrack platform itself is the company’s product.',
    stage: 'Live at sigtrackapp.com. The source code belongs to the company and is private.',
    stack: ['React', 'TypeScript', 'Vite', 'React Router', 'Framer Motion', 'Cloudinary'],
    links: [{ label: 'Visit Sigtrack', href: 'https://sigtrackapp.com/' }],
  },
  {
    slug: 'vendora',
    name: 'Vendora',
    kind: 'Marketplace',
    tier: 'feature',
    logo: '/logos/vendora.webp',
    image: 'vendora',
    imageAlt: 'Vendora storefront with product categories and newly listed items',
    summary:
      'A marketplace where sellers open a store, list products and manage orders. It began as a campus trading site and grew into a marketplace for anyone.',
    problem:
      'Students were selling through scattered chats and status posts, with no storefront and no order history. Vendora gives each seller a shop that customers can find again.',
    features: [
      'Vendor stores with product, order and customer tools',
      'Subscription plans for sellers',
      'Buyer and seller chat, favourites, reviews and vendor stories',
      'Push notifications and installation as an app on phones',
      'AI help for shoppers and vendors',
    ],
    contribution:
      'I built the platform, from the database and seller dashboards to the storefront, notifications and hosting.',
    stage: 'Live.',
    stack: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS', 'Firebase', 'Cloudflare Workers AI'],
    links: [{ label: 'Visit Vendora', href: 'https://campuscart.shop' }],
  },
  {
    slug: 'alert-bridge',
    name: 'Alert Bridge',
    kind: 'Emergency coordination prototype',
    tier: 'feature',
    logo: '/logos/alert-bridge.webp',
    image: 'alert-bridge',
    imageAlt: 'Alert Bridge command centre with a map of simulated incidents in southern Ghana',
    summary:
      'A concept for reporting emergencies in Ghana and getting each report to the right responders, with everyone working from the same picture.',
    problem:
      'When something goes wrong, people often don’t know which agency to call, and agencies can’t easily see what the others are doing. Alert Bridge explores one report that reaches everyone who needs it.',
    features: [
      'Five-step emergency reporting with location and photos',
      'Routing by category, region, district and town',
      'Separate interfaces for the public, responders, organisations, command centre and platform admins',
      'Live maps, escalation and situation reports',
      'Drafts and an offline outbox for poor connections',
    ],
    contribution: 'I designed the roles, the routing model and the complete frontend.',
    stage:
      'A frontend prototype made as a university project. All data is simulated, and it is not connected to or endorsed by any emergency service.',
    stack: ['React', 'TypeScript', 'Zustand', 'Leaflet', 'Recharts', 'Tailwind CSS'],
    links: [{ label: 'Try the demo', href: 'https://alertbridgeweb.vercel.app' }, repo('Alert-Bridge')],
  },
  {
    slug: 'atlas-ai',
    name: 'Atlas AI',
    kind: 'AI assistant',
    tier: 'standard',
    logo: '/logos/atlas.svg',
    image: 'atlas',
    imageAlt: 'Atlas AI home page with the assistant workspace below',
    summary:
      'An AI assistant that works across several models, with memory you can edit, answers from your own documents, and web search that shows its sources.',
    problem:
      'I wanted one assistant that could choose between models, cite where its answers came from and let me see exactly what it remembered.',
    features: [
      'Streaming chat with automatic model routing',
      'Document and knowledge-base answers with citations',
      'Web search and longer research with visible sources',
      'Voice mode and image generation',
      'Verified accounts, device alerts and session control',
    ],
    contribution:
      'I built the interface, the serverless backend, the provider layer that connects the models, and the account security.',
    stage: 'Live. New accounts are verified and may need approval.',
    stack: ['React', 'TypeScript', 'Firebase', 'Vercel Functions', 'Gemini', 'OpenRouter'],
    links: [{ label: 'Visit Atlas AI', href: 'https://chatatlasai.vercel.app' }, repo('AI-chatbot')],
  },
  {
    slug: 'document-vault',
    name: 'Document Vault',
    kind: 'Document workspace',
    tier: 'standard',
    logo: '/logos/document-vault.webp',
    image: 'document-vault',
    imageAlt: 'Document Vault home page showing a tidy list of documents',
    summary:
      'A private place to keep and find documents. Files stay in your own Google Drive or on your computer, and you can search the text inside them.',
    problem:
      'Important papers end up spread across email, phones and USB drives. Document Vault makes them searchable without taking them away from their owner.',
    features: [
      'Uploads go to your own Google Drive',
      'Search inside documents, including scanned pages',
      'Previews for PDF, Office files, EPUB and images',
      'Folders, tags, version history and restore',
      'Desktop app that indexes local folders and finds duplicates',
    ],
    contribution: 'I designed and built the web app and the desktop app, and I package the releases.',
    stage: 'Live on the web, with desktop downloads.',
    stack: ['React', 'TypeScript', 'Electron', 'Firebase', 'Supabase', 'Tesseract.js'],
    links: [{ label: 'Visit Document Vault', href: 'https://documents-vault.vercel.app' }, repo('document-vault')],
  },
  {
    slug: 'osint',
    name: 'OSINT',
    kind: 'Open-source intelligence platform',
    tier: 'standard',
    logo: '/logos/osint.svg',
    image: 'osint',
    imageAlt: 'Sign-in page of the OSINT platform',
    summary:
      'An open-source intelligence platform for organising public information about people and organisations into cases, with every finding tied to its source.',
    problem:
      'Public information is easy to find and easy to misread. This platform keeps evidence, confidence and human judgement separate, so a matching name is never treated as proof.',
    features: [
      'Person and organisation search across public sources',
      'Cases with profiles, activity, sources and an audit trail',
      'Scheduled monitoring that sorts new findings for review',
      'News and trend scanning by place, with duplicate reports removed',
      'AI analysis that has to quote the evidence it used',
    ],
    contribution:
      'I built the frontend, the API, the matching and scoring logic, and the scheduled monitoring.',
    stage: 'In use behind sign-in. It uses public information only. The platform and its source code are private.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'Firebase', 'Gemini'],
    links: [],
  },
  {
    slug: 'knutsford-smart-attendance',
    name: 'Knutsford Smart Attendance System',
    kind: 'University attendance',
    tier: 'standard',
    logo: '/logos/attendance.webp',
    image: 'attendance',
    imageAlt: 'Knutsford Smart Attendance System home page',
    summary:
      'Attendance that is hard to fake. Students scan a rotating QR code, and the server checks identity, face and location before recording them.',
    problem:
      'Paper registers can be signed by a friend. The system combines several checks, and when one fails it asks the lecturer to review instead of marking the student absent.',
    features: [
      'Rotating QR codes with location and face checks',
      'Live class sessions with a review queue for lecturers',
      'Timetables, absence requests and disputes',
      'Reports and analytics by course, programme and level',
      'Tamper-evident audit log of every correction',
    ],
    contribution:
      'I designed the architecture and built the web app, the API and the private face-checking service.',
    stage: 'In development and not yet deployed. It was previously named Nexora. The source code is private.',
    stack: ['React', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL', 'Python', 'OpenCV'],
    links: [],
  },
  {
    slug: 'realtimedocs',
    name: 'RealtimeDocs',
    kind: 'Collaborative editor',
    tier: 'compact',
    image: 'realtimedocs',
    imageAlt: 'RealtimeDocs home page',
    summary: 'A document editor where several people write together and see each other’s cursors.',
    problem:
      'I wanted to understand what happens when two people type in the same place at once, so I built an editor that has to deal with it.',
    features: ['Shared editing over WebSockets', 'Live cursors and presence', 'Google sign-in', 'Role-based sharing'],
    contribution: 'I built the React client and the Node.js server that keeps every editor in step.',
    stage: 'Live.',
    stack: ['React', 'TypeScript', 'Node.js', 'Socket.IO', 'MongoDB', 'Firebase'],
    links: [{ label: 'Visit RealtimeDocs', href: 'https://realtimedocs.vercel.app' }, repo('realtimedocs')],
  },
  {
    slug: 'cyber-news-monitor',
    name: 'Cyber News Monitor',
    logo: '/logos/cyber-news.webp',
    kind: 'Security news dashboard',
    tier: 'compact',
    image: 'cyber-news',
    imageAlt: 'Cyber News Monitor listing recent articles by severity and region',
    summary: 'A dashboard that gathers security and general news for Ghana, Africa and beyond, and sorts it by threat.',
    problem: 'Security news is scattered across many feeds. This puts the relevant stories in one place, with Ghana first.',
    features: ['News gathered from several feeds', 'Severity, category and region filters', 'Charts of what is being reported', 'An assistant for questions about the news'],
    contribution: 'I built the current version of the dashboard, including feed handling, sorting and filters.',
    stage: 'Live, and still being improved.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    links: [{ label: 'Open the dashboard', href: 'https://cybermonitorgh.vercel.app' }, repo('cybermonitorgh')],
  },
  {
    slug: 'mycommandshell',
    name: 'MyCommandShell',
    kind: 'Desktop command shell',
    tier: 'compact',
    image: 'mycommandshell',
    imageAlt: 'MyCommandShell website with a terminal demonstration',
    summary: 'A command shell for the desktop, with its own commands, history and aliases, plus a website to download it.',
    problem: 'Using a terminal every day made me curious about what one actually does, so I wrote my own.',
    features: ['File and folder commands', 'History and aliases', 'Running programs and redirecting output', 'Website with documentation and a sandbox'],
    contribution: 'I built the shell, the desktop app and the website.',
    stage: 'Available to download.',
    stack: ['Electron', 'React', 'TypeScript', 'Node.js'],
    links: [{ label: 'Visit the website', href: 'https://command-shell-website.vercel.app' }, repo('MyCommandShell')],
  },
  {
    slug: 'soko-aerial-bot',
    name: 'Soko Aerial Bot',
    kind: 'Telegram assistant',
    tier: 'compact',
    summary: 'A Telegram bot that answers questions about Soko Aerial’s drone services and training from a set of company facts.',
    problem: 'Customers ask the same questions about training and services. The bot answers them at any hour and keeps to verified company information.',
    features: ['Answers grounded in a company knowledge base', 'Training and service information', 'Quick links for customers'],
    contribution: 'I built the bot and prepared the knowledge base it answers from.',
    stage: 'Available on Telegram.',
    stack: ['Node.js', 'TypeScript', 'Express', 'Cloudflare Workers AI'],
    links: [{ label: 'Open in Telegram', href: 'https://t.me/sokoaerialbot' }, repo('SokoAerialtelegrambot')],
  },
  {
    slug: 'kingscript',
    name: 'KingScript',
    kind: 'A programming language',
    tier: 'exploration',
    image: 'kingscript',
    imageAlt: 'KingScript code running in its own editor, with the output beside it',
    summary: 'My own small language, with “make”, “when” and “otherwise” as keywords, and an editor that shows how the code is read.',
    problem: 'I wanted to know how a computer gets from text to behaviour, so I wrote every step in between.',
    features: ['Lexer, parser and interpreter written from scratch', 'Functions, loops and classes', 'Viewer for tokens and the syntax tree'],
    contribution: 'I designed the language and built the interpreter and the editor.',
    stage: 'A learning project that runs locally.',
    stack: ['TypeScript', 'React'],
    links: [],
  },
  {
    slug: 'network-routing-simulator',
    name: 'Network Routing Simulator',
    kind: 'Networking',
    tier: 'exploration',
    image: 'network',
    imageAlt: 'Five connected routers with the fastest route from A to C highlighted',
    summary: 'Draw a network, set the delays, switch a router off and watch traffic find another way.',
    problem: 'Routing is hard to picture from a textbook. Here you can break the network and see what changes.',
    features: ['Drag-and-drop routers and weighted links', 'Shortest paths with Dijkstra’s algorithm', 'Live routing tables', 'Router failure and packet animation'],
    contribution: 'I built the simulator, including the routing logic and the canvas.',
    stage: 'A learning project that runs locally.',
    stack: ['React', 'TypeScript', 'React Flow'],
    links: [repo('networking-routing-simulator')],
  },
  {
    slug: 'gridsheet',
    name: 'GridSheet',
    kind: 'Spreadsheet engine',
    tier: 'exploration',
    logo: '/logos/gridsheet.webp',
    image: 'gridsheet',
    imageAlt: 'GridSheet with formulas adding up an equipment list',
    summary: 'A desktop spreadsheet with a formula engine I wrote without any libraries.',
    problem: 'Change one cell and dozens may need to update, in the right order. I wanted to solve that myself.',
    features: ['Formulas across cells and sheets', 'Dependency tracking and circular reference detection', 'Formatting, resizing and keyboard navigation', 'Opens and saves its own workbooks'],
    contribution: 'I built the calculation engine and the desktop app around it.',
    stage: 'A learning project, packaged for Windows.',
    stack: ['TypeScript', 'Electron', 'React'],
    links: [],
  },
];

export const byTier = (tier: Tier) => projects.filter((project) => project.tier === tier);
export const findProject = (slug: string | undefined) => projects.find((project) => project.slug === slug);
