// Central place for site-wide details. Anything in [brackets] is a placeholder.

export const site = {
  name: 'Spirit in Health',
  tagline: 'A place to think about spiritual care',
  description:
    'Free training, reflective writing and supervision for healthcare chaplains and spiritual care professionals, from Revd Dr Steve Nolan.',
  author: 'Revd Dr Steve Nolan',
  email: '[email@example.com]',
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Free course', href: '/course/' },
  { label: 'Reflections', href: '/reflections/' },
  { label: 'Supervision', href: '/supervision/' },
  { label: 'Books', href: '/books/' },
] as const;

export const cta = { label: 'Get in touch', href: '/contact/' } as const;
