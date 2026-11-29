import type { Product } from '../data/types';
import { site } from '../config/site';

export const formatPrice = (amount: number) =>
  `${site.currency}${amount}`;

export const surchargeApplies = (product: Product, size: string | undefined) => {
  const rule = product.sizeSurcharge;
  if (!rule || !size) return false;
  const n = Number.parseFloat(size);
  return Number.isFinite(n) && n >= rule.fromSize;
};

export const totalPrice = (product: Product, size: string | undefined, addOnIds: string[]) => {
  const addOns = (product.addOns ?? [])
    .filter((a) => addOnIds.includes(a.id))
    .reduce((sum, a) => sum + a.price, 0);
  const surcharge = surchargeApplies(product, size) ? product.sizeSurcharge!.price : 0;
  return product.price + addOns + surcharge;
};
