/**
 * Site-wide settings and copy. Change wording here, not in components.
 */
export const site = {
  name: "Kaku's Studio",
  /** Owner's WhatsApp number in international format, digits only (e.g. 919876543210). */
  whatsappNumber: '910000000000', // TODO: replace with the real number
  currency: '₹',

  home: {
    leadTime: 'Every piece is handmade to order, so please allow 5–7 days.',
    ordersOn: 'We take every order on',
    marquee: 'Made by hand, by women close to us. Thank you for supporting them.',
  },
  details: {
    addOnsTitle: 'Add-ons',
    noteLabel: 'Anything else?',
    notePlaceholder: 'Tell us your idea: initials, a colour, a date…',
    shipping: 'Free shipping across India, except UP and J&K.',
    orderButton: 'Order on WhatsApp',
    share: 'Share',
    copied: 'Link copied',
  },
  backHome: 'back home',
  footer: {
    contact: 'Contact',
    shipping: 'Shipping',
    shippingNote: 'Free shipping across India, except UP and J&K. Each maker ships directly to you.',
  },
  whatsappGreeting: "Hi Kaku's Studio! I'd like to order:",
} as const;
