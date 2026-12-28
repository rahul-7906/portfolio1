import {
  achievements,
  certifications,
  codingProfiles,
  education,
  leadership,
  profile,
  projects,
  seasons,
  skillCategories,
  type Project,
} from './portfolio';

export type AssistantAction = {
  label: string;
  href?: string;
  section?: string;
};

export type AssistantReply = {
  text: string;
  topic?: string;
  actions?: AssistantAction[];
  suggestions?: string[];
};

export const STARTER_PROMPTS = [
  'Who is Rahul?',
  'Why hire Rahul?',
  'Tell me about GyanSetu 2.0',
  'Tell me about LinkPulse',
  'Coding profiles',
  'Certificates & awards',
];

const byId = (id: string) => projects.find((p) => p.id === id) ?? projects[0];

/** Lightweight edit distance for tolerant typo matching (max distance 1–2 on words >= 5 chars). */
function levenshtein(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 99;
  const dp: number[] = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = i - 1;
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = tmp;
    }
  }
  return dp[b.length];
}

function normalize(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9.+/\- ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function matchesTerm(q: string, words: string[], term: string): boolean {
  if (q.includes(term)) return true;
  if (term.includes(' ') || term.length < 5) return false;
  const maxDist = term.length >= 8 ? 2 : 1;
  return words.some((w) => w.length >= 4 && levenshtein(w, term) <= maxDist);
}

function scoreTerms(q: string, words: string[], terms: string[]): number {
  let score = 0;
  for (const t of terms) {
    if (matchesTerm(q, words, t)) {
      score += t.includes(' ') ? 5 : t.length >= 7 ? 4 : 3;
    }
  }
  return score;
}

function fmtProject(p: Project, extraNote?: string): AssistantReply {
  const actions: AssistantAction[] = [];
  if (p.liveUrl) actions.push({ label: 'Live Site ↗', href: p.liveUrl });
  if (p.github) actions.push({ label: 'GitHub ↗', href: p.github });
  actions.push({ label: 'View Projects', section: '#originals' });

  const lines = [
    `### ${p.title} (${p.year}) · ${p.roleLabel}`,
    p.logline,
    '',
    `- **Stack:** ${p.stack.join(', ')}`,
    `- **Highlights:** ${p.metrics.map((m) => `${m.value} ${m.label}`).join(' · ')}`,
  ];
  if (p.video) {
    lines.push(`- **Demo Video:** Embedded walkthrough (\`${p.video.duration}\`)`);
  }
  if (p.privateRepo) {
    lines.push(`> Repo is kept **private** to protect active production workflows and real users.`);
  }
  if (extraNote) {
    lines.push('', extraNote);
  }

  return {
    topic: p.id,
    text: lines.join('\n'),
    actions,
    suggestions: ['All projects', 'What are his skills?', 'How can I contact him?'],
  };
}

type Rule = {
  id: string;
  allowCompound?: boolean;
  score: (q: string, words: string[], lastTopic?: string) => number;
  reply: (q: string, lastTopic?: string) => AssistantReply;
};

const RULES: Rule[] = [
  {
    id: 'greeting',
    score: (q) =>
      /^(hi|hello|hey|hii|helo|yo|namaste|sup|good (morning|afternoon|evening))\b/.test(q) && q.length < 32
        ? 12
        : 0,
    reply: () => ({
      topic: 'greeting',
      text: [
        '### Hey! Welcome to Rahul’s Portfolio',
        'I’m grounded in every verified detail of **Rahul Melkani**’s tech journey.',
        '',
        'You can ask me about:',
        '- **Projects:** GyanSetu 2.0, LinkPulse, GyanSetu 1.0, FocusFlow & JS Core Suite',
        '- **Demos & Proof:** Embedded MP4 videos & Cloudflare analytics',
        '- **Skills & Profiles:** Web dev stack, Cybersecurity certs & LC / GFG / CF / THM',
        '- **Background:** 8 verified certificates, awards, community & contact',
      ].join('\n'),
      suggestions: ['Who is Rahul?', 'Why hire Rahul?', 'Tell me about GyanSetu 2.0'],
    }),
  },
  {
    id: 'thanks',
    score: (q) => (/^(thanks|thank you|thx|cool|awesome|great|nice|amazing|good job|bye|goodbye|see ya)\b/.test(q) && q.length < 40 ? 10 : 0),
    reply: () => ({
      topic: 'thanks',
      text: [
        '### Happy to help!',
        `Feel free to explore the portfolio, or reach Rahul directly at \`${profile.email}\`.`,
      ].join('\n'),
      actions: [
        { label: 'Email Rahul ↗', href: `mailto:${profile.email}` },
        { label: 'LinkedIn ↗', href: profile.links.linkedin },
      ],
    }),
  },
  {
    id: 'follow-up',
    score: (q, _w, lastTopic) =>
      lastTopic &&
      ['gyansetu-2', 'linkpulse', 'gyansetu', 'focusflow', 'js-mini-projects'].includes(lastTopic) &&
      /^(tell me more|more|details|stack|tech stack|features|link|links|github|live|demo|video|url|repo)\b/.test(q)
        ? 11
        : 0,
    reply: (q, lastTopic) => {
      const p = byId(lastTopic!);
      if (q.includes('feature')) {
        return {
          topic: p.id,
          text: [`### ${p.title} — Key Features`, ...p.features.map((f) => `- ${f}`)].join('\n'),
          actions: [
            ...(p.liveUrl ? [{ label: 'Live Site ↗', href: p.liveUrl }] : []),
            ...(p.github ? [{ label: 'GitHub ↗', href: p.github }] : []),
          ],
          suggestions: ['All projects', 'What are his skills?'],
        };
      }
      return fmtProject(p);
    },
  },
  {
    id: 'phone-privacy',
    score: (q, w) => scoreTerms(q, w, ['phone', 'mobile', 'call', 'phone number', 'contact number', 'personal number', 'whatsapp number', 'cell']),
    reply: () => ({
      topic: 'contact',
      text: [
        '### Contact & Privacy',
        'Rahul doesn’t list a personal phone number publicly on this site.',
        '',
        'Best ways to reach him:',
        `- **Email:** \`${profile.email}\``,
        '- **LinkedIn:** `linkedin.com/in/rahulmelkani`',
        '- **Community:** Gyan Setu WhatsApp (for peer learning)',
      ].join('\n'),
      actions: [
        { label: 'Email Rahul ↗', href: `mailto:${profile.email}` },
        { label: 'LinkedIn ↗', href: profile.links.linkedin },
      ],
      suggestions: ['How can I contact him?', 'Gyan Setu Community'],
    }),
  },
  {
    id: 'why-hire',
    allowCompound: true,
    score: (q, w) =>
      scoreTerms(q, w, [
        'why hire',
        'hire him',
        'hire rahul',
        'strength',
        'strengths',
        'stand out',
        'special',
        'best quality',
        'why choose',
        'what makes',
        'good fit',
        'pitch',
        'impressive',
      ]),
    reply: () => ({
      topic: 'why-hire',
      text: [
        '### Why Rahul Stands Out',
        'Even in **B.Tech CSE 1st Year (2026–2030)**, Rahul builds and ships real software:',
        '',
        '1. **Ships live products:** Built `GyanSetu 2.0` solo (`1,000+` views & `574` unique visits in 15 days) plus LinkPulse, GyanSetu 1.0, FocusFlow & JS Core Suite.',
        '2. **Strong fundamentals:** Consistent Rank 1 (`96%` in 10th, `92.8%` in 12th PCM) and active on LeetCode, GFG & Codeforces.',
        '3. **Proven under pressure:** 3rd Place at **Quizverse 2026** against senior batches, Innovista 36-Hr Hackathon & SIH 2026 Internal Round.',
        '4. **Verified learning:** **8 certificates & badges** from AWS, Microsoft, Cisco & IBM SkillsBuild.',
        '5. **Collaborative mindset:** Learns, builds, and shares alongside a **1,500+** member peer community.',
      ].join('\n'),
      actions: [
        { label: 'Email Rahul ↗', href: `mailto:${profile.email}` },
        { label: 'View Resume', section: '#story' },
      ],
      suggestions: ['Tell me about GyanSetu 2.0', 'Coding profiles', 'Certificates & awards'],
    }),
  },
  {
    id: 'availability',
    allowCompound: true,
    score: (q, w) =>
      scoreTerms(q, w, ['internship', 'intern', 'available', 'open to', 'freelance', 'job', 'opportunity', 'work together', 'collaborate', 'collab', 'hire']),
    reply: () => ({
      topic: 'contact',
      text: [
        '### Availability & Collaboration',
        'Rahul is open to **internships**, web development collaborations, hackathons, and building with curious teams.',
        '',
        `- **Email:** \`${profile.email}\``,
        '- **LinkedIn:** `linkedin.com/in/rahulmelkani`',
        '- **GitHub:** `github.com/rahul-7906`',
        `- **Location:** ${profile.location} (remote-friendly)`,
      ].join('\n'),
      actions: [
        { label: 'Email Rahul ↗', href: `mailto:${profile.email}` },
        { label: 'LinkedIn ↗', href: profile.links.linkedin },
        { label: 'View Resume', section: '#story' },
      ],
      suggestions: ['Why hire Rahul?', 'All projects'],
    }),
  },
  {
    id: 'gyansetu-2-analytics',
    allowCompound: true,
    score: (q, w) => {
      let s = scoreTerms(q, w, [
        'gyansetu 2',
        'gyansetu 2.0',
        'gyansetutech',
        'cloudflare',
        'analytics',
        'traffic',
        'bandwidth',
        '574',
        '73.75',
        '928',
        'page views',
        'page view',
        'edge request',
        'private repo',
        'real users',
      ]);
      if (q.includes('gyansetu') && !q.includes('1.0') && !q.includes('gyansetu 1') && !q.includes('community') && !q.includes('whatsapp')) {
        s += 5;
      }
      return s;
    },
    reply: () => {
      const p = byId('gyansetu-2');
      return fmtProject(
        p,
        [
          '### Verified Cloudflare Telemetry',
          '- **Human traffic (15 days):** `1,000+` page views & `574` unique visits (cookieless, bot-filtered).',
          '- **Edge scale (7 days):** `73.75k` total requests & `~928 MB` bandwidth across Cloudflare.',
          '> Cropped proof cards are viewable inside the **GyanSetu 2.0** project modal.',
        ].join('\n'),
      );
    },
  },
  {
    id: 'linkpulse',
    allowCompound: true,
    score: (q, w) =>
      scoreTerms(q, w, [
        'linkpulse',
        'link pulse',
        'url shortener',
        'url manager',
        'ghost click',
        'bot filter',
        'qr code',
        'password link',
        'expiry',
        'tech-titans',
        'tech titans',
        'dipanshu',
        'tanushree',
        'nikita',
        'ankush',
        'tech geeks',
      ]),
    reply: () =>
      fmtProject(
        byId('linkpulse'),
        '> Built with **TECH-TITANS** (Dipanshu Chandola, Tanushree Patwal, Nikita Mehra & Ankush Bora) for Round 1 of the **Tech Geeks GEHU** hackathon.',
      ),
  },
  {
    id: 'gyansetu-1',
    allowCompound: true,
    score: (q, w) =>
      scoreTerms(q, w, ['gyansetu 1', 'gyansetu 1.0', 'gyansetu v1', '1.2', 'ledger', 'double-entry', 'escrow', 'whiteboard', 'code editor', 'peer mentorship']),
    reply: () => fmtProject(byId('gyansetu')),
  },
  {
    id: 'focusflow',
    allowCompound: true,
    score: (q, w) =>
      scoreTerms(q, w, ['focusflow', 'focus flow', 'pomodoro', 'ambient sound', 'scratchpad', 'deep work', 'productivity', 'localstorage', 'zero dep']),
    reply: () => fmtProject(byId('focusflow')),
  },
  {
    id: 'js-suite',
    allowCompound: true,
    score: (q, w) =>
      scoreTerms(q, w, ['cricket', 'cricket game', 'calculator', 'todo', 'to-do', 'mini project', 'mini-project', 'js core', 'learning-web-dev']),
    reply: () => fmtProject(byId('js-mini-projects')),
  },
  {
    id: 'demo-videos',
    score: (q, w) => scoreTerms(q, w, ['video', 'videos', 'demo', 'walkthrough', 'watch', 'screen recording']),
    reply: () => ({
      topic: 'projects',
      text: [
        '### Embedded Demo Videos',
        'Two projects include MP4 walkthroughs right inside their modals:',
        '',
        '- **GyanSetu 2.0** (`0:23`) — live platform tour on `gyansetutech.xyz`',
        '- **LinkPulse** (`0:59`) — analytics, bot filtering, QR codes & controls',
        '',
        '> Open either card under **Projects** and click **Watch Demo**.',
      ].join('\n'),
      actions: [{ label: 'Jump to Projects', section: '#originals' }],
      suggestions: ['Tell me about GyanSetu 2.0', 'Tell me about LinkPulse'],
    }),
  },
  {
    id: 'projects',
    allowCompound: true,
    score: (q, w) => scoreTerms(q, w, ['project', 'projects', 'built', 'build', 'work', 'solo', 'app', 'apps', 'website', 'shipped', 'originals']),
    reply: () => ({
      topic: 'projects',
      text: [
        `### Shipped Projects (${projects.length})`,
        '1. **GyanSetu 2.0** — Solo · Live (`0:23` video). `gyansetutech.xyz` with `1k+` views & `574` visits in 15 days.',
        '2. **LinkPulse** — Team TECH-TITANS · Live (`0:59` video). URL manager with bot filtering, passwords, expiry & QR codes.',
        '3. **GyanSetu 1.0** — Major build. 36-hr hackathon app with code editor, whiteboard & double-entry credit ledger.',
        '4. **FocusFlow** — Solo. Zero-dependency Pomodoro timer, ambient sound, top-3 tasks & scratchpad.',
        '5. **JS Core Suite** — Solo. Cricket Game, To-Do List & Functional Calculator.',
      ].join('\n'),
      actions: [
        { label: 'View Projects', section: '#originals' },
        { label: 'GitHub ↗', href: profile.links.github },
      ],
      suggestions: ['Tell me about GyanSetu 2.0', 'Tell me about LinkPulse', 'Tell me about FocusFlow'],
    }),
  },
  {
    id: 'coding-profiles',
    allowCompound: true,
    score: (q, w) =>
      scoreTerms(q, w, [
        'leetcode',
        'lc',
        'gfg',
        'geeksforgeeks',
        'geeks for geeks',
        'codeforces',
        'cf',
        'tryhackme',
        'thm',
        'ctf',
        'security labs',
        'coding profile',
        'coding profiles',
        'competitive programming',
        'dsa profile',
        'handle',
        'rahul7906',
        'rahulmelkani123',
      ]),
    reply: () => ({
      topic: 'coding-profiles',
      text: [
        '### Coding & Security Profiles',
        ...codingProfiles.map((c) => `- **${c.platform}** (\`${c.handle}\`) — ${c.focus}`),
      ].join('\n'),
      actions: [
        ...codingProfiles.map((c) => ({ label: `${c.platform} ↗`, href: c.url })),
        { label: 'Jump to Profiles', section: '#skills' },
      ],
      suggestions: ['What are his skills?', 'All projects'],
    }),
  },
  {
    id: 'certifications',
    allowCompound: true,
    score: (q, w) =>
      scoreTerms(q, w, [
        'cert',
        'certificate',
        'certificates',
        'certification',
        'certifications',
        'badge',
        'badges',
        'credential',
        'credentials',
        'aws',
        'prompt engineering',
        'cisco',
        'ibm',
        'bharatcares',
        'bootcamp',
        'azure',
        'microsoft',
        'simplilearn',
        'data fundamentals',
        'bhibmcsb00711',
        '10636954',
      ]),
    reply: () => ({
      topic: 'certifications',
      text: [
        `### Verified Certificates & Badges (${certifications.length})`,
        ...certifications.map(
          (c) =>
            `- **${c.name}** — ${c.issuer}${c.date ? ` (${c.date})` : ''}${c.credentialId ? ` · \`${c.credentialId}\`` : ''}`,
        ),
        '',
        '> All 8 scans are viewable in the animated lightbox gallery under **Top Moments**.',
      ].join('\n'),
      actions: [{ label: 'Open Credentials Gallery', section: '#moments' }],
      suggestions: ['Awards & hackathons', 'What are his skills?'],
    }),
  },
  {
    id: 'achievements',
    allowCompound: true,
    score: (q, w) =>
      scoreTerms(q, w, [
        'achievement',
        'achievements',
        'award',
        'awards',
        'quizverse',
        'trophy',
        '3rd',
        'innovista',
        'sih',
        'smart india',
        'hackathon',
        'finalist',
        'won',
        'win',
        'mr skm',
        'past 4 years',
        '30 certificates',
        '10 awards',
      ]),
    reply: () => ({
      topic: 'achievements',
      text: [
        '### Awards & Milestones',
        ...achievements.map((a) => `- **${a.title}** (${a.org}) — ${a.detail}`),
        '',
        '> School record: **10+ awards** (Student of the Year, Mr. SKM) and **30+ certificates** — photos inside **Season 01** of My Journey.',
      ].join('\n'),
      actions: [
        { label: 'View Top Moments', section: '#moments' },
        { label: 'View Journey', section: '#journey' },
      ],
      suggestions: ['Certificates & awards', 'Education & marks'],
    }),
  },
  {
    id: 'community',
    allowCompound: true,
    score: (q, w) =>
      scoreTerms(q, w, ['community', 'whatsapp', '1500', '1,500', 'tracks', 'peer learning', 'learn together', 'ecosystem', 'group', 'mentorship']),
    reply: () => ({
      topic: 'community',
      text: [
        '### Gyan Setu Community',
        'A **1,500+ member** WhatsApp peer-learning community where everyone learns together — Rahul learns there too, shares what he picks up, and helps others get unstuck.',
        '',
        '- **Scale:** `1,500+` learners & developers',
        '- **Tracks:** `11` focused technical tracks (C/C++, Web Dev, AI, Cybersecurity, Projects & Mentorship)',
      ].join('\n'),
      actions: [
        { label: 'Join on WhatsApp →', href: profile.links.community },
        { label: 'Jump to Community', section: '#community' },
      ],
      suggestions: ['Tell me about GyanSetu 2.0', 'Who is Rahul?'],
    }),
  },
  {
    id: 'skills',
    allowCompound: true,
    score: (q, w) =>
      scoreTerms(q, w, [
        'skill',
        'skills',
        'stack',
        'tech',
        'languages',
        'javascript',
        'html',
        'css',
        'c++',
        'node',
        'tailwind',
        'bootstrap',
        'supabase',
        'postgres',
        'postgresql',
        'mysql',
        'cybersecurity',
        'network security',
        'data science',
        'data analysis',
        'visualization',
        'dsa',
        'tools',
        'frontend',
        'backend',
        'database',
      ]),
    reply: () => ({
      topic: 'skills',
      text: [
        '### Technical Skills',
        ...skillCategories.map((c) => `- **${c.title}:** ${c.skills.map((s) => s.name).join(', ')}`),
        '',
        '> His degree is standard **B.Tech CSE** — Cybersecurity & Network Security are self-driven skills backed by Cisco, IBM SkillsBuild & BharatCares certifications.',
      ].join('\n'),
      actions: [{ label: 'Explore Skills', section: '#skills' }],
      suggestions: ['Coding profiles', 'Certificates & awards'],
    }),
  },
  {
    id: 'education',
    allowCompound: true,
    score: (q, w) =>
      scoreTerms(q, w, [
        'education',
        'college',
        'university',
        'gehu',
        'graphic era',
        'btech',
        'b.tech',
        'degree',
        '2026',
        '2030',
        'school',
        'skm',
        '10th',
        '12th',
        'marks',
        'percentage',
        'score',
        '96',
        '97',
        '92.8',
        '93',
        'head boy',
        'student of the year',
        'pcm',
        'specialization',
        'first year',
        '1st year',
        'rank 1',
      ]),
    reply: () => ({
      topic: 'education',
      text: [
        '### Education & Academics',
        ...education.map((e) => `- **${e.school}** (\`${e.period}\`) — ${e.degree} · **${e.score}**`),
        '',
        '> Pursuing normal **B.Tech in Computer Science & Engineering** (1st Year, 2026–2030) — not a Cybersecurity specialization.',
      ].join('\n'),
      actions: [
        { label: 'View Resume Sheet', section: '#story' },
        { label: 'View Journey', section: '#journey' },
      ],
      suggestions: ['Awards & hackathons', 'What are his skills?'],
    }),
  },
  {
    id: 'goals-future',
    score: (q, w) => scoreTerms(q, w, ['goal', 'goals', 'future', 'plan', 'plans', 'next', 'learning now', 'roadmap', 'focus', 'ambition', 'dream', 'season 5']),
    reply: () => ({
      topic: 'goals',
      text: [
        '### What’s Next (Season 05)',
        seasons[seasons.length - 1].episodes[0].description,
        '',
        `- **Core Interests:** ${profile.interests.join(' · ')}`,
        '> *"The journey just began — Learn · Grow · Achieve. Consistency compounds."*',
      ].join('\n'),
      actions: [
        { label: 'View Journey', section: '#journey' },
        { label: 'Coding Profiles', section: '#skills' },
      ],
      suggestions: ['Why hire Rahul?', 'Coding profiles'],
    }),
  },
  {
    id: 'portfolio-meta',
    score: (q, w) => scoreTerms(q, w, ['this site', 'this website', 'made with', 'how built', 'built this', 'ctrl+k', 'command palette', 'portfolio tech', 'react', 'vite', 'framer']),
    reply: () => ({
      topic: 'meta',
      text: [
        '### How This Portfolio Was Built',
        'Built with **React 18**, **TypeScript**, **Vite 6**, **Tailwind CSS 4**, and **Framer Motion** in the obsidian (`#07070a`) & crimson (`#e5132b`) cinematic palette.',
        '',
        '- **Command Palette:** Press `Ctrl+K` for instant jumping',
        '- **Opening Sequence:** Particle morph (`PORTFOLIO` → `THE JOURNEY` → `RAHUL MELKANI`)',
        '- **Media & Proof:** Fast-start MP4 demos & Cloudflare telemetry crops',
        '- **Smooth UX:** Native compositor scrolling with zero wheel lag',
      ].join('\n'),
      suggestions: ['All projects', 'Who is Rahul?'],
    }),
  },
  {
    id: 'languages',
    score: (q, w) => scoreTerms(q, w, ['english', 'hindi', 'spoken', 'speak', 'mother tongue', 'bilingual']),
    reply: () => ({
      topic: 'languages',
      text: ['### Languages', ...profile.languages.map((l) => `- ${l}`)].join('\n'),
      suggestions: ['Who is Rahul?', 'How can I contact him?'],
    }),
  },
  {
    id: 'contact',
    allowCompound: true,
    score: (q, w) =>
      scoreTerms(q, w, ['contact', 'email', 'mail', 'reach', 'linkedin', 'github', 'resume', 'cv', 'pdf', 'connect', 'social', 'links', 'message']),
    reply: () => ({
      topic: 'contact',
      text: [
        '### Connect With Rahul',
        `- **Email:** \`${profile.email}\``,
        '- **LinkedIn:** `linkedin.com/in/rahulmelkani`',
        '- **GitHub:** `github.com/rahul-7906`',
        '- **Coding:** LeetCode (`@rahul7906`) · GFG (`@rahulmelkani123`) · Codeforces (`@rahulmelkani4281`)',
        `- **Location:** ${profile.location}`,
        '',
        '> You can also view or save his resume as a PDF right from the **Resume** section.',
      ].join('\n'),
      actions: [
        { label: 'Email Rahul ↗', href: `mailto:${profile.email}` },
        { label: 'LinkedIn ↗', href: profile.links.linkedin },
        { label: 'GitHub ↗', href: profile.links.github },
        { label: 'View Resume', section: '#story' },
      ],
      suggestions: ['Why hire Rahul?', 'Gyan Setu Community'],
    }),
  },
  {
    id: 'about',
    allowCompound: true,
    score: (q, w) =>
      scoreTerms(q, w, ['who', 'about', 'rahul', 'melkani', 'intro', 'summary', 'bio', 'location', 'where', 'haldwani', 'uttarakhand', 'india', 'journey', 'experience', 'role', 'story']),
    reply: () => ({
      topic: 'about',
      text: [
        `### ${profile.fullName}`,
        `**${profile.role}**`,
        '',
        profile.intro,
        '',
        `- **Current:** ${leadership[0].org} — ${leadership[0].role} (${leadership[0].period})`,
        `- **Location:** ${profile.location}`,
        '- **Ethos:** Learn · Grow · Achieve — consistency compounds.',
      ].join('\n'),
      actions: [
        { label: 'About Section', section: '#about' },
        { label: 'View Projects', section: '#originals' },
      ],
      suggestions: ['Why hire Rahul?', 'Tell me about GyanSetu 2.0', 'Certificates & awards'],
    }),
  },
];

export function askPortfolioAssistant(input: string, lastTopic?: string): AssistantReply {
  const q = normalize(input);
  if (!q) {
    return {
      text: 'Ask me anything about Rahul Melkani — his projects, coding profiles, skills, 8 verified certificates, B.Tech CSE journey, or how to get in touch!',
      suggestions: STARTER_PROMPTS.slice(0, 4),
    };
  }

  const words = q.split(' ');
  const scored = RULES.map((r) => ({ rule: r, score: r.score(q, words, lastTopic) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return {
      text: [
        '### Not in my verified notes yet',
        `I don't have verified portfolio data on **"${input.trim()}"** — I never guess or make things up.`,
        '',
        'Try asking about:',
        '- **Projects** — GyanSetu 2.0, LinkPulse, FocusFlow, JS Core Suite',
        '- **Profiles & Skills** — LeetCode, GFG, Codeforces, TryHackMe & tech stack',
        '- **Credentials** — 8 certificates, B.Tech CSE education & community',
      ].join('\n'),
      actions: [
        { label: 'Email Rahul ↗', href: `mailto:${profile.email}` },
        { label: 'View Resume', section: '#story' },
      ],
      suggestions: ['Why hire Rahul?', 'All projects', 'Coding profiles'],
    };
  }

  const top = scored[0];
  const second = scored[1];

  // Compound question support: if the user asked about two distinct topics with strong confidence, combine cleanly.
  if (
    second &&
    top.rule.allowCompound &&
    second.rule.allowCompound &&
    second.score >= 5 &&
    second.score >= top.score * 0.65 &&
    second.rule.id !== top.rule.id
  ) {
    const r1 = top.rule.reply(q, lastTopic);
    const r2 = second.rule.reply(q, lastTopic);
    const seen = new Set<string>();
    const actions = [...(r1.actions ?? []), ...(r2.actions ?? [])].filter((a) => {
      if (seen.has(a.label)) return false;
      seen.add(a.label);
      return true;
    });
    return {
      topic: r1.topic,
      text: `${r1.text}\n\n---\n\n${r2.text}`,
      actions: actions.slice(0, 4),
      suggestions: r2.suggestions ?? r1.suggestions,
    };
  }

  return top.rule.reply(q, lastTopic);
}
