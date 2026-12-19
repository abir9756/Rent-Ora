"use server"

import { authFetch, getSession, protectedMutation } from "../core/server"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"

const getErrorMessage = async (res, fallback) => {
  const message = await res.text().catch(() => "")
  return message || `${fallback} (${res.status})`
}

export const createEquipment = async (data) => {
  const api = `${BASE_URL}/allEquipment`
  const res = await protectedMutation(api, "POST", data)

  if (!res.ok) {
    throw new Error(await getErrorMessage(res, "Failed to create equipment"))
  }

  return res.json()
}

export const getFavorites = async () => {
  const session = await getSession()

  if (!session?.user || session.user.role !== "customer") {
    return []
  }

  const res = await authFetch(`${BASE_URL}/allEquipment/favorites`, "GET")

  if (!res.ok) {
    throw new Error(await getErrorMessage(res, "Failed to load favorites"))
  }

  const data = await res.json()
  return Array.isArray(data) ? data : []
}

export const saveFavorite = async (equipmentId) => {
  if (!equipmentId) {
    throw new Error("Equipment ID is required")
  }

  const res = await protectedMutation(
    `${BASE_URL}/allEquipment/favorites`,
    "POST",
    { equipmentId: String(equipmentId) }
  )

  if (!res.ok) {
    throw new Error(await getErrorMessage(res, "Failed to save favorite"))
  }

  return res.json()
}

export const addFavorite = async (equipmentId) => {
  return saveFavorite(equipmentId)
}

export const deleteFavorite = async (equipmentId) => {
  if (!equipmentId) {
    throw new Error("Equipment ID is required")
  }

  const res = await protectedMutation(
    `${BASE_URL}/allEquipment/favorites/${encodeURIComponent(String(equipmentId))}`,
    "DELETE"
  )

  if (!res.ok) {
    throw new Error(await getErrorMessage(res, "Failed to remove favorite"))
  }

  return res.json().catch(() => ({ deletedCount: 0 }))
}

export const getEquipmentByEmail = async (email) => {
  if (!email) {
    return []
  }

  const res = await authFetch(
    `${BASE_URL}/allEquipment/owner/${encodeURIComponent(email)}`,
    "GET"
  )

  if (!res.ok) {
    throw new Error(await getErrorMessage(res, "Failed to load equipment"))
  }

  return res.json()
}

export const updateEquipment = async (equipmentId, data) => {
  if (!equipmentId) {
    throw new Error("Equipment ID is required")
  }

  const res = await protectedMutation(
    `${BASE_URL}/allEquipment/${equipmentId}`,
    "PATCH",
    data
  )

  if (!res.ok) {
    throw new Error(await getErrorMessage(res, "Failed to update equipment"))
  }

  return res.json()
}

export const deleteEquipment = async (equipmentId) => {
  const id =
    typeof equipmentId === "object"
      ? equipmentId?._id || equipmentId?.id
      : equipmentId

  if (!id) {
    throw new Error("Equipment ID is required")
  }

  const res = await protectedMutation(
    `${BASE_URL}/allEquipment/${id}`,
    "DELETE"
  )

  if (!res.ok) {
    throw new Error(await getErrorMessage(res, "Failed to delete equipment"))
  }

  return res.json().catch(() => ({}))
}
