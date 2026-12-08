// รูปแบบราคาแบบป้ายร้านค้าไทย: 3,590.- (ราคาเต็มบาท) · 3,590.50 (มีสตางค์)
// รับข้อความ "3590.00" ตามที่คอลัมน์ numeric ส่งมา แยกหลักเองไม่แปลงเป็น number จะได้ไม่ปัดเพี้ยน
export function formatPrice(amount: string): string {
  const [baht, satang = "00"] = amount.split(".");
  const grouped = baht.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return satang.padEnd(2, "0") === "00" ? `${grouped}.-` : `${grouped}.${satang.padEnd(2, "0").slice(0, 2)}`;
}
