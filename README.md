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

В заглавията думи между `*звездички*` излизат в цвят (корал).

**Снимки на деца** се публикуват само със съгласие на родителите им.

## Какво още липсва

* телефон и имейл за контакт → „Контакти и меню“
* банкова сметка (IBAN) → страница „Как да помогнете“, каре „Дарение в обществена полза“
* уставът (PDF) → „Документи“
* снимки → начална страница (поле „Снимка в мека форма“), новини, събития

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
* `src/styles/site.css` + `src/styles/zaedno.css` – облик (тюркоаз, корал, слънчево жълто; меки, неправилни форми)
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

### Форма за контакт (по-късно)

Формата е изключена. Cloudflare Email Routing изисква MX записите на домейна да сочат към Cloudflare, а
`csop-varna.bg` ползва Google Workspace. Ако сдружението си вземе собствен домейн, на него се включва Email
Routing, връща се редът `send_email` в `wrangler.jsonc` (виж zora1912) и в секцията „Контакти и форма“ се
отбелязва „Покажи формата“.
