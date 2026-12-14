
"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  PlusCircle,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { toast } from "@/components/ui/toast"

import { UserAvatar } from "@/components/dashboard/shared/user-avatar"
import { createEquipment } from "@/lib/action/allEquipment"

// --------------------------------------------------
// Styles
// --------------------------------------------------

const inputClass =
  "h-11 w-full rounded-lg border border-white/10 bg-[#0d1029] px-3 text-[12px] text-white outline-none transition placeholder:text-white/25 focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/15"

const selectClass = `${inputClass} appearance-none pr-9`

const textareaClass =
  "min-h-[104px] w-full resize-none rounded-lg border border-white/10 bg-[#0d1029] px-3 py-2.5 text-[12px] text-white outline-none transition placeholder:text-white/25 focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/15"

// --------------------------------------------------
// Form Options
// --------------------------------------------------

const categories = [
  "Construction Equipment",
  "Photography Equipment",
  "Vehicles & Transportation",
  "Agriculture Equipment",
  "Electronics",
]

const conditions = ["Excellent", "Good", "Fair", "Needs Repair"]

const statuses = ["Pending", "Approved", "Rejected"]

const rentalTypes = ["Daily", "Weekly", "Monthly"]

// --------------------------------------------------
// Initial Form
// --------------------------------------------------

const initialForm = {
  equipmentName: "",
  category: "",
  location: "",
  rentalPrice: "",
  rentalType: "Daily",
  availableQuantity: "",
  equipmentImage: "",
  condition: "",
  brand: "",
  model: "",
  status: "Pending",
  description: "",
  rentalTerms: "",
}

// --------------------------------------------------
// Reusable Components
// --------------------------------------------------

function FieldLabel({ htmlFor, children, required = false }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 block text-[10.5px] font-medium text-white/60"
    >
      {children}
      {required && <span className="ml-0.5 text-rose-400">*</span>}
    </label>
  )
}

function SelectField({
  id,
  value,
  onChange,
  placeholder,
  options,
}) {
  return (
    <div className="relative">
      <select
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        className={selectClass}
      >
        <option
          value=""
          disabled
          className="bg-[#12142e] text-white/50"
        >
          {placeholder}
        </option>

        {options.map((option) => (
          <option
            key={option}
            value={option}
            className="bg-[#12142e] text-white"
          >
            {option}
          </option>
        ))}
      </select>

      <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-3.5 -translate-y-1/2 text-white/40" />
    </div>
  )
}

// --------------------------------------------------
// Main Component
// --------------------------------------------------

