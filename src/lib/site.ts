export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Visit Us', href: '#visit' },
];

export const HERO_IMAGE =
  'https://images.pexels.com/photos/3037244/pexels-photo-3037244.jpeg?auto=compress&cs=tinysrgb&w=1600';

// Marquee words deliberately avoid the service names so they are not repeated.
export const MARQUEE_WORDS = [
  'Kumasi, Ghana',
  'Precision',
  'Craft',
  'Sharp Lines',
  'Hot Towel',
  'Attention to Detail',
];

// Each image appears once on the page. The class names set the editorial grid size.
export const GALLERY_IMAGES = [
  {
    src: 'https://images.pexels.com/photos/12074386/pexels-photo-12074386.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Fresh fade haircut seen from behind',
    figureClass:
      'col-span-2 aspect-[4/5] arch lg:col-span-7 lg:row-span-2 lg:aspect-auto',
  },
  {
    src: 'https://images.pexels.com/photos/4625629/pexels-photo-4625629.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Haircut and beard grooming in progress',
    figureClass: 'col-span-1 aspect-square rounded-3xl lg:col-span-5 lg:aspect-[4/3]',
  },
  {
    src: 'https://images.pexels.com/photos/6487888/pexels-photo-6487888.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Scissor trim with comb, close-up detail',
    figureClass: 'col-span-1 aspect-square rounded-3xl lg:col-span-5 lg:aspect-[4/3]',
  },
  {
    src: 'https://images.pexels.com/photos/12464842/pexels-photo-12464842.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Precision razor shave detail',
    figureClass:
      'col-span-2 aspect-[4/3] rounded-3xl lg:col-span-12 lg:aspect-[21/8]',
  },
];

export const SERVICES = [
  {
    name: 'Signature Haircut',
    description: 'Tailored to your head shape and hair texture, finished with a hot-towel neck shave.',
  },
  {
    name: 'Fade & Taper',
    description: 'Clean blends and sharp lines, finished to a razor edge.',
  },
  {
    name: 'Beard Sculpting',
    description: 'Shaped, lined up and conditioned to hold its edge.',
  },
  {
    name: 'Classic Shave',
    description: 'A traditional close shave with hot towel and careful blade work.',
  },
  {
    name: "Kids' Cut",
    description: 'Patient, precise cuts for younger clients.',
  },
];

export const PLACEHOLDERS = {
  price: 'PRICE — CONFIRM',
  phone: 'PHONE NUMBER — CONFIRM',
  hours: ['OPENING HOURS — CONFIRM', 'OPENING DAYS — CONFIRM'],
  address: 'STREET ADDRESS — CONFIRM',
};
