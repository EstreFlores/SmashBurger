"use client"

import { Sparkles, UtensilsCrossed, Home, ScanLine } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"

interface Props {
  onSelectFlow: (flow: "mesa" | "casa") => void
}

export function EntryScreen({ onSelectFlow }: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-amber-50 text-zinc-900">
      <div className="mx-auto max-w-5xl px-6 pb-20 pt-16">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-black/5 pb-8">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-amber-500">Smashburger MX</p>
            <h1 className="text-3xl font-black leading-tight md:text-4xl">
              Elige cómo quieres ordenar
            </h1>
            <p className="mt-2 max-w-xl text-sm text-zinc-600">
              Un menú pensado para mesa o delivery. Cambia de flujo sin perder tu carrito.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-medium shadow-sm ring-1 ring-black/5">
            <Sparkles className="h-4 w-4 text-amber-500" />
            Tiempo estimado de preparación 12-15 min
          </div>
        </header>

        <div className="grid gap-6 pt-10 md:grid-cols-2">
          <Card className="relative overflow-hidden bg-white/90 shadow-lg ring-1 ring-black/5">
            <div className="absolute -left-12 -top-10 h-32 w-32 rotate-12 rounded-full bg-amber-100" />
            <CardContent className="relative">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                <ScanLine className="h-4 w-4" />
                QR de mesa
              </div>
              <CardTitle className="text-2xl">Estoy en el restaurante</CardTitle>
              <CardDescription className="mt-2 text-base">
                Escanea el QR de tu mesa, la detectamos en automático y te llevamos directo al menú.
              </CardDescription>
              <div className="mt-6 flex items-center gap-3 text-sm text-zinc-600">
                <UtensilsCrossed className="h-4 w-4" />
                Pedido con la cuenta de la mesa, paga al final o desde tu celular.
              </div>
              <Button className="mt-8 w-full justify-between bg-amber-500 text-black hover:bg-amber-600" onClick={() => onSelectFlow("mesa")}>
                Abrir menú de mesa
                <span className="text-lg">?</span>
              </Button>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden bg-white/90 shadow-lg ring-1 ring-black/5">
            <div className="absolute -right-10 -top-12 h-32 w-32 -rotate-6 rounded-full bg-zinc-900/5" />
            <CardContent className="relative">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-zinc-900 text-white px-3 py-1 text-xs font-semibold">
                <Home className="h-4 w-4" />
                Desde casa
              </div>
              <CardTitle className="text-2xl">Quiero pedir delivery o pickup</CardTitle>
              <CardDescription className="mt-2 text-base">
                Ve el menú, arma tu orden, paga aquí mismo y te damos el tiempo estimado al instante.
              </CardDescription>
              <div className="mt-6 flex items-center gap-3 text-sm text-zinc-600">
                <Sparkles className="h-4 w-4" />
                Guarda tus datos para próximos pedidos.
              </div>
              <Button variant="outline" className="mt-8 w-full justify-between" onClick={() => onSelectFlow("casa")}>
                Pedir desde casa
                <span className="text-lg">?</span>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}