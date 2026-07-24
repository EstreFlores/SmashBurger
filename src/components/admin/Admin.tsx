"use client"

import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ClipboardList, Plus, Settings } from "lucide-react"

const Admin = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-black text-white">
      <div className="mx-auto max-w-5xl px-6 py-12 space-y-6">
        <header className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-amber-400">Admin</p>
            <h1 className="text-3xl font-black">Panel de control</h1>
            <p className="text-sm text-slate-300">Configura el menú, precios y disponibilidad.</p>
          </div>
          <Button variant="secondary" className="bg-white text-slate-900 hover:bg-amber-100">
            <Settings className="mr-2 h-4 w-4" /> Ajustes rápidos
          </Button>
        </header>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="bg-white/10 text-white">
            <CardContent className="space-y-2">
              <CardTitle className="text-xl">Platillos activos</CardTitle>
              <CardDescription className="text-slate-300">Editar fotos, precios, alérgenos.</CardDescription>
              <Badge variant="secondary" className="bg-amber-400 text-black">18</Badge>
            </CardContent>
          </Card>
          <Card className="bg-white/10 text-white">
            <CardContent className="space-y-2">
              <CardTitle className="text-xl">Promociones</CardTitle>
              <CardDescription className="text-slate-300">Happy hour y combos destacados.</CardDescription>
              <Badge variant="secondary" className="bg-amber-400 text-black">2</Badge>
            </CardContent>
          </Card>
          <Card className="bg-white/10 text-white">
            <CardContent className="space-y-2">
              <CardTitle className="text-xl">Pedidos hoy</CardTitle>
              <CardDescription className="text-slate-300">Resumen rápido por flujo.</CardDescription>
              <Badge variant="secondary" className="bg-emerald-400 text-black">En vivo</Badge>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-white text-slate-900 shadow-xl">
          <CardContent className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle className="text-lg">Menu manager</CardTitle>
              <CardDescription>Sube fotos, activa/desactiva platillos y define precios dinámicos.</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button>
                <Plus className="mr-2 h-4 w-4" /> Nuevo platillo
              </Button>
              <Button variant="outline" className="border-slate-300 text-slate-800">
                <ClipboardList className="mr-2 h-4 w-4" /> Exportar CSV
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Admin