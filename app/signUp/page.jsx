"use client"
import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { FcGoogle } from "react-icons/fc"
import {
  Camera,
  Loader2,
  UserRound,
  UserRoundPlus,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Check,
  Trash2,
  Upload,
} from "lucide-react"

import { cn } from "@/lib/utils"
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

const MAX_AVATAR_SIZE = 5 * 1024 * 1024

export default function Register() {
  const router = useRouter()
  const [role, setRole] = useState("customer")
  const [showPassword, setShowPassword] = useState(false)
  const [password, setPassword] = useState("")
  const [avatarFile, setAvatarFile] = useState(null)
  const [avatarPreview, setAvatarPreview] = useState("")
  const [avatarUrl, setAvatarUrl] = useState("")
  const [uploadingAvatar, setUploadingAvatar] = useState(false)
  const [isDraggingAvatar, setIsDraggingAvatar] = useState(false)
  const avatarInputRef = useRef(null)
  const uploadRequestRef = useRef(0)

  useEffect(() => {
    return () => {
      if (avatarPreview.startsWith("blob:")) {
        URL.revokeObjectURL(avatarPreview)
      }
    }
  }, [avatarPreview])

  const uploadAvatarToImgbb = async (file) => {
    const apiKey =
      process.env.NEXT_PUBLIC_IMGBB_API_KEY ||
      process.env.NEXT_PUBLIC_IMBB_API_KEY

    if (!apiKey) {
      throw new Error("Image upload is not configured.")
    }

    const formData = new FormData()
    formData.append("image", file)

    const res = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
      method: "POST",
      body: formData,
    })

    const result = await res.json().catch(() => null)

    if (!res.ok || !result?.success) {
      throw new Error(result?.error?.message || "Could not upload the image.")
    }

    const uploadedUrl = result?.data?.url || result?.data?.display_url

    if (!uploadedUrl) {
      throw new Error("Image upload returned no URL.")
    }

    return uploadedUrl
  }

  const handleAvatarFile = async (file) => {
    if (!file) return

    if (!file.type.startsWith("image/")) {
      toast.add({
        title: "Invalid image",
        description: "Please choose a PNG, JPG, or WEBP image file.",
        type: "error",
      })
      return
    }

    if (file.size > MAX_AVATAR_SIZE) {
      toast.add({
        title: "Image too large",
        description: "Please choose an image smaller than 5MB.",
        type: "error",
      })
      return
    }

    setAvatarFile(file)
    setAvatarPreview(URL.createObjectURL(file))
    setAvatarUrl("")
    setUploadingAvatar(true)

    const requestId = ++uploadRequestRef.current

    try {
      const uploadedUrl = await uploadAvatarToImgbb(file)

      if (uploadRequestRef.current !== requestId) return

      setAvatarUrl(uploadedUrl)
    } catch (error) {
      if (uploadRequestRef.current !== requestId) return

      toast.add({
        title: "Image upload failed",
        description:
          error instanceof Error
            ? error.message
            : "Could not upload the profile photo.",
        type: "error",
      })
    } finally {
      if (uploadRequestRef.current === requestId) {
        setUploadingAvatar(false)
      }
    }
  }

  const handleAvatarChange = (event) => {
    const file = event.target.files?.[0]
    handleAvatarFile(file)
    event.target.value = ""
  }

  const handleAvatarDragOver = (event) => {
    event.preventDefault()
    setIsDraggingAvatar(true)
  }

  const handleAvatarDragLeave = (event) => {
    event.preventDefault()
    setIsDraggingAvatar(false)
  }

  const handleAvatarDrop = (event) => {
    event.preventDefault()
    setIsDraggingAvatar(false)
    handleAvatarFile(event.dataTransfer?.files?.[0])
  }

  const handleRemoveAvatar = () => {
    uploadRequestRef.current += 1
    setAvatarFile(null)
    setAvatarPreview("")
    setAvatarUrl("")
    setUploadingAvatar(false)
    if (avatarInputRef.current) {
      avatarInputRef.current.value = ""
    }
  }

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

    if (uploadingAvatar) {
      toast.add({
        title: "Image still uploading",
        description: "Please wait for the profile photo upload to finish.",
      })
      return
    }

    if (avatarFile && !avatarUrl) {
      toast.add({
        title: "Profile photo not uploaded",
        description:
          "Please choose your profile photo again or remove it before signing up.",
        type: "error",
      })
      return
    }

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
      image: avatarUrl,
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

        <div className="flex flex-col gap-1.5">
          <span className="text-[11px] font-medium text-white/60">
            Profile Photo
          </span>

          <div
            onDragOver={handleAvatarDragOver}
            onDragLeave={handleAvatarDragLeave}
            onDrop={handleAvatarDrop}
            className={cn(
              "flex items-center gap-3.5 rounded-xl border border-dashed p-3 transition",
              isDraggingAvatar
                ? "border-[#a78bfa] bg-[#7c3aed]/15"
                : "border-white/10 bg-[#0f0a24]/70 hover:border-purple-500/40"
            )}
          >
            <div className="relative shrink-0">
              <label
                htmlFor="avatar-upload"
                className="group relative grid size-[72px] cursor-pointer place-items-center overflow-hidden rounded-full border border-purple-500/30 bg-[#151033] ring-4 ring-[#7c3aed]/10"
              >
                {avatarPreview ? (
                  <Image
                    src={avatarPreview}
                    alt="Avatar preview"
                    width={72}
                    height={72}
                    unoptimized
                    className="size-full object-cover"
                  />
                ) : (
                  <UserRound className="size-7 text-white/35 transition group-hover:text-[#c4b5fd]" />
                )}

                <span className="absolute inset-0 grid place-items-center bg-black/45 opacity-0 transition group-hover:opacity-100">
                  <Camera className="size-5 text-white" />
                </span>
              </label>

              {avatarPreview ? (
                <button
                  type="button"
                  onClick={handleRemoveAvatar}
                  aria-label="Remove profile photo"
                  className="absolute -right-1 -bottom-1 grid size-6 cursor-pointer place-items-center rounded-full border border-white/15 bg-[#171335] text-white/70 transition hover:border-rose-400/60 hover:text-rose-300"
                >
                  <Trash2 className="size-3" />
                </button>
              ) : null}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-[11.5px] font-semibold text-white">
                {uploadingAvatar
                  ? "Uploading..."
                  : avatarFile
                    ? avatarFile.name
                    : "Upload your avatar"}
              </p>
              <p className="mt-0.5 text-[10px] leading-4 text-white/40">
                {uploadingAvatar
                  ? "Please wait while your profile photo is uploaded."
                  : avatarUrl
                    ? "Profile photo uploaded successfully."
                    : "PNG, JPG or WEBP up to 5MB. Drag and drop or choose a file."}
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => avatarInputRef.current?.click()}
                  disabled={uploadingAvatar}
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-purple-500/30 bg-[#7c3aed]/15 px-3 text-[10.5px] font-semibold text-[#d8b4fe] transition hover:border-purple-400/60 hover:bg-[#7c3aed]/25 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {uploadingAvatar ? (
                    <Loader2 className="size-3.5 animate-spin" />
                  ) : (
                    <Upload className="size-3.5" />
                  )}
                  {uploadingAvatar
                    ? "Uploading"
                    : avatarPreview
                      ? "Change image"
                      : "Choose image"}
                </button>

                {avatarPreview ? (
                  <button
                    type="button"
                    onClick={handleRemoveAvatar}
                    disabled={uploadingAvatar}
                    className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 px-3 text-[10.5px] font-medium text-white/55 transition hover:border-rose-400/40 hover:text-rose-300 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Trash2 className="size-3.5" />
                    Remove
                  </button>
                ) : null}
              </div>
            </div>

            <input
              ref={avatarInputRef}
              id="avatar-upload"
              name="image"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleAvatarChange}
              className="sr-only"
            />
          </div>
        </div>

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
