import type { Coffee } from './coffee.ts'

// คืนเฉพาะเมนูที่พร้อมขาย
export function listAvailable(menu: Coffee[]): Coffee[] {
  return menu.filter((c) => c.available)
}

// ค้นหาเมนูจาก id ถ้าไม่เจอได้ undefined
export function findCoffee(menu: Coffee[], id: number): Coffee | undefined {
  return menu.find((c) => c.id === id)
}

// รวมราคาตามรายการ id ที่สั่ง (id ซ้ำได้ เช่น [1, 2, 2] คือ 3 แก้ว)
export function orderTotal(menu: Coffee[], ids: number[]): number {
  let total = 0
  for (const id of ids) {
    const coffee = findCoffee(menu, id)
    if (coffee === undefined) {
      throw new Error(`ไม่พบเมนู id ${id} ในรายการ`)
    }
    if (!coffee.available) {
      throw new Error(`เมนู "${coffee.name}" (id ${id}) ไม่พร้อมขาย`)
    }
    total += coffee.price
  }
  return total
}

// เพิ่มเมนูด้วย push (แก้ตัวแปรชุดที่รับเข้ามาโดยตรง) ถ้า id ซ้ำให้ throw
export function addCoffee(menu: Coffee[], coffee: Coffee): void {
  if (findCoffee(menu, coffee.id) !== undefined) {
    throw new Error(`id ${coffee.id} ซ้ำกับเมนูที่มีอยู่แล้ว`)
  }
  menu.push(coffee)
}

// ลบเมนูด้วย findIndex + splice คืน true เมื่อลบสำเร็จ และ false เมื่อไม่พบ
export function removeCoffee(menu: Coffee[], id: number): boolean {
  const index = menu.findIndex((c) => c.id === id)
  if (index === -1) return false
  menu.splice(index, 1)
  return true
}

// ราคาเฉลี่ยของทุกเมนู (ถ้าตัวแปรชุดว่างให้คืน 0)
export function averagePrice(menu: Coffee[]): number {
  if (menu.length === 0) return 0
  const total = menu.reduce((sum, c) => sum + c.price, 0)
  return total / menu.length
}

// ---- ใบงานข้อ 2.1 ----
// คืนเมนูที่ราคาอยู่ระหว่าง min ถึง max (รวมทั้งสองค่า) เรียงจากถูกไปแพง
// filter สร้างตัวแปรชุดใหม่ และ toSorted คืนชุดใหม่อีกครั้ง จึงไม่แก้ลำดับของ menu เดิม
export function listByPriceRange(menu: Coffee[], min: number, max: number): Coffee[] {
  return menu
    .filter((c) => c.price >= min && c.price <= max)
    .toSorted((a, b) => a.price - b.price)
}

// ---- ใบงานข้อ 2.2 ----
// นับจำนวนเมนูแต่ละประเภท
export function countByType(menu: Coffee[]): { hot: number, iced: number, frappe: number } {
  const counts = { hot: 0, iced: 0, frappe: 0 }
  for (const coffee of menu) {
    counts[coffee.type]++
  }
  return counts
}
