import type { Locale } from './i18n'
import { toCyrillic } from './transliterate'
const uz = {
  hero: 'Har bir qarashda — yangi dunyo.',
  intro: 'Ko‘rishingiz va uslubingiz uchun.',
  services: 'Aniq ko‘rishdan boshlanadi.',
  servicesIntro: 'Ko‘z tekshiruvidan mos ko‘zoynak tanlashgacha — kerakli xizmatni toping.',
  care: 'O‘zingizga qulay vaqtdan boshlang.',
  careText: 'Onlayn ariza qoldiring. Filial xodimi siz bilan bog‘lanib, tashrif vaqtini kelishadi.',
  explore: 'Xizmatlarni ko‘rish',
  navigation: 'Sahifalar',
  visit: 'Tashrifni rejalashtiring',
  concept: 'Optik konsept tasviri. Mavjud assortiment filialda aniqlashtiriladi.',
}
type EditorialCopy = typeof uz
const ru: EditorialCopy = {
  hero: 'Новый взгляд. Новый мир.', intro: 'Для вашего зрения и стиля.',
  services: 'Всё начинается с ясного зрения.', servicesIntro: 'От проверки зрения до выбора очков — найдите нужную услугу.',
  care: 'Начните с удобного времени.', careText: 'Оставьте заявку онлайн. Сотрудник филиала свяжется с вами и согласует время визита.',
  explore: 'Посмотреть услуги', navigation: 'Страницы', visit: 'Планируйте визит',
  concept: 'Оптическая концепция. Наличие ассортимента уточняйте в филиале.',
}
const en: EditorialCopy = {
  hero: 'A new way to see your world.', intro: 'For your vision. For your style.',
  services: 'It starts with clearer vision.', servicesIntro: 'From an eye examination to choosing your frames — find the service you need.',
  care: 'Start with a time that suits you.', careText: 'Leave an online request. A branch team member will call to arrange your visit.',
  explore: 'Explore services', navigation: 'Explore', visit: 'Plan your visit',
  concept: 'Optical concept image. Ask your branch about available frames.',
}
export function getEditorialCopy(locale: Locale): EditorialCopy {
  return locale === 'uz-cyrl' ? Object.fromEntries(Object.entries(uz).map(([key,value])=>[key,toCyrillic(value)])) as EditorialCopy : locale === 'ru' ? ru : locale === 'en' ? en : uz
}
