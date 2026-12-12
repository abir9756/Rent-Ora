"use client"
import { useState } from "react"
import {
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import Link from "next/link"
import { redirect } from "next/navigation"
import { authClient } from "@/lib/auth-client"
import { toast } from "@/components/ui/toast"
import { FcGoogle } from "react-icons/fc"
import { AuthShell } from "@/components/auth/auth-shell"
import {
  AuthCardHeader,
  AuthDivider,
  AuthField,
} from "@/components/auth/auth-field"
import { RoleTabs } from "@/components/auth/role-tabs"

export default function Login() {
  const [role, setRole] = useState("customer")
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)

  const handleSignIn = async (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const user = Object.fromEntries(formData.entries())

    const { data, error } = await authClient.signIn.email({
      email: user.email,
      password: user.password,
    })
    console.log(data)
    console.log(user)
    if (data) {
      toast.add({
        title: " Login Successfully ",
        description: new Date().toLocaleDateString("en-CA", {
          timeZone: "Asia/Dhaka",
        }),
      })
      redirect("/")
    }
    if (error) {
      console.log(error)
    }
  }

  const handleGoogleSignUp = async () => {
    const socialGoogleData = await authClient.signIn.social({
      provider: "google",
    })
    console.log(socialGoogleData)
  }

  return (
    <AuthShell variant="signin">
      <AuthCardHeader
        icon={UserRound}
        title="Sign In"
        subtitle="Enter your credentials to continue"
      />

      <RoleTabs role={role} setRole={setRole} />

      <form onSubmit={handleSignIn} className="mt-5 space-y-3.5">
        <AuthField
          id="email"
          label="Email Address"
          icon={Mail}
          required
          type="email"
          name="email"
          placeholder="Enter your email"
        />

        <AuthField
          id="password"
          label="Password"
          icon={LockKeyhole}
          required
          type={showPassword ? "text" : "password"}
          name="password"
          placeholder="Enter your password"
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

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Checkbox
              id="remember"
              checked={rememberMe}
              onCheckedChange={(value) => setRememberMe(value === true)}
              className="border-violet-500/40 bg-[#171128] data-checked:border-[#7c3aed] data-checked:bg-[#7c3aed]"
            />
            <Label htmlFor="remember" className="cursor-pointer text-[11px]">
              Remember me
            </Label>
          </div>

          <Link
            href={"/forgot-password"}
            className="text-[11px] font-semibold text-[#a855f7] transition hover:text-white"
          >
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          className="h-11 w-full rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] text-[12.5px] font-semibold text-white shadow-lg shadow-purple-950/40 transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
        >
          Sign In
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
          Don&apos;t have an account?{" "}
          <Link
            href={"/signUp"}
            className="inline-flex items-center gap-1 font-medium text-[#a855f7] transition hover:text-white"
          >
            Sign Up
            <ArrowRight className="size-3.5" />
          </Link>
        </p>
      </form>
    </AuthShell>
  )
}
