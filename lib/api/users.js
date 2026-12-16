import { headers } from "next/headers"
import { auth } from "../auth"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"


export const getUserPremiumById = async(userId) =>{
    const response = await fetch(`${BASE_URL}/users/${userId}/premium`)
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
});
return users;
  // const res = await fetch(`${BASE_URL}/users?${query}`, {
  //   cache: "no-store",
  // })

  // if (!res.ok) {
  //   throw new Error(`Failed to load jobs (${res.status})`)
  // }

  // return res.json()
}
