"use client"

import { useState } from "react"
import Link from "next/link"
import {
  CalendarDays,
  LockKeyhole,
  MapPin,
  Minus,
  NotebookPen,
  Phone,
  Plus,
  Wallet,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { toast } from "@/components/ui/toast"
import { formatPrice } from "@/components/all-equipment/equipment-utils"
import { calculateRentalBilling } from "@/lib/payment"
import {
  isEquipmentApproved,
  isEquipmentRejected,
} from "@/lib/equipment-status"
import { useRouter } from "next/navigation"
import { authClient } from "@/lib/auth-client"
import {
  applyForEquipment,
  getApplicationCount,
} from "@/lib/action/application"

const fieldClass =
  "h-11 w-full rounded-lg border border-white/10 bg-[#0d1029] pr-3 pl-9 text-[12px] text-white outline-none transition placeholder:text-white/25 focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/15 [color-scheme:dark]"

const textareaClass =
  "min-h-[76px] w-full resize-none rounded-lg border border-white/10 bg-[#0d1029] px-3 py-2.5 text-[12px] text-white outline-none transition placeholder:text-white/25 focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/15"

function Field({ icon: Icon, children }) {
  return (
    <div className="relative">
      {Icon ? (
        <Icon className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-[#a78bfa]" />
      ) : null}
      {children}
    </div>
  )
}

export function BookingPanel({ equipment }) {
  const available = Math.max(0, Number(equipment.availableQuantity) || 0)
  const approved = isEquipmentApproved(equipment.status)
  const rejected = isEquipmentRejected(equipment.status)
  const maxQuantity = Math.max(1, available)
  const unitPrice = Number(equipment.rentalPrice) || 0

  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [quantity, setQuantity] = useState(1)
  const [contact, setContact] = useState("")
  const [address, setAddress] = useState("")
  const [notes, setNotes] = useState("")

  const router = useRouter()
  const { data: session } = authClient.useSession()
  const user = session?.user
  const [isApplying, setIsApplying] = useState(false)

  const start = startDate ? new Date(startDate) : null
  const end = endDate ? new Date(endDate) : null
  const billing = calculateRentalBilling({
    unitPrice,
    rentalType: equipment.rentalType,
    start,
    end,
    quantity,
  })
  const rentalDays = billing.days
  const total = billing.subtotal

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!approved) {
      toast.add({
        title: rejected ? "Equipment not approved" : "Awaiting admin approval",
        description: rejected
          ? "This equipment was not approved for rental."
          : "This equipment can be rented only after an admin approves it.",
        type: "error",
      })
      return
    }

    if (!startDate || !endDate) {
      toast.add({
        title: "Select rental dates",
        description: "Choose a rental start and end date to continue.",
      })
      return
    }

    if (end <= start) {
      toast.add({
        title: "Invalid rental period",
        description: "The rental end date must be after the start date.",
      })
      return
    }

    if (!contact.trim() || !address.trim()) {
      toast.add({
        title: "Contact details required",
        description: "Add a contact number and delivery address.",
      })
      return
    }
    // st
    if (!user) {
      router.push(`/signIn?redirect=/all-equipment/${equipment._id}`)
      return
    } else if (user.role === "customer") {
      setIsApplying(true)
      //number of applications for this user and job
      const countResult = await getApplicationCount(`userId=${user.id}`)
      // if (!premiumResult.isPremium && countResult.count >= 1) {
      if (countResult.count >= 0) {
        //redirect to payment page
        router.push(
          `/payment?equipmentId=${encodeURIComponent(equipment._id)}&start=${startDate}&end=${endDate}&quantity=${quantity}`
        )
      } else {
        const applicationData = {
          equipmentId: equipment._id,
          userId: user.id,
          email: user.email,
          applicantName: user.name ?? "",
          equipmentImage: equipment.equipmentImage,
          equipmentName: equipment.equipmentName,
          category: equipment.category ?? "",
          location: equipment.location ?? "",
          startDate: startDate ?? "",
          endDate: endDate ?? "",
          days: rentalDays ?? "",
          rentalPrice: total ?? null,
          rentalType: equipment.rentalType ?? null,
          availableQuantity: equipment.availableQuantity ?? "",
          paymentStatus: "Paid",
          ownerName: equipment.ownerName,
          ownerEmail: equipment.ownerEmail,
          appliedAt: new Date().toISOString(),
        }

        try {
          const response = await applyForEquipment(applicationData)
          if (response.insertedId) {
            toast.add({
              title: "Application submitted",
              description: "Your application has been submitted successfully.",
              variant: "success",
            })
            router.push(`/dashboard/customer/rentals`)
          }
        } catch (error) {
          console.error("could not submit application", error)
          toast.add({
            title: "Application failed",
            description: "There was an error submitting your application.",
            variant: "destructive",
          })
        } finally {
          setIsApplying(false)
        }
      }
    } else {
      console.log("user is not a customer")
    }
    // end
  }

  if (!approved) {
    return (
      <section className="rentora-card flex flex-col items-center gap-3 rounded-2xl p-6 text-center">
        <span className="grid size-11 place-items-center rounded-xl bg-amber-400/10 text-amber-300">
          <LockKeyhole className="size-5" />
        </span>

        <h2 className="text-[15px] font-semibold text-white">
          {rejected ? "Equipment Not Approved" : "Awaiting Admin Approval"}
        </h2>

        <p className="max-w-[280px] text-[11.5px] leading-5 text-white/45">
          {rejected
            ? "This equipment was not approved for rental. Browse other approved equipment to continue."
            : "This listing is under review. It will be available to rent once an admin approves it."}
        </p>

        <Link
          href="/all-equipment"
          className="mt-1 inline-flex h-9 items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] px-4 text-[11px] font-semibold text-white transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
        >
          Browse Equipment
        </Link>
      </section>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rentora-card flex flex-col gap-4 rounded-2xl p-4"
    >
      <div className="flex items-center gap-2.5">
        <span className="grid size-8 place-items-center rounded-lg bg-[#7c3aed]/20 text-[#c4b5fd]">
          <CalendarDays className="size-4" />
        </span>
        <h2 className="text-[15px] font-semibold text-white">Book Equipment</h2>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        <label className="block">
          <span className="mb-1.5 block text-[10.5px] font-medium text-white/55">
            Rental Start Date
          </span>
          <Field icon={CalendarDays}>
            <input
              id="booking-start"
              type="date"
              value={startDate}
              min={new Date().toISOString().slice(0, 10)}
              onChange={(event) => setStartDate(event.target.value)}
              className={fieldClass}
            />
          </Field>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[10.5px] font-medium text-white/55">
            Rental End Date
          </span>
          <Field icon={CalendarDays}>
            <input
              id="booking-end"
              type="date"
              value={endDate}
              min={startDate || new Date().toISOString().slice(0, 10)}
              onChange={(event) => setEndDate(event.target.value)}
              className={fieldClass}
            />
          </Field>
        </label>
      </div>

      <div>
        <span className="mb-1.5 block text-[10.5px] font-medium text-white/55">
          Required Quantity
        </span>
        <div className="flex h-11 items-center gap-2 rounded-lg border border-white/10 bg-[#0d1029] px-2">
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            aria-label="Decrease quantity"
            className="grid size-7 place-items-center rounded-md text-white/60 transition hover:bg-white/5 hover:text-white"
          >
            <Minus className="size-3.5" />
          </button>

          <span className="flex-1 text-center text-[13px] font-semibold text-white">
            {quantity}
          </span>

          <button
            type="button"
            onClick={() =>
              setQuantity((value) => Math.min(maxQuantity, value + 1))
            }
            aria-label="Increase quantity"
            className="grid size-7 place-items-center rounded-md text-white/60 transition hover:bg-white/5 hover:text-white"
          >
            <Plus className="size-3.5" />
          </button>
        </div>
        <p className="mt-1 text-[9.5px] text-white/30">
          {available > 0
            ? `${available} unit${available === 1 ? "" : "s"} available`
            : "This equipment is currently unavailable"}
        </p>
      </div>

      <label className="block">
        <span className="mb-1.5 block text-[10.5px] font-medium text-white/55">
          Contact Number
        </span>
        <Field icon={Phone}>
          <input
            id="booking-contact"
            type="tel"
            value={contact}
            onChange={(event) => setContact(event.target.value)}
            placeholder="01XXXXXXXXX"
            className={fieldClass}
          />
        </Field>
      </label>

      <label className="block">
        <span className="mb-1.5 block text-[10.5px] font-medium text-white/55">
          Delivery Address
        </span>
        <Field icon={MapPin}>
          <input
            id="booking-address"
            type="text"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder="Enter your address"
            className={fieldClass}
          />
        </Field>
      </label>

      <label className="block">
        <span className="mb-1.5 block text-[10.5px] font-medium text-white/55">
          Additional Notes (Optional)
        </span>
        <Field>
          <textarea
            id="booking-notes"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Any special requests..."
            className={textareaClass}
          />
        </Field>
      </label>

      <div className="flex items-center justify-between gap-3 border-t border-white/5 pt-4">
        <span className="flex items-center gap-1.5 text-[12px] text-white/55">
          <Wallet className="size-3.5" />
          Total Amount
        </span>
        <span className="text-[20px] font-bold text-[#c4b5fd]">
          {formatPrice(total)}
        </span>
      </div>

      <button
        type="submit"
        disabled={available <= 0}
        className={cn(
          "inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] px-5 text-[12px] font-semibold text-white shadow-lg shadow-purple-950/40 transition hover:from-[#8b5cf6] hover:to-[#7c3aed]",
          available <= 0 && "cursor-not-allowed opacity-60"
        )}
      >
        <Wallet className="size-4" />
        Proceed to Payment
      </button>

      <p className="flex items-center justify-center gap-1.5 text-[9.5px] text-white/30">
        <LockKeyhole className="size-3" />
        Secure payment with Stripe
      </p>

      <p className="flex items-start gap-1.5 rounded-lg bg-[#7c3aed]/10 px-2.5 py-2 text-[9.5px] leading-4 text-white/40">
        <NotebookPen className="mt-0.5 size-3 shrink-0" />
        {billing.days} day{billing.days === 1 ? "" : "s"} ·{" "}
        {billing.billingUnits} {billing.periodLabel}
        {billing.billingUnits === 1 ? "" : "s"} · {billing.quantity} unit
        {billing.quantity === 1 ? "" : "s"} · {formatPrice(billing.unitPrice)}{" "}
        per unit / {billing.periodLabel}
      </p>

      {billing.periodDays > 1 ? (
        <p className="rounded-lg border border-[#8b5cf6]/15 bg-[#0d0a24] px-2.5 py-2 text-[9.5px] leading-4 text-white/35">
          {billing.rentalType} rental is billed per {billing.periodDays} days.
          {billing.billingUnits > 1
            ? ` ${billing.days} days covers ${billing.billingUnits} ${billing.periodLabel}s, so the price is multiplied by ${billing.billingUnits}.`
            : ` Up to ${billing.periodDays} days is charged once; each extra started ${billing.periodDays}-day period adds another ${billing.periodLabel}.`}
        </p>
      ) : null}
    </form>
  )
}
