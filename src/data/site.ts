// Central place for site-wide details. Anything in [brackets] is a placeholder
// waiting on real content from the slides.

export const site = {
  name: 'Spirit in Health',
  tagline: 'Spiritual care for the moments that matter most',
  description:
    'Training, books and reflections on spiritual care at the end of life, from a hospice chaplain with decades of experience at the bedside.',
  author: '[Chaplain name]',
  email: '[email@example.com]',
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Training', href: '/training/' },
  { label: 'Books', href: '/books/' },
  { label: 'Resources', href: '/resources/' },
] as const;

export const cta = { label: 'Get in touch', href: '/contact/' } as const;
