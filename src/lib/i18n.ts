// Надписи по шаблоните на двата езика. Текстовете на страниците са в src/content/pages (en.yml е английската).
export type Lang = 'bg' | 'en';
export const T = {
  bg: {
    skip: 'Към съдържанието', bigText: 'По-едър текст', bigTitle: 'По-едър текст', parents: 'Сдружение на родителите на децата от',
    csop: 'ЦСОП – Варна', brandSmall: 'Сдружение на родители · Варна', menu: 'Меню', openMenu: 'Отвори менюто', closeMenu: 'Затвори менюто',
    contactUs: 'Свържете се с нас', phone: 'Телефон', email: 'Имейл', address: 'Адрес', nav: 'Навигация', contacts: 'Контакти',
    with: 'Заедно с', csopFull: 'Център за специална образователна подкрепа – Варна', help: 'Как да помогнете', helpLink: '/pomognete/',
    ngo: 'Сдружение с нестопанска цел', eik: 'ЕИК', docs: 'Документи', privacy: 'Поверителност', legal: 'Правна информация',
    cookieB: 'Без проследяване.', cookie: 'Сайтът не използва бисквитки за анализ или реклама.', ok: 'Разбрах',
    board: 'Управителен съвет', soon: 'Телефон и имейл за връзка ще бъдат публикувани съвсем скоро.', hours: 'Работно време',
    mapTitle: 'Карта – как да ни намерите', writeUs: 'Пишете ни', writeUsText: 'Имате въпрос, идея или искате да помогнете? Изпратете ни съобщение.',
    other: 'English', otherHref: '/en/', otherLang: 'en',
  },
  en: {
    skip: 'Skip to content', bigText: 'Larger text', bigTitle: 'Larger text', parents: 'Association of the parents of children at',
    csop: 'CSOP Varna', brandSmall: 'Parents’ association · Varna', menu: 'Menu', openMenu: 'Open menu', closeMenu: 'Close menu',
    contactUs: 'Contact us', phone: 'Phone', email: 'Email', address: 'Address', nav: 'Navigation', contacts: 'Contact',
    with: 'Together with', csopFull: 'Centre for Special Educational Support – Varna', help: 'How to help', helpLink: '/en/#help',
    ngo: 'Non-profit association', eik: 'UIC', docs: 'Documents (BG)', privacy: 'Privacy (BG)', legal: 'Legal information',
    cookieB: 'No tracking.', cookie: 'This site uses no analytics or advertising cookies.', ok: 'Got it',
    board: 'Management Board', soon: 'Phone and email will be published very soon.', hours: 'Opening hours',
    mapTitle: 'Map – how to find us', writeUs: 'Write to us', writeUsText: 'A question, an idea or an offer to help? Send us a message.',
    other: 'Български', otherHref: '/', otherLang: 'bg',
  },
} as const;
export const form = {
  bg: {
    name: 'Име', email: 'Имейл', phone: 'Телефон', subject: 'Тема', message: 'Съобщение', hp: 'Не попълвайте',
    consent: 'Съгласен/на съм данните ми да бъдат използвани за отговор на запитването ми', privacy: 'Поверителност', privacyHref: '/poveritelnost/',
    send: 'Изпрати', sending: 'Изпращане…', ok: 'Благодарим! Съобщението е изпратено. Ще се свържем с вас скоро.',
    err: 'Съобщението не можа да бъде изпратено. Моля, пишете ни директно на имейл.',
    limit: 'Изпратихте няколко съобщения за кратко време. Моля, опитайте отново по-късно или пишете ни на имейл.',
    bot: 'Проверката „човек ли сте“ не мина. Презаредете страницата и опитайте отново.',
  },
  en: {
    name: 'Name', email: 'Email', phone: 'Phone', subject: 'Subject', message: 'Message', hp: 'Do not fill in',
    consent: 'I agree that my details may be used to reply to my message', privacy: 'Privacy', privacyHref: '/poveritelnost/',
    send: 'Send', sending: 'Sending…', ok: 'Thank you! Your message has been sent. We will get back to you soon.',
    err: 'The message could not be sent. Please email us directly.',
    limit: 'You have sent several messages in a short time. Please try again later or email us.',
    bot: 'The “are you human” check did not pass. Please reload the page and try again.',
  },
} as const;
