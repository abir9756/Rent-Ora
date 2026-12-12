import { CircleCheck } from "lucide-react"

const conditions = [
  "Equipment must be returned in the same condition.",
  "Late return may incur additional charges.",
  "Damage beyond normal wear and tear will be charged.",
  "Cancellation is allowed up to 24 hours before pickup.",
]

export function RentalTermsCard() {
  return (
    <section className="rentora-card rounded-2xl p-4">
      <h2 className="text-[14.5px] font-semibold text-white">
        Rental Terms &amp; Conditions
      </h2>

      <ul className="mt-3 flex flex-col gap-2.5">
        {conditions.map((condition) => (
          <li
            key={condition}
            className="flex items-start gap-2 text-[11.5px] leading-5 text-white/55"
          >
            <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-[#7c3aed]/25 text-[#c4b5fd]">
              <CircleCheck className="size-3" />
            </span>
            {condition}
          </li>
        ))}
      </ul>
    </section>
  )
}
