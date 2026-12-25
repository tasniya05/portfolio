// Which skills I used where. Each line on the map comes from this list.

export const sources = [
  { id: 'zing', label: 'Zing Dev placement' },
  { id: 'pla', label: 'Learning Assistant' },
  { id: 'tywg', label: '#TheYouthWorkGuy' },
  { id: 'aby', label: 'ABY Arabic app' },
  { id: 'compiler', label: 'Compiler' },
  { id: 'platformer', label: '2D platformer' },
  { id: 'degree', label: 'Degree modules' },
];

export const skillGroups: { group: string; skills: string[] }[] = [
  { group: 'Languages', skills: ['TypeScript', 'JavaScript', 'Java', 'C++', 'SQL'] },
  { group: 'Front end', skills: ['React', 'Redux', 'Next.js'] },
  { group: 'Back end', skills: ['Node.js', 'Express', 'REST APIs', 'Prisma', 'PostgreSQL'] },
  { group: 'Tools and platforms', skills: ['Docker', 'AWS', 'Stripe', 'Twilio', 'HubSpot', 'LLM APIs'] },
];

export const usedIn: Record<string, string[]> = {
  zing: ['TypeScript', 'React', 'Redux', 'Node.js', 'Express', 'REST APIs', 'Docker', 'AWS', 'Twilio', 'HubSpot'],
  pla: ['TypeScript', 'React', 'Node.js', 'Prisma', 'PostgreSQL', 'SQL', 'LLM APIs'],
  tywg: ['TypeScript', 'React', 'Next.js', 'Stripe'],
  aby: ['JavaScript'],
  compiler: ['Java'],
  platformer: ['Java'],
  degree: ['Java', 'C++', 'SQL'],
};
