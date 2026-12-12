"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  CloudUpload,
  PlusCircle,
  X,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { toast } from "@/components/ui/toast"
import { roleLabels } from "@/lib/dashboard-routes"
import { UserAvatar } from "@/components/dashboard/shared/user-avatar"

const inputClass =
  "h-11 w-full rounded-lg border border-white/10 bg-[#0d1029] px-3 text-[12px] text-white outline-none transition placeholder:text-white/25 focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/15"

const selectClass = `${inputClass} appearance-none pr-9`

const textareaClass =
  "min-h-[104px] w-full resize-none rounded-lg border border-white/10 bg-[#0d1029] px-3 py-2.5 text-[12px] text-white outline-none transition placeholder:text-white/25 focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/15"

const categories = [
  "Construction Equipment",
  "Photography Equipment",
  "Vehicles & Transportation",
  "Agriculture Equipment",
  "Electronics",
]

const conditions = ["Excellent", "Good", "Fair", "Needs Repair"]

const statuses = ["Pending", "Approved", "Rejected"]

const initialForm = {
  equipmentName: "",
  category: "",
  location: "",
  rentalPrice: "",
  rentalType: "Daily",
  availableQuantity: "",
  condition: "",
  brand: "",
  model: "",
  status: "Pending",
  description: "",
  rentalTerms: "",
}

function FieldLabel({ htmlFor, children, required = false }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 block text-[10.5px] font-medium text-white/60"
    >
      {children}
      {required ? <span className="ml-0.5 text-rose-400">*</span> : null}
    </label>
  )
}

