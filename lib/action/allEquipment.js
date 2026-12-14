const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"

const request = async (path, options) => {
  const res = await fetch(`${BASE_URL}${path}`, options)

  if (!res.ok) {
    const message = await res.text().catch(() => "")
    throw new Error(message || `Request failed (${res.status})`)
  }

  if (res.status === 204) {
    return {}
  }

  return res.json().catch(() => ({}))
}

export const createEquipment = (data) =>
  request("/allEquipment", {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
  })

export const updateEquipment = async (EquipmentId, data) =>{
 {const res = await fetch(`${BASE_URL}/allEquipment/${EquipmentId}`, {
    method: "PUT",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
  })  
 }}
export const deleteEquipment = async (EquipmentId) =>{
    const res = await fetch(`${BASE_URL}/allEquipment/${EquipmentId}`, {
      method: "DELETE",
    })
 return res.json()
}

