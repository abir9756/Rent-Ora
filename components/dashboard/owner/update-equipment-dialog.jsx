"use client"

import { useState } from "react"
import { ChevronDown, Save } from "lucide-react"

import { cn } from "@/lib/utils"
import { toast } from "@/components/ui/toast"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { updateEquipment } from "@/lib/action/allEquipment"
import { EQUIPMENT_STATUS } from "@/lib/equipment-status"
import { useRouter } from "next/navigation"

const categories = [
  "Construction Equipment",
  "Photography Equipment",
  "Vehicles & Transportation",
  "Agriculture Equipment",
  "Electronics",
]

const conditions = ["Excellent", "Good", "Fair", "Needs Repair"]

const rentalTypes = ["Daily", "Weekly", "Monthly"]

const inputClass =
  "h-11 w-full rounded-lg border-white/10 bg-[#0d1029] px-3 text-[12px] text-white transition outline-none placeholder:text-white/25 focus-visible:border-purple-500/60 focus-visible:ring-2 focus-visible:ring-purple-500/15 md:text-[12px]"

const textareaClass =
  "min-h-[96px] w-full resize-none rounded-lg border-white/10 bg-[#0d1029] px-3 py-2.5 text-[12px] text-white transition outline-none placeholder:text-white/25 focus-visible:border-purple-500/60 focus-visible:ring-2 focus-visible:ring-purple-500/15 md:text-[12px]"

const selectClass =
  "h-11 w-full rounded-lg border-white/10 bg-[#0d1029] px-3 text-[12px] text-white transition outline-none focus-visible:border-purple-500/60 focus-visible:ring-2 focus-visible:ring-purple-500/15"

const emptyForm = {
  equipmentName: "",
  category: "",
  location: "",
  rentalPrice: "",
  rentalType: "Daily",
  availableQuantity: "",
  equipmentImage: "",
  description: "",
  rentalTerms: "",
  condition: "",
  brand: "",
  model: "",
}

function toFormValues(equipment) {
  return {
    equipmentName: equipment?.equipmentName ?? "",
    category: equipment?.category ?? "",
    location: equipment?.location ?? "",
    rentalPrice:
      equipment?.rentalPrice != null ? String(equipment.rentalPrice) : "",
    rentalType: equipment?.rentalType || emptyForm.rentalType,
    availableQuantity:
      equipment?.availableQuantity != null
        ? String(equipment.availableQuantity)
        : "",
    equipmentImage: equipment?.equipmentImage ?? "",
    description: equipment?.description ?? "",
    rentalTerms: equipment?.rentalTerms ?? "",
    condition: equipment?.condition ?? "",
    brand: equipment?.brand ?? "",
    model: equipment?.model ?? "",
  }
}

function withCurrentOption(options, value) {
  return value && !options.includes(value) ? [value, ...options] : options
}