function SelectField({ id, value, onChange, placeholder, options }) {
  return (
    <div className="relative">
      <select
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        className={selectClass}
      >
        <option value="" disabled className="bg-[#12142e] text-white/50">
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

export function AddEquipmentView({ user }) {
  const router = useRouter()
  const fileRef = useRef(null)
  const [form, setForm] = useState(initialForm)
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState("")
  const [dragging, setDragging] = useState(false)

  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview)
      }
    }
  }, [imagePreview])

  const update = (key) => (event) =>
    setForm((value) => ({ ...value, [key]: event.target.value }))

  const handleImage = (file) => {
    if (!file) {
      return
    }

    if (!file.type.startsWith("image/")) {
      toast.add({
        title: "Unsupported file",
        description: "Choose a JPG, PNG, WEBP or GIF image.",
      })
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.add({
        title: "Image is too large",
        description: "The maximum upload size is 5MB.",
      })
      return
    }

    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  const handleDrop = (event) => {
    event.preventDefault()
    setDragging(false)
    handleImage(event.dataTransfer.files?.[0])
  }

  const handleRemoveImage = (event) => {
    event.stopPropagation()
    setImageFile(null)
    setImagePreview("")
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const missing = [
      ["Equipment name", form.equipmentName],
      ["Category", form.category],
      ["Location", form.location],
      ["Rental price", form.rentalPrice],
      ["Available quantity", form.availableQuantity],
      ["Condition", form.condition],
      ["Brand", form.brand],
      ["Model", form.model],
      ["Description", form.description],
      ["Rental terms", form.rentalTerms],
    ]
      .filter(([, value]) => !String(value).trim())
      .map(([label]) => label)

    if (!imageFile) {
      missing.push("Equipment image")
    }

    if (missing.length > 0) {
      toast.add({
        title: "Missing required fields",
        description: `Please complete: ${missing.join(", ")}.`,
      })
      return
    }

    if (Number(form.rentalPrice) <= 0) {
      toast.add({
        title: "Invalid rental price",
        description: "The daily rental price must be greater than zero.",
      })
      return
    }

    if (Number(form.availableQuantity) < 1) {
      toast.add({
        title: "Invalid quantity",
        description: "Available quantity must be at least 1.",
      })
      return
    }

    toast.add({
      title: "Add Equipment is not connected yet",
      description:
        "The form is ready, but the equipment API is read-only — nothing was saved.",
    })
  }

  const handleCancel = () => {
    setForm(initialForm)
    setImageFile(null)
    setImagePreview("")
    router.push("/dashboard/owner")
  }

  return (
    <div className="flex flex-col gap-4 pb-6">
      <nav className="flex items-center gap-1.5 text-[10.5px] text-white/35">
        <Link
          href="/dashboard/owner"
          className="transition hover:text-white/70"
        >
          Dashboard
        </Link>
        <ChevronRight className="size-3" />
        <span className="text-[#c4b5fd]">Add Equipment</span>
      </nav>

      <div>
        <h1 className="text-[24px] leading-tight font-bold text-white sm:text-[26px]">
          Add New Equipment
        </h1>
        <p className="mt-1 text-[11.5px] text-white/45">
          Fill in the details to add your equipment for rent.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-purple-500/20 bg-[#0b0925] p-4 sm:p-5"
      >
        <div className="grid gap-x-5 gap-y-4 xl:grid-cols-[1fr_1.08fr_1fr]">
          {/* Basic details */}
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
                value={form.rentalPrice}
                onChange={update("rentalPrice")}
                placeholder="Enter rental price (BDT)"
                className={inputClass}
              />
            </div>

            <div>
              <FieldLabel required>Rental Type</FieldLabel>
              <div className="grid grid-cols-3 gap-2">
                {["Daily", "Weekly", "Monthly"].map((type) => (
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
                value={form.availableQuantity}
                onChange={update("availableQuantity")}
                placeholder="Enter available quantity"
                className={inputClass}
              />
            </div>
          </div>

          {/* Media and description */}
          <div className="flex flex-col gap-3.5">
            <div>
              <FieldLabel htmlFor="equipmentImage" required>
                Equipment Image
              </FieldLabel>

              <div
                role="button"
                tabIndex={0}
                onClick={() => fileRef.current?.click()}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault()
                    fileRef.current?.click()
                  }
                }}
                onDragOver={(event) => {
                  event.preventDefault()
                  setDragging(true)
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                className={cn(
                  "relative flex min-h-[146px] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-4 py-5 text-center transition",
                  dragging
                    ? "border-purple-500 bg-purple-500/10"
                    : "border-white/15 bg-[#0d1029] hover:border-purple-500/50"
                )}
              >
                {imagePreview ? (
                  <>
                    <div className="relative h-[84px] w-full max-w-[190px] overflow-hidden rounded-lg">
                      <Image
                        src={imagePreview}
                        alt="Equipment preview"
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    </div>

                    <p className="mt-2 max-w-[190px] truncate text-[10px] text-white/50">
                      {imageFile?.name}
                    </p>

                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      aria-label="Remove image"
                      className="absolute top-2 right-2 grid size-6 place-items-center rounded-full bg-black/50 text-white/70 transition hover:bg-rose-500 hover:text-white"
                    >
                      <X className="size-3.5" />
                    </button>
                  </>
                ) : (
                  <>
                    <span className="grid size-9 place-items-center rounded-full bg-[#7c3aed]/20 text-[#c4b5fd]">
                      <CloudUpload className="size-5" />
                    </span>
                    <p className="mt-2 text-[11px] font-medium text-white/70">
                      Drag &amp; drop an image here
                    </p>
                    <p className="mt-0.5 text-[10px] text-white/40">
                      or click to upload
                    </p>
                    <p className="mt-1 text-[9px] text-white/25">
                      max size: 5MB
                    </p>
                  </>
                )}
              </div>

              <input
                ref={fileRef}
                id="equipmentImage"
                name="equipmentImage"
                type="file"
                accept="image/*"
                onChange={(event) => handleImage(event.target.files?.[0])}
                className="sr-only"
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

          {/* Condition, brand and owner */}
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

            <div className="rounded-xl border border-white/10 bg-[#0d1029] p-3.5">
              <p className="text-[10.5px] font-medium text-white/55">
                Owner Information
              </p>

              <div className="mt-2.5 flex items-center gap-2.5">
                <UserAvatar name={user.name} image={user.image} size={38} />
                <div className="min-w-0">
                  <p className="truncate text-[11.5px] font-semibold text-white">
                    {user.name || "Rentora Owner"}
                  </p>
                  <p className="text-[9.5px] text-white/40">
                    {roleLabels[user.role]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-4">
          <button
            type="button"
            onClick={handleCancel}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-white/10 px-5 text-[11.5px] font-semibold text-white/65 transition hover:border-white/25 hover:text-white"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] px-5 text-[11.5px] font-semibold text-white shadow-lg shadow-purple-950/40 transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
          >
            <PlusCircle className="size-4" />
            Add Equipment
            <ArrowRight className="size-3.5" />
          </button>
        </div>
      </form>
    </div>
  )
}
