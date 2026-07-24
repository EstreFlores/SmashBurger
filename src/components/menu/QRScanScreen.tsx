"use client"

import { useEffect, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { Loader2, QrCode, Wifi } from "lucide-react"

interface Props {
  onDetected: (table: number) => void
}

export function QRScanScreen({ onDetected }: Props) {
  const [status, setStatus] = useState<"buscando" | "detectado">("buscando")
  const [table, setTable] = useState<number | null>(null)

  useEffect(() => {
    const timeout = setTimeout(() => {
      const mesa = 7
      setTable(mesa)
      setStatus("detectado")
    }, 1200)

    return () => clearTimeout(timeout)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-900 via-zinc-950 to-black text-white">
      <div className="mx-auto flex max-w-4xl flex-col gap-8 px-6 pb-16 pt-20">
        <div className="flex items-center gap-3 text-sm text-amber-200">
          <Badge variant="secondary" className="bg-white/10 text-white">
            Paso 1
          </Badge>
          Escaneando tu QR de mesa
        </div>
        <Card className="border-white/10 bg-white/5 text-white shadow-2xl backdrop-blur">
          <CardContent className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <CardTitle className="text-3xl">Detectando mesa</CardTitle>
              <CardDescription className="mt-3 text-zinc-200">
                Usamos la URL del QR para identificar tu mesa. Si no la detectamos, escribe el número manualmente.
              </CardDescription>

              <div className="mt-8 flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3 text-sm">
                {status === "buscando" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wifi className="h-4 w-4 text-emerald-400" />}
                {status === "buscando" ? "Conectando..." : `Mesa detectada: ${table}`}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-zinc-300">
                <span className="rounded-full bg-white/5 px-3 py-1">WiFi seguro</span>
                <span className="rounded-full bg-white/5 px-3 py-1">NFC listo</span>
                <span className="rounded-full bg-white/5 px-3 py-1">QR válido</span>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-[1fr_auto]">
                <input
                  type="number"
                  placeholder="Número de mesa manual"
                  onChange={(e) => setTable(parseInt(e.target.value, 10))}
                  className="h-11 rounded-lg bg-white/10 px-3 text-sm text-white outline-none ring-1 ring-white/15 transition focus:ring-2 focus:ring-amber-400/70"
                />
                <Button
                  disabled={!table}
                  onClick={() => table && onDetected(table)}
                  className="bg-amber-500 text-black hover:bg-amber-600"
                >
                  Continuar al menú
                </Button>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-orange-500 p-6 text-black shadow-lg">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.25),transparent_30%)]" />
              <div className="relative flex h-full flex-col justify-between gap-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-black/60">Flujo mesa</p>
                  <h3 className="text-2xl font-black leading-tight">Mesa inteligente</h3>
                  <p className="mt-2 text-sm text-black/80">
                    Asignamos los productos a tu cuenta de mesa. Puedes dividir la cuenta al pagar.
                  </p>
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-white/80 px-3 py-2 text-sm font-semibold">
                  <QrCode className="h-5 w-5" />
                  Coloca el QR frente a la cámara o usa el sticker NFC.
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}