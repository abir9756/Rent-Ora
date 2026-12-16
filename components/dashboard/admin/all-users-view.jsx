"use client"

import { useState } from "react"
import { Menu } from "@base-ui/react/menu"
import {
  Check,
  ChevronDown,
  Download,
  ShieldCheck,
  Store,
  UserRound,
  Users,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { toast } from "@/components/ui/toast"
import { normalizeRole, roleLabels } from "@/lib/dashboard-routes"
import { updateUserRole } from "@/lib/action/users"
import { AdminPagination } from "@/components/dashboard/admin/admin-pagination"

const USERS_PER_PAGE = 5

const roleOptions = ["customer", "owner", "admin"]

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

function normalizeUsers(value) {
  if (Array.isArray(value)) return value
  if (Array.isArray(value?.users)) return value.users
  if (Array.isArray(value?.data?.users)) return value.data.users
  if (Array.isArray(value?.data)) return value.data
  return []
}

function getUserId(user) {
  return user?.id ?? user?._id ?? ""
}

function getUserRole(user) {
  const role = Array.isArray(user?.role) ? user.role[0] : user?.role
  return normalizeRole(role)
}

export function AllUsersView({ users, currentUserId, failed = false }) {
  const [list, setList] = useState(() => normalizeUsers(users))
  const [page, setPage] = useState(1)
  const [updatingId, setUpdatingId] = useState(null)

  const roleCounts = list.reduce(
    (counts, user) => {
      const role = getUserRole(user)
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

  const handleRoleChange = async (target, nextRole) => {
    const userId = getUserId(target)

    if (!userId) {
      toast.add({
        title: "Update failed",
        description:
          "This user is missing an id, so their role cannot be changed.",
        type: "error",
      })
      return
    }

    if (updatingId) return

    setUpdatingId(userId)

    try {
      await updateUserRole(userId, nextRole)

      setList((current) =>
        current.map((entry) =>
          getUserId(entry) === userId ? { ...entry, role: nextRole } : entry
        )
      )

      toast.add({
        title: "Role updated",
        description: `${target.name || target.email} is now ${roleLabels[nextRole]}.`,
        type: "success",
      })
    } catch (error) {
      toast.add({
        title: "Update failed",
        description:
          error instanceof Error
            ? error.message
            : "Something went wrong while updating the role.",
        type: "error",
      })
    } finally {
      setUpdatingId(null)
    }
  }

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
                    {failed ? "Could not load users." : "No users found."}
                  </td>
                </tr>
              ) : (
                visibleUsers.map((user, index) => {
                  const userId = getUserId(user)
                  const role = getUserRole(user)
                  const roleLabel = roleLabels[role] ?? "Customer"
                  const isSelf =
                    Boolean(currentUserId) && userId === currentUserId
                  const isUpdating = updatingId === userId

                  return (
                    <tr
                      key={userId || user.email}
                      className="border-b border-white/5 last:border-b-0"
                    >
                      <td className="px-4 py-3.5 text-[11px] text-white/35">
                        {startIndex + index + 1}
                      </td>

                      <td className="px-4 py-3.5 text-[11.5px] font-semibold whitespace-nowrap text-white">
                        {user.name || "—"}
                      </td>

                      <td className="px-4 py-3.5 text-[11px] whitespace-nowrap text-white/55">
                        {user.email || "—"}
                      </td>

                      <td className="px-4 py-3.5">
                        <span className="inline-flex flex-wrap items-center gap-1.5">
                          <span
                            className={cn(
                              "inline-flex rounded-full px-2.5 py-1 text-[9.5px] font-semibold",
                              roleStyles[roleLabel] ?? roleStyles.Customer
                            )}
                          >
                            {roleLabel}
                          </span>

                          {user.banned ? (
                            <span className="inline-flex rounded-full bg-rose-500/15 px-2.5 py-1 text-[9.5px] font-semibold text-rose-300">
                              Banned
                            </span>
                          ) : null}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 text-[11px] whitespace-nowrap text-white/55">
                        {formatRegistrationDate(
                          user.createdAt ?? user.registeredAt
                        )}
                      </td>

                      <td className="px-4 py-3.5">
                        <Menu.Root>
                          <Menu.Trigger
                            disabled={isUpdating}
                            aria-label={`Manage ${user.name || user.email || "user"}`}
                            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#12132e] px-3 py-1.5 text-[10px] font-medium text-white/70 transition outline-none hover:border-purple-500/50 hover:text-white disabled:cursor-not-allowed disabled:opacity-50 data-popup-open:border-purple-500/50 data-popup-open:text-white"
                          >
                            {isUpdating ? "Updating..." : "Manage"}
                            <ChevronDown className="size-3.5 text-white/40" />
                          </Menu.Trigger>

                          <Menu.Portal>
                            <Menu.Positioner
                              sideOffset={6}
                              align="end"
                              className="z-50"
                            >
                              <Menu.Popup className="min-w-44 rounded-lg border border-white/10 bg-[#12142e] p-1 shadow-xl shadow-black/40 outline-none">
                                <Menu.Group>
                                  <Menu.GroupLabel className="px-2.5 py-1.5 text-[9.5px] font-semibold tracking-wide text-white/35 uppercase">
                                    Change role
                                  </Menu.GroupLabel>

                                  {roleOptions.map((option) => (
                                    <Menu.Item
                                      key={option}
                                      disabled={
                                        isSelf ||
                                        Boolean(updatingId) ||
                                        option === role
                                      }
                                      onClick={() =>
                                        handleRoleChange(user, option)
                                      }
                                      className="flex cursor-pointer items-center justify-between gap-3 rounded-md px-2.5 py-2 text-[10.5px] font-semibold text-white/70 outline-none select-none data-highlighted:bg-purple-500/15 data-highlighted:text-white data-disabled:cursor-not-allowed data-disabled:opacity-40"
                                    >
                                      {roleLabels[option]}
                                      {option === role ? (
                                        <Check className="size-3.5 text-emerald-400" />
                                      ) : null}
                                    </Menu.Item>
                                  ))}
                                </Menu.Group>
                              </Menu.Popup>
                            </Menu.Positioner>
                          </Menu.Portal>
                        </Menu.Root>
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
