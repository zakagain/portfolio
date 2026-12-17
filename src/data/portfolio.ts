export type Link = {
  label: string
  href: string
  /** External links open in a new tab. */
  external?: boolean
}

export type Project = {
  id: string
  title: string
  /** One-liner shown on the card. */
  summary?: string
  /** Optional longer paragraph. */
  description?: string
  tech: string[]
  links: Link[]
  status?: 'live' | 'in-progress' | 'archived'
  featured?: boolean
}

export type Experience = {
  role: string
  organisation: string
  location?: string
  /** Optional link (e.g. the organisation's site). Opens in a new tab when external. */
  link?: Link
  start: string
  /** Omit for a role that is still current. */
  end?: string
  summary?: string
  highlights?: string[]
  tech?: string[]
}

export type SkillGroup = {
  category: string
  items: string[]
}

export type SocialLink = Link & {
  handle: string
}

export const profile = {
  name: 'Zakariya Khalid',
  /** Standalone title, used in document titles and meta descriptions. */
  role: 'Design Engineer // Independent Developer',
  /** The same title folded into running prose, used in page copy. */
  descriptor: 'Independent Design Engineer',
  location: 'United Kingdom',
  email: 'hello@zakariyakhalid.com',
  resumeUrl: '/resume.pdf',
} as const

export const socials: SocialLink[] = [
  { label: 'GitHub', handle: '@zakagain', href: 'https://github.com/zakagain', external: true },
  {
    label: 'Email',
    // Read from `profile` so the address is only ever written down once.
    handle: profile.email,
    href: `mailto:${profile.email}`,
  },
]

/** Drives the nav bar and the routes in `App.tsx`. */
export const navLinks = [
  // Trailing slashes are the canonical form Cloudflare Pages serves; linking
  // straight to them avoids a 308 hop on every crawl.
  { to: '/work/', label: 'Work' },
  { to: '/capabilities/', label: 'Capabilities' },
  { to: '/contact/', label: 'Contact' },
] as const

/**
 * The hero: a statement on the left, a three-line abstract on the right.
 * The lines are separate so the abstract keeps its editorial shape.
 */
export const hero = {
  statement: "I don't really know what I'm doing, I just like making things.",
  abstract: [
    'An independent design engineer based in the United Kingdom.',
    'Currently Head of Software at Orca Systems.',
    'One person, full stack — interface to infrastructure.',
  ],
  jump: { label: 'View Selected Index', to: '/work/' },
} as const

export const bio = {
  paragraphs: [
    "I'm Zakariya Khalid, an independent design engineer based in the UK with a strong focus on web development and self-hosted infrastructure. I enjoy building clean, functional tools and exploring how systems work from the code up. I'm very interested in web design. ",
  ],
  facts: [
    { label: 'Based in', value: profile.location },
    { label: 'Focus', value: 'Web development' },
  ],

  currently: [
    'Reading Project Hail Mary',
    'Playing Spider-Man 2',
    'Some other random things',
  ],
}

