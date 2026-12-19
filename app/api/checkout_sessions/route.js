import { NextResponse } from "next/server"
import { headers } from "next/headers"

import { getSession } from "@/lib/core/server"
import { getEquipmentById } from "@/lib/api/allEquipment"
import { isEquipmentApproved } from "@/lib/equipment-status"
import { stripe } from "@/lib/stripe"

// Fallback product used when the checkout form does not send an amount.
const DEFAULT_PRICE_ID = "price_1UmpLSJD3isd3Vcyj1noUyr1"

export async function POST(request) {
  try {
    const session = await getSession().catch(() => null)

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    if (session.user.role !== "customer") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const form = await request.formData().catch(() => null)

    const rawAmount = Number(form?.get("amount"))
    const amount =
      Number.isFinite(rawAmount) && rawAmount > 0
        ? Math.round(rawAmount * 100)
        : 0
    const equipmentName =
      String(form?.get("equipment") ?? "").trim() || "Rentora rental"

    const applicationId = String(form?.get("applicationId") ?? "").trim()
    const equipmentId = String(form?.get("equipmentId") ?? "").trim()
    const startDate = String(form?.get("startDate") ?? "").trim()
    const endDate = String(form?.get("endDate") ?? "").trim()
    const days = String(form?.get("days") ?? "").trim()
    const quantity = String(form?.get("quantity") ?? "").trim()

    if (equipmentId) {
      const equipment = await getEquipmentById(equipmentId).catch(() => null)

      if (!equipment || !isEquipmentApproved(equipment.status)) {
        return NextResponse.json(
          { error: "This equipment is not approved for rental yet." },
          { status: 403 }
        )
      }
    }

    // Metadata is what lets the backend mark the rental as confirmed once the
    // payment is verified. Empty values are skipped because Stripe rejects
    // them.
    const metadata = {
      userId: session?.user?.id ?? "",
      equipment: equipmentName,
      amount: String(
        Number.isFinite(rawAmount) && rawAmount > 0 ? rawAmount : ""
      ),
      ...(applicationId ? { applicationId } : {}),
      ...(equipmentId ? { equipmentId } : {}),
      ...(startDate ? { startDate } : {}),
      ...(endDate ? { endDate } : {}),
      ...(days ? { days } : {}),
      ...(quantity ? { quantity } : {}),
    }

    const headersList = await headers()
    const origin =
      headersList.get("origin") ??
      process.env.NEXT_PUBLIC_BETTER_AUTH_URL ??
      "http://localhost:3000"

    // Charge the amount the customer saw in the payment summary. The saved
    // price is only used when no amount is supplied.
    const lineItems =
      amount > 0
        ? [
            {
              price_data: {
                currency: "bdt",
                unit_amount: amount,
                product_data: { name: equipmentName },
              },
              quantity: 1,
            },
          ]
        : [{ price: DEFAULT_PRICE_ID, quantity: 1 }]

    const checkout = await stripe.checkout.sessions.create({
      line_items: lineItems,
      mode: "payment",
      customer_email: session?.user?.email,
      metadata,
      success_url: `${origin}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/payment`,
      integration_identifier: "rentora_web_001",
    })

    return NextResponse.redirect(checkout.url, 303)
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
