import { NavLink } from '@/types';

// Main navigation links
export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Shop', href: '/shop' },
  // { label: 'Product', href: '/product' },
  { label: 'Contact', href: '/contact' },
];

// Footer navigation - Shop section
export const FOOTER_SHOP_LINKS: NavLink[] = [
  { label: 'Living Room', href: '/shop/living-room' },
  { label: 'Bedroom', href: '/shop/bedroom' },
  { label: 'Dining', href: '/shop/dining' },
];

// Footer navigation - Info section
export const FOOTER_INFO_LINKS: NavLink[] = [
  { label: 'About Us', href: '/about' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Shipping', href: '/shipping' },
];

// Footer navigation - Help section
export const FOOTER_HELP_LINKS: NavLink[] = [
  { label: 'Contact', href: '/contact' },
  { label: 'Track Order', href: '/track-order' },
  { label: 'Warranty', href: '/warranty' },
];

// Social media links
export const SOCIAL_LINKS = {
  instagram: 'https://instagram.com',
  pinterest: 'https://pinterest.com',
  facebook: 'https://facebook.com',
};