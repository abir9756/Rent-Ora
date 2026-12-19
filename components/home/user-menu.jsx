"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ChevronDown,
  Heart,
  LayoutDashboard,
  LogOut,
  UserRound,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { authClient } from "@/lib/auth-client"
import { dashboardPath, roleLabels } from "@/lib/dashboard-routes"
import { UserAvatar } from "@/components/dashboard/shared/user-avatar"

export function UserMenu({ user }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const role = user.role in roleLabels ? user.role : "customer"
  const home = dashboardPath(role)

  const handleSignOut = async () => {
    setOpen(false)
    await authClient.signOut()
    router.push("/")
    router.refresh()
  }

  return (
    <div className="relative flex items-center">
      <Link
        href={home}
        className="flex items-center gap-2 rounded-l-full border border-r-0 border-purple-500/50 bg-[#0d0b24] py-1 pr-2 pl-1 transition hover:border-purple-500/80"
        aria-label="Go to your dashboard"
      >
        <UserAvatar name={user.name} image={user.image} size={30} />
        <span className="hidden max-w-[110px] truncate text-[12px] font-medium text-white xl:block">
          {user.name || roleLabels[role]}
        </span>
      </Link>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label="Account menu"
        className="grid h-10 place-items-center rounded-r-full border border-purple-500/50 bg-[#0d0b24] px-2 text-white/50 transition hover:border-purple-500/80 hover:text-white"
      >
        <ChevronDown
          className={cn("size-3.5 transition", open && "rotate-180")}
        />
      </button>

      {open ? (
        <>
          <button
            type="button"
            aria-hidden="true"
            tabIndex={-1}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 cursor-default"
          />

          <div className="absolute top-full right-0 z-50 mt-2 w-52 overflow-hidden rounded-xl border border-white/10 bg-[#0d0b24] p-1.5 shadow-2xl shadow-black/50">
            <div className="px-3 py-2">
              <p className="truncate text-[12px] font-semibold text-white">
                {user.name}
              </p>
              <p className="truncate text-[10px] text-white/40">
                {roleLabels[role]} · {user.email}
              </p>
            </div>

            <div className="my-1 border-t border-white/5" />

            <Link
              href={home}
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-[12px] text-white/75 transition hover:bg-white/5 hover:text-white"
            >
              <LayoutDashboard className="size-3.5" />
              Dashboard
            </Link>

            {role === "customer" ? (
              <Link
                href="/dashboard/customer/favorites"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-[12px] text-white/75 transition hover:bg-white/5 hover:text-white"
              >
                <Heart className="size-3.5" />
                Favorites
              </Link>
            ) : null}

            <Link
              href="/dashboard/profile"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-[12px] text-white/75 transition hover:bg-white/5 hover:text-white"
            >
              <UserRound className="size-3.5" />
              My Profile
            </Link>

            <button
              type="button"
              onClick={handleSignOut}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-[12px] text-rose-300 transition hover:bg-rose-500/10"
            >
              <LogOut className="size-3.5" />
              Sign out
            </button>
          </div>
        </>
      ) : null}
    </div>
  )
}
