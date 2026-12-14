"use client"

import {
  ChevronDown,
  Download,
  ShieldCheck,
  Store,
  UserRound,
  Users,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { AdminPagination } from "@/components/dashboard/admin/admin-pagination"

const stats = [
  {
    label: "Total Users",
    value: "1,248",
    icon: Users,
    iconClass: "bg-[#7c3aed]/20 text-[#c4b5fd]",
  },
  {
    label: "Customers",
    value: "892",
    icon: UserRound,
    iconClass: "bg-sky-500/15 text-sky-300",
  },
  {
    label: "Owners",
    value: "248",
    icon: Store,
    iconClass: "bg-amber-400/15 text-amber-300",
  },
  {
    label: "Admins",
    value: "108",
    icon: ShieldCheck,
    iconClass: "bg-emerald-500/15 text-emerald-300",
  },
]

const users = [
  {
    _id: "user-1",
    name: "Abir Hasan",
    email: "abir@example.com",
    role: "Customer",
    registeredAt: "Dec 10, 2025",
  },
  {
    _id: "user-2",
    name: "Sarah Ahmed",
    email: "sarah@example.com",
    role: "Owner",
    registeredAt: "Dec 09, 2025",
  },
  {
    _id: "user-3",
    name: "Rakib Hossain",
    email: "rakib@example.com",
    role: "Admin",
    registeredAt: "Dec 08, 2025",
  },
  {
    _id: "user-4",
    name: "Nusrat Jahan",
    email: "nusrat@example.com",
    role: "Customer",
    registeredAt: "Dec 07, 2025",
  },
  {
    _id: "user-5",
    name: "Tanvir Islam",
    email: "tanvir@example.com",
    role: "Owner",
    registeredAt: "Dec 06, 2025",
  },
]

const roleStyles = {
  Customer: "bg-[#2563eb] text-white",
  Owner: "bg-[#7c3aed] text-white",
  Admin: "bg-emerald-500 text-white",
}

export function AllUsersView() {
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
                  {stat.value}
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
              {users.map((user, index) => (
                <tr
                  key={user._id}
                  className="border-b border-white/5 last:border-b-0"
                >
                  <td className="px-4 py-3.5 text-[11px] text-white/35">
                    {index + 1}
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
                        roleStyles[user.role] ?? roleStyles.Customer
                      )}
                    >
                      {user.role}
                    </span>
                  </td>

                  <td className="px-4 py-3.5 text-[11px] whitespace-nowrap text-white/55">
                    {user.registeredAt}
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
              ))}
            </tbody>
          </table>
        </div>

        <AdminPagination
          summary="Showing 1–5 of 1,248 users"
          pages={[1, 2, 3, "…", 250]}
          current={2}
        />
      </section>
    </div>
  )
}
