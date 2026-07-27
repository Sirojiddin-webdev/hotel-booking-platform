const STORAGE_KEY = 'wanderly.lastBooking'
const TAX_RATE = 0.12

export function calculatePriceBreakdown(pricePerNight, nights) {
  const subtotal = pricePerNight * nights
  const taxes = Math.round(subtotal * TAX_RATE * 100) / 100
  const total = Math.round((subtotal + taxes) * 100) / 100
  return { subtotal, taxes, total, taxRate: TAX_RATE }
}

export function generateConfirmationCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let code = ''
  for (let i = 0; i < 8; i += 1) {
    code += chars[Math.floor(Math.random() * chars.length)]
  }
  return `${code.slice(0, 4)}-${code.slice(4)}`
}

export function saveBooking(booking) {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(booking))
}

export function loadBooking() {
  const raw = sessionStorage.getItem(STORAGE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function clearBooking() {
  sessionStorage.removeItem(STORAGE_KEY)
}
