"use server"
import { authFetch, protectedMutation } from "../core/server"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"

export const applyForEquipment = async (applicationData) => {
  const api = `${BASE_URL}/applications`

  const res = await protectedMutation(api, "POST", applicationData)
  if (!res.ok) {
    const message = await res.text().catch(() => "")
    throw new Error(message || `Failed to submit application (${res.status})`)
  }

  return res.json()
}

export const getApplications = async (params = {}) => {
  const query = new URLSearchParams()

  if (params.userId) query.set("userId", params.userId)
  if (params.email) query.set("email", params.email)

  if (params.equipmentId) {
    query.set("equipmentId", params.equipmentId)
  }

  if (params.status) query.set("status", params.status)

  if (params.archived !== undefined) {
    query.set("archived", String(Boolean(params.archived)))
  }

  const queryString = query.toString()

  const api = queryString
    ? `${BASE_URL}/applications?${queryString}`
    : `${BASE_URL}/applications`

  const res = await authFetch(api, "GET")

  if (!res.ok) {
    throw new Error(`Failed to load applications (${res.status})`)
  }

  return res.json()
}

export const getApplicationCount = async (query = "") => {
  const api = query
    ? `${BASE_URL}/applications/count?${query}`
    : `${BASE_URL}/applications/count`
  const res = await authFetch(api, "GET")

  if (!res.ok) {
    throw new Error(`Failed to load application count (${res.status})`)
  }

  return res.json()
}

export const updateApplicationStatus = async (applicationId, data) => {
  const res = await protectedMutation(
    `${BASE_URL}/applications/${applicationId}`,
    "PATCH",
    data
  )

  if (!res.ok) {
    const message = await res.text().catch(() => "")
    throw new Error(
      message || `Failed to update application status (${res.status})`
    )
  }

  return res.json()
}
