import { authFetch } from "@/lib/core/server"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"

export const getPayments = async ({ userId, email } = {}) => {
  const query = new URLSearchParams()

  if (userId) query.set("userId", userId)
  if (email) query.set("email", email)

  const queryString = query.toString()
  const url = queryString
    ? `${BASE_URL}/payments?${queryString}`
    : `${BASE_URL}/payments`

  const res = await authFetch(url, "GET")

  if (!res.ok) {
    throw new Error(`Failed to load payments (${res.status})`)
  }

  return res.json()
}
