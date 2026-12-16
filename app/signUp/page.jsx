"use client"
import { useState } from "react"
import { FcGoogle } from "react-icons/fc"
import {
  UserRound,
  UserRoundPlus,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Check,
  Image as ImageIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import { authClient } from "@/lib/auth-client"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { AuthShell } from "@/components/auth/auth-shell"
import {
  AuthCardHeader,
  AuthDivider,
  AuthField,
} from "@/components/auth/auth-field"
import { RoleTabs } from "@/components/auth/role-tabs"

export default function Register() {
  const router = useRouter()
  const [role, setRole] = useState("customer")
  const [showPassword, setShowPassword] = useState(false)
  const [password, setPassword] = useState("")

  const passwordRules = [
    {
      label: "Contain at least one uppercase letter",
      valid: /[A-Z]/.test(password),
    },
    {
      label: "Contain at least one lowercase letter",
      valid: /[a-z]/.test(password),
    },
    {
      label: "Be at least 8 characters long",
      valid: password.length >= 8,
    },
  ]

  //   functionality

  const handleSignUp = async (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const user = Object.fromEntries(formData.entries())
    const allowedRoles = ["customer", "owner"]
    const selectedRole = allowedRoles.includes(user.role)
      ? user.role
      : "customer"

    const { error } = await authClient.signUp.email({
      name: user.name,
      email: user.email,
      password: user.password,
      image: user.image,
      requestedRole: selectedRole,
      callbackURL: "/",
    })
    if (!error) {
      toast.add({
        title: " Sign Up Successfully ",
        description: new Date().toLocaleDateString("en-CA", {
          timeZone: "Asia/Dhaka",
        }),
      })
      router.refresh()
      router.push("/")
    }

    if (error) {
      toast.add({
        title: "Sign up failed",
        description: error.message || "Could not create your account.",
        type: "error",
      })
    }
  }

  const handleGoogleSignUp = async () => {
    await authClient.signIn.social({
      provider: "google",
    })
  }

  return (
    <AuthShell variant="signup">
      <AuthCardHeader
        icon={UserRoundPlus}
        title="Create Account"
        subtitle="Join RENTORA today"
      />

      <RoleTabs role={role} setRole={setRole} />

      <form onSubmit={handleSignUp} className="mt-5 space-y-3.5">
        <input type="hidden" name="role" value={role} />

        <AuthField
          id="name"
          label="Full Name"
          icon={UserRound}
          required
          type="text"
          name="name"
          placeholder="Enter your full name"
        />

        <AuthField
          id="email"
          label="Email Address"
          icon={Mail}
          required
          type="email"
          name="email"
          placeholder="Enter your email address"
        />

        <AuthField
          id="image"
          label="Image URL"
          icon={ImageIcon}
          required
          type="url"
          name="image"
          placeholder="https://example.com/your-profile-image.jpg"
        />

        <AuthField
          id="password"
          label="Password"
          icon={LockKeyhole}
          required
          type={showPassword ? "text" : "password"}
          name="password"
          placeholder="Create a strong password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          trailing={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-white/40 transition hover:text-white"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          }
        />

        <div className="rounded-lg border border-white/5 bg-[#120c26] px-3 py-2.5">
          <p className="text-[10.5px] font-medium text-white/60">
            Password must:
          </p>
          <ul className="mt-1.5 space-y-1">
            {passwordRules.map((rule) => (
              <li
                key={rule.label}
                className={`flex items-start gap-1.5 text-[10px] ${
                  rule.valid ? "text-emerald-400" : "text-white/55"
                }`}
              >
                <Check
                  className={`mt-0.5 size-3 shrink-0 ${
                    rule.valid ? "text-emerald-400" : "text-[#a78bfa]"
                  }`}
                />
                {rule.label}
              </li>
            ))}
          </ul>
        </div>

        <Button
          type="submit"
          className="h-11 w-full rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] text-[12.5px] font-semibold text-white shadow-lg shadow-purple-950/40 transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
        >
          Register Account
          <ArrowRight className="ml-1 h-4 w-4" />
        </Button>

        <AuthDivider />

        <Button
          type="button"
          onClick={handleGoogleSignUp}
          className="h-11 w-full rounded-lg border border-transparent bg-[#fafaff] text-[12.5px] font-semibold text-[#1f2937] transition hover:bg-white"
        >
          <FcGoogle className="size-4" />
          Continue with Google
        </Button>

        <p className="pt-1 text-center text-[11.5px] text-white/45">
          Already have an account?{" "}
          <Link
            href={"/signIn"}
            className="inline-flex items-center gap-1 font-medium text-[#a855f7] transition hover:text-white"
          >
            Sign In
            <ArrowRight className="size-3.5" />
          </Link>
        </p>
      </form>
    </AuthShell>
  )
}
