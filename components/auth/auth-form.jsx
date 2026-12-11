import { ArrowRight, Check, ImageUp } from "lucide-react"

import { cn } from "@/lib/utils"

export function AuthHeader({ icon: Icon, title, subtitle }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#1a1133] text-[#c084fc] ring-1 ring-[#8b5cf6]/25">
        <Icon className="size-5" />
      </span>
      <div>
        <h1 className="text-[21px] font-semibold tracking-tight text-white">
          {title}
        </h1>
        <p className="mt-0.5 text-[11.5px] text-white/45">{subtitle}</p>
      </div>
    </div>
  )
}

export function AuthField({
  id,
  label,
  icon: Icon,
  required,
  type = "text",
  placeholder,
  trailing,
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="flex items-center gap-1 text-[11.5px] font-medium text-white/85"
      >
        {label}
        {required ? <span className="text-[#f87171]">*</span> : null}
      </label>

      <div className="relative mt-1.5">
        <Icon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-white/35" />
        <input
          id={id}
          name={id}
          type={type}
          placeholder={placeholder}
          className="h-11 w-full rounded-lg border border-white/5 bg-[#171128] pr-10 pl-10 text-[12.5px] text-white transition outline-none placeholder:text-white/30 focus:border-[#8b5cf6]/70 focus:ring-2 focus:ring-[#8b5cf6]/20"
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

export function UploadBox() {
  return (
    <div>
      <button
        type="button"
        className="flex h-[66px] w-full flex-col items-center justify-center gap-0.5 rounded-lg border border-white/5 bg-[#171128] text-white/65 transition hover:border-[#8b5cf6]/45 hover:bg-[#1a1330]"
      >
        <ImageUp className="size-4 text-white/50" />
        <span className="text-[11px] font-medium text-white/75">
          Upload image
        </span>
        <span className="text-[9.5px] text-white/35">JPG, PNG up to 5MB</span>
      </button>
    </div>
  )
}

export function PasswordHint({ rules }) {
  return (
    <div className="rounded-lg border border-white/5 bg-[#120c26] px-3 py-2.5">
      <p className="text-[10.5px] font-medium text-white/60">Password Hint</p>
      <ul className="mt-1.5 space-y-1">
        {rules.map((rule) => (
          <li
            key={rule}
            className="flex items-start gap-1.5 text-[10px] text-white/55"
          >
            <Check className="mt-0.5 size-3 shrink-0 text-[#a78bfa]" />
            {rule}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function AuthDivider() {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px flex-1 bg-white/8" />
      <span className="text-[10.5px] text-white/40">or continue with</span>
      <span className="h-px flex-1 bg-white/8" />
    </div>
  )
}

export function AuthButton({ children, className }) {
  return (
    <button
      type="button"
      className={cn(
        "group flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] text-[12.5px] font-semibold text-white shadow-lg shadow-purple-950/40 transition hover:from-[#8b5cf6] hover:to-[#7c3aed]",
        className
      )}
    >
      {children}
      <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
    </button>
  )
}

export function GoogleButton() {
  return (
    <button
      type="button"
      className="flex h-11 w-full items-center justify-center gap-2.5 rounded-lg bg-[#fafaff] text-[12.5px] font-semibold text-[#1f2937] transition hover:bg-white"
    >
      <GoogleIcon />
      Continue with Google
    </button>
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

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
      <path
        fill="#4285F4"
        d="M23.5 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.55-5.17 3.55-8.87Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.94-2.91l-3.88-3c-1.08.72-2.45 1.16-4.06 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29A7.22 7.22 0 0 1 4.9 12c0-.8.14-1.57.37-2.29V6.62H1.29a12 12 0 0 0 0 10.76l3.98-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75Z"
      />
    </svg>
  )
}
