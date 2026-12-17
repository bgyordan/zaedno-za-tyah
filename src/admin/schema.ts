// What can be edited, described in plain Bulgarian.
import type { Field } from './forms';

export const CATEGORIES = ['Новини', 'Събития', 'Инициативи'];

const TITLE_HINT = 'Думи между *звездички* излизат в цветен курсив.';
const label: Field = { key: 'label', label: 'Малък надпис над секцията', type: 'text' };
const heading: Field = { key: 'heading', label: 'Заглавие', type: 'text', hint: TITLE_HINT };
const buttons: Field = { key: 'buttons', label: 'Бутони', type: 'list', itemLabel: 'Бутон', fields: [
  { key: 'text', label: 'Надпис на бутона', type: 'text' },
  { key: 'link', label: 'Води към', type: 'text', placeholder: '/kontakti/' },
] };
const stats: Field = { key: 'stats', label: 'Числа', type: 'list', itemLabel: 'Число', fields: [
  { key: 'value', label: 'Число', type: 'text', placeholder: '90+' },
  { key: 'label', label: 'Какво означава', type: 'text' },
] };

export const SECTION_TYPES: Record<string, { name: string; icon: string; desc: string; fields: Field[] }> = {
  text: { name: 'Текст', icon: '📝', desc: 'Заглавие и текст, по желание с каре отстрани', fields: [
    label, heading, { key: 'body', label: 'Текст', type: 'rich' },
    { key: 'aside_big', label: 'Каре отстрани: голямо число', type: 'text' },
    { key: 'aside_title', label: 'Каре отстрани: заглавие', type: 'text' },
    { key: 'aside_items', label: 'Каре отстрани: списък', type: 'strings', addLabel: 'Добави точка' },
    { key: 'aside_contacts', label: 'Покажи телефона и имейла в карето', type: 'bool' },
    { key: 'aside_note', label: 'Каре отстрани: бележка', type: 'textarea' },
    { key: 'facts', label: 'Каре отстрани: кратка информация', type: 'list', itemLabel: 'Ред', summary: (o: any) => [o.label, o.value].filter(Boolean).join(': '), fields: [
      { key: 'label', label: 'Какво', type: 'text', placeholder: 'Репетиции' },
      { key: 'value', label: 'Стойност', type: 'text', placeholder: 'Вторник и четвъртък, 18:00' },
    ] },
  ] },
  cards: { name: 'Карти', icon: '🗂', desc: 'Няколко карти с заглавие и кратък текст', fields: [
    label, heading, { key: 'intro', label: 'Въвеждащ текст', type: 'rich', small: true },
    { key: 'style', label: 'Вид на картите', type: 'select', options: [
      { value: 'plain', label: 'Обикновени' }, { value: 'numbered', label: 'С номера 01, 02, 03…' },
      { value: 'soft', label: 'С цветни петна' }, { value: 'people', label: 'Хора (длъжност и име)' }, { value: 'steps', label: 'Големи карти (Как да помогнете)' }] },
    { key: 'columns', label: 'Карти на ред', type: 'select', options: [{ value: 3, label: '3' }, { value: 2, label: '2' }, { value: 4, label: '4' }] },
    { key: 'items', label: 'Карти', type: 'list', itemLabel: 'Карта', fields: [
      { key: 'meta', label: 'Малък надпис (по желание)', type: 'text' },
      { key: 'title', label: 'Заглавие', type: 'text' },
      { key: 'text', label: 'Текст', type: 'textarea' },
      { key: 'link', label: 'Води към (по желание)', type: 'text', placeholder: '/kontakti/' },
    ] },
    { key: 'note', label: 'Бележка под картите', type: 'text' },
  ] },
  stats: { name: 'Числа', icon: '🔢', desc: 'Големи числа с кратко описание', fields: [label, heading, stats] },
  mission: { name: 'Тъмно каре', icon: '🟩', desc: 'Тъмно тюркоазено каре с текст и числа', fields: [label, heading, { key: 'text', label: 'Текст', type: 'textarea' }, stats] },
  list: { name: 'Списък', icon: '📋', desc: 'Номериран списък или етикети', fields: [
    label, heading,
    { key: 'style', label: 'Вид', type: 'select', options: [{ value: 'values', label: 'Номериран списък' }, { value: 'chips', label: 'Етикети' }] },
    { key: 'items', label: 'Точки', type: 'strings', addLabel: 'Добави точка' },
  ] },
  quote: { name: 'Цитат', icon: '❝', desc: 'Голям цитат в средата', fields: [
    { key: 'text', label: 'Цитат', type: 'textarea' },
    { key: 'cite', label: 'Подпис под цитата (по желание)', type: 'text' }, buttons,
  ] },
  gallery: { name: 'Галерия', icon: '🖼', desc: 'Снимки с надписи; кликване ги отваря на цял екран', fields: [
    label, heading,
    { key: 'images', label: 'Снимки', type: 'list', itemLabel: 'Снимка', summary: (o: any) => o.caption || '', fields: [
      { key: 'src', label: 'Снимка', type: 'image' },
      { key: 'caption', label: 'Надпис (по желание)', type: 'text' },
    ] },
  ] },
  cta: { name: 'Цветно каре с бутон', icon: '📣', desc: 'Призив за действие с бутон', fields: [
    heading, { key: 'text', label: 'Текст', type: 'textarea' }, buttons,
    { key: 'contacts', label: 'Покажи телефона и имейла', type: 'bool' },
  ] },
  documents: { name: 'Документите', icon: 'file', desc: 'Показва файловете от раздел „Документи“', fields: [label, heading] },
  posts: { name: 'Последни новини', icon: 'news', desc: 'Показва последните новини', fields: [
    label, heading, { key: 'count', label: 'Колко да се показват', type: 'number' },
    { key: 'filters', label: 'Покажи бутони за категориите', type: 'bool' },
    { key: 'empty', label: 'Текст, когато още няма новини (празно = секцията се скрива)', type: 'text' },
  ] },
  events: { name: 'Събития', icon: 'calendar', desc: 'Показва предстоящите събития (отминалите се скриват сами)', fields: [
    label, heading, { key: 'count', label: 'Колко да се показват (празно = всички)', type: 'number' },
    { key: 'empty', label: 'Текст, когато няма предстоящи събития', type: 'text' },
  ] },
  contact: { name: 'Контакти и форма', icon: '✉️', desc: 'Адрес, телефони, работно време, форма и карта (данните са в „Контакти и меню“)', fields: [
    label, heading, { key: 'form', label: 'Покажи формата за съобщение (без нея – адрес и карта един до друг)', type: 'bool' },
  ] },
};

