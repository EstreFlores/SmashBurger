'use client'

import { useState } from "react"
import { EntryScreen } from "./EntryScreen"
import { QRScanScreen } from "./QRScanScreen"
import { CustomerDataScreen } from "./CustomerDataScreen"
import MenuView from "./MenuView"
import type { FlowContext } from "@/types/order"

type Screen = "entry" | "qr_scan" | "customer_data" | "menu"

export default function Cliente() {
  const [screen, setScreen] = useState<Screen>("entry")
  const [context, setContext] = useState<FlowContext | null>(null)

  if (screen === "entry") {
    return (
      <EntryScreen
        onSelectFlow={(flow) =>
          setScreen(flow === "mesa" ? "qr_scan" : "customer_data")
        }
      />
    )
  }

  if (screen === "qr_scan") {
    return (
      <QRScanScreen
        onDetected={(table) => {
          setContext({ type: "mesa", table })
          setScreen("menu")
        }}
      />
    )
  }

  if (screen === "customer_data") {
    return (
      <CustomerDataScreen
        onComplete={(data) => {
          setContext({ type: "casa", customerData: data })
          setScreen("menu")
        }}
      />
    )
  }

  if (screen === "menu" && context) {
    return <MenuView context={context} />
  }

  return null
}
