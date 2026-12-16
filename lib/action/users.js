'use server'
import { protectedMutation } from "../core/server"

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"

export const updateUserRole = async (userId, role) => {
  const api = `${BASE_URL}/users/${userId}/role`
  const res = await protectedMutation(api,"PATCH",{ role })

  if (!res.ok) {
    const message = await res.text().catch(() => "")
    throw new Error(message || `Failed to update user role (${res.status})`)
  }

  return res.json()
}

