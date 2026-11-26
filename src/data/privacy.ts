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
        'The only data this site collects is website analytics. There are no forms, no accounts, no newsletter, no comments and no payments, and nothing here is sold or shared for advertising.',
        'When you visit, analytics may record:',
      ],
      list: [
        'The pages and paths you view, and the page you arrived from',
        'How you reached the site — a search engine, a link, or directly',
        'An approximate location, derived from your IP address (usually city or region)',
        'Device, browser, operating system, screen size and language',
        'How long you spend on a page and how long a visit lasts',
      ],
      after: [
        'Umami does not store your IP address: it uses it to work out an approximate location and to build a temporary session identifier, then discards it. None of this is used to identify you personally, and I could not do so from the reports it produces.',
      ],
    },
    {
      id: 'analytics-storage',
      label: 'Analytics, cookies and consent',
      paragraphs: [
        'This site uses Umami — an open‑source analytics tool that I run myself at umami.zakariyakhalid.com. There is no Google Analytics, no Google Tag Manager and no advertising, remarketing or cross‑site tracking tag anywhere on this site.',
        'Umami uses no cookies, and it writes nothing to your local storage or session storage. There is no analytics cookie to accept, decline or delete, and no consent banner to dismiss.',
      ],
      after: [
        'To tell one visit from another without a cookie, Umami builds a temporary session identifier on its own server: a hash of the website ID, your IP address, your browser’s user agent and a salt that it rotates on a schedule. The IP address is used for that calculation and for the approximate location, and is not saved with the visit. When the salt rotates, the identifier changes and the link to earlier visits is broken — there is no persistent ID that follows you around, here or on any other site.',
      ],
    },
    {
      id: 'lawful-basis',
      label: 'Why I am allowed to do this',
      paragraphs: [
        'Under the UK GDPR I need a lawful basis for processing personal data. For analytics that basis is my legitimate interest in understanding how the site is used so I can improve it (Article 6(1)(f)).',
        'The Privacy and Electronic Communications Regulations (PECR) require your consent before cookies are set. Because Umami sets no cookies and stores nothing on your device, that rule is not engaged and there is nothing to opt in to. You still have the right to object to the analytics on legitimate‑interest grounds at any time — see Turning analytics off below.',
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
      paragraphs: [
        'The analytics run on my own server, so no analytics company receives your data. The only other party involved is:',
      ],
      list: [
        "Cloudflare, Inc. — hosting, delivery and DNS for this site. Cloudflare's servers keep standard request logs, including IP address and user agent, for security and to serve pages reliably.",
      ],
      after: [
        'Because I host Umami myself, no third party can use the analytics for advertising or combine them with what it knows about you elsewhere. Requests still pass through Cloudflare’s network, which may involve transfers outside the UK under Cloudflare’s equivalent safeguards.',
        'I do not sell your data, and I do not share it with anyone else.',
      ],
    },
    {
      id: 'retention',
      label: 'How long it is kept',
      paragraphs: [
        'Umami keeps event‑level data for up to 12 months, after which it is deleted or aggregated. Cloudflare keeps its request logs for days rather than months.',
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
        'To exercise any of these, email hello@zakariyakhalid.com and I will respond within one month. Analytics data is tied to a rotating session identifier rather than a name, so I may ask for something that helps me find it — and in most cases I will simply be able to stop collecting from you.',
        "If you are unhappy with how I have handled it, you can complain to the Information Commissioner's Office at ico.org.uk or on 0303 123 1113. I would rather you came to me first.",
      ],
    },
    {
      id: 'objecting',
      label: 'Turning analytics off',
      paragraphs: ['You can stop analytics at any time, for free and without giving a reason:'],
      list: [
        "Block or allow‑list scripts in your browser's privacy settings, or browse with a tracker blocker. The site works exactly the same without the analytics script.",
        'Email hello@zakariyakhalid.com and ask me to exclude your visits. I will.',
        'Use your browser’s tracking‑protection or private‑window modes, which usually stop the script loading at all.',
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
