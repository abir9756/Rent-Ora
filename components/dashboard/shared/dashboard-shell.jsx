"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname, useRouter } from "next/navigation"
import {
  Bell,
  CalendarDays,
  ChevronDown,
  ClipboardList,
  Heart,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  PlusCircle,
  Search,
  Settings,
  UserRound,
  Users,
  X,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { authClient } from "@/lib/auth-client"
import { dashboardPath, roleLabels } from "@/lib/dashboard-routes"
import { toast } from "@/components/ui/toast"
import { RentoraMark } from "@/components/shared/rentora-mark"
import { UserAvatar } from "@/components/dashboard/shared/user-avatar"

const navItemsByRole = {
  owner: [
    {
      label: "Dashboard",
      href: "/dashboard/owner",
      icon: LayoutDashboard,
    },
    {
      label: "Home",
      href: "/",
      icon: Home,
    },
    {
      label: "Add Equipment",
      href: "/dashboard/owner/new",
      icon: PlusCircle,
    },
    {
      label: "My Equipment",
      href: "/dashboard/owner/equipment",
      icon: CalendarDays,
    },
    {
      label: "My Equipment Rental",
      href: "/dashboard/owner/rentals",
      icon: ClipboardList,
    },
    {
      label: "My Profile",
      href: "/dashboard/profile",
      icon: UserRound,
    },
  ],
  customer: [
    {
      label: "Dashboard",
      href: "/dashboard/customer",
      icon: LayoutDashboard,
    },
    {
      label: "Home",
      href: "/",
      icon: Home,
    },
    {
      label: "My Rentals",
      href: "/dashboard/customer/rentals",
      icon: ClipboardList,
    },
    {
      label: "Favorites",
      href: "/dashboard/customer/favorites",
      icon: Heart,
    },
    {
      label: "My Profile",
      href: "/dashboard/profile",
      icon: UserRound,
    },
  ],
  admin: [
    {
      label: "Dashboard",
      href: "/dashboard/admin",
      icon: LayoutDashboard,
    },
    {
      label: "Home",
      href: "/",
      icon: Home,
    },
    {
      label: "All Users",
      href: "/dashboard/admin/users",
      icon: Users,
    },
    {
      label: "All Equipment",
      href: "/dashboard/admin/equipment",
      icon: CalendarDays,
    },
    {
      label: "All Rentals",
      href: "/dashboard/admin/rentals",
      icon: ClipboardList,
    },
    {
      label: "My Profile",
      href: "/dashboard/profile",
      icon: UserRound,
    },
  ],
}

const promoByRole = {
  owner: {
    title: "Grow Your Business with RENTORA",
    cta: "Add Equipment",
  },
  customer: {
    title: "Find the Right Equipment for Your Project",
    cta: "Browse Equipment",
  },
  admin: {
    title: "Keep the RENTORA Marketplace Healthy",
    cta: "Review Equipment",
  },
}

function BrandBlock() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <RentoraMark />
      <span className="text-[17px] font-extrabold tracking-tight text-white">
        RENTORA
      </span>
    </Link>
  )
}

