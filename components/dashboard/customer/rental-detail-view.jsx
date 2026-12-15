import Link from "next/link"
import {
  ArrowLeft,
  BadgeCheck,
  CalendarDays,
  ChevronRight,
  Clock3,
  CreditCard,
  FileText,
  Hash,
  MapPin,
  Package,
  ReceiptText,
  ShieldCheck,
  Tag,
  UserRound,
  Wallet,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { formatPaymentDateTime, getRentalPeriodLabel } from "@/lib/payment"
import { EquipmentImage } from "@/components/all-equipment/equipment-image"
import {
  formatPrice,
  getCategoryMeta,
  getEquipmentImage,
  getFallbackEquipmentImage,
} from "@/components/all-equipment/equipment-utils"

const DAY_MS = 24 * 60 * 60 * 1000

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "Asia/Dhaka",
})

function formatDate(value) {
  if (!value) return "—"

  const date = new Date(value)

  return Number.isNaN(date.getTime()) ? "—" : dateFormatter.format(date)
}

function calculateDays(start, end) {
  if (!start || !end) return null

  const startDate = new Date(start)
  const endDate = new Date(end)

  if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
    return null
  }

  const days = Math.ceil((endDate.getTime() - startDate.getTime()) / DAY_MS)

  return days > 0 ? days : null
}

function getPaymentStatus(status) {
  const normalized = (status ?? "").toLowerCase()

  if (normalized === "paid" || normalized === "confirmed") {
    return {
      label: normalized === "confirmed" ? "Confirmed" : "Paid",
      className: "bg-emerald-500 text-white",
    }
  }

  return {
    label: status || "Pending",
    className: "border border-amber-400/60 bg-amber-400/10 text-amber-300",
  }
}

function getBookingStatus(status) {
  const normalized = (status ?? "").toLowerCase()

  if (normalized === "active") {
    return { label: "Active", className: "bg-[#2563eb] text-white" }
  }

  if (normalized === "completed") {
    return { label: "Completed", className: "bg-[#7c3aed] text-white" }
  }

  return {
    label: status || "Confirmed",
    className: "border border-amber-400/60 bg-amber-400/10 text-amber-300",
  }
}

function InfoRow({ icon: Icon, label, children }) {
  return (
    <div className="flex items-start gap-3 py-2.5 first:pt-0 last:pb-0">
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#7c3aed]/15 text-[#c4b5fd]">
        <Icon className="size-4" />
      </span>

      <div className="min-w-0 flex-1 sm:flex sm:items-start sm:gap-3">
        <span className="block text-[10px] text-white/45 sm:w-[118px] sm:shrink-0 sm:pt-1.5 sm:text-[11px]">
          {label}
        </span>

        <span className="mt-0.5 block min-w-0 text-[12px] font-medium break-words text-white sm:mt-0 sm:flex-1 sm:pt-1.5">
          {children}
        </span>
      </div>
    </div>
  )
}

function DetailCard({ icon: Icon, title, children }) {
  return (
    <section className="rounded-2xl border border-purple-500/20 bg-[#0b0925] p-4 shadow-[0_20px_60px_-45px_rgba(124,58,237,0.45)] sm:p-5">
      <div className="flex items-center gap-2.5">
        <span className="grid size-8 place-items-center rounded-lg bg-[#7c3aed]/20 text-[#c4b5fd]">
          <Icon className="size-4" />
        </span>
        <h2 className="text-[14px] font-semibold text-white">{title}</h2>
      </div>

      <div className="mt-4">{children}</div>
    </section>
  )
}