export const projects: Project[] = [
  {
    id: 'orca-console',
    title: 'Orca Console',
    summary: 'The web interface for your Orca. Currently a UI prototype in development.',
    tech: ['TypeScript', 'CSS'],
    status: 'in-progress',
    links: [
      {
        label: 'Live site',
        href: 'https://orca-systems.github.io/orca-console/',
        external: true,
      },
      {
        label: 'Source',
        href: 'https://github.com/orca-systems/orca-console',
        external: true,
      },
    ],
  },
  {
    id: 'premiere-tui',
    title: 'Premiere TUI',
    summary: 'Scaffold Premiere Pro projects instantly.',
    tech: ['Powershell 7'],
    status: 'live',
    links: [
      { label: 'Live site', href: 'https://premiere-tui.zakariyakhalid.com', external: true },
      { label: 'Source', href: 'https://github.com/zakagain/premiere-tui', external: true },
    ],
  },
  {
    id: 'config-journal',
    title: 'Config Journal',
    summary: 'A personal blog for notes, writing and whatever else needs a home.',
    tech: ['TypeScript', 'JavaScript'],
    status: 'live',
    links: [
      { label: 'Live site', href: 'https://config-journal.zakariyakhalid.com', external: true },
      { label: 'Source', href: 'https://github.com/zakagain/config-journal', external: true },
    ],
  },
  {
    id: 'mac-space-period',
    title: 'Mac Space Period',
    summary: 'Jump between macOS Spaces from a single hotkey.',
    tech: ['AutoHotkey v2'],
    status: 'live',
    links: [
      { label: 'Live site', href: 'https://msp.zakariyakhalid.com', external: true },
      { label: 'Source', href: 'https://github.com/zakagain/MSP', external: true },
    ],
  },
  {
    id: 'finance-app',
    title: 'Finance App',
    summary: 'Track what you spend and see where it actually goes.',
    tech: ['TypeScript', 'CSS'],
    status: 'live',
    links: [
      { label: 'Live site', href: 'https://zakagain.github.io/finance-app', external: true },
      { label: 'Source', href: 'https://github.com/zakagain/finance-app', external: true },
    ],
  },
  {
    id: 'icao-lookup',
    title: 'ICAO Lookup',
    summary: 'Look up an airport by its ICAO code in seconds.',
    tech: ['HTML', 'CSS'],
    status: 'live',
    links: [
      { label: 'Live site', href: 'https://zakagain.github.io/ICAO_lookup/', external: true },
      { label: 'Source', href: 'https://github.com/zakagain/ICAO_lookup', external: true },
    ],
  },
  {
    id: 'fake-tokens',
    title: 'Fake Tokens',
    // Served from this site: `public/tokens` is a submodule of
    // github.com/zakagain/fake-tokens, and Vite copies it to /tokens/.
    summary: 'A token-usage dashboard, hosted here at /tokens.',
    tech: ['HTML', 'JavaScript', 'CSS'],
    status: 'live',
    links: [
      { label: 'Live site', href: '/tokens/' },
      { label: 'Source', href: 'https://github.com/zakagain/fake-tokens', external: true },
    ],
  },
  {
    id: 'hz',
    title: 'Hz',
    summary: 'Restorative audio therapy, for slowing down and starting again.',
    tech: ['React', 'TypeScript', 'JavaScript'],
    status: 'live',
    links: [
      { label: 'Live site', href: 'https://zakagain.github.io/hz', external: true },
      { label: 'Source', href: 'https://github.com/zakagain/hz', external: true },
    ],
  },
]

export const experience: Experience[] = [
  {
    role: 'Head of Software',
    organisation: 'Orca Systems',
    link: {
      label: 'Orca Servers',
      href: 'https://orcaservers.com/?utm_source=zakariyakhalid.com',
      external: true,
    },
    start: '2026',
    summary:
      'Early stages. Joined Orca Systems (https://orcaservers.com) as Head of Software.',
  },
]

/**
 * One flat list rather than separate categories. Every language used across the
 * projects above is marked as a basic skill; keep those in step with the
 * project `tech` lists.
 */
export const skills: SkillGroup[] = [
  {
    category: 'Skills',
    items: [
      'TypeScript (basic skills)',
      'JavaScript (basic skills)',
      'Python (basic skills)',
      'HTML (basic skills)',
      'CSS (basic skills)',
      'AutoHotkey v2 (basic skills)',
      'React',
      'Accessibility',
      'Node.js',
      'REST APIs',
      'Postgres',
      'Git',
      'Vite',
      'Testing',
      'CI/CD',
    ],
  },
]

/**
 * Headline numbers in the hero band. The project count is derived from
 * `projects`, so it cannot drift out of step with the rest of the page.
 */
export const metrics = [
  {
    value: String(projects.filter((project) => project.status === 'live').length).padStart(2, '0'),
    label: 'Live projects',
  },
  { value: '2026', label: 'Joined Orca Systems' },
]
