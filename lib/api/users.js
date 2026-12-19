import { headers } from "next/headers"
import { auth } from "../auth"
import { authFetch } from "@/lib/core/server"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"

export const getUserPremiumById = async (userId) => {
  const response = await authFetch(`${BASE_URL}/users/${userId}/premium`, "GET")

  if (!response.ok) {
    throw new Error(`Failed to load user premium status (${response.status})`)
  }

  return response.json()
}

export const getUser = async (query) => {
  const users = await auth.api.listUsers({
    query: {
      sortBy: "name", // The field to sort by.
      sortDirection: "desc", // The direction to sort by.
    },
    // This endpoint requires session cookies.
    headers: await headers(),
  })
  return users
}
