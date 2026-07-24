"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import type { CustomerData, OrderType, PaymentMethod } from "@/types/order"

interface Props {
  onComplete: (data: CustomerData) => void
}

const initialData: CustomerData = {
  name: "",
  phone: "",
  email: "",
  address: "",
  references: "",
  orderType: "delivery",
  payment: "tarjeta",
}

export function CustomerDataScreen({ onComplete }: Props) {
  const [data, setData] = useState<CustomerData>(initialData)

  const update = <K extends keyof CustomerData>(key: K, value: CustomerData[K]) =>
    setData((prev) => ({ ...prev, [key]: value }))

  const canContinue = data.name && data.phone && data.email && (data.orderType === "pickup" || data.address)

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-amber-50 to-white text-zinc-900">
      <div className="mx-auto flex max-w-4xl flex-col gap-8 px-6 pb-20 pt-16">
        <div className="flex items-center gap-3 text-sm text-amber-600">
          <span className="rounded-full bg-amber-100 px-3 py-1 font-semibold">Paso 1</span>
          Ingresa tus datos para delivery o pickup
        </div>

        <Card className="bg-white/90 shadow-xl ring-1 ring-black/5">
          <CardContent className="grid gap-6 md:grid-cols-2">
            <div className="space-y-6">
              <div>
                <CardTitle className="text-2xl">¿Dónde te entregamos?</CardTitle>
                <CardDescription className="mt-2 text-base">
                  Guardamos tu info para próximos pedidos y calculamos el tiempo estimado.
                </CardDescription>
              </div>

              <div className="flex gap-2">
                {orderTypes.map((item) => (
                  <Button
                    key={item.value}
                    variant={data.orderType === item.value ? "default" : "outline"}
                    onClick={() => update("orderType", item.value)}
                    className="flex-1"
                  >
                    {item.label}
                  </Button>
                ))}
              </div>

              <div className="grid gap-3">
                <label className="text-sm font-semibold">Nombre</label>
                <input
                  value={data.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="Tu nombre completo"
                  className="h-11 rounded-lg border border-zinc-200 px-3 text-sm outline-none ring-amber-200 focus:border-amber-400 focus:ring-2"
                />
                <label className="text-sm font-semibold">Teléfono</label>
                <input
                  value={data.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  placeholder="10 dígitos"
                  className="h-11 rounded-lg border border-zinc-200 px-3 text-sm outline-none ring-amber-200 focus:border-amber-400 focus:ring-2"
                />
                <label className="text-sm font-semibold">Email</label>
                <input
                  value={data.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="tucorreo@email.com"
                  className="h-11 rounded-lg border border-zinc-200 px-3 text-sm outline-none ring-amber-200 focus:border-amber-400 focus:ring-2"
                />
              </div>
            </div>

            <div className="space-y-5">
              {data.orderType === "delivery" && (
                <div className="space-y-3">
                  <label className="text-sm font-semibold">Dirección</label>
                  <textarea
                    value={data.address}
                    onChange={(e) => update("address", e.target.value)}
                    rows={3}
                    placeholder="Calle, número, colonia, CP"
                    className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none ring-amber-200 focus:border-amber-400 focus:ring-2"
                  />
                  <input
                    value={data.references}
                    onChange={(e) => update("references", e.target.value)}
                    placeholder="Referencias o indicaciones"
                    className="h-11 w-full rounded-lg border border-zinc-200 px-3 text-sm outline-none ring-amber-200 focus:border-amber-400 focus:ring-2"
                  />
                </div>
              )}

              {data.orderType === "pickup" && (
                <div className="rounded-lg border border-dashed border-amber-200 bg-amber-50/70 px-4 py-3 text-sm text-amber-900">
                  Recoge en sucursal: Av. Chapultepec 120, Guadalajara. Listo en 12-15 min.
                </div>
              )}

              <div className="space-y-3">
                <label className="text-sm font-semibold">Método de pago</label>
                <div className="grid grid-cols-3 gap-2">
                  {paymentMethods.map((pm) => (
                    <Button
                      key={pm.value}
                      size="sm"
                      variant={data.payment === pm.value ? "default" : "outline"}
                      onClick={() => update("payment", pm.value)}
                      className="justify-center"
                    >
                      {pm.label}
                    </Button>
                  ))}
                </div>
              </div>

              <Button
                disabled={!canContinue}
                onClick={() => onComplete(data)}
                className="w-full bg-amber-500 text-black hover:bg-amber-600"
              >
                Ir al menú
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

const orderTypes: { value: OrderType; label: string }[] = [
  { value: "delivery", label: "Delivery" },
  { value: "pickup", label: "Pickup" },
]

const paymentMethods: { value: PaymentMethod; label: string }[] = [
  { value: "tarjeta", label: "Tarjeta" },
  { value: "efectivo", label: "Efectivo" },
  { value: "transfer", label: "Transfer" },
]