/* Portfolio content — edit this file to update case studies and the project gallery.
   Claims here mirror the project write-ups already published on the site and the repositories.
   Statuses marked "confirm" in the README were not independently verifiable — change them freely. */
window.PORTFOLIO_DATA = {
  cases: [
    {
      id: 'ignyt', title: 'IGNYT', cat: 'Fitness technology', status: 'Live',
      summary: 'An offline-first fitness, workout, nutrition and health tracking app. The phone is the source of truth; the cloud only adds sync.',
      problem: 'Most fitness apps need a connection, lock core features behind accounts and split workouts, food and health data across separate tools.',
      users: 'Gym-goers, Hyrox and strength athletes, and people who want workouts, nutrition and health data in one private place.',
      research: 'Built around real training workflows: planning sessions, timing sets, logging food and reading health data from the phone.',
      arch: ['Capacitor app', 'On-device store', 'Health Connect / HealthKit', 'FastAPI + Firestore sync'],
      impl: 'One Capacitor codebase with native Kotlin (Android) and Swift (iOS) plugins for health data, a FastAPI backend with Firestore for sync, and Playwright for end-to-end tests.',
      features: ['Workout planner and timer', '1,000+ exercise library', 'Hyrox training plans', 'Adaptive coach engine', 'Food log and nutrition', 'Health Connect and HealthKit', 'Achievement system (82 badges)'],
      challenges: 'Keeping the app fully usable offline while still syncing safely, and mapping two different native health APIs onto one data model.',
      results: ['Offline-first by design', '1,000+ exercises in the library', '82 achievement badges', 'Android and iOS from one codebase'],
      stack: ['Capacitor', 'Kotlin', 'Swift', 'FastAPI', 'Firestore', 'Playwright'],
      shots: ['assets/shots/ignyt-home.webp', 'assets/shots/ignyt-features.webp', 'assets/shots/ignyt-download.webp'],
      demo: 'https://ignytfit.in/', repo: ''
    },
    {
      id: 'erp', title: 'Ponnar Sankar ERP', cat: 'Enterprise business software', status: 'Live',
      summary: 'A multi-branch ERP for a tractor and spare-parts dealership: one system for every counter, workshop, warehouse and ledger.',
      problem: 'A dealer with a head office and five branches ran sales, stock, service and accounts in separate places, so nobody had one reliable view of the business.',
      users: 'Branch counter staff, workshop and service teams, accountants and the management team.',
      research: 'Modelled the dealer\'s real flows: quick sales, machine sales through delivery, inter-branch stock transfers, service job cards and month-end accounts.',
      arch: ['React web app / PWA', 'Node.js API', 'PostgreSQL + Firebase', 'Cloud Run'],
      impl: 'React and TypeScript front end, a Node.js API on Cloud Run with PostgreSQL, Firebase services, MapLibre for the business map, and the WhatsApp Cloud API for customer messages.',
      features: ['Quick sale and GST invoices', 'Machine sales to delivery', 'Multi-branch stock and transfers', 'Service job cards and warranty', 'Cash book, ledgers and P&L', 'Payroll and attendance', 'WhatsApp messages', 'Forecasts and management dashboard'],
      challenges: 'Keeping stock and ledgers consistent across branches, and making a dense system fast to use at a busy sales counter.',
      results: ['Runs a head office plus five branches', 'Web app, installable PWA and Android app', 'Assistant answers in English and Tamil'],
      stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Firebase', 'MapLibre', 'Cloud Run'],
      shots: [],
      demo: 'https://ponnarsankarerp.in/', repo: 'https://github.com/varun642002/erp-starter-kit',
      note: 'The repository is an open-source starter kit derived from this work, not the client\'s private system.'
    },
    {
      id: 'toolkit', title: 'Claude Code Toolkit', cat: 'Open-source AI developer tools', status: 'Open Source',
      summary: 'Twelve open-source tools that improve Claude Code workflows. Zero-dependency Node, nothing phones home.',
      problem: 'AI coding sessions can leak secrets into context, close on a failing build, forget what happened last time and hide where the tokens went.',
      users: 'Developers who use Claude Code day to day and want safer, more observable sessions.',
      research: 'Each tool began as a fix for a problem in my own daily workflow, then was released because the problem is common.',
      arch: ['Claude Code hook / plugin', 'Local files only', 'Plain JSONL / Node'],
      impl: 'Plain Node.js with no runtime dependencies. Hooks run locally on tool events, memory is stored as plain JSONL, and a weekly GitHub Actions job builds the plugin health index.',
      features: ['Secret protection hook', 'Never close on a red build', 'Persistent project memory', 'Search every past session', 'Token and cost analysis', 'Git-based standup generation', 'Lean agents and skills', 'Weekly plugin health index'],
      challenges: 'Staying dependency-free and fast enough to run on every tool call, while being predictable about when a hook warns or blocks.',
      results: ['12 published tools', 'MIT licensed', 'No accounts, no servers, nothing leaves the machine'],
      stack: ['Node.js', 'JavaScript', 'Claude Code', 'GitHub Actions'],
      shots: [], demo: '', repo: 'https://github.com/varun642002'
    },
    {
      id: 'coach', title: 'IGNYT Coach', cat: 'Fitness SaaS', status: 'In Development',
      summary: 'A management platform for personal trainers, gyms and coaches. Assigned work syncs into the client\'s IGNYT app.',
      problem: 'Trainers manage clients across spreadsheets, chat apps and payment tools, with no direct link to what the client actually does in their training app.',
      users: 'Gym owners, trainers, assistants and online coaches, plus their clients.',
      research: 'Mapped the trainer workflow: onboarding a client, building a programme and meal plan, checking in, messaging and billing.',
      arch: ['Next.js web app', 'FastAPI', 'PostgreSQL', 'IGNYT client app sync'],
      impl: 'A FastAPI back end with PostgreSQL and role-based access for owners, trainers and assistants; a Next.js and TypeScript front end; Capacitor for the Android build; Docker for deployment.',
      features: ['Client management', 'Programme builder', 'Meal plans', 'Check-ins and messaging', 'Billing and payments', 'Role-based access', 'Sync to the IGNYT app'],
      challenges: 'Designing roles and permissions that fit gyms of different sizes, and keeping assigned programmes in step with the client app.',
      results: ['Live app deployed', 'Three roles with scoped access', 'Realtime chat between trainer and client'],
      stack: ['FastAPI', 'PostgreSQL', 'Next.js', 'TypeScript', 'Capacitor', 'Docker'],
      shots: [], demo: 'https://ignyt-coach.vercel.app/', repo: 'https://github.com/varun642002/ignyt-coach'
    },
    {
      id: 'nova', title: 'Nova Browser', cat: 'Desktop software', status: 'Open Source',
      summary: 'A Chromium desktop browser focused on privacy and productivity, with its own ad blocker, passkeys and PDF tools written from scratch.',
      problem: 'Mainstream browsers bundle trackers, rely on large dependency trees and make privacy and productivity features hard to reach.',
      users: 'People who want a private, tidy browser, and developers interested in how browser features work.',
      research: 'Chose features by daily use: blocking, tab organisation, per-site control and document handling.',
      arch: ['Electron shell', 'Filter engine', 'Passkey authenticator', 'PDF writer'],
      impl: 'Electron on Chromium. The ad-block filter engine, BitTorrent client, QR encoder, passkey authenticator and PDF annotation writer are written without runtime dependencies; Electron is the only dev dependency.',
      features: ['Ad blocking', 'Vertical tabs and workspaces', 'DNS over HTTPS', 'Per-site permissions', 'Reading mode', 'Separate profiles', 'Passkey authentication', 'PDF annotation'],
      challenges: 'Verifying hand-written protocol code against independent references rather than against itself.',
      results: ['Around 1,000 automated tests', 'CBOR checked against RFC 8949 vectors', 'QR output verified by decoding', 'PDF output opened in PDFium'],
      stack: ['Electron', 'JavaScript', 'Node.js', 'Chromium'],
      shots: [], demo: '', repo: 'https://github.com/varun642002/nova-browser'
    }
  ],
  /* gallery statuses, in the same order as the .wcard elements */
  gallery: [
    { cats: ['mobile'], status: 'Prototype' },
    { cats: ['mobile'], status: 'In Development' },
    { cats: ['ai', 'analytics'], status: 'Live' },
    { cats: ['analytics'], status: 'Academic Project' },
    { cats: ['analytics', 'oss'], status: 'Open Source' },
    { cats: ['analytics', 'oss'], status: 'Open Source' },
    { cats: ['analytics'], status: 'Academic Project' },
    { cats: ['engineering'], status: 'Academic Project' },
    { cats: ['business'], status: 'Live' },
    { cats: ['business', 'mobile'], status: 'In Development' }
  ],
  filters: [
    ['all', 'All'], ['analytics', 'Analytics'], ['business', 'Business Software'],
    ['ai', 'AI & Automation'], ['mobile', 'Mobile Applications'], ['engineering', 'Engineering'], ['oss', 'Open Source']
  ]
};
