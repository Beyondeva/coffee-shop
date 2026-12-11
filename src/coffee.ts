export type CoffeeType = 'hot' | 'iced' | 'frappe'

export interface Coffee {
  id: number
  name: string
  price: number
  type: CoffeeType
  available: boolean
}

// เมนูตั้งต้น: 6 เมนู ครบทั้งสามประเภท และมี 1 เมนูที่ available เป็น false
export const initialMenu: Coffee[] = [
  { id: 1, name: 'Espresso', price: 45, type: 'hot', available: true },
  { id: 2, name: 'Latte', price: 65, type: 'hot', available: true },
  { id: 3, name: 'Iced Americano', price: 55, type: 'iced', available: true },
  { id: 4, name: 'Iced Mocha', price: 70, type: 'iced', available: true },
  { id: 5, name: 'Mocha Frappe', price: 75, type: 'frappe', available: true },
  { id: 6, name: 'Caramel Frappe', price: 80, type: 'frappe', available: false },
]
