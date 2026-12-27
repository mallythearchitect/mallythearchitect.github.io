/** The get involved page: the three doors and the contact buttons. */
export type Door = { title: string; text: string };

export const involved = {
  heading: "Let's build what's next.",
  lead: 'Pick a door. Every one starts with a conversation.',
};

export const doors: Door[] = [
  { title: 'Hire me', text: 'Graduating spring 2027. Looking at data, security and operations roles.' },
  { title: 'Join a project', text: 'Help build tools and research with Technically Enabled.' },
  { title: 'Just say hi', text: 'Speaking, mentoring or a community idea. Reach out.' },
];
