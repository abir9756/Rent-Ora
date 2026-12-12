"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowRight,
  ChevronRight,
  Home,
  Lock,
  LockKeyhole,
  Mail,
  MapPin,
  Phone,
  UserRound,
  X,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { authClient } from "@/lib/auth-client"
import { dashboardPath } from "@/lib/dashboard-routes"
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
  "h-11 w-full rounded-lg border border-white/5 bg-[#0d0b24] pr-3 pl-9 text-[12px] text-white outline-none transition placeholder:text-white/25 focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/15 disabled:cursor-not-allowed disabled:text-white/40"

export function ProfileView({ user }) {
  const router = useRouter()
  const [form, setForm] = useState({
    name: user.name,
    phone: user.phone,
    address: user.address,
    image: user.image,
  })
  const [saving, setSaving] = useState(false)
  const [photoOpen, setPhotoOpen] = useState(false)
  const [passwordOpen, setPasswordOpen] = useState(false)
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
  })
  const [passwordSaving, setPasswordSaving] = useState(false)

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

  return (
    <div className="flex flex-col gap-4 pb-6">
      <nav className="flex items-center gap-1.5 text-[10.5px] text-white/35">
        <Home className="size-3" />
        <Link
          href={dashboardPath(user.role)}
          className="transition hover:text-white/70"
        >
          Dashboard
        </Link>
        <ChevronRight className="size-3" />
        <span className="text-[#c4b5fd]">My Profile</span>
      </nav>

      <div className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-full bg-[#7c3aed]/20 text-[#c4b5fd] ring-1 ring-purple-500/30">
          <UserRound className="size-5" />
        </span>

        <div>
          <h1 className="text-[22px] leading-tight font-bold text-white">
            My Profile
          </h1>
          <p className="text-[11px] text-white/40">
            Manage your personal information.
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSave}
        className="rounded-2xl border border-purple-500/20 bg-[#0b0925] p-5"
      >
        <div className="grid gap-6 lg:grid-cols-[190px_1fr]">
          <div className="flex flex-col items-center">
            <UserAvatar
              name={form.name || user.name}
              image={form.image}
              size={148}
              className="ring-4 ring-white/5"
            />

            <button
              type="button"
              onClick={() => setPhotoOpen((value) => !value)}
              className="mt-4 w-full max-w-[190px] rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] py-2.5 text-[11px] font-semibold text-white transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
            >
              Change Photo
            </button>

            <p className="mt-2 text-center text-[9.5px] text-white/30">
              JPG or PNG image URL
            </p>

            {photoOpen ? (
              <div className="mt-3 w-full rounded-lg border border-white/10 bg-[#0d0b24] p-2.5">
                <label
                  htmlFor="profile-image"
                  className="text-[9.5px] font-medium text-white/45"
                >
                  Image URL
                </label>
                <input
                  id="profile-image"
                  type="url"
                  value={form.image}
                  onChange={update("image")}
                  placeholder="https://example.com/photo.jpg"
                  className="mt-1.5 h-9 w-full rounded-md border border-white/10 bg-[#08061c] px-2 text-[10.5px] text-white outline-none placeholder:text-white/20 focus:border-purple-500/50"
                />

                <div className="mt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setForm((value) => ({ ...value, image: user.image }))
                      setPhotoOpen(false)
                    }}
                    className="flex-1 rounded-md border border-white/10 py-1.5 text-[10px] text-white/60 transition hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => setPhotoOpen(false)}
                    className="flex-1 rounded-md bg-purple-600/30 py-1.5 text-[10px] font-medium text-[#d8b4fe] transition hover:bg-purple-600/50"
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
              <p className="mt-1 text-[9.5px] text-white/25">
                Email address cannot be changed here.
              </p>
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

            <div className="flex items-center justify-end gap-3 pt-1 sm:col-span-2">
              <button
                type="submit"
                disabled={saving}
                className={cn(
                  "inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] px-5 py-2.5 text-[11.5px] font-semibold text-white shadow-lg shadow-purple-950/40 transition hover:from-[#8b5cf6] hover:to-[#7c3aed]",
                  saving && "cursor-not-allowed opacity-70"
                )}
              >
                {saving ? "Saving..." : "Save Changes"}
                <ArrowRight className="size-3.5" />
              </button>
            </div>
          </div>
        </div>
      </form>

      <section className="rounded-2xl border border-purple-500/20 bg-[#0b0925] p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#7c3aed]/15 text-[#c4b5fd] ring-1 ring-purple-500/25">
              <LockKeyhole className="size-5" />
            </span>

            <div>
              <h2 className="text-[14.5px] font-semibold text-white">
                Security Settings
              </h2>
              <p className="mt-0.5 text-[10.5px] text-white/40">
                Change your password to keep your account secure.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setPasswordOpen((value) => !value)}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] px-4 py-2.5 text-[11.5px] font-semibold text-white transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
          >
            {passwordOpen ? "Cancel" : "Change Password"}
            {passwordOpen ? (
              <X className="size-3.5" />
            ) : (
              <ArrowRight className="size-3.5" />
            )}
          </button>
        </div>

        {passwordOpen ? (
          <form
            onSubmit={handleChangePassword}
            className="mt-5 grid gap-3 border-t border-white/5 pt-5 sm:grid-cols-[1fr_1fr_auto] sm:items-end"
          >
            <div>
              <label
                htmlFor="current-password"
                className="mb-1.5 block text-[10.5px] font-medium text-white/60"
              >
                Current Password
              </label>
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
                  placeholder="Enter current password"
                  className={inputClass}
                />
              </FieldShell>
            </div>

            <div>
              <label
                htmlFor="new-password"
                className="mb-1.5 block text-[10.5px] font-medium text-white/60"
              >
                New Password
              </label>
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
                  placeholder="At least 8 characters"
                  className={inputClass}
                />
              </FieldShell>
            </div>

            <button
              type="submit"
              disabled={passwordSaving}
              className={cn(
                "inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] px-5 text-[11.5px] font-semibold text-white transition hover:from-[#8b5cf6] hover:to-[#7c3aed]",
                passwordSaving && "cursor-not-allowed opacity-70"
              )}
            >
              {passwordSaving ? "Updating..." : "Update Password"}
            </button>
          </form>
        ) : null}
      </section>
    </div>
  )
}