export function RentalDetailView({
  rental,
  equipment,
  dashboardHref = "/dashboard/customer",
  rentalsHref = "/dashboard/customer/rentals",
  rentalsLabel = "My Rentals",
  backLabel = "Back to My Rentals",
  subtitle = "Review your equipment, rental, and payment information.",
}) {
  const equipmentInfo = equipment ?? rental
  const category = getCategoryMeta(rental.category ?? equipmentInfo?.category)
  const payment = getPaymentStatus(rental.paymentStatus)
  const booking = getBookingStatus(rental.bookingStatus ?? rental.status)
  const days =
    Number(rental.days) > 0
      ? Number(rental.days)
      : calculateDays(rental.startDate, rental.endDate)
  const ownerName =
    rental.ownerName ||
    equipment?.ownerName ||
    equipment?.owner?.name ||
    "Rentora Owner"
  const ownerEmail =
    rental.ownerEmail || equipment?.ownerEmail || equipment?.owner?.email || ""
  const paymentDate =
    rental.paymentDate || rental.paidAt || rental.payment_date || null
  const transactionId =
    rental.paymentIntent ||
    rental.payment_intent ||
    rental.transactionId ||
    rental.sessionId ||
    ""
  const price = equipment?.rentalPrice ?? rental.rentalPrice
  const available = Number(
    equipment?.availableQuantity ?? rental.availableQuantity
  )

  return (
    <div className="flex flex-col gap-4 pb-6">
      <nav className="flex flex-wrap items-center gap-1.5 text-[10.5px] text-white/35">
        <Link href={dashboardHref} className="transition hover:text-white/70">
          Dashboard
        </Link>
        <ChevronRight className="size-3" />
        <Link href={rentalsHref} className="transition hover:text-white/70">
          {rentalsLabel}
        </Link>
        <ChevronRight className="size-3" />
        <span className="max-w-[220px] truncate text-[#c4b5fd]">
          {rental.equipmentName || "Rental Details"}
        </span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-[24px] leading-tight font-bold text-white sm:text-[26px]">
            Rental Details
          </h1>
          <p className="mt-1 text-[11.5px] text-white/45">{subtitle}</p>
        </div>

        <Link
          href={rentalsHref}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/10 bg-[#0d1029] px-4 text-[11px] font-semibold text-white/70 transition hover:border-purple-500/50 hover:text-white"
        >
          <ArrowLeft className="size-3.5" />
          {backLabel}
        </Link>
      </div>

      <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
        <div className="flex min-w-0 flex-col gap-4">
          <section className="overflow-hidden rounded-2xl border border-purple-500/20 bg-[#0b0925] shadow-[0_20px_60px_-45px_rgba(124,58,237,0.45)]">
            <div className="grid gap-5 p-4 sm:p-5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-[#12142e]">
                <EquipmentImage
                  src={getEquipmentImage(equipmentInfo)}
                  fallbackSrc={getFallbackEquipmentImage(
                    rental.category ?? equipmentInfo?.category
                  )}
                  alt={rental.equipmentName ?? "Equipment"}
                  fill
                  priority
                  sizes="(min-width: 1280px) 420px, (min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={cn(
                      "inline-flex rounded-full px-2.5 py-1 text-[9.5px] font-semibold",
                      category.className
                    )}
                  >
                    {category.label}
                  </span>
                  <span
                    className={cn(
                      "inline-flex rounded-full px-2.5 py-1 text-[9.5px] font-semibold",
                      booking.className
                    )}
                  >
                    {booking.label}
                  </span>
                </div>

                <h2 className="mt-3 text-[22px] leading-tight font-bold text-white sm:text-[24px]">
                  {rental.equipmentName || equipmentInfo?.equipmentName}
                </h2>

                <p className="mt-2 flex items-center gap-1.5 text-[11.5px] text-white/45">
                  <MapPin className="size-3.5 shrink-0 text-[#c4b5fd]" />
                  {rental.location || equipmentInfo?.location || "Bangladesh"}
                </p>

                <p className="mt-4 flex flex-wrap items-baseline gap-2">
                  <span className="text-[24px] leading-none font-bold text-[#c4b5fd]">
                    {formatPrice(price)}
                  </span>
                  <span className="text-[11px] text-white/40">
                    {equipment
                      ? `per ${getRentalPeriodLabel(
                          rental.rentalType || equipmentInfo?.rentalType
                        )}`
                      : "rental amount"}
                  </span>
                </p>

                <div className="mt-4 flex flex-col gap-2 border-t border-white/10 pt-4">
                  <div className="flex items-center gap-2 text-[11px] text-white/55">
                    <Tag className="size-3.5 shrink-0 text-[#a78bfa]" />
                    <span>
                      {rental.rentalType ||
                        equipmentInfo?.rentalType ||
                        "Daily"}{" "}
                      Rental
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-white/55">
                    <Package className="size-3.5 shrink-0 text-[#a78bfa]" />
                    <span>
                      {Number.isFinite(available) && available > 0
                        ? `${available} Unit${available === 1 ? "" : "s"} available`
                        : "Availability unavailable"}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-white/55">
                    <UserRound className="size-3.5 shrink-0 text-[#a78bfa]" />
                    <span className="truncate">
                      Owned by{" "}
                      <span className="font-medium text-white/80">
                        {ownerName}
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <DetailCard icon={Package} title="Equipment Details">
            <div className="divide-y divide-white/5">
              <InfoRow icon={Tag} label="Category">
                {rental.category || equipmentInfo?.category || "—"}
              </InfoRow>

              <InfoRow icon={CalendarDays} label="Rental Type">
                {rental.rentalType || equipmentInfo?.rentalType
                  ? `${rental.rentalType || equipmentInfo?.rentalType} Rental`
                  : "—"}
              </InfoRow>

              <InfoRow icon={MapPin} label="Location">
                {rental.location || equipmentInfo?.location || "—"}
              </InfoRow>

              <InfoRow icon={Package} label="Available Quantity">
                {Number.isFinite(available) ? `${available} Units` : "—"}
              </InfoRow>

              <InfoRow icon={BadgeCheck} label="Brand & Model">
                {[
                  equipment?.brand ?? rental.brand,
                  equipment?.model ?? rental.model,
                ]
                  .filter(Boolean)
                  .join(" · ") || "—"}
              </InfoRow>

              <InfoRow icon={ShieldCheck} label="Condition">
                {equipment?.condition || rental.condition || "—"}
              </InfoRow>

              <InfoRow icon={UserRound} label="Owner">
                <span className="block">{ownerName}</span>
                {ownerEmail ? (
                  <span className="mt-0.5 block text-[10.5px] font-normal break-all text-white/40">
                    {ownerEmail}
                  </span>
                ) : null}
              </InfoRow>

              <InfoRow icon={Hash} label="Equipment ID">
                <span className="font-mono text-[10.5px] break-all text-white/70">
                  {rental.equipmentId || equipment?._id || "—"}
                </span>
              </InfoRow>
            </div>
          </DetailCard>

          <div className="grid gap-4 md:grid-cols-2">
            <DetailCard icon={FileText} title="Description">
              <p className="text-[11.5px] leading-5 text-white/55">
                {equipment?.description ||
                  rental.description ||
                  "No description was provided for this equipment."}
              </p>
            </DetailCard>

            <DetailCard icon={FileText} title="Rental Terms">
              <p className="text-[11.5px] leading-5 text-white/55">
                {equipment?.rentalTerms ||
                  rental.rentalTerms ||
                  "Standard RENTORA rental terms and conditions apply."}
              </p>
            </DetailCard>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          <DetailCard icon={CreditCard} title="Payment Details">
            <div className="divide-y divide-white/5">
              <InfoRow icon={Wallet} label="Payment Status">
                <span
                  className={cn(
                    "inline-flex rounded-full px-2.5 py-1 text-[9.5px] font-semibold",
                    payment.className
                  )}
                >
                  {payment.label}
                </span>
              </InfoRow>

              <InfoRow icon={ReceiptText} label="Total Amount">
                <span className="text-[14px] font-bold text-[#c084fc]">
                  {formatPrice(rental.rentalPrice)}
                </span>
              </InfoRow>

              {paymentDate ? (
                <InfoRow icon={Clock3} label="Payment Date">
                  {formatPaymentDateTime(paymentDate)}
                </InfoRow>
              ) : null}

              {transactionId ? (
                <InfoRow icon={Hash} label="Transaction ID">
                  <span className="font-mono text-[10.5px] break-all text-white/75">
                    {transactionId}
                  </span>
                </InfoRow>
              ) : null}
            </div>
          </DetailCard>

          <DetailCard icon={CalendarDays} title="Rental Details">
            <div className="divide-y divide-white/5">
              <InfoRow icon={CalendarDays} label="Rental Period">
                {rental.startDate || rental.endDate
                  ? `${formatDate(rental.startDate)} – ${formatDate(rental.endDate)}`
                  : "—"}
              </InfoRow>

              <InfoRow icon={Clock3} label="Duration">
                {days ? `${days} day${days === 1 ? "" : "s"}` : "—"}
              </InfoRow>

              <InfoRow icon={CalendarDays} label="Booking Date">
                {formatPaymentDateTime(rental.appliedAt)}
              </InfoRow>

              <InfoRow icon={BadgeCheck} label="Booking Status">
                <span
                  className={cn(
                    "inline-flex rounded-full px-2.5 py-1 text-[9.5px] font-semibold",
                    booking.className
                  )}
                >
                  {booking.label}
                </span>
              </InfoRow>

              <InfoRow icon={UserRound} label="Applicant">
                <span className="block">
                  {rental.applicantName || rental.email || "—"}
                </span>
                {rental.email ? (
                  <span className="mt-0.5 block text-[10.5px] font-normal break-all text-white/40">
                    {rental.email}
                  </span>
                ) : null}
              </InfoRow>

              <InfoRow icon={Hash} label="Rental ID">
                <span className="font-mono text-[10.5px] break-all text-white/70">
                  {rental._id || "—"}
                </span>
              </InfoRow>
            </div>
          </DetailCard>
        </div>
      </div>
    </div>
  )
}
