export interface Dimensions {
  length: number;
  width: number;
  height: number;
}

export interface Product {
  id: string;
  number: string;
  name: string;
  /** Артикул із прайсу, наприклад «294». */
  article?: string;
  dimensions: Dimensions;
  /** Кінцева ціна за 1 шт. з прайс-листа, однакова для будь-якої кількості. */
  basePrice: number;
  sourceQuantity?: number;
}

export interface PartnerAccount {
  partner: boolean;
  productPrices?: Record<string, number>;
}

export const MAX_QUANTITY = 50_000;
/** Версія прайс-листа: при зміні сайт і сервер одноразово оновлюють ціни та артикули стандартних коробок. */
export const PRICE_LIST_VERSION = '2026-12-toffipacks';

export const products: Product[] = [
  {
    id: 'box-301',
    number: '301',
    article: '294',
    name: 'Самозбірна коробка №301',
    dimensions: { length: 165, width: 100, height: 30 },
    basePrice: 7.4,
    sourceQuantity: 1000,
  },
  {
    id: 'box-302',
    number: '302',
    article: '233',
    name: 'Самозбірна коробка №302',
    dimensions: { length: 130, width: 130, height: 50 },
    basePrice: 9.2,
    sourceQuantity: 800,
  },
  {
    id: 'box-303',
    number: '303',
    article: '053',
    name: 'Самозбірна коробка №303',
    dimensions: { length: 190, width: 150, height: 100 },
    basePrice: 19.25,
    sourceQuantity: 800,
  },
  {
    id: 'box-304',
    number: '304',
    article: '163',
    name: 'Самозбірна коробка №304',
    dimensions: { length: 230, width: 150, height: 35 },
    basePrice: 12.68,
    sourceQuantity: 800,
  },
  {
    id: 'box-305',
    number: '305',
    article: '114',
    name: 'Самозбірна коробка №305',
    dimensions: { length: 160, width: 85, height: 110 },
    basePrice: 8.8,
  },
  {
    id: 'box-306',
    number: '306',
    article: '269',
    name: 'Самозбірна коробка №306',
    dimensions: { length: 145, width: 145, height: 40 },
    basePrice: 8.8,
    sourceQuantity: 1000,
  },
  {
    id: 'box-307',
    number: '307',
    article: '277',
    name: 'Самозбірна коробка №307',
    dimensions: { length: 280, width: 180, height: 100 },
    basePrice: 20.48,
    sourceQuantity: 500,
  },
  {
    id: 'box-308',
    number: '308',
    article: '066',
    name: 'Самозбірна коробка №308',
    dimensions: { length: 250, width: 180, height: 40 },
    basePrice: 14.35,
    sourceQuantity: 800,
  },
  {
    id: 'box-309',
    number: '309',
    article: '136',
    name: 'Самозбірна коробка №309',
    dimensions: { length: 210, width: 150, height: 50 },
    basePrice: 14.35,
    sourceQuantity: 900,
  },
  {
    id: 'box-310',
    number: '310',
    article: '067',
    name: 'Самозбірна коробка №310',
    dimensions: { length: 260, width: 260, height: 50 },
    basePrice: 17.2,
    sourceQuantity: 600,
  },
  {
    id: 'box-311',
    number: '311',
    article: '253',
    name: 'Самозбірна коробка №311',
    dimensions: { length: 370, width: 170, height: 100 },
    basePrice: 19.25,
  },
  {
    id: 'box-101',
    number: '101',
    name: 'Самозбірна коробка №101',
    dimensions: { length: 178, width: 115, height: 48 },
    basePrice: 6.8,
    sourceQuantity: 800,
  },
];

