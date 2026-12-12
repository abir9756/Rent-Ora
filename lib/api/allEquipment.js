const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"

export const getEquipment = async (query) => {
  const res = await fetch(`${BASE_URL}/allEquipment?${query}`, { cache: "no-store" })

  if (!res.ok) {
    throw new Error(`Failed to load jobs (${res.status})`)
  }

  return res.json()
}

// export const getEquipmentById = async (jobId) => {
//   const res = await fetch(`${BASE_URL}/jobs/${jobId}`, { cache: "no-store" })

//   if (!res.ok) {
//     throw new Error(`Failed to load job (${res.status})`)
//   }

//   return res.json()
// }