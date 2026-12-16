export const EQUIPMENT_STATUS = {
  PENDING: "Pending",
  APPROVED: "Approved",
  REJECTED: "Rejected",
}

export function isEquipmentApproved(status) {
  const normalized = String(status ?? "")
    .trim()
    .toLowerCase()

  return normalized === "approved" || normalized === "available"
}

export function isEquipmentPending(status) {
  const normalized = String(status ?? "")
    .trim()
    .toLowerCase()

  return normalized === "" || normalized === "pending"
}

export function isEquipmentRejected(status) {
  const normalized = String(status ?? "")
    .trim()
    .toLowerCase()

  return normalized === "rejected"
}