export const faqItems = [
  {
    question: 'Як відбувається доставка?',
    answer:
      'Доставляємо по Києву та Київській області. Формат, точну адресу й вартість потрібно уточнити з менеджером під час підтвердження заявки.',
  },
  {
    question: 'Які строки виготовлення?',
    answer:
      'Строк залежить від розміру коробки, тиражу та завантаження виробництва. Менеджер називає точну дату до запуску замовлення.',
  },
  {
    question: 'Що отримує постійний клієнт?',
    answer:
      'Після підтвердження менеджером у кабінеті активується персональна ціна. Вона автоматично відображається в каталозі та кошику.',
  },
  {
    question: 'Як проходить оплата?',
    answer:
      'Форму оплати, рахунок і підсумкову суму менеджер погоджує з вами до початку виготовлення.',
  },
  {
    question: 'Чи працюєте ви з малим і великим бізнесом?',
    answer:
      'Так. Можна почати з невеликої партії або замовити регулярний великий тираж. Ціна за штуку однакова для будь-якого тиражу, а постійним клієнтам менеджер призначає персональну.',
  },
  {
    question: 'Чи робите коробки під індивідуальний запит?',
    answer:
      'Так. Якщо серед готових розмірів немає потрібного, вкажіть габарити й особливості замовлення в коментарі. Менеджер уточнить деталі та підготує розрахунок.',
  },
];

export interface SupportTopic {
  id: string;
  question: string;
  answer: string;
  actionLabel: string;
  actionHref: string;
}

export const supportTopics: SupportTopic[] = [
  {
    id: 'find-size',
    question: 'Як обрати розмір?',
    answer:
      'У каталозі вказано внутрішні габарити кожної коробки. Знайдіть потрібний розмір за номером або габаритами, а якщо сумніваєтеся — зателефонуйте нам.',
    actionLabel: 'Перейти до каталогу',
    actionHref: '#catalog',
  },
  {
    id: 'calculate-price',
    question: 'Як дізнатися ціну?',
    answer:
      'Ціна за штуку вказана в картці кожної коробки й однакова для будь-якої кількості. Постійним клієнтам менеджер призначає персональну ціну.',
    actionLabel: 'Дивитися ціни',
    actionHref: '#catalog',
  },
  {
    id: 'delivery',
    question: 'Як працює доставка?',
    answer:
      'Доставляємо по Києву та Київській області. Формат, адресу й вартість менеджер погоджує під час підтвердження заявки.',
    actionLabel: 'Умови доставки',
    actionHref: '#delivery',
  },
  {
    id: 'lead-time',
    question: 'Які строки виготовлення?',
    answer:
      'Строк залежить від розміру, тиражу та завантаження виробництва. Точну дату менеджер назве до запуску замовлення.',
    actionLabel: 'Залишити заявку',
    actionHref: '#request',
  },
  {
    id: 'personal-price',
    question: 'Де побачити мої ціни?',
    answer:
      'Увійдіть до кабінету за номером телефону. Якщо менеджер призначив персональні ціни, вони автоматично з’являться в кабінеті, каталозі та кошику.',
    actionLabel: 'Відкрити кабінет',
    actionHref: '#account',
  },
  {
    id: 'custom-size',
    question: 'Немає потрібного розміру?',
    answer:
      'Опишіть потрібні габарити, кількість та особливості у коментарі до заявки. Менеджер уточнить деталі й підготує окремий розрахунок.',
    actionLabel: 'Описати запит',
    actionHref: '#request',
  },
];

export function formatMoney(value: number): string {
  return new Intl.NumberFormat('uk-UA', {
    style: 'currency',
    currency: 'UAH',
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function publicUnitPrice(product: Product): number {
  return product.basePrice;
}

export function articleLabel(article?: string | null): string {
  const value = String(article ?? '').trim();
  return value ? `Арт. ${value}` : '';
}

export function unitPrice(product: Product, account?: PartnerAccount | null): number {
  return personalUnitPrice(product, account) ?? publicUnitPrice(product);
}

export function personalUnitPrice(
  product: Product,
  account?: PartnerAccount | null,
): number | null {
  if (!account?.partner) return null;
  const price = Number(account.productPrices?.[product.id]);
  return Number.isFinite(price) && price > 0 ? price : null;
}

export function productVolume(product: Product): number {
  const { length, width, height } = product.dimensions;
  return length * width * height;
}