export const HERO_FIELDS: Field[] = [
  { key: 'label', label: 'Малък надпис над заглавието', type: 'text' },
  { key: 'title', label: 'Голямо заглавие', type: 'text', hint: TITLE_HINT, big: true },
  { key: 'subtitle', label: 'Подзаглавие (на началната страница – надпис под снимката)', type: 'text' },
  { key: 'text', label: 'Текст до заглавието', type: 'rich', small: true },
  { key: 'image', label: 'Снимка в мека форма (само за началната страница; без снимка се показва логото)', type: 'image' },
  buttons,
];

export const PAGES: { file: string; name: string; url: string }[] = [
  { file: 'home', name: 'Начало', url: '/' },
  { file: 'za-nas', name: 'За нас', url: '/za-nas/' },
  { file: 'pomognete', name: 'Как да помогнете', url: '/pomognete/' },
  { file: 'novini', name: 'Новини', url: '/novini/' },
  { file: 'dokumenti', name: 'Документи', url: '/dokumenti/' },
  { file: 'kontakti', name: 'Контакти', url: '/kontakti/' },
  { file: 'poveritelnost', name: 'Поверителност', url: '/poveritelnost/' },
  { file: 'en', name: 'English (английската версия)', url: '/en/' },
];

export type Coll = {
  key: string; name: string; one: string; dir: string; ext: 'md' | 'yml'; icon: string; addLabel: string;
  titleKey: string; dateKey?: string; imageKey?: string; url?: (id: string) => string; sortKey: string; sortDesc?: boolean;
  fields: Field[]; bodyLabel?: string; defaults: () => Record<string, any>;
};

