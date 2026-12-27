/** The ventures page. Each item is one card that links out. */
export type Venture = { kicker: string; name: string; text: string; href: string };

export const ventures = {
  label: 'Also building',
  heading: 'Two side doors into the work.',
};

export const ventureItems: Venture[] = [
  {
    kicker: 'Tech · co-owned',
    name: 'Technically Enabled',
    text: 'Tools, systems and research that help people and small businesses do more with tech.',
    href: 'https://te.thebiggercanvas.com',
  },
  {
    kicker: 'Media',
    name: 'AfterHours Academy',
    text: 'Diary-style videos on growth, character and the small wins that build a life.',
    href: 'https://www.instagram.com/theafterhoursacademy/',
  },
];