function SelectField({ id, value, onChange, placeholder, options }) {
  return (
    <div className="relative">
      <select
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        className={cn(selectClass, "appearance-none pr-9")}
      >
        <option value="" disabled className="bg-[#12142e] text-white/50">
          {placeholder}
        </option>
        {withCurrentOption(options, value).map((option) => (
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

function Field({ htmlFor, label, required = false, className, children }) {
  return (
    <div className={className}>
      <Label
        htmlFor={htmlFor}
        className="mb-1.5 text-[10.5px] font-medium text-white/60"
      >
        {label}
        {required ? <span className="ml-0.5 text-rose-400">*</span> : null}
      </Label>
      {children}
    </div>
  )
}

export function UpdateEquipmentDialog({ open, onOpenChange, equipment }) {
  const [form, setForm] = useState(() => toFormValues(equipment))
  const router = useRouter()

  const update = (key) => (event) =>
    setForm((value) => ({ ...value, [key]: event.target.value }))

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      await updateEquipment(equipment._id, {
        ...form,
        status: equipment?.status || EQUIPMENT_STATUS.PENDING,
      })

      toast.add({
        title: "Updated successfully",
        description: `${form.equipmentName} has been updated.`,
      })

      router.refresh()
      router.push("/dashboard/owner/equipment")
    } catch (error) {
      toast.add({
        title: "Update failed",
        description:
          error instanceof Error
            ? error.message
            : "Something went wrong while updating the equipment.",
        type: "error",
      })
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] gap-0 overflow-y-auto border border-purple-500/25 bg-[#0b0925] p-0 text-white ring-0 sm:max-w-3xl">
        <form onSubmit={handleSubmit}>
          <DialogHeader className="border-b border-white/5 px-4 py-4 sm:px-5">
            <DialogTitle className="text-[16px] font-semibold text-white">
              Update Equipment
            </DialogTitle>
            <DialogDescription className="text-[11.5px] text-white/45">
              Edit the details of your listing, then save the changes.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-x-4 gap-y-3.5 px-4 py-4 sm:grid-cols-2 sm:px-5 lg:grid-cols-3">
            <Field
              htmlFor="update-equipmentName"
              label="Equipment Name"
              required
            >
              <Input
                id="update-equipmentName"
                name="equipmentName"
                type="text"
                value={form.equipmentName}
                onChange={update("equipmentName")}
                placeholder="Enter equipment name"
                className={inputClass}
              />
            </Field>

            <Field htmlFor="update-category" label="Category" required>
              <SelectField
                id="update-category"
                value={form.category}
                onChange={update("category")}
                placeholder="Select category"
                options={categories}
              />
            </Field>

            <Field label="Status">
              <div className="flex h-11 items-center rounded-lg border border-amber-400/25 bg-amber-400/5 px-3 text-[11px] font-medium text-amber-300">
                {equipment?.status || EQUIPMENT_STATUS.PENDING} — managed by
                admin
              </div>
            </Field>

            <Field htmlFor="update-location" label="Location" required>
              <Input
                id="update-location"
                name="location"
                type="text"
                value={form.location}
                onChange={update("location")}
                placeholder="Enter location"
                className={inputClass}
              />
            </Field>

            <Field htmlFor="update-rentalPrice" label="Rental Price" required>
              <Input
                id="update-rentalPrice"
                name="rentalPrice"
                type="number"
                min="1"
                value={form.rentalPrice}
                onChange={update("rentalPrice")}
                placeholder="Enter rental price (BDT)"
                className={inputClass}
              />
            </Field>

            <Field
              htmlFor="update-availableQuantity"
              label="Available Quantity"
              required
            >
              <Input
                id="update-availableQuantity"
                name="availableQuantity"
                type="number"
                min="1"
                value={form.availableQuantity}
                onChange={update("availableQuantity")}
                placeholder="Enter available quantity"
                className={inputClass}
              />
            </Field>

            <Field label="Rental Type" required>
              <div className="grid grid-cols-3 gap-2">
                {rentalTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() =>
                      setForm((value) => ({ ...value, rentalType: type }))
                    }
                    className={cn(
                      "flex h-11 items-center justify-center gap-1.5 rounded-lg border text-[10.5px] font-medium transition",
                      form.rentalType === type
                        ? "border-purple-500/60 bg-[#7c3aed]/20 text-white"
                        : "border-white/10 bg-[#0d1029] text-white/45 hover:text-white/80"
                    )}
                  >
                    <span
                      className={cn(
                        "size-2 rounded-full",
                        form.rentalType === type
                          ? "bg-[#c4b5fd]"
                          : "bg-white/20"
                      )}
                    />
                    {type}
                  </button>
                ))}
              </div>
            </Field>

            <Field
              htmlFor="update-condition"
              label="Equipment Condition"
              required
            >
              <SelectField
                id="update-condition"
                value={form.condition}
                onChange={update("condition")}
                placeholder="Select condition"
                options={conditions}
              />
            </Field>

            <Field htmlFor="update-brand" label="Brand" required>
              <Input
                id="update-brand"
                name="brand"
                type="text"
                value={form.brand}
                onChange={update("brand")}
                placeholder="Enter brand"
                className={inputClass}
              />
            </Field>

            <Field htmlFor="update-model" label="Model" required>
              <Input
                id="update-model"
                name="model"
                type="text"
                value={form.model}
                onChange={update("model")}
                placeholder="Enter model"
                className={inputClass}
              />
            </Field>

            <Field
              htmlFor="update-equipmentImage"
              label="Equipment Image"
              required
              className="lg:col-span-2"
            >
              <Input
                id="update-equipmentImage"
                name="equipmentImage"
                type="url"
                value={form.equipmentImage}
                onChange={update("equipmentImage")}
                placeholder="Enter image URL"
                className={inputClass}
              />
            </Field>

            <Field
              htmlFor="update-description"
              label="Description"
              required
              className="sm:col-span-2 lg:col-span-3"
            >
              <Textarea
                id="update-description"
                name="description"
                value={form.description}
                onChange={update("description")}
                placeholder="Describe your equipment..."
                className={textareaClass}
              />
            </Field>

            <Field
              htmlFor="update-rentalTerms"
              label="Rental Terms and Conditions"
              required
              className="sm:col-span-2 lg:col-span-3"
            >
              <Textarea
                id="update-rentalTerms"
                name="rentalTerms"
                value={form.rentalTerms}
                onChange={update("rentalTerms")}
                placeholder="Enter rental terms..."
                className={textareaClass}
              />
            </Field>
          </div>

          <DialogFooter className="mx-0 mb-0 rounded-b-xl border-white/5 bg-[#0d1029] px-4 py-4 sm:flex-row sm:justify-end sm:px-5">
            <DialogClose
              render={
                <Button
                  type="button"
                  variant="outline"
                  className="h-10 rounded-lg border-white/10 bg-transparent px-5 text-[11.5px] font-semibold text-white/65 hover:border-white/25 hover:bg-transparent hover:text-white"
                />
              }
            >
              Cancel
            </DialogClose>

            <Button
              type="submit"
              className="h-10 rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] px-5 text-[11.5px] font-semibold text-white shadow-lg shadow-purple-950/40 transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
            >
              <Save className="size-4" />
              Save Changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