export function AddEquipmentView({ user }) {
  const router = useRouter()

  const [form, setForm] = useState(initialForm)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Update form fields
  const update = (key) => (event) => {
    setForm((previous) => ({
      ...previous,
      [key]: event.target.value,
    }))
  }

  // ------------------------------------------------
  // Form Validation + Submission
  // ------------------------------------------------

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (isSubmitting) return

    // Required fields validation
    const missing = [
      ["Equipment name", form.equipmentName],
      ["Category", form.category],
      ["Location", form.location],
      ["Rental price", form.rentalPrice],
      ["Available quantity", form.availableQuantity],
      ["Equipment image", form.equipmentImage],
      ["Condition", form.condition],
      ["Brand", form.brand],
      ["Model", form.model],
      ["Description", form.description],
      ["Rental terms", form.rentalTerms],
    ]
      .filter(([, value]) => !String(value ?? "").trim())
      .map(([label]) => label)

    if (missing.length > 0) {
      toast.add({
        title: "Missing required fields",
        description: `Please complete: ${missing.join(", ")}.`,
        type: "error",
      })
      return
    }

    // Validate rental price
    const rentalPrice = Number(form.rentalPrice)

    if (!Number.isFinite(rentalPrice) || rentalPrice <= 0) {
      toast.add({
        title: "Invalid rental price",
        description: "Rental price must be greater than zero.",
        type: "error",
      })
      return
    }

    // Validate quantity
    const availableQuantity = Number(form.availableQuantity)

    if (
      !Number.isInteger(availableQuantity) ||
      availableQuantity < 1
    ) {
      toast.add({
        title: "Invalid quantity",
        description: "Available quantity must be a whole number of at least 1.",
        type: "error",
      })
      return
    }

    // Validate owner information
    if (!user?.email) {
      toast.add({
        title: "Authentication required",
        description: "Please log in before adding equipment.",
        type: "error",
      })
      return
    }

    try {
      setIsSubmitting(true)

      const equipmentData = {
        ...form,
        rentalPrice,
        availableQuantity,
        ownerName: user?.name || "Rentora Owner",
        ownerEmail: user.email,
        status: "Pending",
      }

      await createEquipment(equipmentData)

      toast.add({
        title: "Equipment submitted",
        description: "Your equipment has been submitted successfully.",
        type: "success",
      })

      router.push("/dashboard/owner")
      router.refresh()

    } catch (error) {
      console.error("Create equipment error:", error)

      toast.add({
        title: "Could not publish equipment",
        description:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
        type: "error",
      })

    } finally {
      setIsSubmitting(false)
    }
  }

  // ------------------------------------------------
  // Cancel
  // ------------------------------------------------

  const handleCancel = () => {
    if (isSubmitting) return

    setForm({ ...initialForm })
    router.push("/dashboard/owner")
  }

  // ------------------------------------------------
  // UI
  // ------------------------------------------------

  return (
    <div className="flex flex-col gap-4 pb-6">

      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-[10.5px] text-white/35">
        <Link
          href="/dashboard/owner"
          className="transition hover:text-white/70"
        >
          Dashboard
        </Link>

        <ChevronRight className="size-3" />

        <span className="text-[#c4b5fd]">
          Add Equipment
        </span>
      </nav>

      {/* Page Header */}
      <div>
        <h1 className="text-[24px] leading-tight font-bold text-white sm:text-[26px]">
          Add New Equipment
        </h1>

        <p className="mt-1 text-[11.5px] text-white/45">
          Fill in the details to add your equipment for rent.
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-purple-500/20 bg-[#0b0925] p-4 sm:p-5"
      >
        <div className="grid gap-x-5 gap-y-4 xl:grid-cols-[1fr_1.08fr_1fr]">

          {/* ========================================
              Basic Details
          ======================================== */}

          <div className="flex flex-col gap-3.5">

            <div>
              <FieldLabel htmlFor="equipmentName" required>
                Equipment Name
              </FieldLabel>

              <input
                id="equipmentName"
                name="equipmentName"
                type="text"
                value={form.equipmentName}
                onChange={update("equipmentName")}
                placeholder="Enter equipment name"
                className={inputClass}
              />
            </div>

            <div>
              <FieldLabel htmlFor="category" required>
                Category
              </FieldLabel>

              <SelectField
                id="category"
                value={form.category}
                onChange={update("category")}
                placeholder="Select category"
                options={categories}
              />
            </div>

            <div>
              <FieldLabel htmlFor="location" required>
                Location
              </FieldLabel>

              <input
                id="location"
                name="location"
                type="text"
                value={form.location}
                onChange={update("location")}
                placeholder="Enter location"
                className={inputClass}
              />
            </div>

            <div>
              <FieldLabel htmlFor="rentalPrice" required>
                Rental Price
              </FieldLabel>

              <input
                id="rentalPrice"
                name="rentalPrice"
                type="number"
                min="1"
                step="any"
                value={form.rentalPrice}
                onChange={update("rentalPrice")}
                placeholder="Enter rental price (BDT)"
                className={inputClass}
              />
            </div>

            <div>
              <FieldLabel required>
                Rental Type
              </FieldLabel>

              <div className="grid grid-cols-3 gap-2">
                {rentalTypes.map((type) => (
                  <label
                    key={type}
                    className={cn(
                      "flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg border text-[10.5px] font-medium transition",
                      form.rentalType === type
                        ? "border-purple-500/60 bg-[#7c3aed]/20 text-white"
                        : "border-white/10 bg-[#0d1029] text-white/45 hover:text-white/80"
                    )}
                  >
                    <input
                      type="radio"
                      name="rentalType"
                      value={type}
                      checked={form.rentalType === type}
                      onChange={update("rentalType")}
                      className="sr-only"
                    />

                    <span
                      className={cn(
                        "size-2 rounded-full",
                        form.rentalType === type
                          ? "bg-[#c4b5fd]"
                          : "bg-white/20"
                      )}
                    />

                    {type}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <FieldLabel htmlFor="availableQuantity" required>
                Available Quantity
              </FieldLabel>

              <input
                id="availableQuantity"
                name="availableQuantity"
                type="number"
                min="1"
                step="1"
                value={form.availableQuantity}
                onChange={update("availableQuantity")}
                placeholder="Enter available quantity"
                className={inputClass}
              />
            </div>

          </div>

          {/* ========================================
              Media and Description
          ======================================== */}

          <div className="flex flex-col gap-3.5">

            <div>
              <FieldLabel htmlFor="equipmentImage" required>
                Equipment Image
              </FieldLabel>

              <input
                id="equipmentImage"
                name="equipmentImage"
                type="url"
                value={form.equipmentImage}
                onChange={update("equipmentImage")}
                placeholder="Enter image URL"
                className={inputClass}
              />
            </div>

            <div>
              <FieldLabel htmlFor="description" required>
                Description
              </FieldLabel>

              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={update("description")}
                placeholder="Describe your equipment..."
                className={textareaClass}
              />
            </div>

            <div>
              <FieldLabel htmlFor="rentalTerms" required>
                Rental Terms and Conditions
              </FieldLabel>

              <textarea
                id="rentalTerms"
                name="rentalTerms"
                value={form.rentalTerms}
                onChange={update("rentalTerms")}
                placeholder="Enter rental terms..."
                className={textareaClass}
              />
            </div>

          </div>

          {/* ========================================
              Equipment Details + Owner
          ======================================== */}

          <div className="flex flex-col gap-3.5">

            <div>
              <FieldLabel htmlFor="condition" required>
                Equipment Condition
              </FieldLabel>

              <SelectField
                id="condition"
                value={form.condition}
                onChange={update("condition")}
                placeholder="Select condition"
                options={conditions}
              />
            </div>

            <div>
              <FieldLabel htmlFor="brand" required>
                Brand
              </FieldLabel>

              <input
                id="brand"
                name="brand"
                type="text"
                value={form.brand}
                onChange={update("brand")}
                placeholder="Enter brand"
                className={inputClass}
              />
            </div>

            <div>
              <FieldLabel htmlFor="model" required>
                Model
              </FieldLabel>

              <input
                id="model"
                name="model"
                type="text"
                value={form.model}
                onChange={update("model")}
                placeholder="Enter model"
                className={inputClass}
              />
            </div>

            <div>
              <FieldLabel htmlFor="status" required>
                Status
              </FieldLabel>

              <SelectField
                id="status"
                value={form.status}
                onChange={update("status")}
                placeholder="Select status"
                options={statuses}
              />
            </div>

            {/* Owner Information */}
            <div className="rounded-xl border border-white/10 bg-[#0d1029] p-3.5">

              <p className="text-[10.5px] font-medium text-white/55">
                Owner Information
              </p>

              <div className="mt-2.5 flex items-center gap-2.5">

                <UserAvatar
                  name={user?.name || "Rentora Owner"}
                  image={user?.image}
                  size={38}
                />

                <div className="min-w-0">
                  <p className="truncate text-[11.5px] font-semibold text-white">
                    {user?.name || "Rentora Owner"}
                  </p>

                  <p className="truncate text-[9.5px] text-white/40">
                    {user?.email || "No email available"}
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>

        {/* ========================================
            Form Actions
        ======================================== */}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-4">

          <button
            type="button"
            onClick={handleCancel}
            disabled={isSubmitting}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-white/10 px-5 text-[11.5px] font-semibold text-white/65 transition hover:border-white/25 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] px-5 text-[11.5px] font-semibold text-white shadow-lg shadow-purple-950/40 transition hover:from-[#8b5cf6] hover:to-[#7c3aed] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <PlusCircle className="size-4" />

            {isSubmitting ? "Publishing..." : "Add Equipment"}

            <ArrowRight className="size-3.5" />
          </button>

        </div>
      </form>
    </div>
  )
}
