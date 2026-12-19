"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  ArrowRight,
  Heart,
  Search,
  Menu,
  X,
  LayoutDashboard,
  LogOut,
  UserRound,
} from "lucide-react"
import { authClient } from "@/lib/auth-client"
import { useFavorites } from "@/lib/favorites"
import { UserMenu } from "@/components/home/user-menu"
import { UserAvatar } from "@/components/dashboard/shared/user-avatar"
import {
  dashboardPath,
  normalizeRole,
  roleLabels,
} from "@/lib/dashboard-routes"

const navItems = [
  { name: "Home", href: "/" },
  { name: "All Equipment", href: "/all-equipment" },
  { name: "About Us", href: "/about" },
  { name: "How It Works", href: "/how-it-works" },
  { name: "Contact", href: "/contact" },
]

export default function Navbar() {
  const { data: session } = authClient.useSession()
  const user = session?.user ?? null
  const { favorites, ready: favoritesReady } = useFavorites()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState("")
  const searchRef = useRef(null)
  const pathname = usePathname()
  const router = useRouter()

  // Dismiss the expanded search field when clicking outside of it.
  useEffect(() => {
    if (!searchOpen) {
      return
    }

    const handlePointerDown = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen(false)
      }
    }

    document.addEventListener("mousedown", handlePointerDown)

    return () => document.removeEventListener("mousedown", handlePointerDown)
  }, [searchOpen])

  const isActive = (href) =>
    pathname === href ||
    (href === "/all-equipment" && pathname === "/allEquipment")

  if (
    pathname.startsWith("/payment") ||
    pathname === "/signIn" ||
    pathname === "/signUp" ||
    pathname === "/unauthorized" ||
    pathname.startsWith("/dashboard")
  ) {
    return null
  }

  const role = normalizeRole(user?.role)

  const handleSignOut = async () => {
    await authClient.signOut()
  }

  const handleSearchSubmit = (event) => {
    event.preventDefault()

    const term = query.trim()

    setSearchOpen(false)
    setMobileMenuOpen(false)
    router.push(
      term
        ? `/all-equipment?search=${encodeURIComponent(term)}`
        : "/all-equipment"
    )
  }

  const openSearch = () => {
    const currentSearch = new URLSearchParams(window.location.search).get(
      "search"
    )

    setQuery(currentSearch ?? "")
    setSearchOpen(true)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#080B24]/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-[76px] max-w-[1600px] items-center justify-between px-5 md:px-8 lg:px-12">
        {/* Logo */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div className="relative flex h-10 w-10 items-center justify-center">
            <svg
              viewBox="0 0 48 48"
              className="h-full w-full drop-shadow-[0_0_12px_rgba(124,58,237,0.6)]"
              fill="none"
            >
              <path
                d="M24 2L44 13V35L24 46L4 35V13L24 2Z"
                fill="url(#rentora-gradient)"
              />
              <path d="M24 2V24L44 13L24 2Z" fill="#C084FC" />
              <path d="M24 24L44 13V35L24 46V24Z" fill="#6D28D9" />
              <path d="M24 24L4 13V35L24 46V24Z" fill="#9333EA" />
              <path
                d="M24 13L34 18.5V29.5L24 35L14 29.5V18.5L24 13Z"
                fill="#080B24"
              />
              <defs>
                <linearGradient
                  id="rentora-gradient"
                  x1="4"
                  y1="2"
                  x2="44"
                  y2="46"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#C084FC" />
                  <stop offset="1" stopColor="#6D28D9" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-white">
              RENTORA
            </h1>
            <p className="hidden text-[10px] tracking-wide text-gray-400 lg:block">
              Access equipment. Unlock possibilities.
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex xl:gap-9">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`relative py-7 text-sm font-medium transition-colors duration-300 ${
                isActive(item.href)
                  ? "text-white"
                  : "text-gray-300 hover:text-purple-400"
              }`}
            >
              {item.name}

              <span
                className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-purple-500 transition-all duration-300 ${
                  isActive(item.href) ? "w-full" : "w-0"
                }`}
              />
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="hidden items-center gap-4 md:flex">
          {searchOpen ? (
            <form
              ref={searchRef}
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-1.5 rounded-full border border-purple-500/40 bg-white/5 py-1 pr-1 pl-3"
            >
              <Search size={16} className="shrink-0 text-purple-300" />

              <input
                type="search"
                name="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    setSearchOpen(false)
                  }
                }}
                autoFocus
                placeholder="Search equipment..."
                aria-label="Search equipment"
                className="w-[140px] bg-transparent text-sm text-white outline-none placeholder:text-white/30 lg:w-[220px]"
              />

              <button
                type="submit"
                aria-label="Submit search"
                className="grid size-7 shrink-0 place-items-center rounded-full bg-purple-600 text-white transition hover:bg-purple-500"
              >
                <ArrowRight size={15} />
              </button>

              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="grid size-7 shrink-0 place-items-center rounded-full text-white/50 transition hover:bg-white/10 hover:text-white"
              >
                <X size={15} />
              </button>
            </form>
          ) : (
            <button
              type="button"
              onClick={openSearch}
              aria-label="Open search"
              aria-expanded={searchOpen}
              className="rounded-full p-2 text-white transition hover:bg-white/10 hover:text-purple-400"
            >
              <Search size={21} />
            </button>
          )}

          {user && role === "customer" ? (
            <Link
              href="/dashboard/customer/favorites"
              aria-label="View favorites"
              className="relative rounded-full p-2 text-white transition hover:bg-white/10 hover:text-purple-400"
            >
              <Heart size={21} />
              {favoritesReady && favorites.length > 0 ? (
                <span className="absolute top-0 right-0 grid h-4 min-w-4 place-items-center rounded-full bg-purple-600 px-1 text-[9px] font-bold text-white">
                  {favorites.length > 99 ? "99+" : favorites.length}
                </span>
              ) : null}
            </Link>
          ) : null}

          {user ? (
            <UserMenu user={{ ...user, role }} />
          ) : (
            <>
              <Link
                href="/signIn"
                className="rounded-full border border-purple-500/70 px-6 py-2 text-sm font-semibold text-white transition hover:bg-purple-600/20"
              >
                Login
              </Link>

              <Link
                href="/signUp"
                className="rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-purple-900/30 transition hover:scale-105 hover:shadow-purple-500/30"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded-lg p-2 text-white transition hover:bg-white/10 lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="max-h-[calc(100svh-76px)] overflow-y-auto border-t border-white/10 bg-[#0B0E2A] px-5 py-5 shadow-2xl lg:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`rounded-lg px-4 py-3 text-sm font-medium transition ${
                  isActive(item.href)
                    ? "bg-purple-600/20 text-purple-400"
                    : "text-gray-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.name}
              </Link>
            ))}

            <div className="my-2 border-t border-white/10" />

            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/5 py-2 pr-2 pl-4"
            >
              <Search size={18} className="shrink-0 text-purple-300" />

              <input
                type="search"
                name="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search equipment..."
                aria-label="Search equipment"
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
              />

              <button
                type="submit"
                aria-label="Search"
                className="grid size-8 shrink-0 place-items-center rounded-md bg-purple-600 text-white transition hover:bg-purple-500"
              >
                <ArrowRight size={16} />
              </button>
            </form>

            {user ? (
              <>
                <Link
                  href={dashboardPath(role)}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5"
                >
                  <UserAvatar name={user.name} image={user.image} size={38} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-white">
                      {user.name}
                    </span>
                    <span className="block text-[10px] text-white/40">
                      {roleLabels[role]} · View dashboard
                    </span>
                  </span>
                  <LayoutDashboard size={16} className="text-white/50" />
                </Link>

                <Link
                  href="/dashboard/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-white/80 hover:bg-white/5"
                >
                  <UserRound size={18} />
                  My Profile
                </Link>

                {role === "customer" ? (
                  <Link
                    href="/dashboard/customer/favorites"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-white/80 hover:bg-white/5"
                  >
                    <Heart size={18} />
                    Favorites
                    {favoritesReady && favorites.length > 0 ? (
                      <span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-purple-600/40 px-1.5 text-[10px] font-semibold text-[#e9d5ff]">
                        {favorites.length}
                      </span>
                    ) : null}
                  </Link>
                ) : null}

                <button
                  onClick={async () => {
                    setMobileMenuOpen(false)
                    await handleSignOut()
                  }}
                  className="flex items-center gap-3 rounded-lg px-4 py-3 text-left text-sm text-red-400 hover:bg-red-500/10"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-3 pt-2">
                <Link
                  href="/signIn"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-full border border-purple-500/70 py-3 text-center text-sm font-semibold text-white"
                >
                  Login
                </Link>

                <Link
                  href="/signUp"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-full bg-gradient-to-r from-violet-600 to-purple-600 py-3 text-center text-sm font-semibold text-white"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
