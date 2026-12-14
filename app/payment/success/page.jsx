import { PaymentSuccessView } from "@/components/payment/payment-success-view"
import { dashboardPath, normalizeRole } from "@/lib/dashboard-routes"
import { getDashboardUser } from "@/lib/dashboard-session"
import { getPaymentMethod } from "@/lib/payment"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Payment Successful — RENTORA",
  description: "Your RENTORA rental payment was completed successfully.",
}

export default async function PaymentSuccessPage({ searchParams }) {
  const params = (await searchParams) ?? {}
  const user = await getDashboardUser()

  const rawAmount = params.amount
  const amount =
    rawAmount === undefined || rawAmount === "" ? null : Number(rawAmount)

  const details = {
    transactionId: params.trx || "TRX00000000000000",
    email: params.email || user?.email || "user@example.com",
    amount: Number.isFinite(amount) ? amount : null,
    method: getPaymentMethod(params.method),
    date: params.date || null,
  }

  return (
    <PaymentSuccessView
      details={details}
      dashboardHref={dashboardPath(normalizeRole(user?.role))}
    />
  )
}
