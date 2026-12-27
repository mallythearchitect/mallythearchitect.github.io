/**
 * Site-wide links and the menu. Change a link here and it changes on every page.
 */
export const site = {
  name: 'Malachi Collins',
  title: 'Malachi Collins',
  description:
    'Malachi Collins. Business and tech. Using technology to help people grow into more than themselves.',
  url: 'https://malachicollins.org',
  place: 'Hartford, CT',
};

export const links = {
  // This address is in job applications. It must keep working at the same path.
  resume: '/portfolio/assets/Malachi-Collins-Resume.pdf',
  linkedin: 'https://www.linkedin.com/in/malachi-collins',
  email: 'mailto:malachibcollins@gmail.com',
};

export type NavItem = { label: string; href: string };

/** The menu, in order. The last item shows as the gold button. */
export const nav: NavItem[] = [
  { label: 'Story', href: '/story/' },
  { label: 'Service', href: '/service/' },
  { label: 'Ventures', href: '/ventures/' },
];

export const navCta: NavItem = { label: 'Get involved', href: '/get-involved/' };
