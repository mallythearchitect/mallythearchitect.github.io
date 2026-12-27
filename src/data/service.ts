/**
 * The service page. Each item is one card.
 * photo: a file in public/images, or null to leave the photo frame off until a photo is picked.
 * wins: short lines, taken from the resume (round 7, Dec 14, 2026).
 */
export type ServiceItem = {
  photo: { src: string; alt: string } | null;
  photoLabel: string;
  org: string;
  role: string;
  text?: string;
  wins?: string[];
  also?: { label: string; text: string };
};

export const service = {
  label: 'Service',
  heading: 'Leadership that shows up for people.',
};

export const serviceItems: ServiceItem[] = [
  {
    photo: null, // SGA photo: waiting on Malachi's pick
    photoLabel: 'SGA photo',
    org: 'CCSU Student Government',
    role: 'Vice President',
    wins: [
      'Reviving a statewide student government event in Connecticut, most recently hosted with four schools.',
      'Leading a committee of 5 on events and election campaigns at the start and end of each term.',
      'Helping recruit and keep 50 members through marketing.',
    ],
  },
  {
    photo: null, // LEAD photo: waiting on Malachi's pick
    photoLabel: 'LEAD photo',
    org: 'LEAD · East Hartford',
    role: 'EH Coordinator Assistant',
    text:
      'Community outreach with Hartford-area partners, schools and groups. I also build the tools the team runs on: an operations hub and an event scoring tool.',
    also: { label: 'Also', text: 'Putting together CT Hacks, a student hackathon at CCSU.' },
  },
];
