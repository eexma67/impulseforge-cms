import type { Metadata } from "next"
import "./globals.css"
import { Toaster } from "react-hot-toast"

export const metadata: Metadata = {
  title: { default: "ImpulseForge — FPGA & RFSoC DSP Consultancy", template: "%s | ImpulseForge" },
  description: "Expert FPGA and RFSoC digital signal processing consultancy.",
  keywords: ["FPGA", "RFSoC", "DSP", "Xilinx", "AMD", "Signal Processing"],
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: "ImpulseForge",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="grid-bg min-h-screen">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: { background: "#0a1414", color: "#c8ded8", border: "1px solid rgba(0,255,136,0.2)" },
          }}
        />
      </body>
    </html>
  )
}
