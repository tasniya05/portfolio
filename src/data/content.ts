// Everything the site says lives in this file.

export const profile = {
  name: 'Tasniya Khatun',
  github: 'https://github.com/tasniya05',
  linkedin: 'https://www.linkedin.com/in/tasniya-khatun',
};

export type Highlight = { figure: string; label: string; detail: string };

export type Role = {
  id: string;
  when: string;
  start: number; // decimal years, e.g. 2025.5 = July 2025
  end: number;
  short: string;
  title: string;
  org: string;
  text: string;
  highlights?: Highlight[];
};

export const roles: Role[] = [
  {
    id: 'zing',
    when: 'Jul 2025 – Aug 2026',
    start: 2025.5,
    end: 2026.67,
    short: 'Zing Dev',
    title: 'Junior Developer (placement year)',
    org: 'Zing Dev, London',
    text: 'A software consultancy that builds contact-centre systems for other companies. I shipped features, fixes and integrations across 22 repositories on 12 client projects, mostly in TypeScript, React and Node.js, working with five internal and client teams.',
    highlights: [
      {
        figure: '450',
        label: 'agents migrated in 6 weeks',
        detail: 'Octopus Energy: built a large part of their new Twilio Flex and HubSpot system as one of a three-developer team.',
      },
      {
        figure: '15',
        label: 'countries running my APIs',
        detail: 'IFRC (Red Cross): built the REST APIs for conversation transfers and post-chat surveys on their helpdesk.',
      },
      {
        figure: '4',
        label: 'country branches migrated',
        detail: 'Nayax: wrote the deployment scripts that migrated their system across the US, UK, German and Italian branches.',
      },
      {
        figure: 'Won',
        label: 'a further signing for Zing Dev',
        detail: 'Addison Lee: built the WhatsApp template demo in Twilio Studio that won it.',
      },
    ],
  },
  {
    id: 'expedia',
    when: 'Jun – Sep 2024',
    start: 2024.42,
    end: 2024.75,
    short: 'Expedia mentoring',
    title: 'Mentee',
    org: 'Expedia mentoring programme',
    text: 'One of 30 people picked from several hundred applicants for a summer of workshops on CVs, interviews, personal branding and coding.',
  },
  {
    id: 'tutor',
    when: 'Sep 2021 – Jun 2026',
    start: 2021.67,
    end: 2026.5,
    short: 'Maths tutoring',
    title: 'Maths tutor',
    org: 'Self-employed, Barking',
    text: 'One-to-one GCSE and A-Level tutoring for 15 students over five years. Mostly working out where someone was stuck and building sessions around it, using past papers in trigonometry, geometry and calculus.',
  },
];

export type Project = {
  name: string;
  year: string;
  state: string;
  text: string;
  stack: string;
  // Public links only (code, live site). Leave out coursework repos.
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    name: 'Personal Learning Assistant',
    year: '2026',
    state: 'Building now',
    text: 'A revision tool that tests you instead of letting you re-read. It generates questions with an LLM, tracks what you have mastered, schedules reviews with spaced repetition and maps which topics depend on which.',
    stack: 'TypeScript, React, Node.js, Prisma, PostgreSQL',
  },
  {
    name: 'ABY Arabic revision app',
    year: '2026',
    state: 'In use',
    text: 'Exam practice for the Arabic course my brother and I take. Around 10,000 generated questions, lenient marking of vowel marks, an on-screen Arabic keyboard and listening questions. I built it with AI; the product decisions, content and testing were mine.',
    stack: 'JavaScript, HTML, CSS',
  },
  {
    name: '#TheYouthWorkGuy',
    year: '2025',
    state: 'Not launched',
    text: 'Booking site for a keynote speaker, with Stripe payments. Finished, but the client never sent the brand assets or API keys, so it hasn’t gone live.',
    stack: 'Next.js, TypeScript, Stripe, Vercel',
  },
  {
    name: 'Compiler',
    year: '2025',
    state: 'Coursework, 80%',
    text: 'A lexer, parser and syntax trees for a small language, written by hand in Java rather than with a parser generator.',
    stack: 'Java',
  },
  {
    name: '2D platformer',
    year: '2024',
    state: 'Coursework, 85%+',
    text: 'A Java game with its own GUI, levels and sound.',
    stack: 'Java',
  },
];

// Year 1 and 2 module marks (out of 100), grouped so the technical modules come first.
export const markGroups: { group: string; marks: { module: string; mark: number }[] }[] = [
  {
    group: 'Programming and systems',
    marks: [
      { module: 'Language Processors (compilers)', mark: 74.5 },
      { module: 'Object-Oriented Analysis and Design', mark: 79 },
      { module: 'Data Structures and Algorithms', mark: 80.4 },
      { module: 'Programming in Java', mark: 80.4 },
      { module: 'Programming in C++', mark: 74.6 },
      { module: 'Systems Architecture', mark: 89.4 },
      { module: 'Databases', mark: 89.5 },
      { module: 'Introduction to Algorithms', mark: 87.4 },
    ],
  },
  {
    group: 'Maths and cloud',
    marks: [
      { module: 'Mathematics for Computing', mark: 81.7 },
      { module: 'Cloud Technology for Business', mark: 75.8 },
    ],
  },
  {
    group: 'Professional practice',
    marks: [
      { module: 'Professional Development in IT', mark: 80.2 },
      { module: 'Computer Science, Ethics & Society', mark: 91.9 },
    ],
  },
];

export const average = 78.24;
