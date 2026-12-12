import { ProfileView } from "@/components/dashboard/profile/profile-view"
import { requireDashboardUser, toDashboardUser } from "@/lib/dashboard-session"

export const dynamic = "force-dynamic"

export default async function ProfilePage() {
  const user = toDashboardUser(await requireDashboardUser())

  return <ProfileView user={user} />
}