export const COLLECTIONS: Coll[] = [
  { key: 'posts', name: 'Новини', one: 'новина', dir: 'src/content/posts', ext: 'md', icon: 'news', addLabel: 'Напиши новина',
    titleKey: 'title', dateKey: 'date', imageKey: 'image', url: (id) => `/${id}/`, sortKey: 'date', sortDesc: true,
    bodyLabel: 'Текст на новината',
    defaults: () => ({ date: new Date().toISOString().slice(0, 10), categories: ['Новини'] }),
    fields: [
      { key: 'title', label: 'Заглавие', type: 'text', big: true, placeholder: 'Напишете заглавие…' },
      { key: 'date', label: 'Дата', type: 'date' },
      { key: 'categories', label: 'Категория', type: 'chips', options: CATEGORIES, hint: 'Изберете една или повече.' },
      { key: 'image', label: 'Снимки', type: 'photos', galleryKey: 'gallery', hint: 'Главната снимка (със звездичка) стои най-горе и в списъка с новини. Останалите се показват като галерия под текста.' },
    ] },
  { key: 'events', name: 'Събития', one: 'събитие', dir: 'src/content/events', ext: 'md', icon: 'calendar', addLabel: 'Добави събитие',
    titleKey: 'title', dateKey: 'start', imageKey: 'image', url: (id) => `/event/${id}/`, sortKey: 'start', sortDesc: true,
    bodyLabel: 'Описание на събитието',
    defaults: () => ({ start: new Date().toISOString().slice(0, 10) }),
    fields: [
      { key: 'title', label: 'Име на събитието', type: 'text', big: true },
      { key: 'start', label: 'Начална дата', type: 'date' },
      { key: 'end', label: 'Крайна дата (ако е повече от един ден)', type: 'date' },
      { key: 'time', label: 'Час', type: 'text', placeholder: '10:00 – 17:00' },
      { key: 'location', label: 'Място', type: 'text', placeholder: 'Музей за нова история, Варна' },
      { key: 'image', label: 'Снимки', type: 'photos', galleryKey: 'gallery', hint: 'Главната снимка (със звездичка) стои най-горе. Останалите се показват като галерия.' },
      { key: 'link', label: 'Връзка за записване (по желание)', type: 'url', placeholder: 'https://…' },
    ] },
  { key: 'documents', name: 'Документи', one: 'документ', dir: 'src/content/documents', ext: 'yml', icon: 'file', addLabel: 'Качи документ',
    titleKey: 'title', sortKey: 'order',
    defaults: () => ({ order: 10 }),
    fields: [
      { key: 'title', label: 'Име на документа', type: 'text', big: true },
      { key: 'description', label: 'Кратко описание', type: 'text' },
      { key: 'file', label: 'Файл', type: 'file', hint: 'Ако няма файл, документът се показва като „Предстои“.' },
      { key: 'order', label: 'Подредба (1 = първи)', type: 'number' },
    ] },
];

export const SETTINGS_FIELDS: Field[] = [
  { key: 'phone', label: 'Телефон', type: 'text' },
  { key: 'phone2', label: 'Втори телефон', type: 'text' },
  { key: 'email', label: 'Имейл', type: 'email' },
  { key: 'address', label: 'Адрес', type: 'text' },
  { key: 'eik', label: 'ЕИК', type: 'text' },
  { key: 'facebook', label: 'Facebook страница', type: 'url' },
  { key: 'hours', label: 'Работно време', type: 'list', itemLabel: 'Ред', summary: (o: any) => [o.day, o.time].filter(Boolean).join(': '), fields: [
    { key: 'day', label: 'Дни', type: 'text', placeholder: 'Понеделник – Петък' },
    { key: 'time', label: 'Часове', type: 'text', placeholder: '09:00 – 17:00' },
  ] },
  { key: 'people', label: 'Управителен съвет (показва се на „Контакти“)', type: 'list', itemLabel: 'Човек', summary: (o: any) => [o.role, o.name].filter(Boolean).join(': '), fields: [
    { key: 'role', label: 'Длъжност', type: 'text', placeholder: 'Председател на УС' },
    { key: 'name', label: 'Име', type: 'text' },
  ] },
  { key: 'about', label: 'Кратък текст във футъра', type: 'textarea' },
  { key: 'footer_text', label: 'Текст в най-долната част', type: 'text', hint: '{year} се заменя с текущата година.' },
  { key: 'menu', label: 'Главно меню', type: 'list', itemLabel: 'Бутон в менюто', fields: [
    { key: 'text', label: 'Надпис', type: 'text' },
    { key: 'link', label: 'Води към', type: 'text' },
    { key: 'children', label: 'Падащо подменю', type: 'list', itemLabel: 'Подточка', fields: [
      { key: 'text', label: 'Надпис', type: 'text' }, { key: 'link', label: 'Води към', type: 'text' }] },
  ] },
];
