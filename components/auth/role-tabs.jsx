import { ShieldCheck, UserRound, Users } from "lucide-react"

const roles = [
  { id: "customer", label: "Customer", icon: UserRound },
  { id: "owner", label: "Owner", icon: Users },
  { id: "admin", label: "Admin", icon: ShieldCheck },
]

export function RoleTabs({ role, setRole }) {
  return (
    <div className="mt-5 grid grid-cols-3 gap-1 rounded-lg border border-white/5 bg-[#0f0a24] p-1">
      {roles.map((item) => {
        const Icon = item.icon
        const active = role === item.id

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => setRole(item.id)}
            className={
              active
                ? "flex h-10 items-center justify-center gap-1.5 rounded-md bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] text-[11px] font-semibold text-white shadow-md shadow-purple-950/40"
                : "flex h-10 items-center justify-center gap-1.5 rounded-md text-[11px] font-medium text-white/55 transition hover:bg-white/5 hover:text-white"
            }
          >
            <Icon className="size-3.5" />
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
