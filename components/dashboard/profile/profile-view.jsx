"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  BadgeCheck,
  BarChart3,
  CalendarDays,
  Camera,
  ChevronDown,
  Heart,
  Lock,
  LockKeyhole,
  Mail,
  MapPin,
  Phone,
  Save,
  ShieldCheck,
  ShoppingCart,
  Star,
  UserRound,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { authClient } from "@/lib/auth-client"
import { useFavorites } from "@/lib/favorites"
import { roleLabels } from "@/lib/dashboard-routes"
import { toast } from "@/components/ui/toast"
import { UserAvatar } from "@/components/dashboard/shared/user-avatar"

function FieldShell({ icon: Icon, children }) {
  return (
    <div className="relative">
      <Icon className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-white/35" />
      {children}
    </div>
  )
}

const inputClass =
  "h-10 w-full rounded-lg border border-white/10 bg-[#0d1029] pr-3 pl-9 text-[11.5px] text-white outline-none transition placeholder:text-white/25 focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/15 disabled:cursor-not-allowed disabled:text-white/45"

function CameraBadge({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Change profile photo"
      className="absolute right-0 bottom-0 grid size-8 place-items-center rounded-full border-4 border-[#0b0925] bg-[#7c3aed] text-white shadow-lg shadow-purple-950/50 transition hover:bg-[#8b5cf6]"
    >
      <Camera className="size-3.5" />
    </button>
  )
}

