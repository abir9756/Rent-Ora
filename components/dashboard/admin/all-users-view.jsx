"use client"

import { useState } from "react"
import {
  ChevronDown,
  Download,
  ShieldCheck,
  Store,
  UserRound,
  Users,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { normalizeRole, roleLabels } from "@/lib/dashboard-routes"
import { AdminPagination } from "@/components/dashboard/admin/admin-pagination"

const USERS_PER_PAGE = 5

const statConfig = [
  {
    key: "total",
    label: "Total Users",
    icon: Users,
    iconClass: "bg-[#7c3aed]/20 text-[#c4b5fd]",
  },
  {
    key: "customer",
    label: "Customers",
    icon: UserRound,
    iconClass: "bg-sky-500/15 text-sky-300",
  },
  {
    key: "owner",
    label: "Owners",
    icon: Store,
    iconClass: "bg-amber-400/15 text-amber-300",
  },
  {
    key: "admin",
    label: "Admins",
    icon: ShieldCheck,
    iconClass: "bg-emerald-500/15 text-emerald-300",
  },
]

const roleStyles = {
  Customer: "bg-[#2563eb] text-white",
  Owner: "bg-[#7c3aed] text-white",
  Admin: "bg-emerald-500 text-white",
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
})

function formatRegistrationDate(value) {
  if (!value) return "—"

  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? "—" : dateFormatter.format(date)
}

export function AllUsersView({ users = [] }) {
  const list = Array.isArray(users) ? users : []
  const [page, setPage] = useState(1)

  const roleCounts = list.reduce(
    (counts, user) => {
      const role = normalizeRole(user?.role)
      counts[role] = (counts[role] ?? 0) + 1
      return counts
    },
    { customer: 0, owner: 0, admin: 0 }
  )

  const stats = statConfig.map((stat) => ({
    ...stat,
    value: stat.key === "total" ? list.length : (roleCounts[stat.key] ?? 0),
  }))

  const totalPages = Math.max(1, Math.ceil(list.length / USERS_PER_PAGE))
  const currentPage = Math.min(Math.max(page, 1), totalPages)
  const startIndex = (currentPage - 1) * USERS_PER_PAGE
  const visibleUsers = list.slice(startIndex, startIndex + USERS_PER_PAGE)
  const endIndex = Math.min(startIndex + USERS_PER_PAGE, list.length)

  return (
    <div className="flex flex-col gap-4 pb-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-[24px] leading-tight font-bold text-white sm:text-[26px]">
            All Users
          </h1>
          <p className="mt-1 text-[11.5px] text-white/45">
            Manage all registered users on the platform.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] px-4 text-[11.5px] font-semibold text-white shadow-lg shadow-purple-950/40 transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
        >
          <Download className="size-3.5" />
          Export Data
        </button>
      </div>

      <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.label}
              className="flex items-center gap-3 rounded-2xl border border-purple-500/20 bg-[#0b0925]/95 p-3.5 shadow-[0_18px_50px_-40px_rgba(124,58,237,0.6)] sm:p-4"
            >
              <span
                className={cn(
                  "grid size-10 shrink-0 place-items-center rounded-xl",
                  stat.iconClass
                )}
              >
                <Icon className="size-5" />
              </span>

              <span className="min-w-0">
                <span className="block text-[20px] leading-none font-bold text-white">
                  {stat.value.toLocaleString("en-US")}
                </span>
                <span className="mt-1 block text-[10.5px] text-white/45">
                  {stat.label}
                </span>
              </span>
            </div>
          )
        })}
      </section>

      <section className="overflow-hidden rounded-2xl border border-purple-500/20 bg-[#0b0925] shadow-[0_20px_60px_-45px_rgba(124,58,237,0.45)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[840px] border-collapse text-left">
            <thead>
              <tr className="border-b border-white/5 text-[10.5px] font-medium text-white/40">
                <th className="w-12 px-4 py-3.5 font-medium">#</th>
                <th className="px-4 py-3.5 font-medium">Name</th>
                <th className="px-4 py-3.5 font-medium">Email</th>
                <th className="px-4 py-3.5 font-medium">Role</th>
                <th className="px-4 py-3.5 font-medium">Registration Date</th>
                <th className="px-4 py-3.5 font-medium">Actions</th>
              </tr>
            </thead>

            <tbody>
              {visibleUsers.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-10 text-center text-[11.5px] text-white/40"
                  >
                    No users found.
                  </td>
                </tr>
              ) : (
                visibleUsers.map((user, index) => {
                  const roleLabel = roleLabels[normalizeRole(user.role)]

                  return (
                    <tr
                      key={user._id ?? user.email}
                      className="border-b border-white/5 last:border-b-0"
                    >
                      <td className="px-4 py-3.5 text-[11px] text-white/35">
                        {startIndex + index + 1}
                      </td>

                      <td className="px-4 py-3.5 text-[11.5px] font-semibold whitespace-nowrap text-white">
                        {user.name}
                      </td>

                      <td className="px-4 py-3.5 text-[11px] whitespace-nowrap text-white/55">
                        {user.email}
                      </td>

                      <td className="px-4 py-3.5">
                        <span
                          className={cn(
                            "inline-flex rounded-full px-2.5 py-1 text-[9.5px] font-semibold",
                            roleStyles[roleLabel] ?? roleStyles.Customer
                          )}
                        >
                          {roleLabel}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 text-[11px] whitespace-nowrap text-white/55">
                        {formatRegistrationDate(
                          user.registeredAt ?? user.createdAt
                        )}
                      </td>

                      <td className="px-4 py-3.5">
                        <button
                          type="button"
                          className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#12132e] px-3 py-1.5 text-[10px] font-medium text-white/70 transition hover:border-purple-500/50 hover:text-white"
                        >
                          Manage
                          <ChevronDown className="size-3.5 text-white/40" />
                        </button>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        <AdminPagination
          page={currentPage}
          totalPages={totalPages}
          onPageChange={setPage}
          summary={
            list.length === 0
              ? "Showing 0 of 0 users"
              : `Showing ${startIndex + 1}–${endIndex} of ${list.length} users`
          }
        />
      </section>
    </div>
  )
}
