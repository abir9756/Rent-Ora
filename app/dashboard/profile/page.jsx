import { ProfileView } from "@/components/dashboard/profile/profile-view"
import { getApplicationCount } from "@/lib/action/application"
import { requireDashboardUser, toDashboardUser } from "@/lib/dashboard-session"

export const dynamic = "force-dynamic"

export default async function ProfilePage() {
  const user = toDashboardUser(await requireDashboardUser())

  let rentalCount = 0

  try {
    const result = await getApplicationCount(
      new URLSearchParams({ userId: user.id }).toString()
    )

    if (Number.isFinite(Number(result?.count))) {
      rentalCount = Number(result.count)
    }
  } catch {
    rentalCount = 0
  }

  return <ProfileView user={user} rentalCount={rentalCount} />
}
