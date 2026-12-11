"use client"
import { useState } from "react"
import {
  UserRound,
  Users,
  ShieldCheck,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Check,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { redirect } from "next/navigation"
import { authClient } from "@/lib/auth-client"
import { toast } from "@/components/ui/toast"
import { FcGoogle } from "react-icons/fc"

const roles = [
  { id: "customer", label: "Customer", icon: UserRound },
  { id: "owner", label: "Owner", icon: Users },
  { id: "admin", label: "Admin", icon: ShieldCheck },
]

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
    <main className="min-h-screen bg-[#08051d] p-3 text-white md:p-4">
      <div className="relative mx-auto grid min-h-[calc(100vh-24px)] max-w-[1500px] overflow-hidden rounded-[26px] border border-violet-500/50 lg:grid-cols-2">
        {/* LEFT HERO SECTION */}
        <section
          className="relative flex min-h-[650px] flex-col justify-between bg-cover bg-no-repeat p-7 md:p-10"
          style={{
            backgroundImage: "url('/image/rentora-bg.png')",
            backgroundPosition: "right center",
            backgroundSize: "auto 100%",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#09051f]/65 via-[#10072c]/45 to-[#09051f]/60" />

          {/* LOGO */}
          <div className="relative z-10 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600">
              <div className="h-4 w-4 rotate-45 rounded-sm bg-[#12052c]" />
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight">RENTORA</h1>
          </div>

          {/* HERO CONTENT */}
          <div className="relative z-10 max-w-md">
            <h2 className="text-4xl leading-tight font-extrabold md:text-5xl">
              Welcome Back!
            </h2>

            <p className="mt-3 max-w-xs text-lg leading-relaxed text-violet-100">
              Sign in to access your account and manage your rentals.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Track your rentals",
                "Manage favorites",
                "Update your profile",
                "Explore more equipment",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-600">
                    <Check size={15} strokeWidth={3} />
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 text-xs text-violet-200/70">
            Your trusted equipment rental marketplace.
          </div>
        </section>

        {/* RIGHT LOGIN SECTION */}
        <section className="relative flex flex-col bg-[#0b0826]/95 p-5 md:p-8">
          <div className="flex justify-end text-sm text-gray-300">
            Don&apos;t have an account?
            <Link
              href={"/signUp"}
              className="ml-2 font-bold text-violet-400 hover:text-violet-300"
            >
              Register →
            </Link>
          </div>

          <div className="my-auto flex justify-center py-8">
            <Card className="w-full max-w-[430px] border border-violet-500/40 bg-[#151137]/90 p-6 text-white shadow-[0_0_35px_rgba(124,58,237,0.12)] md:p-7">
              {/* TITLE */}
              <div className="mb-8 flex items-center gap-4">
                <UserRound className="h-9 w-9 text-purple-400" />
                <div>
                  <h2 className="text-2xl font-bold">Sign In</h2>
                  <p className="text-xs text-violet-300">
                    Enter your credentials to continue
                  </p>
                </div>
              </div>

              {/* ROLE SELECTOR */}
              <div className="mb-8 grid grid-cols-3 gap-2">
                {roles.map((item) => {
                  const Icon = item.icon
                  const active = role === item.id

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setRole(item.id)}
                      className={`flex h-11 items-center justify-center gap-1.5 rounded-xl text-xs font-semibold transition-all ${
                        active
                          ? "bg-gradient-to-r from-violet-600 to-purple-700 text-white shadow-lg shadow-violet-900/40"
                          : "bg-[#211b49] text-violet-200 hover:bg-[#30245e]"
                      }`}
                    >
                      <Icon size={17} />
                      <span>{item.label}</span>
                    </button>
                  )
                })}
              </div>

              {/* LOGIN FORM */}
              <form onSubmit={handleSignIn} className="space-y-5">
                {/* EMAIL */}
                <div className="space-y-2">
                  <Label>
                    Email Address <span className="text-red-400">*</span>
                  </Label>

                  <div className="relative">
                    <Mail className="absolute top-3 left-3 h-5 w-5 text-purple-300" />
                    <Input
                      type="email"
                      name="email"
                      required
                      placeholder="Enter your email"
                      className="h-11 border-violet-500/15 bg-[#211b49] pl-11 text-white placeholder:text-violet-300/70"
                    />
                  </div>
                </div>

                {/* PASSWORD */}
                <div className="space-y-2">
                  <Label>
                    Password <span className="text-red-400">*</span>
                  </Label>

                  <div className="relative">
                    <LockKeyhole className="absolute top-3 left-3 h-5 w-5 text-purple-300" />

                    <Input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      required
                      placeholder="Enter your password"
                      className="h-11 border-violet-500/15 bg-[#211b49] pr-11 pl-11 text-white placeholder:text-violet-300/70"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute top-3 right-3 text-violet-300 hover:text-white"
                    >
                      {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                </div>

                {/* REMEMBER ME + FORGOT PASSWORD */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="remember"
                      checked={rememberMe}
                      onCheckedChange={(value) => setRememberMe(value === true)}
                      className="border-violet-500 data-[state=checked]:bg-violet-600"
                    />
                    <Label
                      htmlFor="remember"
                      className="cursor-pointer text-xs"
                    >
                      Remember me
                    </Label>
                  </div>

                  <Link
                    href={"/forgot-password"}
                    className="text-xs font-semibold text-violet-400 hover:text-violet-300"
                  >
                    Forgot password?
                  </Link>
                </div>

                {/* SIGN IN */}
                <Button
                  type="submit"
                  className="h-12 w-full bg-gradient-to-r from-violet-600 to-purple-700 font-bold shadow-lg shadow-violet-900/30 hover:from-violet-500 hover:to-purple-600"
                >
                  Sign In <ArrowRight className="ml-2 h-4 w-4" />
                </Button>

                {/* DIVIDER */}
                <div className="flex items-center gap-3 text-xs text-violet-200">
                  <div className="h-px flex-1 bg-violet-500/20" />
                  or continue with
                  <div className="h-px flex-1 bg-violet-500/20" />
                </div>

                {/* GOOGLE BUTTON */}
                <Button
                  type="button"
                  onClick={handleGoogleSignUp}
                  className="text-brand-ink hover:bg-brand-soft/60 w-full rounded-full border border-border bg-background font-semibold"
                  variant="tertiary"
                >
                  <FcGoogle />
                  Sign up with Google
                </Button>

                {/* REGISTER LINK */}
                <p className="pt-2 text-center text-xs text-violet-200">
                  Don&apos;t have an account?
                  <Link
                    href={"/signUp"}
                    className="ml-2 font-bold text-violet-400 hover:text-violet-300"
                  >
                    Register
                  </Link>
                </p>
              </form>
            </Card>
          </div>
        </section>
      </div>
    </main>
  )
}
