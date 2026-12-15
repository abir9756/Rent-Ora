import Link from "next/link"
import { ArrowLeft, PackageSearch, Plus } from "lucide-react"

// Rendered inside the dashboard shell when an owner opens an equipment id that
// no longer exists.
export default function OwnerEquipmentNotFound() {
  return (
    <div className="rounded-2xl border border-purple-500/20 bg-[#0b0925] px-6 py-14 text-center shadow-[0_20px_60px_-45px_rgba(124,58,237,0.45)]">
      <div className="flex flex-col items-center">
        <span className="grid size-16 place-items-center rounded-2xl bg-[#7c3aed]/15 text-[#c084fc] ring-1 ring-[#8b5cf6]/25">
          <PackageSearch className="size-7" />
        </span>

        <h1 className="mt-5 text-[22px] font-bold text-white">
          Equipment not found
        </h1>
        <p className="mt-2 max-w-sm text-[12.5px] leading-6 text-white/45">
          This listing may have been deleted or the link is incorrect. Head back
          to your inventory to manage the rest of your equipment.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <Link
            href="/dashboard/owner/equipment"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-6 py-2.5 text-[12px] font-semibold text-white transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
          >
            <ArrowLeft className="size-3.5" />
            Back to My Equipment
          </Link>

          <Link
            href="/dashboard/owner/new"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-6 py-2.5 text-[12px] font-semibold text-white/70 transition hover:border-purple-400/50 hover:text-white"
          >
            <Plus className="size-3.5" />
            Add Equipment
          </Link>
        </div>
      </div>
    </div>
  )
}
