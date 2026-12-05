// Parcours lao : le strict nécessaire pour un séjour — saluer, remercier,
// compter, commander, payer.
//
// Comme pour le thaï, l'écriture lao a son propre alphabet et s'écrit sans
// espace entre les mots. Ici chaque mot est séparé du suivant et accompagné
// de sa prononciation en lettres latines : on apprend à parler et à
// comprendre, sans avoir à lire.

import type { Course } from '../../types'
import { buildPathUnits, type UnitSource, type W } from '../path'

/** terme, prononciation, sens, note éventuelle. */
const t = (term: string, roman: string, gloss: string, note?: string): W => [
  term,
  gloss,
  note,
  roman,
]

export const PROPER_NOUNS = ['Thibault']

const EMOJI: Record<string, string> = {
  'ສະບາຍດີ': '👋', 'ຂອບໃຈ': '🙏', 'ຝຣັ່ງ': '🇫🇷', 'ລາວ': '🇱🇦', 'ກີບ': '💵',
  'ກິນ': '🍽️', 'ດື່ມ': '🥤', 'ເຂົ້າ': '🍚', 'ນ້ຳ': '💧', 'ແຊບ': '😋',
  'ເຜັດ': '🌶️', 'ເຂົ້າໜຽວ': '🍙', 'ໄກ່': '🐔', 'ໝູ': '🐖', 'ລາບ': '🥗',
  'ເບຍລາວ': '🍺', 'ກາເຟ': '☕', 'ເຢັນ': '❄️', 'ຮ້ອນ': '🔥', 'ນ້ຳກ້ອນ': '🧊',
  'ເກັບເງິນ': '🧾', 'ຊື້': '🛍️',
}

