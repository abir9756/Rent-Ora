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
  Zap,
  ShieldCheck,
  Headset,
  ArrowRight,
  Check,
  Users,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { toast } from "@/components/ui/toast"
import { authClient } from "@/lib/auth-client"
import { useRouter } from "next/navigation"

const roles = [
  { id: "customer", label: "Customer", icon: UserRound },
  { id: "owner", label: "Owner", icon: Users },
  { id: "admin", label: "Admin", icon: ShieldCheck },
]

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
 
   const handleSignUp = async(e) =>{
    e.preventDefault();
    const formData = new FormData(e.target);
    const user = Object.fromEntries(formData.entries());
   
    const { data, error } = await authClient.signUp.email({
      name: user.name,
      email: user.email,
      password: user.password,
      role: user.role,
      callbackURL: "/",
    });
    if(!error){
       toast.add({
        title: " Sign Up Successfully ",
        description: new Date().toLocaleDateString("en-CA", {
          timeZone: "Asia/Dhaka",
        }),
      })
      router.refresh()
      router.push('/')
    }

    console.log(data)
    console.log(user)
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
        {/* LEFT SIDE */}
        <section
          className="relative flex min-h-[650px] flex-col justify-between bg-cover bg-no-repeat p-7 md:p-10"
          style={{
            backgroundImage: "url('/image/rentora-bg.png')",
            backgroundPosition: "right center",
            backgroundSize: "auto 100%",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#09051f]/70 via-[#10072c]/40 to-[#09051f]/65" />

          <div className="relative z-10 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600">
              <div className="h-4 w-4 rotate-45 rounded-sm bg-[#12052c]" />
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight">RENTORA</h1>
          </div>

          <div className="relative z-10 max-w-md">
            <p className="mb-2 text-xl font-bold text-violet-400">
              Join RENTORA
            </p>

            <h2 className="text-4xl leading-[1.05] font-extrabold md:text-5xl">
              Build Your
              <br />
              Equipment
              <br />
              Rental Journey
            </h2>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-violet-100/90">
              Create your account and access the best equipment rental
              marketplace.
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-3 gap-2">
            {[
              {
                icon: Zap,
                title: "Best Deals",
                subtitle: "Quality equipment",
              },
              {
                icon: ShieldCheck,
                title: "Secure & Reliable",
                subtitle: "Trusted platform",
              },
              {
                icon: Headset,
                title: "24/7 Support",
                subtitle: "Always here",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-violet-400/20 bg-[#160d3d]/75 p-3 text-center backdrop-blur-md"
              >
                <item.icon className="mx-auto mb-2 h-7 w-7 text-violet-500" />
                <p className="text-xs font-bold">{item.title}</p>
                <p className="mt-1 text-[10px] text-violet-200">
                  {item.subtitle}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* RIGHT SIDE */}
        <section className="relative flex flex-col bg-[#0b0826]/95 p-5 md:p-8">
          <div className="flex justify-end text-sm text-gray-300">
            Already have an account?
            <Link
              href={"/signIn"}
              className="ml-2 font-bold text-violet-400 hover:text-violet-300"
            >
              Sign in →
            </Link>
          </div>

          <div className="my-auto flex justify-center py-8">
            <Card className="w-full max-w-[430px] border border-violet-500/40 bg-[#151137]/90 p-6 text-white shadow-[0_0_35px_rgba(124,58,237,0.12)] md:p-7">
              <div className="mb-7 flex items-center gap-4">
                <UserRoundPlus className="h-9 w-9 text-purple-400" />
                <div>
                  <h2 className="text-2xl font-bold">Create Account</h2>
                  <p className="text-xs text-violet-300">Join RENTORA today</p>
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

              <form onSubmit={handleSignUp} className="space-y-4">
                {/* FULL NAME */}
                <div className="space-y-2">
                  <Label>
                    Full Name <span className="text-red-400">*</span>
                  </Label>
                  <div className="relative">
                    <UserRound className="absolute top-3 left-3 h-5 w-5 text-purple-300" />
                    <Input
                      required
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      className="border-violet-500/15 bg-[#211b49] pl-11 text-white placeholder:text-violet-300/70"
                    />
                  </div>
                </div>

                {/* EMAIL */}
                <div className="space-y-2">
                  <Label>
                    Email Address <span className="text-red-400">*</span>
                  </Label>
                  <div className="relative">
                    <Mail className="absolute top-3 left-3 h-5 w-5 text-purple-300" />
                    <Input
                      required
                      type="email"
                      name="email"
                      placeholder="Enter your email address"
                      className="border-violet-500/15 bg-[#211b49] pl-11 text-white placeholder:text-violet-300/70"
                    />
                  </div>
                </div>

                {/* PROFILE IMAGE */}
                <div className="space-y-2">
                  <Label>
                    Image url <span className="text-red-400">*</span>
                  </Label>
                  <div className="relative">
                    <Mail className="absolute top-3 left-3 h-5 w-5 text-purple-300" />
                    <Input
                      required
                      type="url"
                      name="image"
                     placeholder="https://example.com/your-profile-image.jpg"
                      className="border-violet-500/15 bg-[#211b49] pl-11 text-white placeholder:text-violet-300/70"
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
                      required
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="Create a strong password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="border-violet-500/15 bg-[#211b49] pr-11 pl-11 text-white placeholder:text-violet-300/70"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute top-3 right-3 text-violet-300"
                    >
                      {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                </div>

                {/* PASSWORD REQUIREMENTS */}
                <div className="rounded-xl bg-[#27204f] p-3">
                  <p className="mb-2 text-xs font-semibold">Password must:</p>

                  {passwordRules.map((rule) => (
                    <div
                      key={rule.label}
                      className={`flex items-center gap-2 text-xs ${
                        rule.valid ? "text-green-400" : "text-violet-200"
                      }`}
                    >
                      <Check size={14} />
                      {rule.label}
                    </div>
                  ))}
                </div>

                {/* REGISTER BUTTON */}
                <Button
                  type="submit"
                  className="h-11 w-full bg-gradient-to-r from-violet-600 to-purple-700 font-bold hover:from-violet-500 hover:to-purple-600"
                >
                  Register Account <ArrowRight className="ml-2 h-4 w-4" />
                </Button>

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

                <p className="pt-2 text-center text-xs text-violet-200">
                  Already have an account?
                  <Link
                    href={"/signIn"}
                    className="ml-2 font-bold text-violet-400"
                  >
                    Sign in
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
