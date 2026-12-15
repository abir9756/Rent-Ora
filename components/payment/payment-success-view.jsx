import Link from "next/link"
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Home,
  ReceiptText,
} from "lucide-react"

import {
  formatCurrencyAmount,
  formatPaymentDateTime,
  getPaymentMethod,
} from "@/lib/payment"
import { CopyButton } from "@/components/payment/copy-button"
import { PaymentMethodIcon } from "@/components/payment/payment-logos"
import { PaymentShell } from "@/components/payment/payment-shell"

const confetti = [
  { left: "8%", top: "18%", rotate: -24, color: "#f472b6", w: 10, h: 4 },
  { left: "16%", top: "44%", rotate: 18, color: "#38bdf8", w: 9, h: 4 },
  { left: "12%", top: "70%", rotate: -12, color: "#fbbf24", w: 9, h: 3 },
  { left: "26%", top: "8%", rotate: 40, color: "#34d399", w: 4, h: 4 },
  { left: "30%", top: "80%", rotate: 8, color: "#a78bfa", w: 10, h: 4 },
  { left: "40%", top: "4%", rotate: -36, color: "#f472b6", w: 4, h: 4 },
  { left: "58%", top: "6%", rotate: 24, color: "#38bdf8", w: 9, h: 4 },
  { left: "68%", top: "18%", rotate: -18, color: "#fbbf24", w: 10, h: 4 },
  { left: "78%", top: "38%", rotate: 12, color: "#f472b6", w: 4, h: 4 },
  { left: "88%", top: "20%", rotate: 32, color: "#34d399", w: 9, h: 4 },
  { left: "84%", top: "66%", rotate: -28, color: "#38bdf8", w: 9, h: 4 },
  { left: "72%", top: "82%", rotate: 16, color: "#a78bfa", w: 4, h: 4 },
  { left: "54%", top: "88%", rotate: -8, color: "#fbbf24", w: 9, h: 3 },
  { left: "18%", top: "30%", rotate: 48, color: "#a78bfa", w: 3, h: 3 },
]

function DetailRow({ label, children, action }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
      <dt className="shrink-0 text-[10.5px] text-white/40">{label}</dt>
      <dd className="flex min-w-0 items-center justify-end gap-2 text-right text-[10.5px] font-medium text-white/85">
        <span className="min-w-0 truncate">{children}</span>
        {action}
      </dd>
    </div>
  )
}

// Presentational only: the server page verifies the Stripe Checkout Session and
// passes the final receipt details in.
export function PaymentSuccessView({ details, dashboardHref }) {
  const method = getPaymentMethod(details?.method?.id)
  const transactionId = details?.transactionId ?? ""
  const email = details?.email ?? ""

  return (
    <PaymentShell
      headerRight={
        <Link
          href={dashboardHref}
          className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#c4b5fd] transition hover:text-white"
        >
          <Home className="size-3.5" />
          Go to Dashboard
        </Link>
      }
    >
      <div className="relative px-5 pt-6 pb-7 sm:px-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-16 size-52 rounded-full bg-[#7c3aed]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -bottom-24 size-48 rounded-full bg-[#4c1d95]/40 blur-3xl"
        />

        <div className="relative flex flex-col items-center">
          <div className="relative grid h-[150px] w-full place-items-center">
            <span
              aria-hidden="true"
              className="absolute size-[180px] rounded-full bg-emerald-400/15 blur-3xl"
            />

            {confetti.map((piece, index) => (
              <span
                key={index}
                aria-hidden="true"
                className="absolute rounded-full"
                style={{
                  left: piece.left,
                  top: piece.top,
                  width: `${piece.w}px`,
                  height: `${piece.h}px`,
                  backgroundColor: piece.color,
                  transform: `rotate(${piece.rotate}deg)`,
                }}
              />
            ))}

            <span className="relative grid size-[104px] place-items-center rounded-full bg-gradient-to-br from-[#6ee7b7] to-[#10b981] shadow-[0_0_55px_rgba(52,211,153,0.45)] ring-8 ring-emerald-400/10">
              <Check className="size-12 text-[#043b2c]" strokeWidth={3.5} />
            </span>
          </div>

          <h1 className="mt-5 text-center text-[26px] leading-tight font-bold text-white sm:text-[28px]">
            Payment Successful!
          </h1>
          <p className="mt-2 text-center text-[12px] text-white/50">
            Your rental has been confirmed.
          </p>
        </div>

        <section className="relative mt-6 rounded-2xl border border-white/10 bg-[#0d0a24] p-4">
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg bg-[#7c3aed]/25 text-[#c4b5fd]">
              <ReceiptText className="size-4" />
            </span>
            <h2 className="text-[13px] font-semibold text-white">
              Transaction Details
            </h2>
          </div>

          <dl className="mt-3 divide-y divide-white/5">
            <DetailRow
              label="Transaction ID"
              action={
                transactionId ? (
                  <CopyButton
                    value={transactionId}
                    label="Copy transaction ID"
                  />
                ) : null
              }
            >
              <span className="font-semibold text-white">
                {transactionId ? `#${transactionId}` : "—"}
              </span>
            </DetailRow>

            <DetailRow
              label="Email"
              action={
                email ? <CopyButton value={email} label="Copy email" /> : null
              }
            >
              {email || "—"}
            </DetailRow>

            <DetailRow label="Amount Paid">
              <span className="font-semibold text-white">
                {details?.amountLabel ?? "—"}
              </span>
            </DetailRow>

            <DetailRow label="Payment Method">
              <span className="inline-flex items-center gap-1.5">
                <PaymentMethodIcon methodId={method.id} className="size-4" />
                {method.label}
              </span>
            </DetailRow>

            <DetailRow label="Date &amp; Time">
              {formatPaymentDateTime(details?.date)}
            </DetailRow>
          </dl>
        </section>

        <div className="relative mt-4 flex items-start gap-3 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-3.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-emerald-400/20 text-emerald-300">
            <CheckCircle2 className="size-4" />
          </span>

          <div>
            <p className="text-[11.5px] font-semibold text-white">
              Thank you for choosing Rentora!
            </p>
            <p className="mt-0.5 text-[10px] leading-4 text-white/45">
              You can now continue renting your favorite equipment.
            </p>
          </div>
        </div>

        <div className="relative mt-6 flex justify-center">
          <Link
            href={dashboardHref}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#a855f7] px-8 text-[12px] font-semibold text-white shadow-lg shadow-purple-950/50 transition hover:from-[#8b5cf6] hover:to-[#c084fc]"
          >
            Go to Dashboard
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </PaymentShell>
  )
}
