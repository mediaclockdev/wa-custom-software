# WA Software Development website

The website of WA Software Development, Perth: https://wasoftwaredevelopment.com.au

Built with Next.js 14 (app router) and Tailwind CSS.

## Run it locally

You need [Node.js](https://nodejs.org) 20.19 or newer.

```
npm install
npm run dev
```

Then open http://localhost:3000.

## Contact form email

Create a `.env` file with these settings, and add the same ones to the hosting. The form cannot
send email without them.

```
SMTP_EMAIL=       # Gmail address that sends the mail
SMTP_PASSWORD=    # Google app password for that address
RECEIVER_EMAIL=   # inbox that gets the enquiries
```

## Where things are

| What | Where |
|---|---|
| Page text | `content/*.md` |
| Blog posts | `content/blog/` |
| Phone, email, address, opening hours | `config/config.json` |
| Menus | `config/menu.json` |
| Colours and fonts | `config/theme.json` |
| Google structured data (schema) | `lib/utils/schema.js` |

## Production build

Stop `npm run dev` first, because both write to `.next`.

```
npm run build
```

## Credits

Started from the Andromeda Light template, Copyright (c) 2016 - Present
[Themefisher](https://themefisher.com), released under the
[MIT license](https://github.com/themefisher/andromeda-light-nextjs/blob/main/LICENSE).