export function ProfileView({ user, rentalCount = 0 }) {
  const router = useRouter()
  const [form, setForm] = useState({
    name: user.name,
    phone: user.phone,
    address: user.address,
    image: user.image,
    bio: user.bio ?? "",
  })
  const [saving, setSaving] = useState(false)
  const [photoOpen, setPhotoOpen] = useState(false)
  const [passwordOpen, setPasswordOpen] = useState(false)
  const [twoFactor, setTwoFactor] = useState(false)
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
  })
  const [passwordSaving, setPasswordSaving] = useState(false)

  const { favorites, ready } = useFavorites()
  const favoriteCount = ready ? String(favorites.length) : "—"

  const profileFields = [
    form.name,
    user.email,
    form.phone,
    form.address,
    form.image,
    form.bio,
  ]
  const profileCompletion = Math.round(
    (profileFields.filter((value) => String(value ?? "").trim() !== "").length /
      profileFields.length) *
      100
  )

  const favoritesHref =
    user.role === "customer" ? "/dashboard/customer/favorites" : undefined

  const quickStats = [
    {
      label: "Total Rentals",
      value: String(rentalCount),
      icon: CalendarDays,
      className: "text-[#c4b5fd]",
    },
    {
      label: "Favorites",
      value: favoriteCount,
      icon: Heart,
      className: "text-[#f472b6]",
      href: favoritesHref,
    },
    { label: "Rating", value: "4.8", icon: Star, className: "text-amber-300" },
  ]

  const overviewStats = [
    {
      label: "Total Rentals",
      value: String(rentalCount),
      icon: ShoppingCart,
      iconClass: "bg-[#7c3aed]/20 text-[#c4b5fd]",
    },
    {
      label: "Favorites",
      value: favoriteCount,
      icon: Heart,
      iconClass: "bg-[#a855f7]/20 text-[#d8b4fe]",
      href: favoritesHref,
    },
    {
      label: "Profile Complete",
      value: `${profileCompletion}%`,
      icon: BadgeCheck,
      iconClass: "bg-sky-500/20 text-sky-300",
    },
    {
      label: "User Rating",
      value: "4.8",
      icon: Star,
      iconClass: "bg-amber-400/15 text-amber-300",
    },
  ]

  const update = (key) => (event) =>
    setForm((value) => ({ ...value, [key]: event.target.value }))

  const handleSave = async (event) => {
    event.preventDefault()

    if (!form.name.trim()) {
      toast.add({
        title: "Name is required",
        description: "Please enter your full name before saving.",
      })
      return
    }

    setSaving(true)

    const { error } = await authClient.updateUser({
      name: form.name.trim(),
      image: form.image.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      bio: form.bio.trim(),
    })

    setSaving(false)

    if (error) {
      toast.add({
        title: "Could not save your profile",
        description: error.message ?? "Please try again.",
      })
      return
    }

    toast.add({
      title: "Profile updated",
      description: "Your changes have been saved.",
    })
    router.refresh()
  }

  const handleChangePassword = async (event) => {
    event.preventDefault()

    if (passwordForm.newPassword.length < 8) {
      toast.add({
        title: "Password too short",
        description: "Use at least 8 characters for your new password.",
      })
      return
    }

    setPasswordSaving(true)

    const { error } = await authClient.changePassword({
      currentPassword: passwordForm.currentPassword,
      newPassword: passwordForm.newPassword,
      revokeOtherSessions: true,
    })

    setPasswordSaving(false)

    if (error) {
      toast.add({
        title: "Could not change password",
        description:
          error.message ?? "Check your current password and try again.",
      })
      return
    }

    setPasswordForm({ currentPassword: "", newPassword: "" })
    setPasswordOpen(false)
    toast.add({
      title: "Password updated",
      description: "Use your new password the next time you sign in.",
    })
  }

  const handleTwoFactor = () => {
    setTwoFactor((value) => !value)
    toast.add({
      title: "Two-factor authentication",
      description: "Two-factor authentication setup is coming soon.",
    })
  }

  return (
    <div className="flex flex-col gap-4 pb-6">
      <section className="relative overflow-hidden rounded-2xl border border-purple-500/25 shadow-[0_24px_70px_-40px_rgba(124,58,237,0.55)]">
        <Image
          src="/image/hero-excavator.png"
          alt=""
          fill
          priority
          sizes="(min-width: 1280px) 1100px, 100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#140a33] via-[#180b3c]/90 to-[#180b3c]/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0624]/70 to-transparent" />
        <div className="absolute -top-16 left-1/3 size-56 rounded-full bg-[#7c3aed]/25 blur-3xl" />

        <div className="relative flex min-h-[155px] flex-col justify-center px-6 py-7 sm:px-8 sm:py-9">
          <h1 className="text-[32px] leading-tight font-bold text-white sm:text-[40px]">
            My <span className="text-[#c084fc]">Profile</span>
          </h1>
          <p className="mt-2 max-w-md text-[12px] leading-5 text-white/55 sm:text-[12.5px]">
            Manage your personal information and account settings.
          </p>
        </div>
      </section>

      <div className="grid gap-4 xl:grid-cols-[350px_minmax(0,1fr)]">
        <div className="flex flex-col gap-4">
          <section className="relative overflow-hidden rounded-2xl border border-purple-500/20 bg-[#0b0925] px-5 pt-7 pb-5 text-center shadow-[0_20px_60px_-45px_rgba(124,58,237,0.5)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(124,58,237,0.18),transparent_60%)]" />

            <div className="relative">
              <div className="relative mx-auto w-fit">
                <UserAvatar
                  name={form.name || user.name}
                  image={form.image}
                  size={128}
                  className="shadow-[0_0_45px_-10px_rgba(124,58,237,0.7)] ring-4 ring-[#8b5cf6]/35"
                />
                <CameraBadge onClick={() => setPhotoOpen((value) => !value)} />
              </div>

              <h2 className="mt-4 text-[20px] leading-tight font-bold text-white">
                {form.name || user.name || "Your account"}
              </h2>

              <span className="mt-2 inline-flex rounded-full bg-[#7c3aed] px-3 py-1 text-[9.5px] font-semibold text-white">
                {roleLabels[user.role]}
              </span>

              <p className="mt-2.5 truncate text-[11px] text-white/45">
                {user.email}
              </p>

              <div className="mt-5 grid grid-cols-3 gap-2">
                {quickStats.map((stat) => {
                  const Icon = stat.icon
                  const Wrapper = stat.href ? Link : "div"

                  return (
                    <Wrapper
                      key={stat.label}
                      {...(stat.href ? { href: stat.href } : {})}
                      className={cn(
                        "rounded-xl border border-white/10 bg-[#12102e] px-2 py-3",
                        stat.href &&
                          "block transition hover:border-purple-500/50 hover:bg-[#17133d]"
                      )}
                    >
                      <Icon className={cn("mx-auto size-4", stat.className)} />
                      <p className="mt-1.5 text-[15px] leading-none font-bold text-white">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-[8.5px] text-white/40">
                        {stat.label}
                      </p>
                    </Wrapper>
                  )
                })}
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-purple-500/20 bg-[#0b0925] p-5 shadow-[0_20px_60px_-45px_rgba(124,58,237,0.5)]">
            <div className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#7c3aed]/20 text-[#c4b5fd]">
                <ShieldCheck className="size-[18px]" />
              </span>

              <div>
                <h2 className="text-[14px] font-semibold text-white">
                  Security
                </h2>
                <p className="mt-0.5 text-[10.5px] text-white/40">
                  Keep your account safe and secure.
                </p>
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#0d0b24]">
              <button
                type="button"
                onClick={() => setPasswordOpen((value) => !value)}
                aria-expanded={passwordOpen}
                className="flex w-full items-center justify-between gap-3 border-b border-white/5 px-4 py-3.5 text-left transition hover:bg-white/5"
              >
                <span className="flex items-center gap-2.5 text-[11.5px] font-medium text-white/75">
                  <Lock className="size-4 text-[#c4b5fd]" />
                  Change Password
                </span>
                <ChevronDown
                  className={cn(
                    "size-4 text-white/40 transition",
                    passwordOpen && "rotate-180"
                  )}
                />
              </button>

              {passwordOpen ? (
                <form
                  onSubmit={handleChangePassword}
                  className="grid gap-3 border-b border-white/5 p-3.5"
                >
                  <FieldShell icon={Lock}>
                    <input
                      id="current-password"
                      type="password"
                      value={passwordForm.currentPassword}
                      onChange={(event) =>
                        setPasswordForm((value) => ({
                          ...value,
                          currentPassword: event.target.value,
                        }))
                      }
                      required
                      placeholder="Current password"
                      className={inputClass}
                    />
                  </FieldShell>

                  <FieldShell icon={LockKeyhole}>
                    <input
                      id="new-password"
                      type="password"
                      value={passwordForm.newPassword}
                      onChange={(event) =>
                        setPasswordForm((value) => ({
                          ...value,
                          newPassword: event.target.value,
                        }))
                      }
                      required
                      minLength={8}
                      placeholder="New password (min 8 characters)"
                      className={inputClass}
                    />
                  </FieldShell>

                  <button
                    type="submit"
                    disabled={passwordSaving}
                    className={cn(
                      "inline-flex h-9 items-center justify-center rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] text-[10.5px] font-semibold text-white transition hover:from-[#8b5cf6] hover:to-[#7c3aed]",
                      passwordSaving && "cursor-not-allowed opacity-70"
                    )}
                  >
                    {passwordSaving ? "Updating..." : "Update Password"}
                  </button>
                </form>
              ) : null}

              <div className="flex items-center justify-between gap-3 px-4 py-3">
                <span className="flex items-center gap-2.5 text-[11.5px] font-medium text-white/75">
                  <ShieldCheck className="size-4 text-[#c4b5fd]" />
                  Two-Factor Authentication
                </span>

                <button
                  type="button"
                  role="switch"
                  aria-checked={twoFactor}
                  aria-label="Toggle two-factor authentication"
                  onClick={handleTwoFactor}
                  className={cn(
                    "relative h-5 w-9 shrink-0 rounded-full transition",
                    twoFactor ? "bg-[#7c3aed]" : "bg-[#7c3aed]/70"
                  )}
                >
                  <span
                    className={cn(
                      "absolute top-0.5 size-4 rounded-full bg-white transition",
                      twoFactor ? "left-[18px]" : "left-0.5"
                    )}
                  />
                </button>
              </div>
            </div>
          </section>
        </div>

        <div className="flex flex-col gap-4">
          <form
            onSubmit={handleSave}
            className="rounded-2xl border border-purple-500/20 bg-[#0b0925] p-5 shadow-[0_20px_60px_-45px_rgba(124,58,237,0.5)]"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/5 pb-4">
              <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#7c3aed]/20 text-[#c4b5fd]">
                  <UserRound className="size-5" />
                </span>

                <div>
                  <h2 className="text-[16px] leading-tight font-semibold text-white">
                    Personal Information
                  </h2>
                  <p className="mt-0.5 text-[10.5px] text-white/40">
                    Update your profile information.
                  </p>
                </div>
              </div>

              <button
                type="submit"
                disabled={saving}
                className={cn(
                  "inline-flex h-9 items-center gap-1.5 rounded-lg border border-purple-500/40 bg-[#7c3aed]/10 px-3.5 text-[10.5px] font-semibold text-[#d8b4fe] transition hover:bg-[#7c3aed]/25 hover:text-white",
                  saving && "cursor-not-allowed opacity-70"
                )}
              >
                <Save className="size-3.5" />
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-[160px_minmax(0,1fr)]">
              <div>
                <p className="mb-2 text-[10.5px] font-medium text-white/60">
                  Profile Image
                </p>

                <div className="relative mx-auto w-fit lg:mx-0">
                  <UserAvatar
                    name={form.name || user.name}
                    image={form.image}
                    size={134}
                    className="rounded-2xl ring-2 ring-purple-500/30"
                  />
                  <CameraBadge
                    onClick={() => setPhotoOpen((value) => !value)}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setPhotoOpen((value) => !value)}
                  className="mt-3 w-full rounded-lg border border-purple-500/40 px-3 py-2 text-[10.5px] font-semibold text-[#d8b4fe] transition hover:bg-purple-500/10 hover:text-white"
                >
                  Change Photo
                </button>

                {photoOpen ? (
                  <div className="mt-3 rounded-lg border border-white/10 bg-[#0d1029] p-2.5">
                    <label
                      htmlFor="profile-image"
                      className="text-[9px] font-medium text-white/45"
                    >
                      Image URL
                    </label>
                    <input
                      id="profile-image"
                      type="url"
                      value={form.image}
                      onChange={update("image")}
                      placeholder="https://example.com/photo.jpg"
                      className="mt-1.5 h-8 w-full rounded-md border border-white/10 bg-[#08061c] px-2 text-[10px] text-white outline-none placeholder:text-white/20 focus:border-purple-500/50"
                    />

                    <div className="mt-2 flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setForm((value) => ({ ...value, image: user.image }))
                          setPhotoOpen(false)
                        }}
                        className="flex-1 rounded-md border border-white/10 py-1.5 text-[9.5px] text-white/60 transition hover:text-white"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => setPhotoOpen(false)}
                        className="flex-1 rounded-md bg-purple-600/30 py-1.5 text-[9.5px] font-medium text-[#d8b4fe] transition hover:bg-purple-600/50"
                      >
                        Use Photo
                      </button>
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="profile-name"
                    className="mb-1.5 block text-[10.5px] font-medium text-white/60"
                  >
                    Full Name <span className="text-rose-400">*</span>
                  </label>
                  <FieldShell icon={UserRound}>
                    <input
                      id="profile-name"
                      type="text"
                      value={form.name}
                      onChange={update("name")}
                      placeholder="Your full name"
                      required
                      className={inputClass}
                    />
                  </FieldShell>
                </div>

                <div>
                  <label
                    htmlFor="profile-email"
                    className="mb-1.5 block text-[10.5px] font-medium text-white/60"
                  >
                    Email Address <span className="text-rose-400">*</span>
                  </label>
                  <FieldShell icon={Mail}>
                    <input
                      id="profile-email"
                      type="email"
                      value={user.email}
                      disabled
                      className={inputClass}
                    />
                  </FieldShell>
                </div>

                <div>
                  <label
                    htmlFor="profile-phone"
                    className="mb-1.5 block text-[10.5px] font-medium text-white/60"
                  >
                    Phone Number <span className="text-rose-400">*</span>
                  </label>
                  <FieldShell icon={Phone}>
                    <input
                      id="profile-phone"
                      type="tel"
                      value={form.phone}
                      onChange={update("phone")}
                      placeholder="+880 1712 345678"
                      className={inputClass}
                    />
                  </FieldShell>
                </div>

                <div>
                  <label
                    htmlFor="profile-address"
                    className="mb-1.5 block text-[10.5px] font-medium text-white/60"
                  >
                    Address <span className="text-rose-400">*</span>
                  </label>
                  <FieldShell icon={MapPin}>
                    <input
                      id="profile-address"
                      type="text"
                      value={form.address}
                      onChange={update("address")}
                      placeholder="Dhaka, Bangladesh"
                      className={inputClass}
                    />
                  </FieldShell>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="profile-bio"
                    className="mb-1.5 block text-[10.5px] font-medium text-white/60"
                  >
                    Bio (Optional)
                  </label>
                  <textarea
                    id="profile-bio"
                    value={form.bio}
                    onChange={update("bio")}
                    maxLength={200}
                    rows={3}
                    placeholder="Tell others a little about yourself."
                    className="min-h-[82px] w-full resize-none rounded-lg border border-white/10 bg-[#0d1029] px-3 py-2.5 text-[11.5px] leading-5 text-white transition outline-none placeholder:text-white/25 focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/15"
                  />
                  <p className="mt-1 text-right text-[9.5px] text-white/30">
                    {form.bio.length} / 200
                  </p>
                </div>
              </div>
            </div>
          </form>

          <section className="rounded-2xl border border-purple-500/20 bg-[#0b0925] p-5 shadow-[0_20px_60px_-45px_rgba(124,58,237,0.5)]">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#7c3aed]/20 text-[#c4b5fd]">
                <BarChart3 className="size-5" />
              </span>

              <div>
                <h2 className="text-[16px] leading-tight font-semibold text-white">
                  Account Overview
                </h2>
                <p className="mt-0.5 text-[10.5px] text-white/40">
                  Your account activity at a glance.
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 xl:grid-cols-4">
              {overviewStats.map((stat) => {
                const Icon = stat.icon
                const Wrapper = stat.href ? Link : "div"

                return (
                  <Wrapper
                    key={stat.label}
                    {...(stat.href ? { href: stat.href } : {})}
                    className={cn(
                      "block rounded-xl border border-white/10 bg-[#12102e] p-4",
                      stat.href &&
                        "transition hover:border-purple-500/50 hover:bg-[#17133d]"
                    )}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          "grid size-9 shrink-0 place-items-center rounded-lg",
                          stat.iconClass
                        )}
                      >
                        <Icon className="size-[18px]" />
                      </span>
                      <span className="text-[20px] leading-none font-bold text-white">
                        {stat.value}
                      </span>
                    </div>
                    <p className="mt-2 text-[10px] text-white/45">
                      {stat.label}
                    </p>
                  </Wrapper>
                )
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
