import { Geist_Mono, Poppins } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import Navbar from "@/components/home/navbar"
import { Toaster } from "@/components/ui/toast"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata = {
  title: "RENTORA — Premium Equipment Rental Platform",
  description:
    "Find and rent high-quality construction, photography, vehicle, agriculture, and event equipment for your next project.",
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "scroll-smooth antialiased",
        fontMono.variable,
        "font-sans",
        poppins.variable
      )}
    >
      <body>
        <Navbar />

        <ThemeProvider>{children}</ThemeProvider>
      <Toaster />

      </body>
    </html>
  )
}
