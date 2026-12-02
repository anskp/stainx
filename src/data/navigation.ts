export interface NavLinkItem {
  to: string;
  en: string;
  ar: string;
  routeKey: 'home' | 'story' | 'how' | 'science' | 'faq' | 'contact';
}

export const TICKER_ITEMS = [
  'Chew before you sip',
  'Patented Formula',
  'Lab-Tested',
  'Developed with dental expertise',
  'Peppermint, now in a pocket tin',
];

export const HEADER_NAV_LINKS: NavLinkItem[] = [
  { to: '/#top', en: 'Home', ar: 'الرئيسية', routeKey: 'home' },
  { to: '/our-story', en: 'Our story', ar: 'قصتنا', routeKey: 'story' },
  { to: '/#how', en: 'How it works', ar: 'كيف يعمل', routeKey: 'how' },
  { to: '/#science', en: 'The science', ar: 'العلم', routeKey: 'science' },
  { to: '/#faq', en: 'FAQ', ar: 'الأسئلة الشائعة', routeKey: 'faq' },
  { to: '/contact', en: 'Contact us', ar: 'اتصل بنا', routeKey: 'contact' },
];

export const FOOTER_EXPLORE_LINKS = [
  { to: '/#top', en: 'Home', ar: 'الرئيسية' },
  { to: '/our-story', en: 'Our story', ar: 'قصتنا' },
  { to: '/#how', en: 'How it works', ar: 'كيف يعمل' },
  { to: '/#science', en: 'The science', ar: 'العلم' },
  { to: '/#faq', en: 'FAQ', ar: 'الأسئلة الشائعة' },
];

export const SOCIAL_LINKS = [
  { name: 'Instagram', href: 'https://www.instagram.com/stainxgum/', icon: 'instagram' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/stainxgum', icon: 'linkedin' },
  { name: 'Facebook', href: 'https://www.facebook.com/stainxgum', icon: 'facebook' },
  { name: 'X', href: 'https://x.com/stainxgum', icon: 'x' },
  { name: 'YouTube', href: 'https://www.youtube.com/@stainxgum', icon: 'youtube' },
  { name: 'Reddit', href: 'https://www.reddit.com/user/stainxgum/', icon: 'reddit' },
] as const;
