/**
 * The story page: chapters and number tiles.
 * A chapter with no text stays off the page until its text is filled in.
 * Numbers (01, 02...) are counted from the chapters that show.
 */
export type Chapter = { title: string; text: string };
export type Tile = { value: string; label: string };

export const story = {
  label: 'The story',
  heading: 'From prep school to business and tech.',
};

export const chapters: Chapter[] = [
  {
    title: 'The start',
    // Blank in the design: "Graduated from [Prep school name]. [One line on what it gave you.]"
    // Not found in a checked source yet, so this chapter stays off until it is filled in.
    text: '',
  },
  {
    title: 'Four majors later',
    text:
      "Landed on business and tech at Central Connecticut State University: Management Information Systems and Management, with minors in AI and Cybersecurity. Dean's List, Fall 2026.",
  },
  {
    title: 'In the field',
    text:
      'Program Management Intern at Leonardo DRS, working with upper management and building tools for the team. Intern at Trumpf. AWS Certified Cloud Practitioner.',
  },
  {
    title: 'The why',
    text:
      'One thread runs through all of it: use technology to help people and businesses work smarter and grow.',
  },
];

export const tiles: Tile[] = [
  { value: '2', label: 'majors' },
  { value: '2', label: 'minors' },
  { value: '2', label: 'internships' },
  { value: '2027', label: 'graduating, spring' },
];
