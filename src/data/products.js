import partyhard from '../assets/partyhard.jpg'
import moshordie from '../assets/moshordie.jpg'
import zombie from '../assets/zombie.jpg'
import girl from '../assets/girl.jpg'
import logo from '../assets/logo.png'
import band from '../assets/band.jpg'

export const PRINTS = { partyhard, moshordie, zombie, girl, logo, band }

export const CURRENCY = 'сом'
export const formatPrice = (n) => `${n.toLocaleString('ru-RU')} ${CURRENCY}`

export const CATEGORIES = [
  { id: 'all', name: 'Весь мерч', icon: '🦈' },
  { id: 'tees', name: 'Футболки', icon: '👕' },
  { id: 'hoodies', name: 'Худи и лонгсливы', icon: '🧥' },
  { id: 'music', name: 'Музыка', icon: '💿' },
  { id: 'posters', name: 'Постеры', icon: '🖼️' },
  { id: 'stuff', name: 'Аксессуары', icon: '🎒' },
]

const TEE_SIZES = ['S', 'M', 'L', 'XL', 'XXL']

// mockup.type: tee | longsleeve | hoodie | cd | poster | cap | patch | stickers | mug | tote
export const PRODUCTS = [
  {
    id: 'party-hard-tee',
    name: 'Футболка «Party Hard»',
    category: 'tees',
    price: 1600,
    badge: 'new',
    rating: 5,
    sizes: TEE_SIZES,
    colors: [
      { id: 'black', name: 'Чёрная', hex: '#141016' },
      { id: 'purple', name: 'Фиолетовая', hex: '#4b1670' },
    ],
    mockup: { type: 'tee', print: 'partyhard' },
    stock: 24,
    description:
      'Обложка нового сингла «Party Hard» на всю грудь: зомби в 3D-очках, акула с пивом и диско-шар. Плотный хлопок 180 г/м², шелкография, которая не трескается после десятка мошпитов.',
  },
  {
    id: 'logo-tee-lime',
    name: 'Футболка «Logo Toxic»',
    category: 'tees',
    price: 1400,
    rating: 4,
    sizes: TEE_SIZES,
    colors: [
      { id: 'black', name: 'Чёрная', hex: '#141016' },
      { id: 'lime', name: 'Кислотная', hex: '#a6ef1a' },
    ],
    mockup: { type: 'tee', print: 'logo' },
    stock: 40,
    description:
      'Классический логотип группы кислотно-зелёной краской. Базовая вещь, в которой не стыдно и на концерт, и в универ.',
  },
  {
    id: 'mosh-or-die-tee',
    name: 'Футболка «Mosh or Die»',
    category: 'tees',
    price: 1700,
    oldPrice: 2000,
    badge: 'sale',
    rating: 5,
    sizes: TEE_SIZES,
    colors: [{ id: 'pink', name: 'Розовая', hex: '#e0369b' }, { id: 'black', name: 'Чёрная', hex: '#141016' }],
    mockup: { type: 'tee', print: 'girl' },
    stock: 7,
    description:
      'Принт с афиши хэллоуинской вечеринки «Mosh or Die». Тираж остался с концерта, поэтому со скидкой и пока есть размеры.',
  },
  {
    id: 'zombie-hoodie',
    name: 'Худи «Broken Zombie»',
    category: 'hoodies',
    price: 3900,
    badge: 'hit',
    rating: 5,
    sizes: TEE_SIZES,
    colors: [{ id: 'black', name: 'Чёрное', hex: '#17131a' }, { id: 'purple', name: 'Фиолетовое', hex: '#3d1160' }],
    mockup: { type: 'hoodie', print: 'zombie' },
    stock: 12,
    description:
      'Тёплое худи на флисе с капюшоном и карманом-кенгуру. На груди — тот самый зомби с промо-баннера группы.',
  },
  {
    id: 'party-longsleeve',
    name: 'Лонгслив «Party Hard»',
    category: 'hoodies',
    price: 2300,
    rating: 4,
    sizes: TEE_SIZES,
    colors: [{ id: 'black', name: 'Чёрный', hex: '#141016' }],
    mockup: { type: 'longsleeve', print: 'partyhard' },
    stock: 15,
    description: 'Лонгслив с обложкой «Party Hard» на груди. Для тех, кто тусуется и в межсезонье.',
  },
  {
    id: 'party-hard-cd',
    name: 'CD-сингл «Party Hard»',
    category: 'music',
    price: 700,
    badge: 'new',
    rating: 5,
    mockup: { type: 'cd', print: 'partyhard' },
    stock: 50,
    description:
      'Физический релиз сингла в джевел-кейсе с буклетом. Каждый диск подписан участниками группы.',
  },
  {
    id: 'mosh-poster',
    name: 'Постер «Mosh or Die», A2',
    category: 'posters',
    price: 900,
    rating: 5,
    mockup: { type: 'poster', print: 'moshordie' },
    stock: 18,
    description: 'Афиша Хэллоуин-вечеринки в Lenore Pub в формате A2. Плотная матовая бумага.',
  },
  {
    id: 'band-poster',
    name: 'Постер с группой, A2',
    category: 'posters',
    price: 900,
    rating: 4,
    mockup: { type: 'poster', print: 'band', wide: true },
    stock: 20,
    description: 'Промо-фото всего состава на фоне зомби. На стену над кроватью — самое то.',
  },
  {
    id: 'logo-cap',
    name: 'Кепка с логотипом',
    category: 'stuff',
    price: 1200,
    rating: 4,
    colors: [{ id: 'black', name: 'Чёрная', hex: '#18141b' }, { id: 'pink', name: 'Розовая', hex: '#d83c9e' }],
    mockup: { type: 'cap', print: 'logo' },
    stock: 10,
    description: 'Пятипанельная кепка-тракер с сеткой. Логотип вышит кислотно-зелёной нитью.',
  },
  {
    id: 'zombie-patch',
    name: 'Нашивка «Zombie»',
    category: 'stuff',
    price: 350,
    rating: 5,
    mockup: { type: 'patch', print: 'zombie' },
    stock: 60,
    description: 'Вышитая нашивка ⌀ 9 см на клеевой основе. Пришивается на косуху, рюкзак, что угодно.',
  },
  {
    id: 'sticker-pack',
    name: 'Набор стикеров (5 шт.)',
    category: 'stuff',
    price: 250,
    badge: 'hit',
    rating: 5,
    mockup: { type: 'stickers' },
    stock: 100,
    description: 'Пять виниловых водостойких стикеров: логотип, акула, зомби, Party Hard и Mosh or Die.',
  },
  {
    id: 'party-mug',
    name: 'Кружка «Party Hard»',
    category: 'stuff',
    price: 800,
    rating: 4,
    mockup: { type: 'mug', print: 'partyhard' },
    stock: 0,
    description: 'Керамическая кружка 330 мл. Для пива не подходит, проверяли.',
  },
  {
    id: 'tote-bag',
    name: 'Шоппер «Your Broken Face»',
    category: 'stuff',
    price: 950,
    rating: 4,
    mockup: { type: 'tote', print: 'logo' },
    stock: 25,
    description: 'Хлопковая сумка-шоппер с длинными ручками. Влезает весь мерч, купленный на концерте.',
  },
]

export const getProduct = (id) => PRODUCTS.find((p) => p.id === id)

export const PROMO_CODES = { PARTYHARD: 10, MOSHORDIE: 15 }

export const GIGS = [
  { date: '13 дек', iso: '2026-12-13T19:00:00+06:00', city: 'Бишкек', place: 'Lenore Pub' },
  { date: '27 дек', iso: '2026-12-27T19:00:00+06:00', city: 'Алматы', place: 'Новогодний мош' },
  { date: '17 янв', iso: '2027-01-17T19:00:00+05:00', city: 'Ташкент', place: 'TBA' },
]

// [подпись, что искать, вес]
export const TAGS = [
  ['зомби', 'зомби', 5], ['акула', 'акул', 3], ['party hard', 'party hard', 6], ['mosh or die', 'mosh', 4],
  ['худи', 'худи', 3], ['футболки', 'футболк', 5], ['постеры', 'постер', 2], ['стикеры', 'стикер', 2],
  ['cd', 'cd', 3], ['кепки', 'кепк', 1], ['нашивки', 'нашивк', 2], ['шоппер', 'шоппер', 1],
]