function DashboardSidebar({ user, pathname, onNavigate }) {
  const navItems = navItemsByRole[user.role] ?? navItemsByRole.customer
  const promo = promoByRole[user.role] ?? promoByRole.customer
  const router = useRouter()

  const handleSoon = (label) => {
    toast.add({
      title: `${label} is coming soon`,
      description: "This section is still being built.",
    })
  }

  const handleSignOut = async () => {
    await authClient.signOut()
    onNavigate?.()
    router.push("/")
    router.refresh()
  }

  return (
    <div className="flex h-full flex-col rounded-2xl border border-purple-500/15 bg-gradient-to-b from-[#0e0a2c] via-[#0a0722] to-[#070418] px-4 py-5 shadow-[0_24px_70px_-45px_rgba(124,58,237,0.65)]">
      <BrandBlock />

      <span className="mt-5 w-fit rounded-full bg-[#7c3aed]/20 px-3 py-1 text-[10px] font-semibold text-[#c4b5fd]">
        {roleLabels[user.role]}
      </span>

      <Link
        href="/dashboard/profile"
        onClick={onNavigate}
        className="mt-4 flex flex-col items-center rounded-xl px-2 py-1 text-center"
      >
        <UserAvatar name={user.name} image={user.image} size={64} />
        <span className="mt-2.5 max-w-full truncate text-[13.5px] font-semibold text-white">
          {user.name || "Your account"}
        </span>
        <span className="mt-0.5 flex items-center gap-1 text-[10.5px] text-white/40">
          {roleLabels[user.role]} Account
          <ChevronDown className="size-3" />
        </span>
      </Link>

      <nav className="mt-5 flex flex-col gap-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isRoleRoot = item.href === dashboardPath(user.role)
          const active =
            item.href === "/dashboard/profile"
              ? pathname === "/dashboard/profile"
              : pathname === item.href ||
                (!isRoleRoot && pathname.startsWith(`${item.href}/`))

          if (item.soon) {
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleSoon(item.label)}
                title="Coming soon"
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2.5 text-left text-[12px] font-medium text-white/45 transition hover:bg-white/5 hover:text-white"
              >
                <Icon className="size-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            )
          }

          return (
            <Link
              key={item.label}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-2.5 py-2.5 text-[12px] font-medium transition",
                active
                  ? "bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] text-white shadow-[0_12px_32px_-16px_rgba(124,58,237,0.95)]"
                  : "text-white/60 hover:bg-white/5 hover:text-white"
              )}
            >
              <Icon className="size-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="mt-5 flex flex-col gap-1 border-t border-white/5 pt-4">
        <button
          type="button"
          onClick={() => handleSoon("Settings")}
          className="flex items-center gap-2.5 rounded-lg px-2.5 py-2.5 text-left text-[12px] font-medium text-white/55 transition hover:bg-white/5 hover:text-white"
        >
          <Settings className="size-4 shrink-0" />
          Settings
        </button>

        <button
          type="button"
          onClick={handleSignOut}
          className="flex items-center gap-2.5 rounded-lg px-2.5 py-2.5 text-left text-[12px] font-medium text-white/55 transition hover:bg-white/5 hover:text-white"
        >
          <LogOut className="size-4 shrink-0" />
          Logout
        </button>
      </div>

      <div className="mt-auto pt-5">
        <div className="relative h-[156px] overflow-hidden rounded-xl border border-purple-500/20">
          <Image
            src="/image/hero-excavator.png"
            alt=""
            fill
            sizes="260px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0620] via-[#0a0620]/75 to-[#0a0620]/10" />

          <div className="relative flex h-full flex-col items-center justify-end gap-2.5 p-3 text-center">
            <p className="text-[11px] leading-4 font-semibold text-white">
              {promo.title}
            </p>

            {user.role === "customer" ? (
              <Link
                href="/all-equipment"
                onClick={onNavigate}
                className="w-full rounded-md bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] py-1.5 text-[10.5px] font-semibold text-white transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
              >
                {promo.cta}
              </Link>
            ) : user.role === "owner" ? (
              <Link
                href="/dashboard/owner/new"
                onClick={onNavigate}
                className="w-full rounded-md bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] py-1.5 text-[10.5px] font-semibold text-white transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
              >
                {promo.cta}
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => handleSoon(promo.cta)}
                className="w-full rounded-md bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] py-1.5 text-[10.5px] font-semibold text-white transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
              >
                {promo.cta}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export function DashboardShell({ user, children }) {
  const pathname = usePathname()
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const pageTitles = {
    "/dashboard/profile": "My Profile",
    "/dashboard/customer/favorites": "My Favorites",
    "/dashboard/customer/rentals": "My Rentals",
    "/dashboard/owner/new": "Add Equipment",
    "/dashboard/owner/equipment": "My Equipment",
    "/dashboard/owner/rentals": "My Equipment Rental",
    "/dashboard/admin/users": "All Users",
    "/dashboard/admin/equipment": "All Equipment",
    "/dashboard/admin/rentals": "All Rentals",
  }

  const adminSearches = {
    "/dashboard/admin/users": "Search users by name or email...",
    "/dashboard/admin/equipment": "Search equipment...",
    "/dashboard/admin/rentals": "Search rentals...",
  }

  const pageTitle =
    pageTitles[pathname] ??
    (pathname.startsWith("/dashboard/owner/equipment/")
      ? "Equipment Details"
      : null)

  const handleSignOut = async () => {
    await authClient.signOut()
    setMenuOpen(false)
    router.push("/")
    router.refresh()
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-transparent px-3 py-3 lg:px-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 size-[480px] rounded-full bg-[#7c3aed]/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 size-[420px] rounded-full bg-[#4c1d95]/20 blur-[120px]"
      />

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-24px)] w-full max-w-[1680px] gap-4">
        <aside
          className={cn(
            "hidden w-[276px] shrink-0 lg:block",
            !sidebarOpen && "lg:!hidden"
          )}
        >
          <div className="sticky top-4 h-[calc(100vh-32px)] overflow-y-auto">
            <DashboardSidebar user={user} pathname={pathname} />
          </div>
        </aside>

        {mobileOpen ? (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />

            <div className="relative z-10 h-full w-[270px] max-w-[82vw] overflow-y-auto bg-[#08061c] p-2">
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="absolute top-4 right-3 z-10 grid size-8 place-items-center rounded-full bg-white/5 text-white/70"
              >
                <X className="size-4" />
              </button>

              <DashboardSidebar
                user={user}
                pathname={pathname}
                onNavigate={() => setMobileOpen(false)}
              />
            </div>
          </div>
        ) : null}

        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <header className="relative z-30 flex items-center justify-between gap-3 rounded-2xl border border-purple-500/10 bg-[#0b0824]/85 px-4 py-3 shadow-[0_18px_50px_-40px_rgba(124,58,237,0.8)] backdrop-blur-xl">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="grid size-9 place-items-center rounded-lg text-white/70 transition hover:bg-white/5 hover:text-white lg:hidden"
              >
                <Menu className="size-5" />
              </button>

              <button
                type="button"
                onClick={() => setSidebarOpen((value) => !value)}
                aria-label="Toggle sidebar"
                className="hidden size-9 place-items-center rounded-lg text-white/70 transition hover:bg-white/5 hover:text-white lg:grid"
              >
                <Menu className="size-5" />
              </button>

              <span
                className={cn(
                  "hidden text-[12.5px] font-medium text-white/45 sm:block",
                  adminSearches[pathname] && "sm:hidden"
                )}
              >
                {pageTitle ?? `${roleLabels[user.role]} Dashboard`}
              </span>

              {adminSearches[pathname] ? (
                <label className="relative hidden w-[250px] sm:block xl:w-[360px]">
                  <Search className="absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-white/35" />
                  <input
                    type="text"
                    placeholder={adminSearches[pathname]}
                    className="h-9 w-full rounded-lg border border-white/10 bg-[#12132e]/90 pr-3 pl-9 text-[11px] text-white transition outline-none placeholder:text-white/30 focus:border-purple-500/50"
                  />
                </label>
              ) : null}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  toast.add({
                    title: "Notifications",
                    description: "You are all caught up for now.",
                  })
                }
                aria-label="Notifications"
                className="relative grid size-9 place-items-center rounded-full text-white/70 transition hover:bg-white/5 hover:text-white"
              >
                <Bell className="size-[18px]" />
                <span className="absolute top-1.5 right-2 size-2 rounded-full bg-[#f43f5e] ring-2 ring-[#0a0820]" />
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setMenuOpen((value) => !value)}
                  aria-expanded={menuOpen}
                  className="flex items-center gap-2 rounded-full border border-white/5 bg-[#0d0b24] py-1 pr-2 pl-1 transition hover:border-purple-500/40"
                >
                  <UserAvatar name={user.name} image={user.image} size={30} />
                  <span className="hidden max-w-[130px] truncate text-[11.5px] font-medium text-white sm:block">
                    {user.name || roleLabels[user.role]}
                  </span>
                  <ChevronDown
                    className={cn(
                      "size-3.5 text-white/45 transition",
                      menuOpen && "rotate-180"
                    )}
                  />
                </button>

                {menuOpen ? (
                  <>
                    <button
                      type="button"
                      aria-hidden="true"
                      tabIndex={-1}
                      onClick={() => setMenuOpen(false)}
                      className="fixed inset-0 z-40 cursor-default"
                    />

                    <div className="absolute top-full right-0 z-50 mt-2 w-48 overflow-hidden rounded-xl border border-white/10 bg-[#0d0b24] p-1.5 shadow-2xl shadow-black/50">
                      <Link
                        href={dashboardPath(user.role)}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-[12px] text-white/75 transition hover:bg-white/5 hover:text-white"
                      >
                        <LayoutDashboard className="size-3.5" />
                        Dashboard
                      </Link>

                      <Link
                        href="/dashboard/profile"
                        onClick={() => setMenuOpen(false)}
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
            </div>
          </header>

          <main className="min-w-0 flex-1">{children}</main>
        </div>
      </div>
    </div>
  )
}
