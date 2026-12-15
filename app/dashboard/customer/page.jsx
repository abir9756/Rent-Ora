import { redirect } from "next/navigation"

import { CustomerDashboard } from "@/components/dashboard/customer/customer-dashboard"
import { getApplications } from "@/lib/action/application"
import { getPayments } from "@/lib/api/payments"
import { dashboardPath } from "@/lib/dashboard-routes"
import { requireDashboardUser, toDashboardUser } from "@/lib/dashboard-session"
import { fromMinorUnits } from "@/lib/payment"

export const dynamic = "force-dynamic"

export default async function CustomerDashboardPage() {
  const user = toDashboardUser(await requireDashboardUser())

  if (user.role !== "customer") {
    redirect(dashboardPath(user.role))
  }

  const [rentalsResult, paymentsResult] = await Promise.allSettled([
    getApplications({ userId: user.id }),
    getPayments({ userId: user.id }),
  ])

  const rentals =
    rentalsResult.status === "fulfilled" && Array.isArray(rentalsResult.value)
      ? rentalsResult.value
      : []

  // "Total Spent" comes from the payments that actually went through, so it
  // matches what the customer was charged.
  let spent = null
  let paymentCount = null

  if (
    paymentsResult.status === "fulfilled" &&
    Array.isArray(paymentsResult.value)
  ) {
    const paidPayments = paymentsResult.value.filter((payment) => {
      const status = String(
        payment?.payment_status ?? payment?.status ?? ""
      ).toLowerCase()

      return status === "paid" || status === "complete"
    })

    spent = paidPayments.reduce(
      (sum, payment) =>
        sum + (fromMinorUnits(payment?.amount_total, payment?.currency) ?? 0),
      0
    )
    paymentCount = paidPayments.length
  }

  return (
    <CustomerDashboard
      user={user}
      rentals={rentals}
      spent={spent}
      paymentCount={paymentCount}
    />
  )
}
