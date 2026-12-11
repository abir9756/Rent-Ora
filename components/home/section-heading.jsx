import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function SectionHeading({ title, description, action, actionVariant }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 className="text-[24px] font-semibold tracking-tight text-white sm:text-[26px]">
          {title}
        </h2>
        {description ? (
          <p className="mt-1 text-[14px] text-white/50">{description}</p>
        ) : null}
      </div>

      {action ? (
        <Link
          href={action.href}
          className={
            actionVariant === "button"
              ? "group flex items-center gap-1.5 rounded-full border border-[#8b5cf6]/70 px-4 py-1.5 text-[13px] font-medium text-[#c4b5fd] transition hover:border-[#a855f7] hover:bg-[#7c3aed]/15 hover:text-white"
              : "group flex items-center gap-1.5 text-[13px] font-medium text-[#a78bfa] transition hover:text-white"
          }
        >
          {action.label}
          <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
        </Link>
      ) : null}
    </div>
  )
}