const units: UnitSource[] = [
  {
    id: 'salut',
    title: 'Premiers mots',
    subtitle: 'Saluer, remercier, se présenter',
    tips: [
      "Sous chaque mot, la prononciation est notée à la française, comme on la lirait en français : « tch » comme dans « tchèque », « gn » comme dans « agneau », « ou » comme dans « fou », « eu » comme dans « peur ». Seules exceptions : « kh », « th », « ph » sont un k, un t, un p suivis d'un petit souffle — « ph » ne se dit jamais « f » — et « ng » en début de mot est le son final de « parking ».",
      "Le lao a six tons : le même son dit plus haut, plus bas, montant ou descendant change de mot. La notation latine ne les montre pas : écoutez si votre téléphone a une voix lao, et imitez les gens autour de vous.",
      "Pour être poli, on ajoute « ເຈົ້າ » (tchao) en fin de phrase : « ສະບາຍດີ ເຈົ້າ ». Seul, « ເຈົ້າ » sert aussi de « oui » poli. Contrairement au thaï, il est le même pour un homme et une femme.",
      "Pas de conjugaison, pas de pluriel, pas d'article. Une question fermée se forme en ajoutant « ບໍ » (bo) à la fin.",
      "On salue en joignant les mains devant la poitrine (le « nop »), tête légèrement inclinée, surtout face à une personne plus âgée.",
    ],
    lessons: [
      {
        title: 'Bonjour, merci',
        words: [
          t('ສະບາຍດີ', 'sa-baï-di', 'bonjour ; aller bien', "Sert à l'arrivée comme au départ, à toute heure. Veut aussi dire « aller bien »."),
          t('ຂອບໃຈ', 'khop tchaï', 'merci'),
          t('ຂໍໂທດ', 'khò thôt', 'pardon, excusez-moi'),
          t('ແມ່ນ', 'mèn', "oui, c'est ça"),
          t('ບໍ່', 'bo', 'non ; ne… pas', "Se place devant le verbe ou l'adjectif. Ton descendant : ne pas confondre avec « ບໍ », la marque de question."),
          t('ຫຼາຍ', 'laï', 'beaucoup, très', "Après le mot qu'il renforce : « ຂອບໃຈ ຫຼາຍ » = merci beaucoup."),
        ],
        phrases: [
          ['ຂອບໃຈ ຫຼາຍ', 'Merci beaucoup.'],
          ['ບໍ່ ຂອບໃຈ', 'Non, merci.'],
          ['ສະບາຍດີ ຂອບໃຈ ຫຼາຍ', 'Bonjour, merci beaucoup.'],
          ['ຂໍໂທດ ບໍ່ ແມ່ນ', "Pardon, ce n'est pas ça."],
          ['ແມ່ນ ຂອບໃຈ', "Oui, c'est ça, merci."],
        ],
      },
      {
        title: 'Moi et vous',
        words: [
          t('ຂ້ອຍ', 'khoï', 'je, moi'),
          t('ເຈົ້າ', 'tchao', 'vous ; oui (poli)', 'En fin de phrase, rend tout plus poli : « ຂອບໃຈ ເຈົ້າ ».'),
          t('ຊື່', 'seu', "s'appeler ; nom"),
          t('ຫຍັງ', 'gnang', 'quoi'),
          t('ບໍ', 'bo', '(marque de question)', "En fin de phrase. Même notation latine que « ບໍ່ » (non), mais un ton montant."),
        ],
        phrases: [
          ['ຂ້ອຍ ຊື່ Thibault', "Je m'appelle Thibault."],
          ['ເຈົ້າ ຊື່ ຫຍັງ', 'Comment vous appelez-vous ?'],
          ['ເຈົ້າ ສະບາຍດີ ບໍ', 'Vous allez bien ?'],
          ['ຂ້ອຍ ສະບາຍດີ ຂອບໃຈ', 'Je vais bien, merci.'],
          ['ສະບາຍດີ ເຈົ້າ', 'Bonjour (poli).'],
          ['ເຈົ້າ ຂອບໃຈ ຫຼາຍ', 'Oui, merci beaucoup.'],
        ],
      },
      {
        title: "D'où venez-vous ?",
        words: [
          t('ມາ', 'ma', 'venir'),
          t('ຈາກ', 'tchak', 'de (provenance)'),
          t('ໃສ', 'saï', 'où'),
          t('ຝຣັ່ງ', 'fa-lang', 'France ; Français ; étranger', "Désigne aussi, plus largement, tout Occidental : vous l'entendrez souvent à votre sujet, sans rien de vexant."),
          t('ຄົນ', 'khone', 'personne'),
          t('ລາວ', 'lao', 'lao, laotien ; il, elle', 'Le même mot veut dire « il » ou « elle » : le contexte tranche.'),
          t('ເປັນ', 'pène', 'être'),
        ],
        phrases: [
          ['ເຈົ້າ ມາ ຈາກ ໃສ', "D'où venez-vous ?"],
          ['ຂ້ອຍ ມາ ຈາກ ຝຣັ່ງ', 'Je viens de France.'],
          ['ຂ້ອຍ ເປັນ ຄົນ ຝຣັ່ງ', 'Je suis français.'],
          ['ເຈົ້າ ເປັນ ຄົນ ລາວ ບໍ', 'Vous êtes laotien ?'],
          ['ຂ້ອຍ ບໍ່ ແມ່ນ ຄົນ ລາວ', 'Je ne suis pas laotien.'],
          ['ລາວ ເປັນ ຄົນ ລາວ', 'Il est laotien.'],
        ],
      },
      {
        title: 'Se comprendre',
        words: [
          t('ບໍ່ເປັນຫຍັງ', 'bo pène gnang', "de rien ; pas grave", "Littéralement « ce n'est rien » : répond à un merci comme à une excuse. On l'entend partout."),
          t('ເຂົ້າໃຈ', 'khao tchaï', 'comprendre'),
          t('ເວົ້າ', 'vao', 'parler'),
          t('ພາສາ', 'pha-sa', 'langue'),
          t('ໜ້ອຍໜຶ່ງ', 'noï neung', 'un peu'),
          t('ຊ້າໆ', 'sa sa', 'lentement', 'Le signe « ໆ » double le mot qui précède.'),
          t('ແດ່', 'dè', "s'il vous plaît (adoucit une demande)", 'En fin de phrase.'),
        ],
        phrases: [
          ['ບໍ່ເປັນຫຍັງ ຂອບໃຈ', "Ce n'est rien, merci."],
          ['ຂ້ອຍ ບໍ່ ເຂົ້າໃຈ', 'Je ne comprends pas.'],
          ['ເຈົ້າ ເຂົ້າໃຈ ບໍ', 'Vous comprenez ?'],
          ['ຂ້ອຍ ເວົ້າ ພາສາ ລາວ ໜ້ອຍໜຶ່ງ', 'Je parle un peu lao.'],
          ['ເວົ້າ ຊ້າໆ ແດ່', "Parlez lentement, s'il vous plaît."],
          ['ຂໍໂທດ ຂ້ອຍ ບໍ່ ເຂົ້າໃຈ ພາສາ ລາວ', 'Pardon, je ne comprends pas le lao.'],
        ],
      },
    ],
  },
  {
    id: 'nombres',
    title: 'Les nombres',
    subtitle: 'Compter, lire un prix en kips',
    tips: [
      "Les dizaines s'enchaînent comme en français : 30 = ສາມ ສິບ (trois dix), 50 = ຫ້າ ສິບ. Exception : 20 se dit « ຊາວ » (sao).",
      "Après une dizaine, « un » devient « ເອັດ » (ète) : 11 = ສິບເອັດ, 21 = ຊາວເອັດ.",
      "Les prix sont en milliers de kips, et 10 000 se dit « ສິບ ພັນ » (dix mille) : 50 000 = ຫ້າ ສິບ ພັນ. Les vendeurs abrègent souvent : « ຫ້າສິບ » pour 50 000.",
      "Dans le doute, montrez votre téléphone avec la calculatrice : c'est l'usage sur tous les marchés.",
    ],
    lessons: [
      {
        title: 'De 1 à 5',
        words: [
          t('ໜຶ່ງ', 'neung', 'un'),
          t('ສອງ', 'sòng', 'deux'),
          t('ສາມ', 'sam', 'trois'),
          t('ສີ່', 'si', 'quatre'),
          t('ຫ້າ', 'ha', 'cinq'),
        ],
        phrases: [
          ['ໜຶ່ງ ສອງ ສາມ', 'Un, deux, trois.'],
          ['ສາມ ສີ່ ຫ້າ', 'Trois, quatre, cinq.'],
          ['ຫ້າ ສີ່ ສາມ ສອງ ໜຶ່ງ', 'Cinq, quatre, trois, deux, un.'],
          ['ສອງ ສີ່', 'Deux, quatre.'],
          ['ໜຶ່ງ ສາມ ຫ້າ', 'Un, trois, cinq.'],
        ],
      },
      {
        title: 'De 6 à 10',
        words: [
          t('ຫົກ', 'hok', 'six'),
          t('ເຈັດ', 'tchèt', 'sept'),
          t('ແປດ', 'pèt', 'huit'),
          t('ເກົ້າ', 'kao', 'neuf'),
          t('ສິບ', 'sip', 'dix'),
        ],
        phrases: [
          ['ຫົກ ເຈັດ ແປດ', 'Six, sept, huit.'],
          ['ເກົ້າ ສິບ', 'Neuf, dix.'],
          ['ສິບ ເກົ້າ ແປດ ເຈັດ ຫົກ', 'Dix, neuf, huit, sept, six.'],
          ['ສອງ ສີ່ ຫົກ ແປດ ສິບ', 'Deux, quatre, six, huit, dix.'],
          ['ໜຶ່ງ ສາມ ຫ້າ ເຈັດ ເກົ້າ', 'Un, trois, cinq, sept, neuf.'],
        ],
      },
      {
        title: 'Les prix',
        words: [
          t('ຊາວ', 'sao', 'vingt'),
          t('ຮ້ອຍ', 'hoï', 'cent'),
          t('ພັນ', 'phane', 'mille'),
          t('ກີບ', 'kip', 'kip (la monnaie)'),
          t('ເທົ່າໃດ', 'thao daï', 'combien'),
          t('ລາຄາ', 'la-kha', 'prix'),
        ],
        phrases: [
          ['ລາຄາ ເທົ່າໃດ', 'Quel est le prix ?'],
          ['ຫ້າ ພັນ ກີບ', 'Cinq mille kips.'],
          ['ສິບ ພັນ ກີບ', 'Dix mille kips.'],
          ['ຊາວ ພັນ ກີບ', 'Vingt mille kips.'],
          ['ຫ້າ ສິບ ພັນ ກີບ', 'Cinquante mille kips.'],
          ['ຮ້ອຍ ພັນ ກີບ', 'Cent mille kips.'],
          ['ສອງ ຮ້ອຍ ພັນ ກີບ', 'Deux cent mille kips.'],
        ],
      },
    ],
  },
  {
    id: 'manger',
    title: 'Manger et boire',
    subtitle: 'Commander, doser le piment, payer',
    tips: [
      "Pour commander : « ເອົາ… » (ao, je prends) ou, plus poli, « ຂໍ… » (khò, je voudrais). Ajoutez « ແດ່ » à la fin pour adoucir.",
      "Le riz gluant (ເຂົ້າໜຽວ) se mange avec les doigts, en petite boule qu'on trempe dans les plats. Le « ລາບ » (laap), salade de viande hachée aux herbes, est le plat national.",
      "Le piment se négocie : « ບໍ່ ເຜັດ » = pas épicé, « ເຜັດ ໜ້ອຍໜຶ່ງ » = un peu épicé. « Pas épicé » reste souvent relevé.",
      "Pour l'addition : « ເກັບເງິນ ແດ່ » (kèp ngeune dè), littéralement « encaissez, s'il vous plaît ».",
    ],
    lessons: [
      {
        title: "J'ai faim",
        words: [
          t('ກິນ', 'kine', 'manger'),
          t('ດື່ມ', 'deum', 'boire'),
          t('ຢາກ', 'yak', 'vouloir, avoir envie de'),
          t('ເຂົ້າ', 'khao', 'riz ; repas', '« ກິນ ເຂົ້າ » veut dire prendre un repas.'),
          t('ນ້ຳ', 'nam', 'eau'),
          t('ແຊບ', 'sèp', 'bon, délicieux'),
        ],
        phrases: [
          ['ຂ້ອຍ ຢາກ ກິນ ເຂົ້າ', 'Je veux manger.'],
          ['ຂ້ອຍ ຢາກ ດື່ມ ນ້ຳ', "Je veux boire de l'eau."],
          ['ແຊບ ຫຼາຍ', "C'est très bon."],
          ['ແຊບ ບໍ', "C'est bon ?"],
          ['ເຈົ້າ ຢາກ ກິນ ຫຍັງ', 'Vous voulez manger quoi ?'],
          ['ບໍ່ ແຊບ', "Ce n'est pas bon."],
        ],
      },
      {
        title: 'Commander',
        words: [
          t('ເອົາ', 'ao', 'prendre (pour commander)'),
          t('ຂໍ', 'khò', 'je voudrais ; demander'),
          t('ເຜັດ', 'phèt', 'épicé, piquant'),
          t('ເຂົ້າໜຽວ', 'khao niao', 'riz gluant'),
          t('ໄກ່', 'kaï', 'poulet'),
          t('ໝູ', 'mou', 'porc'),
          t('ລາບ', 'lap', 'laap (salade de viande hachée)'),
        ],
        phrases: [
          ['ເອົາ ລາບ ໄກ່', 'Je prends un laap au poulet.'],
          ['ຂໍ ເຂົ້າໜຽວ ແດ່', "Du riz gluant, s'il vous plaît."],
          ['ບໍ່ ເຜັດ', 'Pas épicé.'],
          ['ເຜັດ ໜ້ອຍໜຶ່ງ', 'Un peu épicé.'],
          ['ເຜັດ ຫຼາຍ', 'Très épicé.'],
          ['ຂ້ອຍ ບໍ່ ກິນ ໝູ', 'Je ne mange pas de porc.'],
          ['ຂໍ ລາບ ໝູ ບໍ່ ເຜັດ', 'Je voudrais un laap au porc, pas épicé.'],
        ],
      },
      {
        title: "Boire, et l'addition",
        words: [
          t('ເບຍລາວ', 'bia lao', 'Beerlao (la bière nationale)'),
          t('ກາເຟ', 'ka-fé', 'café', 'Le café lao, du plateau des Bolovens, se boit souvent glacé avec du lait concentré.'),
          t('ເຢັນ', 'yène', 'froid, glacé'),
          t('ຮ້ອນ', 'hone', 'chaud'),
          t('ນ້ຳກ້ອນ', 'nam kone', 'glaçons'),
          t('ເກັບເງິນ', 'kèp ngeune', "l'addition"),
        ],
        phrases: [
          ['ຂໍ ເບຍລາວ ແດ່', "Une Beerlao, s'il vous plaît."],
          ['ຂໍ ກາເຟ ເຢັນ', 'Je voudrais un café glacé.'],
          ['ກາເຟ ຮ້ອນ', 'Un café chaud.'],
          ['ບໍ່ ເອົາ ນ້ຳກ້ອນ', 'Sans glaçons.'],
          ['ເກັບເງິນ ແດ່', "L'addition, s'il vous plaît."],
          ['ເບຍລາວ ເຢັນ ແຊບ ຫຼາຍ', 'La Beerlao fraîche, c\'est très bon.'],
        ],
      },
    ],
  },
  {
    id: 'acheter',
    title: 'Acheter',
    subtitle: 'Demander le prix, marchander avec le sourire',
    tips: [
      "Sur les marchés, on marchande poliment et en souriant : « ແພງ ຫຼາຍ » (c'est très cher), puis « ຫຼຸດ ໄດ້ ບໍ » (vous pouvez baisser ?). Moins âprement qu'en Thaïlande ou au Vietnam.",
      "« ໄດ້ » (daï) après un verbe veut dire « pouvoir » ; « … ໄດ້ ບໍ » demande si c'est possible.",
    ],
    lessons: [
      {
        title: "C'est combien ?",
        words: [
          t('ອັນນີ້', 'ane ni', 'ceci, ça'),
          t('ຊື້', 'seu', 'acheter'),
          t('ແພງ', 'phèng', 'cher'),
          t('ຖືກ', 'theuk', 'bon marché, pas cher'),
          t('ຫຼຸດ', 'lout', 'baisser (un prix)'),
          t('ໄດ້', 'daï', 'pouvoir'),
        ],
        phrases: [
          ['ອັນນີ້ ເທົ່າໃດ', 'Ça coûte combien ?'],
          ['ຂ້ອຍ ຢາກ ຊື້ ອັນນີ້', 'Je veux acheter ça.'],
          ['ແພງ ຫຼາຍ', "C'est très cher."],
          ['ຫຼຸດ ໄດ້ ບໍ', 'Vous pouvez baisser le prix ?'],
          ['ອັນນີ້ ຖືກ', "Ça, c'est pas cher."],
          ['ເອົາ ອັນນີ້', 'Je prends ça.'],
          ['ສາມ ສິບ ພັນ ກີບ ໄດ້ ບໍ', 'Trente mille kips, ça va ?'],
        ],
      },
    ],
  },
]

export const lao: Course = {
  id: 'lo',
  lang: 'lo',
  voice: 'lo-LA',
  title: 'Lao',
  icon: '🇱🇦',
  path: true,
  romanized: true,
  properNouns: PROPER_NOUNS,
  units: buildPathUnits('l', units, EMOJI),
}
