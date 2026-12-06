const PIP_MESSAGES = {
  header: 'Welcome to CJ Lounge ✨',
  logo: 'Our little firefly says hi',
  'nav-about': 'Our story awaits',
  'nav-menu': 'Hungry? Thirsty?',
  'nav-events': 'Something\'s happening',
  'nav-private': 'Your private escape',
  'nav-offers': 'Sweet deals here',
  'nav-gallery': 'Memories captured',
  'nav-reviews': 'Guests loved it',
  'nav-faq': 'Questions? We have answers',
  'nav-contact': 'Find your way',
  'book-btn': 'Reserve your spot',
  'menu-toggle': 'Menu opens here',

  hero: 'Where evenings linger',
  'hero-tagline': 'Time slows down',
  'hero-title': 'CJ Lounge — home',
  'hero-subtitle': 'Dine, sip, unwind',
  'explore-btn': 'Discover more',
  'hero-book-btn': 'Book your table',
  'scroll-down': 'Scroll to explore',

  about: 'Meet the story behind the glow',
  'about-tag': 'Since 2024',
  'about-title': 'Who we are',
  'about-image': 'Warm lights, good vibes',
  'about-story': 'Passion on a plate',
  'highlight-1': 'Live music nights',
  'highlight-2': 'Crafted with care',
  'highlight-3': 'Flavors that sing',
  'highlight-4': 'Your private room',
  'about-cta': 'Reserve your evening',

  menu: 'Come hungry, leave happy',
  'menu-tag': 'Taste the moment',
  'menu-title': 'Food & drink',
  'tab-food': 'Kitchen classics',
  'tab-beverages': 'Sip selections',
  'tab-cocktails': 'Shaken, stirred, loved',
  'tab-specials': 'Chef\'s favorites',
  'download-menu': 'Take menu home',

  events: 'Turn up for the good nights',
  'events-tag': 'This week',
  'events-title': 'Events & fun',
  'events-video': 'Watch the vibe',
  'play-video': 'Press play',
  'cat-live': 'Acoustic soul',
  'cat-dj': 'Dance all night',
  'cat-private': 'Your celebration',
  'cat-special': 'Mark the date',
  'upcoming': 'Coming soon',
  'events-cta': 'Host with us',

  private: 'A room that is all yours',
  'private-tag': 'Just for you',
  'private-title': 'Private dining',
  'packages-title': 'Pick a package',
  'enquiry-form': 'Tell us your dream',
  'submit-enquiry': 'Send enquiry',

  offers: 'Sweet deals, sweeter evenings',
  'offers-tag': 'Limited time',
  'offers-title': 'Offers you\'ll love',

  gallery: 'Keep scrolling, the photos glide',
  'gallery-tag': 'Through the lens',
  'gallery-title': 'Our gallery',
  'filter-all': 'See everything',
  'filter-interior': 'Spaces & style',
  'filter-food': 'Plates & platters',
  'filter-events': 'Nights to remember',
  'filter-ambience': 'Mood & light',
  'filter-guests': 'Happy faces',
  'lightbox-close': 'Close view',
  'lightbox-prev': 'Previous photo',
  'lightbox-next': 'Next photo',

  testimonials: 'Real tables, real talk',
  'reviews-tag': 'Real stories',
  'reviews-title': 'What they say',
  'review-prev': 'Previous review',
  'review-next': 'Next review',

  reservations: 'Your seat is waiting',
  'res-tag': 'Reserve now',
  'res-title': 'Your reservation',
  'submit-reservation': 'Confirm booking',

  faq: 'Ask now, relax later',
  'faq-tag': 'Ask away',
  'faq-title': 'FAQs',

  contact: 'Follow the glow to our door',
  'contact-tag': 'Find us',
  'contact-title': 'Location & hours',
  map: 'We\'re right here',
  'address-card': '12 Sample Street',
  'phone-card': 'Call us',
  'email-card': 'Write to us',
  'hours-card': 'Open daily',
  'directions-btn': 'Get directions',

  footer: 'Come back soon!',
  'footer-logo': 'CJ Lounge',
  'social-ig': 'Follow Instagram',
  'social-fb': 'Like Facebook',
  'social-tw': 'Follow Twitter',
  'ft-about': 'About us',
  'ft-menu': 'View menu',
  'ft-events': 'See events',
  'ft-private': 'Private dining',
  'ft-offers': 'Special offers',
  'ft-gallery': 'View gallery',
  'ft-reviews': 'Read reviews',
  'ft-faq': 'FAQs',
  'ft-book': 'Book table',
  'ft-enquire': 'Event enquiry',
  'ft-contact': 'Find us',
  'footer-contact': 'Get in touch',
  'copyright': 'All rights reserved',
  'demo-note': 'Demo content only'
};

function getPipMessage(key) {
  return PIP_MESSAGES[key] || 'Take a closer look';
}

// Cards describe themselves using their own title
const PIP_CARDS = {
  'menu-item': ['.menu-item-name', 'Worth every bite'],
  'event-card': ['h4', 'Save the date'],
  'private-space': ['h4', 'Make it yours'],
  'package-card': ['.package-name', 'Celebrate in style'],
  'offer-card': ['h3', 'Grab it while it lasts'],
  'gallery-item': ['figcaption', 'Tap for a closer look'],
  testimonial: ['.testimonial-name', 'Straight from the table'],
  'faq-item': [null, 'Tap to reveal the answer'],
  'faq-question': [null, 'Tap to reveal the answer']
};

function getPipText(el) {
  const key = el.dataset.pip;
  const card = PIP_CARDS[key];
  if (!card) return getPipMessage(key);
  const title = card[0] && el.querySelector(card[0])?.textContent.trim();
  return title ? `${title} · ${card[1]}` : card[1];
}
