const rubleFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
})

const clampDiscount = (discountPercent) => {
  const percent = Number(discountPercent)
  if (!Number.isFinite(percent)) return 0
  return Math.min(100, Math.max(0, percent))
}

export function formatPrice(price) {
  const amount = Number(price)
  if (!Number.isFinite(amount)) return rubleFormatter.format(0)
  return rubleFormatter.format(amount)
}

export function calculateDiscount(price, discountPercent = 0) {
  const amount = Number(price)
  if (!Number.isFinite(amount) || amount <= 0) return 0
  return Math.round((amount * clampDiscount(discountPercent)) / 100)
}

export function calculateFinalPrice(price, discountPercent = 0) {
  const amount = Number(price)
  if (!Number.isFinite(amount) || amount <= 0) return 0
  return Math.max(0, amount - calculateDiscount(amount, discountPercent))
}

export function getProductStatus(product) {
  const stock = Number(product?.stock ?? 0)
  if (!Number.isFinite(stock) || stock <= 0) return 'Нет в наличии'
  if (stock <= 3) return 'Заканчивается'
  return 'В наличии'
}

export function createProductSummary(product) {
  const price = Number(product?.price ?? 0)
  const discountPercent = clampDiscount(product?.discountPercent ?? 0)
  const discount = calculateDiscount(price, discountPercent)
  const finalPrice = calculateFinalPrice(price, discountPercent)

  return {
    id: product?.id ?? '',
    name: product?.detailTitle ?? product?.name ?? 'Товар без названия',
    price,
    formattedPrice: formatPrice(price),
    discountPercent,
    discount,
    formattedDiscount: formatPrice(discount),
    finalPrice,
    formattedFinalPrice: formatPrice(finalPrice),
    status: getProductStatus(product),
  }
}

