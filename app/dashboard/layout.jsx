import { Toaster } from "@/components/ui/toast"
import { DashboardShell } from "@/components/dashboard/shared/dashboard-shell"
import { requireDashboardUser, toDashboardUser } from "@/lib/dashboard-session"

export const dynamic = "force-dynamic"

const DashboardLayout = async ({ children }) => {
  const user = toDashboardUser(await requireDashboardUser())

  return (
    <>
      <DashboardShell user={user}>{children}</DashboardShell>
      <Toaster />
    </>
  )
}

export default DashboardLayout
