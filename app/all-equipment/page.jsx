import { EquipmentPage } from "@/components/all-equipment/equipment-page"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "All Equipment — RENTORA",
  description:
    "Browse construction, photography, transport, agriculture and electronics equipment available to rent on RENTORA.",
}

export default function AllEquipmentRoute() {
  return <EquipmentPage />
}
