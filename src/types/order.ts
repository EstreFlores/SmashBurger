export type OrderType = "delivery" | "pickup"

export type PaymentMethod = "efectivo" | "tarjeta" | "transfer"

export type CustomerData = {
  name: string
  phone: string
  email: string
  address: string
  references: string
  orderType: OrderType
  payment: PaymentMethod
}

export type FlowContext =
  | { type: "mesa"; table: number }
  | { type: "casa"; customerData: CustomerData }

export type CartItem = {
  id: string
  name: string
  quantity: number
  basePrice: number
  size?: string
  options?: string[]
  image?: string
  notes?: string
}