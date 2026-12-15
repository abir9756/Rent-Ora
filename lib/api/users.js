const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"


export const getUserPremiumById = async(userId) =>{
    const response = await fetch(`${BASE_URL}/users/${userId}/premium`)
    return response.json()
}

export const getUser = async (query) => {
  const res = await fetch(`${BASE_URL}/users?${query}`, {
    cache: "no-store",
  })

  if (!res.ok) {
    throw new Error(`Failed to load jobs (${res.status})`)
  }

  return res.json()
}
