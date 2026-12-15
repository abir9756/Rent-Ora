const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"

// Sends the paid Checkout Session to the backend, which stores the payment
// record in MongoDB and marks the user as premium. The backend verifies the
// session with Stripe again, so calling this twice is safe (it is idempotent
// per sessionId).
export async function checkoutVerify(sessionId) {
  if (!sessionId) {
    throw new Error("A Stripe Checkout Session id is required.")
  }

  const res = await fetch(`${BASE_URL}/payments/checkout-verify`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ sessionId }),
    cache: "no-store",
  })

  const data = await res.json().catch(() => null)

  if (!res.ok || !data?.success) {
    throw new Error(
      data?.message || `Payment verification failed (${res.status})`
    )
  }

  return data
}
