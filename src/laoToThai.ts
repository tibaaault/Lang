// Le lao lu par une voix thaïe.
//
// Aucun iPhone, et presque aucun téléphone, n'a de voix lao. Mais l'écriture
// lao et l'écriture thaïe descendent du même alphabet : à presque chaque
// lettre lao correspond une lettre thaïe qui se prononce pareil. En passant
// le texte d'un alphabet à l'autre, la voix thaïe — présente sur tous les
// iPhone — le lit de façon très proche. Les tons ne sont pas exactement ceux
// du lao, mais les mots sont reconnaissables : le lao parlé est d'ailleurs
// très proche de l'isan, le thaï du Nord-Est.

const LETTERS: Record<string, string> = {
  // Consonnes
  'ກ': 'ก', 'ຂ': 'ข', 'ຄ': 'ค', 'ງ': 'ง', 'ຈ': 'จ', 'ສ': 'ส', 'ຊ': 'ซ',
  'ຍ': 'ย', 'ດ': 'ด', 'ຕ': 'ต', 'ຖ': 'ถ', 'ທ': 'ท', 'ນ': 'น', 'ບ': 'บ',
  'ປ': 'ป', 'ຜ': 'ผ', 'ຝ': 'ฝ', 'ພ': 'พ', 'ຟ': 'ฟ', 'ມ': 'ม', 'ຢ': 'ย',
  'ຣ': 'ร', 'ລ': 'ล', 'ວ': 'ว', 'ຫ': 'ห', 'ອ': 'อ', 'ຮ': 'ฮ',
  // Ligatures : un h muet qui ne sert qu'à porter le ton.
  'ໜ': 'หน', 'ໝ': 'หม', 'ຼ': 'ล',
  // Voyelles
  'ະ': 'ะ', 'ັ': 'ั', 'າ': 'า', 'ຳ': 'ำ', 'ິ': 'ิ', 'ີ': 'ี', 'ຶ': 'ึ',
  'ື': 'ื', 'ຸ': 'ุ', 'ູ': 'ู', 'ເ': 'เ', 'ແ': 'แ', 'ໂ': 'โ', 'ໃ': 'ใ',
  'ໄ': 'ไ',
  // « ົ » marque un o bref, que le thaï ne note pas : il disparaît.
  'ົ': '',
  // « ໍ » est un o long, que le thaï écrit avec « อ ».
  'ໍ': 'อ',
  // Tons et répétition
  '່': '่', '້': '้', '໊': '๊', '໋': '๋', 'ໆ': 'ๆ',
  // Chiffres
  '໐': '๐', '໑': '๑', '໒': '๒', '໓': '๓', '໔': '๔', '໕': '๕', '໖': '๖',
  '໗': '๗', '໘': '๘', '໙': '๙',
}

const CONSONANT = '[ก-ฮ]'
const TONE = '[่้๊๋]'

export function laoToThai(lao: string): string {
  // Diphtongue « ia » : le lao l'écrit « ເ…ຍ » sans consonne finale, et
  // « …ຽ… » avec ; le thaï l'écrit toujours « เ…ีย ».
  let s = lao
    .replace(/ເ([ກ-ຮໜໝ]ຼ?)([່້໊໋]?)ຍ/g, 'ເ$1ີ$2ຍ')
    .replace(/([ຫ]?[ກ-ຮໜໝ]ຼ?)ຽ/g, 'ເ$1ີຍ')

  s = [...s].map((c) => LETTERS[c] ?? c).join('')

  return (
    s
      // Le ton se place avant le « อ » de l'o long, et non après.
      .replace(new RegExp(`อ(${TONE})`, 'g'), '$1อ')
      // « ເ…ັ… » (e bref) s'écrit « เ…็… » en thaï.
      .replace(new RegExp(`(เ${CONSONANT}ล?)ั`, 'g'), '$1็')
      // Le « ue » long sans consonne finale prend un « อ » en thaï.
      // (Le regard en avant exclut aussi un ton : sans quoi « ื่ม » serait
      // pris pour un « ื » nu suivi d'autre chose qu'une consonne.)
      .replace(new RegExp(`ื(${TONE}?)(?![ก-ฮ่้๊๋])`, 'g'), 'ื$1อ')
  )
}
