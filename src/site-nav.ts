// Locale-aware header / footer / announcement data.
// EN is the default at the root; ZH lives under /zh. The language switcher
// always points at the counterpart of the page being viewed.

export const CONTACT = {
  whatsapp: 'https://wa.me/8617822756820',
  phoneDisplay: '+86 178 2275 6820',
  phoneHref: 'tel:+8617822756820',
  email: 'hisoaaronc@gmail.com',
};

const isZh = (p: string) => p === '/zh' || p.startsWith('/zh/');
const toZh = (p: string) => (p === '/' ? '/zh' : `/zh${p}`);
const toEn = (p: string) => (p === '/zh' ? '/' : p.replace(/^\/zh/, '') || '/');
const L = (zh: boolean, p: string) => (zh ? toZh(p) : p);

export function getAnnouncement(pathname: string) {
  return isZh(pathname)
    ? {
        badge: '',
        text: '获客系统已上线 — token 通道人工开户中，先联系我们 »',
        href: '/zh/token',
        showStars: false,
      }
    : {
        badge: '',
        text: 'AI lead-gen systems are live — token channel onboarding is by application »',
        href: '/token',
        showStars: false,
      };
}

export function getHeaderData(pathname: string) {
  const zh = isZh(pathname);
  const counterpart = zh ? toEn(pathname) : toZh(pathname);
  return {
    links: [
      { text: zh ? '获客系统' : 'Systems', href: L(zh, '/systems') },
      { text: zh ? '词元交易所' : 'Token Exchange', href: L(zh, '/token') },
      { text: zh ? '联系' : 'Contact', href: L(zh, '/contact') },
      { text: zh ? 'EN' : '中文', href: counterpart },
    ],
    actions: [
      {
        text: zh ? '联系开通' : 'Get started',
        href: L(zh, '/contact'),
        variant: 'primary' as const,
      },
    ],
  };
}

export function getFooterData(pathname: string) {
  const zh = isZh(pathname);
  return {
    links: [
      {
        title: zh ? '两条线' : 'The two lines',
        links: [
          { text: zh ? 'AI 获客系统' : 'AI lead-gen systems', href: L(zh, '/systems') },
          { text: zh ? '词元交易所' : 'Token Exchange', href: L(zh, '/token') },
          { text: zh ? '联系与开通' : 'Contact & onboarding', href: L(zh, '/contact') },
        ],
      },
      {
        title: zh ? '产品站' : 'Live products',
        links: [
          { text: '潮信 TideSignal', href: 'https://leadreach-roan.vercel.app' },
          { text: 'TentReach', href: 'https://tentreach-ahil.vercel.app' },
        ],
      },
      {
        title: zh ? '联系（全站统一）' : 'Contact (site-wide)',
        links: [
          { text: `WhatsApp ${CONTACT.phoneDisplay}`, href: CONTACT.whatsapp },
          { text: CONTACT.phoneDisplay, href: CONTACT.phoneHref },
          { text: CONTACT.email, href: `mailto:${CONTACT.email}` },
        ],
      },
    ],
    secondaryLinks: [{ text: zh ? '收款口径见联系页' : 'Payment terms — see Contact', href: L(zh, '/contact') }],
    socialLinks: [{ ariaLabel: 'WhatsApp', icon: 'tabler:brand-whatsapp', href: CONTACT.whatsapp }],
    footNote: zh
      ? `© 2026 南海数港 · 词元交易所（Nanhai Data Port · Token Exchange）· 一个港，管获客，也管算力。`
      : `© 2026 Nanhai Data Port · Token Exchange（南海数港 · 词元交易所）· One port for AI customers and AI compute.`,
  };
}
