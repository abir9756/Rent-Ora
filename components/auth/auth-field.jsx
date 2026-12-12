import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export function AuthField({
  id,
  label,
  icon: Icon,
  required,
  trailing,
  className,
  ...props
}) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="flex items-center gap-1 text-[11.5px] font-medium text-white/85"
      >
        {label}
        {required ? <span className="text-[#f87171]">*</span> : null}
      </label>

      <div className="relative">
        <Icon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-white/35" />
        <Input
          id={id}
          required={required}
          className={cn(
            "h-11 w-full rounded-lg border border-white/5 bg-[#171128] pl-10 text-[12.5px] text-white transition placeholder:text-white/30 focus-visible:border-[#8b5cf6]/70 focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/20",
            trailing ? "pr-11" : "pr-3",
            className
          )}
          {...props}
        />
        {trailing ? (
          <span className="absolute top-1/2 right-3 -translate-y-1/2">
            {trailing}
          </span>
        ) : null}
      </div>
    </div>
  )
}

export function AuthCardHeader({ icon: Icon, title, subtitle }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#1a1133] text-[#c084fc] ring-1 ring-[#8b5cf6]/25">
        <Icon className="size-5" />
      </span>
      <div>
        <h1 className="text-[22px] font-semibold tracking-tight text-white">
          {title}
        </h1>
        <p className="mt-0.5 text-[11.5px] text-white/45">{subtitle}</p>
      </div>
    </div>
  )
}

export function AuthDivider() {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px flex-1 bg-white/10" />
      <span className="text-[10.5px] text-white/40">or continue with</span>
      <span className="h-px flex-1 bg-white/10" />
    </div>
  )
}

export function AuthFooter({ prompt, href, label }) {
  return (
    <p className="text-center text-[11.5px] text-white/45">
      {prompt}{" "}
      <a
        href={href}
        className="font-medium text-[#a855f7] transition hover:text-white"
      >
        {label}
      </a>
    </p>
  )
}
