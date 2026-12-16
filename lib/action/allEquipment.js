'use server'
import { protectedMutation } from "../core/server";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"

// const request = async (path, options) => {
//   const res = await fetch(`${BASE_URL}${path}`, options)

//   if (!res.ok) {
//     const message = await res.text().catch(() => "")
//     throw new Error(message || `Request failed (${res.status})`)
//   }

//   if (res.status === 204) {
//     return {}
//   }

//   return res.json().catch(() => ({}))
// }

// export const createEquipment = (data) =>

//   request("/allEquipment", {
//     method: "POST",
//     headers: {
//       "content-type": "application/json",
//     },
//     body: JSON.stringify(data),
//   })

export const createEquipment = async(data) =>{
  const api = `${BASE_URL}/allEquipment`
  const res = await protectedMutation(api, "POST" ,data )
  return res.json()
}

 

export const updateEquipment = async (equipmentId, data) => {
  if (!equipmentId) {
    throw new Error("Equipment ID is required");
  }

  const res = await fetch(
    `${BASE_URL}/allEquipment/${equipmentId}`,
    {
    method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message || "Failed to update equipment");
  }

  return result;
};

export const deleteEquipment = async (equipmentId) =>{
  console.log(equipmentId)
    const res = await fetch(`${BASE_URL}/allEquipment/${equipmentId}`, {
      method: "DELETE",
    })
 return res.json()
}

