# zaedno.csop-varna.bg

Сайтът на **Сдружение с нестопанска цел „Заедно за тях“** (ЕИК 209064593) – сдружение на родителите на
децата от ЦСОП – Варна. Статичен сайт (Astro), хостван в Cloudflare (Workers + Static Assets), с админ панел
на `/admin/`. Всяка промяна от админ панела се записва в това хранилище и Cloudflare публикува сайта наново
за около минута. Изграден е по модела на zora-1912.com.

Сайтът е отделен от csop-varna.bg – сдружението е самостоятелно юридическо лице, а не част от центъра.

## Как се редактира

Отворете **https://zaedno.csop-varna.bg/admin/** и влезте. При първото влизане администраторът свързва панела
с GitHub (бутонът в панела води през стъпките), после добавя редакторите (майките от УС) с потребителско име
и парола.

| Раздел в админ панела | Какво съдържа |
|---|---|
| Новини | Новините (заглавие, дата, категория, снимки, текст) |
| Събития | Базари, празници, работилници – отминалите се скриват сами |
| Документи | Устав, годишни отчети (без файл = „Предстои“) |
| Страници | Текстовете на всички страници, разделени на секции |
| Контакти и меню | Телефон, имейл, адрес, УС, меню |

В заглавията думи между `*звездички*` излизат в цвят (без началната страница).

**Снимки на деца** се публикуват само със съгласие на родителите им.

## Какво още липсва

* телефон и имейл за контакт → „Контакти и меню“
* банкова сметка (IBAN) → страница „Как да помогнете“, каре „Дарение в обществена полза“
* уставът (PDF) → „Документи“
* оригиналните снимки от базара → начална страница (сегашните са изрязани от колажа и са малки), новини, събития

## Разработка

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # статичните файлове в dist/
npx wrangler dev   # сайтът + /api (входа в админ панела) локално
```

* `src/content/` – съдържанието (YAML/Markdown), което админ панелът редактира
* `src/data/settings.yml` – контакти, УС, меню
* `src/components/Sections.astro` – видовете секции
* `src/components/nishka/` – началната страница („Нишката“): прежда, помпони и етикети; текстовете ѝ са в `home.yml`, а етикетите
  в „Хванете нишката“ се взимат от картите на „Как да помогнете“ (`pomognete.yml`)
* `src/styles/site.css` + `src/styles/zaedno.css` – общ облик; `src/styles/nishka.css` се зарежда последен и държи цветовете
  (тъмно синьо, червена прежда, жълто) и шрифта за заглавия
* `worker/index.ts` – Cloudflare Worker: вход в админ панела (и форма за контакт, когато се включи)
* `scripts/cms-config.py` – генерира `public/admin/pro/config.yml` (разширения панел Sveltia CMS)

## Публикуване в Cloudflare (еднократна настройка)

1. **Сайт (Worker):** в GitHub → това хранилище → *Settings* → *Secrets and variables* → *Actions* добавете
   секрет `CLOUDFLARE_API_TOKEN` (същият токен като за zora1912 става). При всяко сливане в `main`
   GitHub Actions изгражда сайта и пуска `wrangler deploy` – Worker-ът `zaedno-za-tyah-site` се създава сам.
2. **Адрес:** `csop-varna.bg` вече е в Cloudflare. В Worker-а `zaedno-za-tyah-site` → *Settings* →
   *Domains & Routes* → *Add* → *Custom domain* → `zaedno.csop-varna.bg`. Cloudflare сам добавя DNS записа.
   Нищо в пощата (Google Workspace) и в тунела `csop-tunnel` не се променя.
3. **Вход в админ панела:** GitHub → *Settings* → *Developer settings* → *OAuth Apps* → *New OAuth App*
   „Заедно за тях – админ панел“, Homepage `https://zaedno.csop-varna.bg`, callback
   `https://zaedno.csop-varna.bg/api/callback`. Client ID се вписва в `wrangler.jsonc` (`GITHUB_CLIENT_ID`),
   а Client secret – като Secret `GITHUB_CLIENT_SECRET` в Worker-а.
4. **Връзка от csop-varna.bg:** само препратка към `https://zaedno.csop-varna.bg` (напр. във футъра или на
   „Дарителство“), без отделна рубрика.

### Форма за контакт

Формата праща писмата на `zaednozatqh@gmail.com` през Cloudflare Email Routing, включен **само за поддомейна**
`zaedno.csop-varna.bg` (Email Routing → Settings → Subdomains). MX записите на `csop-varna.bg` (Google Workspace)
не се пипат. Получателят е потвърден адрес в Email Routing → Destination addresses. Подателят е
`forma@zaedno.csop-varna.bg`; „Отговор“ в пощата отговаря направо на човека, който е писал.

Защита от ботове: скрито поле капан, проверка на произхода, капан за време (по-бързо от 3 s след отваряне се
отхвърля), Cloudflare Turnstile (widget „Заедно за тях – форма“; публичният ключ е `turnstile_sitekey` в
`settings.yml`, тайният – Secret `TURNSTILE_SECRET` в Worker-а) и ограничение до 3 съобщения на час от един
адрес (броячът е в KV `USERS`).

### Английска версия

`/en/` – една страница с обща информация (за нас, цели, УС, как да помогнете, контакти и форма), без новини и
събития. Текстът ѝ е в `src/content/pages/en.yml` (в админ панела: Страници → English), а менюто и футърът на
английски – в `src/data/settings.yml` под `en:`. Надписите по шаблоните са в `src/lib/i18n.ts`.
