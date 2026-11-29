import type { Category, Product } from '../data/types';
import { site } from '../config/site';
import { formatPrice, surchargeApplies, totalPrice } from './price';

export type OrderSelection = {
  colour?: string;
  size?: string;
  addOnIds: string[];
  note?: string;
};

/** Builds the order message. Field order is fixed; empty fields are skipped. Code is always last. */
export function buildOrderMessage(product: Product, category: Category, sel: OrderSelection, link: string) {
  const addOns = (product.addOns ?? []).filter((a) => sel.addOnIds.includes(a.id));
  const extras = [
    ...addOns.map((a) => `${a.label} (+${formatPrice(a.price)})`),
    ...(surchargeApplies(product, sel.size)
      ? [`${product.sizeSurcharge!.label} (+${formatPrice(product.sizeSurcharge!.price)})`]
      : []),
  ];

  const lines: (string | false | undefined)[] = [
    site.whatsappGreeting,
    '',
    `*Item:* ${product.name}`,
    `*Category:* ${category.label}${product.group ? ` · ${product.group}` : ''}`,
    sel.colour && `*Colour:* ${sel.colour}`,
    sel.size && `*Size:* ${sel.size}`,
    extras.length > 0 && `*Add-ons:* ${extras.join(', ')}`,
    sel.note?.trim() && `*Note:* ${sel.note.trim()}`,
    `*Total:* ${formatPrice(totalPrice(product, sel.size, sel.addOnIds))}`,
    `*Link:* ${link}`,
    '',
    `#${product.code}`,
  ];
  return lines.filter((l) => l !== false && l !== undefined).join('\n');
}

export const whatsappUrl = (message?: string) =>
  `https://wa.me/${site.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
