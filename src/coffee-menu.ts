import type { Coffee, CoffeeType } from './coffee.ts'
import {
  addCoffee,
  averagePrice,
  findCoffee,
  listAvailable,
  orderTotal,
  removeCoffee,
} from './menu-functions.ts'

export class CoffeeMenu {
  // เก็บเมนูไว้ใน private field เข้าถึงได้เฉพาะภายในคลาส
  #items: Coffee[]

  constructor(items: Coffee[]) {
    // เก็บ "สำเนา" ของตัวแปรชุดที่รับเข้ามา เพื่อไม่ให้ add/remove กระทบตัวแปรชุดต้นฉบับ
    this.#items = [...items]
  }

  get count(): number {
    return this.#items.length
  }

  listAvailable(): Coffee[] {
    return listAvailable(this.#items)
  }

  listByType(type: CoffeeType): Coffee[] {
    return this.#items.filter((c) => c.type === type)
  }

  findById(id: number): Coffee | undefined {
    return findCoffee(this.#items, id)
  }

  add(coffee: Coffee): void {
    addCoffee(this.#items, coffee)
  }

  remove(id: number): boolean {
    return removeCoffee(this.#items, id)
  }

  orderTotal(ids: number[]): number {
    return orderTotal(this.#items, ids)
  }

  averagePrice(): number {
    return averagePrice(this.#items)
  }
}
