import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { auth } from "@/lib/auth"
import { normalizeRole } from "@/lib/dashboard-routes"

export async function getDashboardUser() {
  try {
    const session = await auth.api.getSession({ headers: await headers() })
    return session?.user ?? null
  } catch {
    return null
  }
}

export async function requireDashboardUser() {
  const user = await getDashboardUser()

  if (!user) {
    redirect("/signIn")
  }

  return user
}

// Only pass serializable, non-sensitive fields to client components.
export function toDashboardUser(user) {
  return {
    id: user.id,
    name: user.name ?? "",
    email: user.email ?? "",
    image: user.image ?? "",
    role: normalizeRole(user.role),
    phone: user.phone ?? "",
    address: user.address ?? "",
    bio: user.bio ?? "",
  }
}
