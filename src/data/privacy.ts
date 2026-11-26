/**
 * The privacy policy, kept out of `portfolio.ts` because it is a separate
 * document rather than portfolio content. Components hold no copy, so every
 * sentence below lives here.
 *
 * Compounds are joined with non-breaking hyphens (U+2011) for the same reason
 * the display copy uses them: they must never split across two lines.
 */

export type PrivacySection = {
  id: string
  label: string
  paragraphs: string[]
  /** Optional bulleted run, rendered after the paragraphs. */
  list?: string[]
  /** Optional paragraphs that follow the list. */
  after?: string[]
}

export const privacy: { lastUpdated: string; sections: PrivacySection[] } = {
  lastUpdated: '26 November 2026',

  sections: [
    {
      id: 'who-i-am',
      label: 'Who I am',
      paragraphs: [
        'This site is run by Zakariya Khalid, an individual based in the United Kingdom. For the purposes of the UK GDPR, I am the data controller for the information described here — the person who decides what is collected and why.',
        'You can reach me about anything on this page at hello@zakariyakhalid.com.',
      ],
    },
    {
      id: 'what-i-collect',
      label: 'What this site collects',
      paragraphs: [
        'The only data this site collects is website analytics, through Cloudflare Web Analytics. There are no forms, no accounts, no newsletter, no comments and no payments, and nothing here is sold or shared for advertising.',
        'When you visit, analytics may record:',
      ],
      list: [
        'The pages and paths you view, and the page you arrived from',
        'How you reached the site — a search engine, a link, or directly',
        'The country the request came from',
        'Device type (desktop, mobile or tablet) and browser',
        'How long the page took to load, and its Core Web Vitals scores',
      ],
      after: [
        'That is the whole list. Cloudflare works out the country from the request as it arrives; your IP address is not kept with the analytics, and there is no visitor profile, session recording, scroll or click tracking attached to you.',
      ],
    },
    {
      id: 'analytics-storage',
      label: 'Analytics, cookies and consent',
      paragraphs: [
        'Analytics is Cloudflare Web Analytics, which is built into the Cloudflare network that hosts and serves this site. There is no Google Analytics, no Google Tag Manager, no third‑party analytics script and no advertising, remarketing or cross‑site tracking tag anywhere on this site.',
        'Cloudflare Web Analytics sets no cookies. It stores nothing in your browser — no cookie, no local storage, no session storage — and does not fingerprint you from your IP address or user agent. There is therefore no analytics cookie to accept, decline or delete, and no consent banner to dismiss.',
      ],
      after: [
        'Because nothing is stored on your device and visitors are not identified, there is no visitor ID linking one visit to the next: the reports count page views, visits and timings, not people.',
      ],
    },
    {
      id: 'lawful-basis',
      label: 'Why I am allowed to do this',
      paragraphs: [
        'Under the UK GDPR I need a lawful basis for processing personal data. For analytics that basis is my legitimate interest in understanding how the site is used and how quickly it loads so I can improve it (Article 6(1)(f)).',
        'The Privacy and Electronic Communications Regulations (PECR) require your consent before cookies are set. Because Cloudflare Web Analytics sets no cookies and stores nothing on your device, that rule is not engaged and there is nothing to opt in to. The reports contain no identifiable personal data, but you can still object to the processing on legitimate‑interest grounds — see Turning analytics off below.',
      ],
    },
    {
      id: 'site-storage',
      label: 'What the site stores on your device',
      paragraphs: [
        "The site remembers whether you chose the dark or light theme, in localStorage under the key portfolio-theme. It holds the word 'dark' or 'light' and nothing else: no identifier, no timestamp, no tracking value, and it is never sent anywhere.",
        "That storage is there to apply the appearance you picked, so it does not need your consent. Clearing your browser's site data deletes it, and the site falls back to your operating system's setting.",
      ],
    },
    {
      id: 'third-parties',
      label: 'Who else is involved',
      paragraphs: ['One company processes data on my behalf:'],
      list: [
        "Cloudflare, Inc. — hosting, delivery and DNS for this site, and the provider of Cloudflare Web Analytics. Cloudflare's servers keep standard request logs, including IP address and user agent, for security and to serve pages reliably.",
      ],
      after: [
        'Cloudflare Web Analytics does not build a profile of you, does not follow you to other sites and is not used for advertising. Data can be transferred outside the UK; those transfers rely on Cloudflare’s equivalent safeguards.',
        'I do not sell your data, and I do not share it with anyone else.',
      ],
    },
    {
      id: 'retention',
      label: 'How long it is kept',
      paragraphs: [
        'Cloudflare keeps raw, unsampled analytics for 7 days and then reduces it to aggregated figures, which stay available in the dashboard for the previous 6 months. Cloudflare keeps its request logs for days rather than months.',
        'If you email me, I keep the thread for as long as our conversation needs it.',
      ],
    },
    {
      id: 'your-rights',
      label: 'Your rights',
      paragraphs: ['Under the UK GDPR you have the right to:'],
      list: [
        'be told what happens to your data, and to see a copy of it',
        'have inaccurate data corrected',
        'have your data erased',
        'restrict or object to processing',
        'receive your data in a portable format',
        'withdraw consent at any time, where consent is what I rely on',
      ],
      after: [
        'To exercise any of these, email hello@zakariyakhalid.com and I will respond within one month. The analytics are aggregate rather than personal, so there may be no individual record to find — but I will tell you what exists, and I will stop counting your visits if you ask.',
        "If you are unhappy with how I have handled it, you can complain to the Information Commissioner's Office at ico.org.uk or on 0303 123 1113. I would rather you came to me first.",
      ],
    },
    {
      id: 'objecting',
      label: 'Turning analytics off',
      paragraphs: ['You can stop analytics at any time, for free and without giving a reason:'],
      list: [
        'Block or allow‑list Cloudflare’s analytics request in your browser’s privacy settings, or browse with a tracker blocker. The site works exactly the same without it.',
        'Email hello@zakariyakhalid.com and ask me not to count your visits. The reports are aggregated by page and country rather than by person, so the practical step is to drop requests from where you are; I will do that and tell you what I changed.',
        'Browse with your browser’s tracking protection or a private window, which usually stops the request at the browser.',
      ],
      after: [
        'There is no stored analytics choice to clear, because the site stores nothing on your device for analytics in the first place.',
      ],
    },
    {
      id: 'changes',
      label: 'Changes to this page',
      paragraphs: [
        'This page was last updated on 26 November 2026. If the way the site handles data changes — a new analytics tool, an advertising tag, a contact form — this page will be updated before that change goes live, and the date above will move with it.',
        'Questions about any of it: hello@zakariyakhalid.com.',
      ],
    },
  ],
}
