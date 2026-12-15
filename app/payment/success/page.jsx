import { redirect } from "next/navigation"

import { PaymentSuccessView } from "@/components/payment/payment-success-view"
import { checkoutVerify } from "@/lib/action/payment"
import { getSession } from "@/lib/core/server"
import { dashboardPath, normalizeRole } from "@/lib/dashboard-routes"
import {
  formatAmount,
  formatCurrencyAmount,
  getPaymentMethod,
} from "@/lib/payment"
import { stripe } from "@/lib/stripe"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Payment Successful — RENTORA",
  description: "Your RENTORA rental payment was completed successfully.",
}

export default async function PaymentSuccessPage({ searchParams }) {
  const { session_id, ...query } = (await searchParams) ?? {}

  // Direct visits without a Checkout Session id still render the receipt from
  // the query string (trx, email, amount, method, date).
  if (!session_id) {
    const session = await getSession().catch(() => null)
    const rawAmount = query.amount
    const amount =
      rawAmount === undefined || rawAmount === "" ? null : Number(rawAmount)

    return (
      <PaymentSuccessView
        details={{
          transactionId: query.trx ?? "",
          email: query.email || session?.user?.email || "",
          amountLabel: Number.isFinite(amount)
            ? formatCurrencyAmount(amount, "bdt")
            : null,
          method: getPaymentMethod(query.method),
          date: query.date || null,
        }}
        dashboardHref={dashboardPath(normalizeRole(session?.user?.role))}
      />
    )
  }

  const {
    status,
    payment_status,
    customer_email,
    customer_details,
    amount_total,
    currency,
    payment_intent,
    payment_method_types,
    created,
  } = await stripe.checkout.sessions.retrieve(session_id, {
    expand: ["line_items", "payment_intent"],
  })

  if (status === "open") {
    return redirect("/")
  }

  if (status !== "complete" || payment_status !== "paid") {
    return redirect("/payment")
  }

  try {
    await checkoutVerify(session_id)
  } catch (error) {
    console.error("Could not verify checkout session", error)
  }

  const session = await getSession().catch(() => null)
  const paymentIntentId =
    typeof payment_intent === "string" ? payment_intent : payment_intent?.id

  const details = {
    transactionId: paymentIntentId ?? session_id,
    email:
      customer_email ?? customer_details?.email ?? session?.user?.email ?? "",
    amountLabel: formatAmount(amount_total, currency),
    method: getPaymentMethod(payment_method_types?.[0] || "card"),
    date: created ? new Date(created * 1000).toISOString() : null,
  }

  return (
    <PaymentSuccessView
      details={details}
      dashboardHref={dashboardPath(normalizeRole(session?.user?.role))}
    />
  )
}
