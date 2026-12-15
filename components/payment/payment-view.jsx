"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  LockKeyhole,
  MapPin,
  PackageSearch,
  ShieldCheck,
  Zap,
} from "lucide-react"

import { cn } from "@/lib/utils"
import {
  PAYMENT_METHODS,
  calculateRentalBilling,
  formatRentalPeriod,
  getServiceFee,
} from "@/lib/payment"
import { EquipmentImage } from "@/components/all-equipment/equipment-image"
import {
  formatPrice,
  getEquipmentImage,
  getFallbackEquipmentImage,
} from "@/components/all-equipment/equipment-utils"
import { PaymentShell } from "@/components/payment/payment-shell"
import {
  BkashMark,
  MastercardMark,
  NagadMark,
  PaymentMethodIcon,
  VisaMark,
} from "@/components/payment/payment-logos"

function EmptyState({ title, description, action }) {
  return (
    <div className="mt-6 flex flex-col items-center rounded-2xl border border-white/10 bg-[#0d0a24] px-5 py-10 text-center">
      <span className="grid size-12 place-items-center rounded-2xl bg-[#7c3aed]/15 text-[#c4b5fd]">
        <PackageSearch className="size-5" />
      </span>

      <h2 className="mt-4 text-[15px] font-semibold text-white">{title}</h2>
      <p className="mt-1.5 max-w-[300px] text-[11px] leading-5 text-white/45">
        {description}
      </p>

      {action}
    </div>
  )
}

