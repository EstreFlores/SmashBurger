export type MenuCategory = "entradas" | "hamburguesas" | "postres" | "bebidas" | "especiales"

export type SizeOption = {
  label: string
  priceDelta: number
}

export type CustomOption = {
  id: string
  label: string
  price: number
}

export type MenuItem = {
  id: string
  name: string
  description: string
  basePrice: number
  category: MenuCategory
  image: string
  tags?: string[]
  allergens?: string[]
  spicy?: boolean
  available?: boolean
  sizes?: SizeOption[]
  options?: CustomOption[]
}

export type Promo = {
  id: string
  title: string
  description: string
  highlight: string
}