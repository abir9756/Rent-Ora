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

const DAY_MS = 24 * 60 * 60 * 1000

// A weekly listing is priced per 7-day block and a monthly listing per 30-day
// block. Any started block is billed in full, so extending past one block adds
// another block's price.
export const RENTAL_PERIOD_DAYS = {
  Daily: 1,
  Weekly: 7,
  Monthly: 30,
}

export function normalizeRentalType(rentalType) {
  const key = String(rentalType ?? "")
    .trim()
    .toLowerCase()

  if (key === "weekly") {
    return "Weekly"
  }

  if (key === "monthly") {
    return "Monthly"
  }

  return "Daily"
}

export function getRentalPeriodDays(rentalType) {
  return RENTAL_PERIOD_DAYS[normalizeRentalType(rentalType)]
}

export function getRentalPeriodLabel(rentalType) {
  const type = normalizeRentalType(rentalType)

  if (type === "Weekly") {
    return "week"
  }

  if (type === "Monthly") {
    return "month"
  }

  return "day"
}

export function calculateRentalDays(start, end) {
  const startDate = start instanceof Date ? start : new Date(start ?? "")
  const endDate = end instanceof Date ? end : new Date(end ?? "")

  if (
    Number.isNaN(startDate.getTime()) ||
    Number.isNaN(endDate.getTime()) ||
    endDate <= startDate
  ) {
    return 1
  }

  return Math.max(
    1,
    Math.ceil((endDate.getTime() - startDate.getTime()) / DAY_MS)
  )
}

// Total = price per billing block × number of started blocks × quantity.
export function calculateRentalBilling({
  unitPrice,
  rentalType,
  start,
  end,
  quantity = 1,
}) {
  const days = calculateRentalDays(start, end)
  const periodDays = getRentalPeriodDays(rentalType)
  const billingUnits = Math.max(1, Math.ceil(days / periodDays))
  const units = Math.max(1, Number(quantity) || 1)
  const price = Math.max(0, Number(unitPrice) || 0)

  return {
    rentalType: normalizeRentalType(rentalType),
    periodLabel: getRentalPeriodLabel(rentalType),
    periodDays,
    days,
    billingUnits,
    quantity: units,
    unitPrice: price,
    subtotal: price * billingUnits * units,
  }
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

// Stripe reports totals in the currency's minor unit; these are the currencies
// that do not use two decimals.
const ZERO_DECIMAL_CURRENCIES = new Set([
  "bif",
  "clp",
  "djf",
  "gnf",
  "jpy",
  "kmf",
  "krw",
  "mga",
  "pyg",
  "rwf",
  "ugx",
  "vnd",
  "vuv",
  "xaf",
  "xof",
  "xpf",
])

const THREE_DECIMAL_CURRENCIES = new Set(["bhd", "jod", "kwd", "omr", "tnd"])

export function fromMinorUnits(amount, currency = "bdt") {
  const value = Number(amount)

  if (!Number.isFinite(value)) {
    return null
  }

  const code = String(currency ?? "bdt").toLowerCase()

  if (ZERO_DECIMAL_CURRENCIES.has(code)) {
    return value
  }

  if (THREE_DECIMAL_CURRENCIES.has(code)) {
    return value / 1000
  }

  return value / 100
}

export function formatCurrencyAmount(amount, currency = "bdt") {
  const value = Number(amount)

  if (!Number.isFinite(value)) {
    return "—"
  }

  const code = String(currency || "bdt").toUpperCase()

  // Keep the BDT style used everywhere else in the app (৳8,670).
  if (code === "BDT") {
    return `৳${value.toLocaleString("en-US", { maximumFractionDigits: 2 })}`
  }

  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: code,
    }).format(value)
  } catch {
    return `${code} ${value.toLocaleString("en-US", { maximumFractionDigits: 2 })}`
  }
}

// Formats a Stripe amount, which is reported in the currency's minor unit
// (e.g. 867000 + "bdt" -> "৳8,670").
export function formatAmount(minorUnits, currency = "bdt") {
  return formatCurrencyAmount(fromMinorUnits(minorUnits, currency), currency)
}
