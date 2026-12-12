export const DASHBOARD_ROLES = ["owner", "customer", "admin"]

export const roleLabels = {
  owner: "Owner",
  customer: "Customer",
  admin: "Admin",
}

export function normalizeRole(role) {
  const value = typeof role === "string" ? role.toLowerCase() : ""

  return DASHBOARD_ROLES.includes(value) ? value : "customer"
}

export function dashboardPath(role) {
  return `/dashboard/${normalizeRole(role)}`
}
