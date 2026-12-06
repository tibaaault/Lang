import { describe, expect, it } from 'vitest'
import { laoToThai } from '../laoToThai'

describe('le lao lu par une voix thaïe', () => {
  it.each([
    ['ສະບາຍດີ', 'สะบายดี'],
    ['ຂອບໃຈ', 'ขอบใจ'],
    ['ຂໍໂທດ', 'ขอโทด'],
    ['ບໍ່ເປັນຫຍັງ', 'บ่อเป็นหยัง'],
    ['ຫຼາຍ', 'หลาย'],
    ['ເຈົ້າ', 'เจ้า'],
    ['ຄົນ', 'คน'],
    ['ຊື່', 'ซื่อ'],
    ['ຊື້', 'ซื้อ'],
    ['ດື່ມ', 'ดื่ม'],
    ['ເກັບເງິນ', 'เก็บเงิน'],
    ['ເຜັດ', 'เผ็ด'],
    ['ເຂົ້າໜຽວ', 'เข้าเหนียว'],
    ['ເບຍລາວ', 'เบียลาว'],
    ['ໜ້ອຍໜຶ່ງ', 'หน้อยหนึ่ง'],
    ['ໝູ', 'หมู'],
    ['ຝຣັ່ງ', 'ฝรั่ง'],
    ['ຊ້າໆ', 'ซ้าๆ'],
  ])('%s → %s', (lao, thai) => {
    expect(laoToThai(lao)).toBe(thai)
  })

  it('ne laisse aucune lettre lao derrière lui, sur tout le cours', async () => {
    const { courseById } = await import('../content')
    const course = courseById('lo')!
    const texts = course.units.flatMap((u) => [
      ...u.lexemes.map((l) => l.term),
      ...(u.lessons ?? []).flatMap((l) => l.phrases.map((p) => p.text)),
    ])
    for (const text of texts) {
      expect(laoToThai(text), text).not.toMatch(/[຀-໿]/)
    }
  })
})
