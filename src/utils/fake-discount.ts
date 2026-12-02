/** The real discount (against the 30-day lowest price) is zero or the price went up: the "discount" is fake */
export function isFakeDiscount(realDiscountPercent: number | null | undefined): boolean {
  return realDiscountPercent !== null && realDiscountPercent !== undefined && realDiscountPercent <= 0
}
