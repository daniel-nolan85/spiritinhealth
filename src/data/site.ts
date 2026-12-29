// Central place for site-wide details. Anything in [brackets] is a placeholder.

export const site = {
  name: 'Spirit in Health',
  tagline: 'Spiritual care for the moments that matter most',
  description:
    'A free online course in spiritual care, supervision and writing from Revd Dr Steve Nolan, a hospice chaplain with many years’ experience at the bedside.',
  author: 'Revd Dr Steve Nolan',
  email: '[email@example.com]',
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Free course', href: '/course/' },
  { label: 'Supervision', href: '/supervision/' },
  { label: 'Books', href: '/books/' },
] as const;

export const cta = { label: 'Get in touch', href: '/contact/' } as const;
