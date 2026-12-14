


const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"

export const getEquipment = async (query) => {
  const res = await fetch(`${BASE_URL}/allEquipment?${query}`, {
    cache: "no-store",
  })

  if (!res.ok) {
    throw new Error(`Failed to load jobs (${res.status})`)
  }

  return res.json()
}

export const getEquipmentById = async (id) => {
  const res = await fetch(`${BASE_URL}/allEquipment/${id}`, {
    cache: "no-store",
  })

  if (res.status === 404) {
    return null
  }

  if (!res.ok) {
    throw new Error(`Failed to load equipment (${res.status})`)
  }

  const body = await res.text()

  if (!body) {
    return null
  }

  try {
    return JSON.parse(body)
  } catch {
    return null
  }
}




export const getEquipmentByEmail = async (email) => {
  
  console.log(email)
  const res = await fetch(`${BASE_URL}/allEquipment/owner/${email}`)

  console.log(res)
  if (!res.ok) {
    throw new Error(data?.message || `Failed to load equipment (${res.status})`);
  }

  return res.json()
}
