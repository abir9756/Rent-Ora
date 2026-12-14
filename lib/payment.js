export const PAYMENT_METHODS = [
  {
    id: "card",
    label: "Credit / Debit Card",
    description: "Visa, Mastercard, Amex",
  },
  {
    id: "bkash",
    label: "bKash",
    description: "Pay with bKash",
  },
  {
    id: "nagad",
    label: "Nagad",
    description: "Pay with Nagad",
  },
]

export const SERVICE_FEE_RATE = 0.02

export function getPaymentMethod(id) {
  return (
    PAYMENT_METHODS.find((method) => method.id === id) ?? PAYMENT_METHODS[0]
  )
}

export function getServiceFee(subtotal) {
  return Math.round((Number(subtotal) || 0) * SERVICE_FEE_RATE)
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "Asia/Dhaka",
})

const shortDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "Asia/Dhaka",
})

const timeFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Asia/Dhaka",
})

function toDate(value) {
  const date = value instanceof Date ? value : new Date(value ?? "")

  return Number.isNaN(date.getTime()) ? null : date
}

export function formatRentalPeriod(start, end) {
  const startDate = toDate(start)
  const endDate = toDate(end)

  if (!startDate || !endDate) {
    return "—"
  }

  return `${shortDateFormatter.format(startDate)} – ${dateFormatter.format(endDate)}`
}

export function formatPaymentDateTime(value) {
  const date = toDate(value)

  if (!date) {
    return "—"
  }

  return `${dateFormatter.format(date)} • ${timeFormatter.format(date)}`
}
