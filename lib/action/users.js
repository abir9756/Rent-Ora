
const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"

export const updateUserRole = async (userId, role) => {
  const res = await fetch(`${BASE_URL}/users/${userId}/role`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ role }),
  })

  if (!res.ok) {
    const message = await res.text().catch(() => "")
    throw new Error(message || `Failed to update user role (${res.status})`)
  }

  return res.json()
}

