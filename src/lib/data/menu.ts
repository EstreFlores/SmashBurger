import { CustomOption, MenuItem, Promo, SizeOption } from "@/types/menu"

const sizes: SizeOption[] = [
  { label: "Sencilla", priceDelta: 0 },
  { label: "Doble", priceDelta: 35 },
  { label: "Triple", priceDelta: 65 },
]

const extras: CustomOption[] = [
  { id: "tocino", label: "Extra tocino", price: 18 },
  { id: "queso", label: "Extra queso", price: 12 },
  { id: "cebolla", label: "Sin cebolla", price: 0 },
  { id: "jalapeno", label: "Jalapeño", price: 10 },
]

export const menuItems: MenuItem[] = [
  {
    id: "smash-clasica",
    name: "Smash clásica",
    description: "Carne de res 140g, queso cheddar, pepinillos, cebolla y aderezo house.",
    basePrice: 115,
    category: "hamburguesas",
    image: "/images/burger-classic.jpg",
    tags: ["estrella", "jugosa"],
    allergens: ["gluten", "lactosa"],
    sizes,
    options: extras,
  },
  {
    id: "smash-diabla",
    name: "La Diabla",
    description: "Doble carne con salsa macha, queso pepper jack y cebolla caramelizada.",
    basePrice: 145,
    category: "hamburguesas",
    image: "/images/burger-spicy.jpg",
    tags: ["picante"],
    allergens: ["gluten", "lactosa", "ajonjolí"],
    spicy: true,
    sizes,
    options: extras,
  },
  {
    id: "papas-trufa",
    name: "Papas con trufa",
    description: "Papas crujientes con aceite de trufa, parmesano y perejil.",
    basePrice: 75,
    category: "entradas",
    image: "/images/fries-truffle.jpg",
    tags: ["vegetariano"],
    allergens: ["lactosa"],
    available: true,
  },
  {
    id: "nuggets",
    name: "Nuggets de pollo",
    description: "Hechos en casa con empanizado crocante, incluye dip de miel mostaza.",
    basePrice: 92,
    category: "entradas",
    image: "/images/nuggets.jpg",
    tags: ["para compartir"],
    allergens: ["gluten"],
    available: true,
  },
  {
    id: "malteada-oreo",
    name: "Malteada Oreo",
    description: "Helado de vainilla, galleta Oreo y crema batida.",
    basePrice: 89,
    category: "bebidas",
    image: "/images/milkshake-oreo.jpg",
    tags: ["dulce"],
    allergens: ["lactosa"],
  },
  {
    id: "brownie",
    name: "Brownie con helado",
    description: "Brownie tibio con helado de vainilla y salsa de caramelo.",
    basePrice: 78,
    category: "postres",
    image: "/images/brownie.jpg",
    tags: ["dulce"],
    allergens: ["gluten", "lactosa"],
  },
  {
    id: "limonada",
    name: "Limonada con hierbabuena",
    description: "Refrescante, sin gas, endulzada con agave.",
    basePrice: 55,
    category: "bebidas",
    image: "/images/lemonade.jpg",
    tags: ["sin gluten"],
  },
]

export const promos: Promo[] = [
  {
    id: "combo-dos",
    title: "Combo para 2",
    description: "2 smash clásicas + papas grandes + 2 bebidas.",
    highlight: "$299",
  },
  {
    id: "lunes-bb",
    title: "Lunes de burger",
    description: "Todas las hamburguesas a $109 de 4pm a 7pm.",
    highlight: "Happy hour",
  },
]