export function PaymentView({
  equipment,
  equipmentId,
  applicationId,
  signedIn,
  error,
  startDate,
  endDate,
  quantity,
}) {
  const [method, setMethod] = useState(PAYMENT_METHODS[0].id)

  const start = new Date(startDate)
  const end = new Date(endDate)
  const billing = calculateRentalBilling({
    unitPrice: Number(equipment?.rentalPrice) || 0,
    rentalType: equipment?.rentalType,
    start,
    end,
    quantity,
  })
  const rentalDays = billing.days
  const units = billing.quantity
  const unitPrice = billing.unitPrice
  const subtotal = billing.subtotal
  const serviceFee = getServiceFee(subtotal)
  const total = subtotal + serviceFee

  const backHref = equipment?._id
    ? `/all-equipment/${equipment._id}`
    : equipment?.equipmentId
      ? `/all-equipment/${equipment.equipmentId}`
      : "/all-equipment"

  return (
    <PaymentShell
      headerRight={
        <span className="inline-flex items-center gap-1.5 text-[10px] text-white/45">
          <ShieldCheck className="size-3.5 text-[#a78bfa]" />
          Secure &amp; Encrypted
        </span>
      }
    >
      <form action="/api/checkout_sessions" method="POST">
        <input type="hidden" name="amount" value={total} />
        <input
          type="hidden"
          name="equipment"
          value={equipment?.equipmentName ?? ""}
        />
        <input type="hidden" name="equipmentId" value={equipmentId ?? ""} />
        <input type="hidden" name="applicationId" value={applicationId ?? ""} />
        <input
          type="hidden"
          name="startDate"
          value={start.toISOString().slice(0, 10)}
        />
        <input
          type="hidden"
          name="endDate"
          value={end.toISOString().slice(0, 10)}
        />
        <input type="hidden" name="days" value={rentalDays} />
        <input type="hidden" name="quantity" value={units} />

        <div className="px-5 pt-4 pb-6 sm:px-6">
          <div className="flex items-start gap-3 rounded-2xl bg-gradient-to-r from-[#6d28d9] via-[#7c3aed] to-[#8b5cf6] px-4 py-3.5">
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white/15">
              <Zap className="size-4 text-white" />
            </span>

            <div>
              <p className="text-[12px] font-semibold text-white">
                You&apos;ve used your free rental limit!
              </p>
              <p className="mt-0.5 text-[10.5px] text-white/75">
                Please complete the payment to continue renting.
              </p>
            </div>
          </div>

          <div className="mt-5">
            <h1 className="text-[24px] leading-tight font-bold text-white sm:text-[26px]">
              Complete Your Payment
            </h1>
            <p className="mt-1.5 text-[11.5px] text-white/45">
              Choose a payment method and proceed securely.
            </p>
          </div>

          {error ? (
            <EmptyState
              title="Could not load this rental"
              description={error}
              action={
                <Link
                  href="/all-equipment"
                  className="mt-5 inline-flex h-9 items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#a855f7] px-4 text-[11px] font-semibold text-white"
                >
                  Browse Equipment
                  <ArrowRight className="size-3.5" />
                </Link>
              }
            />
          ) : !equipment ? (
            <EmptyState
              title={
                signedIn ? "No rental selected" : "Sign in to complete payment"
              }
              description={
                signedIn
                  ? "Choose equipment and start a rental to see it here."
                  : "Your rental details are linked to your account. Sign in to continue."
              }
              action={
                <Link
                  href={
                    signedIn ? "/all-equipment" : "/signIn?redirect=%2Fpayment"
                  }
                  className="mt-5 inline-flex h-9 items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#a855f7] px-4 text-[11px] font-semibold text-white"
                >
                  {signedIn ? "Browse Equipment" : "Sign In"}
                  <ArrowRight className="size-3.5" />
                </Link>
              }
            />
          ) : (
            <>
              <div className="mt-5 grid gap-4 sm:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
                <div className="min-w-0">
                  <div className="rounded-2xl border border-white/10 bg-[#0d0a24] p-3">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#12142e]">
                      <EquipmentImage
                        src={getEquipmentImage(equipment)}
                        fallbackSrc={getFallbackEquipmentImage(
                          equipment.category
                        )}
                        alt={equipment.equipmentName ?? "Equipment"}
                        fill
                        sizes="(min-width: 640px) 220px, 100vw"
                        className="object-cover"
                      />
                    </div>

                    <h2 className="mt-3 text-[14px] leading-snug font-semibold text-white">
                      {equipment.equipmentName}
                    </h2>

                    <span className="mt-2 inline-flex rounded-md bg-[#7c3aed]/20 px-2 py-0.5 text-[9px] font-semibold text-[#c4b5fd]">
                      {equipment.rentalType || "Daily"} Rental
                    </span>

                    <p className="mt-2.5 text-[18px] font-bold text-white">
                      {formatPrice(unitPrice)}
                      <span className="ml-1 text-[10px] font-normal text-white/40">
                        / {billing.periodLabel}
                      </span>
                    </p>

                    <p className="mt-1 text-[9.5px] text-white/35">
                      {billing.billingUnits} {billing.periodLabel}
                      {billing.billingUnits === 1 ? "" : "s"} × {units} unit
                      {units === 1 ? "" : "s"}
                    </p>

                    <div className="mt-3 flex flex-col gap-2.5 border-t border-white/10 pt-3">
                      <div className="flex items-start gap-2">
                        <CalendarDays className="mt-0.5 size-3.5 shrink-0 text-[#a78bfa]" />
                        <div className="min-w-0">
                          <p className="text-[9px] text-white/35">
                            Rental Period
                          </p>
                          <p className="mt-0.5 text-[10px] font-medium text-white/80">
                            {formatRentalPeriod(start, end)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <MapPin className="mt-0.5 size-3.5 shrink-0 text-[#a78bfa]" />
                        <div className="min-w-0">
                          <p className="text-[9px] text-white/35">Location</p>
                          <p className="mt-0.5 text-[10px] font-medium text-white/80">
                            {equipment.location || "Bangladesh"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Link
                    href={backHref}
                    className="mt-3 inline-flex items-center gap-1.5 text-[10.5px] font-medium text-white/50 transition hover:text-white"
                  >
                    <ArrowLeft className="size-3.5" />
                    Back to Rental
                  </Link>
                </div>

                <div className="flex min-w-0 flex-col">
                  <p className="text-[12px] font-semibold text-white">
                    Select Payment Method
                  </p>

                  <div
                    role="radiogroup"
                    aria-label="Select payment method"
                    className="mt-2 flex flex-col gap-2"
                  >
                    {PAYMENT_METHODS.map((option) => {
                      const selected = method === option.id

                      return (
                        <button
                          key={option.id}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => setMethod(option.id)}
                          className={cn(
                            "flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition",
                            selected
                              ? "border-[#8b5cf6] bg-[#17103a] shadow-[0_0_0_1px_rgba(139,92,246,0.45)]"
                              : "border-white/10 bg-[#0d0a24] hover:border-white/20"
                          )}
                        >
                          <span
                            className={cn(
                              "grid size-4 shrink-0 place-items-center rounded-full border-2 transition",
                              selected ? "border-[#a78bfa]" : "border-white/25"
                            )}
                          >
                            {selected ? (
                              <span className="size-1.5 rounded-full bg-[#a78bfa]" />
                            ) : null}
                          </span>

                          <PaymentMethodIcon
                            methodId={option.id}
                            className="shrink-0"
                          />

                          <span className="min-w-0 flex-1">
                            <span className="block text-[11px] font-semibold text-white">
                              {option.label}
                            </span>
                            <span className="mt-0.5 block text-[9px] text-white/40">
                              {option.description}
                            </span>
                          </span>

                          {option.id === "card" ? (
                            <span className="flex shrink-0 items-center gap-1">
                              <VisaMark />
                              <MastercardMark />
                            </span>
                          ) : null}
                        </button>
                      )
                    })}
                  </div>

                  <div className="mt-3 rounded-xl border border-white/10 bg-[#0d0a24] p-3.5">
                    <p className="text-[11px] font-semibold text-white">
                      Payment Summary
                    </p>

                    <div className="mt-2.5 flex flex-col gap-1.5 text-[10.5px]">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-white/45">Subtotal</span>
                        <span className="text-white/80">
                          {formatPrice(subtotal)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <span className="text-white/45">Service Fee (2%)</span>
                        <span className="text-white/80">
                          {formatPrice(serviceFee)}
                        </span>
                      </div>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-3 border-t border-white/10 pt-2.5">
                      <span className="text-[11px] font-semibold text-white">
                        Total Amount
                      </span>
                      <span className="text-[16px] font-bold text-[#c084fc]">
                        {formatPrice(total)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-[12px] font-semibold text-white shadow-lg shadow-purple-950/50 transition hover:from-[#8b5cf6] hover:to-[#c084fc]"
                  >
                    <LockKeyhole className="size-3.5" />
                    Pay Now
                    <ArrowRight className="size-3.5" />
                  </button>
                </div>
              </div>

              <footer className="mt-5 flex flex-col items-center gap-2.5 border-t border-white/5 pt-4">
                <p className="flex items-center gap-1.5 text-[9.5px] text-white/35">
                  <ShieldCheck className="size-3 text-[#a78bfa]" />
                  Your payment information is secure and encrypted.
                </p>

                <div className="flex items-center gap-2">
                  <VisaMark />
                  <MastercardMark />
                  <BkashMark className="size-5" />
                </div>
              </footer>
            </>
          )}
        </div>
      </form>
    </PaymentShell>
  )
}
