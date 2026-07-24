"use client"

import { useMemo, useState } from "react"
import { menuItems, promos } from "@/lib/data/menu"
import { formatCurrency } from "@/lib/format"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import type { CartItem, FlowContext } from "@/types/order"
import type { MenuCategory, MenuItem } from "@/types/menu"
import { Plus, Minus, Search, ShoppingCart, Sparkles, Tag, X } from "lucide-react"

const categoryLabels: Record<MenuCategory, string> = {
  entradas: "Entradas",
  hamburguesas: "Hamburguesas",
  postres: "Postres",
  bebidas: "Bebidas",
  especiales: "Especiales",
}

const categories: ("todos" | MenuCategory)[] = ["todos", ...(Object.keys(categoryLabels) as MenuCategory[])]

type Props = { context: FlowContext }

export default function MenuView({ context }: Props) {
  const [category, setCategory] = useState<(typeof categories)[number]>("todos")
  const [search, setSearch] = useState("")
  const [cart, setCart] = useState<CartItem[]>([])
  const [selected, setSelected] = useState<MenuItem | null>(null)
  const [size, setSize] = useState<string | undefined>()
  const [options, setOptions] = useState<string[]>([])
  const [quantity, setQuantity] = useState(1)

  const filtered = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory = category === "todos" ? true : item.category === category
      const term = search.toLowerCase()
      const matchesSearch = !term || item.name.toLowerCase().includes(term) || item.description.toLowerCase().includes(term)
      return matchesCategory && matchesSearch
    })
  }, [category, search])

  const total = cart.reduce((acc, item) => acc + item.quantity * item.basePrice, 0)

  const openItem = (item: MenuItem) => {
    setSelected(item)
    setSize(item.sizes?.[0]?.label)
    setOptions([])
    setQuantity(1)
  }

  const addToCart = () => {
    if (!selected) return

    const sizeDelta = selected.sizes?.find((s) => s.label === size)?.priceDelta ?? 0
    const activeExtras = selected.options?.filter((opt) => options.includes(opt.id)) ?? []
    const extrasTotal = activeExtras.reduce((sum, opt) => sum + opt.price, 0)
    const itemPrice = selected.basePrice + sizeDelta + extrasTotal

    const newItem: CartItem = {
      id: `${selected.id}-${Date.now()}`,
      name: selected.name,
      quantity,
      basePrice: itemPrice,
      size,
      options: activeExtras.map((opt) => opt.label),
      image: selected.image,
    }

    setCart((prev) => [...prev, newItem])
    setSelected(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-amber-50 to-white text-zinc-900">
      <div className="mx-auto max-w-6xl px-4 pb-28 pt-10 lg:pb-16">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-amber-600">Smashburger MX</p>
            <h1 className="text-3xl font-black leading-tight">Menú digital</h1>
            <p className="text-sm text-zinc-600">{context.type === "mesa" ? `Mesa ${context.table} · paga al final o divide la cuenta` : "Delivery o pickup con pago en línea"}</p>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-sm ring-1 ring-black/5">
            <Sparkles className="h-4 w-4 text-amber-500" />
            Tiempo estimado 12-15 min
          </div>
        </header>

        <section className="mt-6 grid gap-3 md:grid-cols-[2fr_1fr]">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Button
                key={cat}
                size="sm"
                variant={category === cat ? "default" : "outline"}
                onClick={() => setCategory(cat)}
              >
                {cat === "todos" ? "Todo" : categoryLabels[cat]}
              </Button>
            ))}
          </div>
          <div className="flex items-center gap-2 rounded-full bg-white px-3 py-2 shadow-sm ring-1 ring-black/5">
            <Search className="h-4 w-4 text-zinc-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Busca platillos o ingredientes"
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
        </section>

        <section className="mt-6 grid gap-3 md:grid-cols-2">
          {promos.map((promo) => (
            <Card key={promo.id} className="bg-gradient-to-br from-zinc-900 to-black text-white shadow-xl">
              <CardContent className="flex items-center justify-between gap-4">
                <div>
                  <CardTitle className="text-xl">{promo.title}</CardTitle>
                  <CardDescription className="mt-1 text-zinc-200">{promo.description}</CardDescription>
                  <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-semibold">
                    <Tag className="h-4 w-4" />
                    {promo.highlight}
                  </div>
                </div>
                <span className="text-3xl">🍔</span>
              </CardContent>
            </Card>
          ))}
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[2fr_0.9fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {filtered.map((item) => (
              <Card key={item.id} className="overflow-hidden bg-white/90 shadow-sm ring-1 ring-black/5">
                <img src={item.image} alt={item.name} className="h-40 w-full object-cover" />
                <CardContent className="space-y-2">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg">{item.name}</CardTitle>
                    <span className="text-sm font-semibold text-amber-600">{formatCurrency(item.basePrice)}</span>
                  </div>
                  <CardDescription className="text-sm text-zinc-600">{item.description}</CardDescription>
                  <div className="flex flex-wrap gap-2 text-xs text-zinc-500">
                    <Badge variant="secondary" className="bg-amber-100 text-amber-800">
                      {categoryLabels[item.category]}
                    </Badge>
                    {item.spicy && <Badge variant="destructive">Picante</Badge>}
                    {item.tags?.map((tag) => (
                      <Badge key={tag} variant="outline">{tag}</Badge>
                    ))}
                  </div>
                  <Button className="mt-2 w-full" onClick={() => openItem(item)}>
                    Personalizar y agregar
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <aside className="sticky top-6 h-fit rounded-2xl bg-white/90 p-5 shadow-lg ring-1 ring-black/5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Tu pedido</h3>
              <Badge variant="secondary" className="bg-amber-100 text-amber-800">{cart.length} items</Badge>
            </div>

            <div className="mt-4 space-y-3 text-sm">
              {cart.length === 0 && <p className="text-zinc-500">Aún no agregas productos.</p>}
              {cart.map((item) => (
                <div key={item.id} className="rounded-lg border border-zinc-100 bg-white px-3 py-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{item.name}</span>
                    <span className="text-amber-600">{formatCurrency(item.basePrice * item.quantity)}</span>
                  </div>
                  <p className="text-xs text-zinc-500">{item.quantity} x {item.size ?? "Regular"}</p>
                  {item.options && item.options.length > 0 && (
                    <p className="text-xs text-zinc-500">Extras: {item.options.join(", ")}</p>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between text-base font-semibold">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>

            <Button className="mt-4 w-full bg-amber-500 text-black hover:bg-amber-600" disabled={cart.length === 0}>
              <ShoppingCart className="mr-2 h-4 w-4" /> Confirmar pedido
            </Button>
            <p className="mt-2 text-xs text-zinc-500">
              Mostramos el tiempo estimado y pago según tu flujo ({context.type === "mesa" ? "cuenta de mesa" : "pago en línea"}).
            </p>
          </aside>
        </section>
      </div>

      {selected && (
        <DetailModal
          item={selected}
          size={size}
          options={options}
          quantity={quantity}
          onClose={() => setSelected(null)}
          onToggleOption={(id) =>
            setOptions((prev) => (prev.includes(id) ? prev.filter((opt) => opt !== id) : [...prev, id]))
          }
          onSelectSize={setSize}
          onChangeQty={(value) => setQuantity(Math.max(1, value))}
          onAdd={addToCart}
        />
      )}
    </div>
  )
}

type ModalProps = {
  item: MenuItem
  size?: string
  options: string[]
  quantity: number
  onClose: () => void
  onSelectSize: (size?: string) => void
  onToggleOption: (id: string) => void
  onChangeQty: (value: number) => void
  onAdd: () => void
}

function DetailModal({ item, size, options, quantity, onClose, onSelectSize, onToggleOption, onChangeQty, onAdd }: ModalProps) {
  const sizeDelta = item.sizes?.find((s) => s.label === size)?.priceDelta ?? 0
  const extrasTotal = item.options?.filter((opt) => options.includes(opt.id)).reduce((sum, opt) => sum + opt.price, 0) ?? 0
  const price = (item.basePrice + sizeDelta + extrasTotal) * quantity

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl">
        <button className="absolute right-4 top-4 text-zinc-500 hover:text-black" onClick={onClose}>
          <X className="h-5 w-5" />
        </button>
        <div className="grid gap-0 md:grid-cols-[1.1fr_0.9fr]">
          <img src={item.image} alt={item.name} className="h-64 w-full object-cover md:h-full" />
          <div className="space-y-4 p-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="bg-amber-100 text-amber-800">{categoryLabels[item.category]}</Badge>
              {item.allergens?.map((a) => (
                <Badge key={a} variant="destructive">{a}</Badge>
              ))}
              {item.spicy && <Badge variant="destructive">Picante</Badge>}
            </div>
            <h3 className="text-2xl font-bold">{item.name}</h3>
            <p className="text-sm text-zinc-600">{item.description}</p>

            {item.sizes && (
              <div className="space-y-2">
                <p className="text-sm font-semibold">Tamaño</p>
                <div className="grid grid-cols-3 gap-2">
                  {item.sizes.map((s) => (
                    <Button
                      key={s.label}
                      size="sm"
                      variant={size === s.label ? "default" : "outline"}
                      onClick={() => onSelectSize(s.label)}
                    >
                      {s.label}
                      {s.priceDelta > 0 && <span className="ml-1 text-xs text-zinc-600">+{formatCurrency(s.priceDelta)}</span>}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {item.options && item.options.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-semibold">Personaliza</p>
                <div className="grid gap-2">
                  {item.options.map((opt) => {
                    const active = options.includes(opt.id)
                    return (
                      <button
                        key={opt.id}
                        onClick={() => onToggleOption(opt.id)}
                        className={`flex items-center justify-between rounded-lg border px-3 py-2 text-sm transition ${active ? "border-amber-400 bg-amber-50" : "border-zinc-200 hover:border-amber-200"}`}
                      >
                        <span>{opt.label}</span>
                        <span className="text-zinc-600">{opt.price === 0 ? "Sin costo" : `+${formatCurrency(opt.price)}`}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between rounded-xl bg-zinc-50 px-4 py-3">
              <div className="flex items-center gap-3">
                <Button size="icon-sm" variant="outline" onClick={() => onChangeQty(quantity - 1)}>
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="text-lg font-semibold">{quantity}</span>
                <Button size="icon-sm" onClick={() => onChangeQty(quantity + 1)}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="text-right">
                <p className="text-sm text-zinc-500">Total</p>
                <p className="text-2xl font-bold text-amber-600">{formatCurrency(price)}</p>
              </div>
            </div>

            <Button className="w-full bg-amber-500 text-black hover:bg-amber-600" onClick={onAdd}>
              Agregar al carrito
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
