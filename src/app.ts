import { fileURLToPath } from 'node:url'
import { initialMenu } from './coffee.ts'
import type { Coffee } from './coffee.ts'
import { CoffeeMenu } from './coffee-menu.ts'
import { loadMenu } from './load-menu.ts'
import {
  addCoffee,
  averagePrice,
  countByType,
  findCoffee,
  listAvailable,
  listByPriceRange,
  orderTotal,
  removeCoffee,
} from './menu-functions.ts'

// พิมพ์ข้อความของ error อย่างปลอดภัย (error ใน catch เป็น unknown)
function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

function printMenu(list: Coffee[]): void {
  for (const c of list) {
    console.log(`  #${c.id} ${c.name} (${c.type}) ${c.price} บาท`)
  }
}

const initialCount = initialMenu.length
console.log(`เริ่มต้น: initialMenu มี ${initialCount} เมนู`)

// ================= ส่วนที่ 1: ใช้ฟังก์ชันกับสำเนาของ initialMenu =================
console.log('\n=== ส่วนที่ 1: ฟังก์ชัน ===')
const menu: Coffee[] = [...initialMenu]

console.log('เมนูที่พร้อมขาย:')
printMenu(listAvailable(menu))

console.log('ค้นหา id 2:', findCoffee(menu, 2)?.name ?? 'ไม่พบ')
console.log('ค้นหา id 99:', findCoffee(menu, 99)?.name ?? 'ไม่พบ')

console.log('ออเดอร์ [1, 2, 2] รวม', orderTotal(menu, [1, 2, 2]), 'บาท')
try {
  console.log('ออเดอร์ [1, 6] รวม', orderTotal(menu, [1, 6]), 'บาท')
} catch (error) {
  console.log('ออเดอร์ [1, 6] ไม่สำเร็จ:', messageOf(error))
}
try {
  console.log('ออเดอร์ [1, 99] รวม', orderTotal(menu, [1, 99]), 'บาท')
} catch (error) {
  console.log('ออเดอร์ [1, 99] ไม่สำเร็จ:', messageOf(error))
}

addCoffee(menu, { id: 7, name: 'Cappuccino', price: 60, type: 'hot', available: true })
console.log('เพิ่ม id 7 สำเร็จ ตอนนี้มี', menu.length, 'เมนู')
try {
  addCoffee(menu, { id: 7, name: 'Cappuccino ซ้ำ', price: 60, type: 'hot', available: true })
} catch (error) {
  console.log('เพิ่ม id 7 ซ้ำไม่สำเร็จ:', messageOf(error))
}
console.log('ลบ id 1:', removeCoffee(menu, 1), '| ลบ id 99:', removeCoffee(menu, 99))
console.log('ตอนนี้มี', menu.length, 'เมนู')
console.log('ราคาเฉลี่ย:', averagePrice(menu).toFixed(2), 'บาท')

// ================= ส่วนที่ 2: ใช้คลาส CoffeeMenu =================
console.log('\n=== ส่วนที่ 2: คลาส CoffeeMenu ===')
const coffeeMenu = new CoffeeMenu(initialMenu)

console.log('เมนูที่พร้อมขาย:')
printMenu(coffeeMenu.listAvailable())

console.log('เมนูประเภท iced:', coffeeMenu.listByType('iced').map((c) => c.name))
console.log('ค้นหา id 2:', coffeeMenu.findById(2)?.name ?? 'ไม่พบ')
console.log('ค้นหา id 99:', coffeeMenu.findById(99)?.name ?? 'ไม่พบ')

console.log('ออเดอร์ [1, 2, 2] รวม', coffeeMenu.orderTotal([1, 2, 2]), 'บาท')
try {
  console.log('ออเดอร์ [1, 6] รวม', coffeeMenu.orderTotal([1, 6]), 'บาท')
} catch (error) {
  console.log('ออเดอร์ [1, 6] ไม่สำเร็จ:', messageOf(error))
}
try {
  console.log('ออเดอร์ [1, 99] รวม', coffeeMenu.orderTotal([1, 99]), 'บาท')
} catch (error) {
  console.log('ออเดอร์ [1, 99] ไม่สำเร็จ:', messageOf(error))
}

coffeeMenu.add({ id: 7, name: 'Cappuccino', price: 60, type: 'hot', available: true })
console.log('เพิ่ม id 7 สำเร็จ ตอนนี้มี', coffeeMenu.count, 'เมนู')
try {
  coffeeMenu.add({ id: 7, name: 'Cappuccino ซ้ำ', price: 60, type: 'hot', available: true })
} catch (error) {
  console.log('เพิ่ม id 7 ซ้ำไม่สำเร็จ:', messageOf(error))
}
console.log('ลบ id 1:', coffeeMenu.remove(1), '| ลบ id 99:', coffeeMenu.remove(99))
console.log('ตอนนี้มี', coffeeMenu.count, 'เมนู')
console.log('ราคาเฉลี่ย:', coffeeMenu.averagePrice().toFixed(2), 'บาท')

// ================= ส่วนที่ 3: ใบงานข้อ 2.5 โหลดเมนูจาก data/menu.json =================
console.log('\n=== ส่วนที่ 3: โหลดเมนูจากไฟล์ JSON ===')
const menuFile = fileURLToPath(new URL('../data/menu.json', import.meta.url))
const loaded = await loadMenu(menuFile)
console.log(`โหลดสำเร็จ ${loaded.length} เมนู`)

console.log('เมนูราคา 60-75 บาท (เรียงจากถูกไปแพง):')
printMenu(listByPriceRange(loaded, 60, 75))

console.log('จำนวนเมนูแต่ละประเภท:', countByType(loaded))

// ================= ท้ายโปรแกรม: ยืนยันว่าข้อมูลต้นฉบับไม่ถูกแก้ =================
console.log('\n=== ตรวจ initialMenu ===')
console.log(`จำนวนเมนูใน initialMenu ตอนท้าย: ${initialMenu.length} (ตอนเริ่ม: ${initialCount})`)
