// Header / footer / announcement data. English only — the site ships a
// single English edition (owner decision, 2026-12-09).

export const CONTACT = {
  whatsapp: 'https://wa.me/8617822756820',
  phoneDisplay: '+86 178 2275 6820',
  phoneHref: 'tel:+8617822756820',
  email: 'hisoaaronc@gmail.com',
};

export function getAnnouncement() {
  return {
    badge: '',
    text: 'AI lead-gen systems are live — token channel onboarding is by application »',
    href: '/token',
    showStars: false,
  };
}

export function getHeaderData() {
  return {
    links: [
      { text: 'Systems', href: '/systems' },
      { text: 'Token Exchange', href: '/token' },
      { text: 'Contact', href: '/contact' },
    ],
    actions: [
      {
        text: 'Get started',
        href: '/contact',
        variant: 'primary' as const,
      },
    ],
  };
}

export function getFooterData() {
  return {
    links: [
      {
        title: 'The two lines',
        links: [
          { text: 'AI lead-gen systems', href: '/systems' },
          { text: 'Token Exchange', href: '/token' },
          { text: 'Contact & onboarding', href: '/contact' },
        ],
      },
      {
        title: 'Live products',
        links: [
          { text: 'TideSignal', href: 'https://go.aaronalphax.com' },
          { text: 'TentReach', href: 'https://tent.aaronalphax.com' },
        ],
      },
      {
        title: 'Contact (site-wide)',
        links: [
          { text: 'WhatsApp', href: CONTACT.whatsapp },
          { text: CONTACT.email, href: `mailto:${CONTACT.email}` },
        ],
      },
    ],
    secondaryLinks: [{ text: 'Payment terms — see Contact', href: '/contact' }],
    socialLinks: [{ ariaLabel: 'WhatsApp', icon: 'tabler:brand-whatsapp', href: CONTACT.whatsapp }],
    footNote: `© 2026 Nanhai Data Port · Token Exchange · One port for AI customers and AI compute.`,
  };
}
