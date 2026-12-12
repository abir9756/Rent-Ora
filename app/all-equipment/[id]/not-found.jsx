import Link from "next/link"
import { PackageSearch } from "lucide-react"

export default function EquipmentNotFound() {
  return (
    <div className="mx-auto flex min-h-[60svh] w-full max-w-[720px] flex-col items-center justify-center px-5 py-16 text-center">
      <span className="grid size-16 place-items-center rounded-full bg-[#7c3aed]/15 text-[#c084fc] ring-1 ring-[#8b5cf6]/25">
        <PackageSearch className="size-7" />
      </span>

      <h1 className="mt-5 text-[22px] font-bold text-white">
        Equipment not found
      </h1>
      <p className="mt-2 max-w-sm text-[12.5px] leading-6 text-white/45">
        This listing may have been removed or the link is incorrect. Browse the
        catalogue to find something similar.
      </p>

      <Link
        href="/all-equipment"
        className="mt-6 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-6 py-2.5 text-[12px] font-semibold text-white transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
      >
        Browse All Equipment
      </Link>
    </div>
  )
}
