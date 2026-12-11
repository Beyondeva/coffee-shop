import { readFile } from 'node:fs/promises'
import type { Coffee } from './coffee.ts'

// ---- ใบงานข้อ 2.4 ----
// รับ unknown เพราะข้อมูลจาก JSON.parse มาจากภายนอก ยังไม่รู้ว่าหน้าตาเป็นอย่างไร
// ตรวจทุก property รวมทั้งค่าของ type ว่าเป็นหนึ่งใน 'hot' | 'iced' | 'frappe'
export function isCoffee(value: unknown): value is Coffee {
  return (
    typeof value === 'object' && value !== null &&
    'id' in value && typeof value.id === 'number' &&
    'name' in value && typeof value.name === 'string' &&
    'price' in value && typeof value.price === 'number' &&
    'type' in value &&
    (value.type === 'hot' || value.type === 'iced' || value.type === 'frappe') &&
    'available' in value && typeof value.available === 'boolean'
  )
}

// อ่านไฟล์ JSON แล้วเก็บเฉพาะรายการที่ผ่านการตรวจ พร้อมพิมพ์คำเตือนสำหรับรายการที่ไม่ผ่าน
export async function loadMenu(path: string): Promise<Coffee[]> {
  const text = await readFile(path, 'utf8')
  const data: unknown = JSON.parse(text)
  if (!Array.isArray(data)) {
    throw new Error(`รูปแบบข้อมูลใน ${path} ไม่ถูกต้อง: ต้องเป็นตัวแปรชุด`)
  }

  const menu: Coffee[] = []
  for (const [index, item] of data.entries()) {
    if (isCoffee(item)) {
      menu.push(item)
    } else {
      console.warn(`คำเตือน: ข้ามรายการที่ ${index + 1} เพราะรูปแบบไม่ถูกต้อง ${JSON.stringify(item)}`)
    }
  }
  return menu
}
