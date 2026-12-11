import {
  CalendarDays,
  Check,
  EyeOff,
  Lock,
  Mail,
  Shield,
  UserRound,
} from "lucide-react"

import {
  AuthButton,
  AuthDivider,
  AuthField,
  AuthFooter,
  AuthHeader,
  GoogleButton,
} from "@/components/auth/auth-form"
import { AuthShell } from "@/components/auth/auth-shell"

const roles = [
  { label: "Owner", icon: UserRound, active: true },
  { label: "Renter", icon: CalendarDays },
  { label: "Admin", icon: Shield },
]

const SignInPage = () => {
  return (
    <AuthShell variant="signin">
      <AuthHeader
        icon={UserRound}
        title="Sign In"
        subtitle="Sign in and continue to RENTORA"
      />

      <div className="mt-4 grid grid-cols-3 gap-1 rounded-lg border border-white/5 bg-[#0f0a24] p-1">
        {roles.map((role) => {
          const Icon = role.icon

          return (
            <button
              key={role.label}
              type="button"
              className={
                role.active
                  ? "flex items-center justify-center gap-1.5 rounded-md bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] py-2 text-[11px] font-semibold text-white shadow-md shadow-purple-950/40"
                  : "flex items-center justify-center gap-1.5 rounded-md py-2 text-[11px] font-medium text-white/55 transition hover:bg-white/5 hover:text-white"
              }
            >
              <Icon className="size-3.5" />
              {role.label}
            </button>
          )
        })}
      </div>

      <form className="mt-4 space-y-3.5">
        <AuthField
          id="email"
          label="Email Address"
          icon={Mail}
          required
          type="email"
          placeholder="Enter your email"
        />
        <AuthField
          id="password"
          label="Password"
          icon={Lock}
          required
          type="password"
          placeholder="Enter your password"
          trailing={<EyeOff className="size-4 text-white/40" />}
        />

        <div className="flex items-center justify-between gap-3">
          <label className="flex items-center gap-2 text-[11px] text-white/60">
            <span className="grid size-4 place-items-center rounded-[4px] bg-gradient-to-br from-[#8b5cf6] to-[#6d28d9] text-white">
              <Check className="size-3" />
            </span>
            Remember me
          </label>

          <a
            href="#"
            className="text-[11px] text-[#a855f7] transition hover:text-white"
          >
            Forgot password?
          </a>
        </div>

        <AuthButton className="mt-1">Sign In</AuthButton>
      </form>

      <div className="mt-4 space-y-4">
        <AuthDivider />
        <GoogleButton />
        <AuthFooter
          prompt="Don't have an account?"
          href="/signUp"
          label="Sign Up"
        />
      </div>
    </AuthShell>
  )
}

export default SignInPage
