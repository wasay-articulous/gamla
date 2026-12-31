# Gamla

An online houseplant store for people living in flats in Karachi. It sells
plants, pots, soil and plant care, and suggests a pot and soil that suit each
plant.

This is a student project for SEC-463 E-commerce. It is a demo store: no real
orders are delivered and no real payments are taken.

- **Business model:** B2C. The store earns a margin on each plant, pot and soil product.
- **Customer:** people in Karachi flats who want plants that suit their light, time and pets.
- **Live link:** https://gamla-store.vercel.app

## Features

- 18 products in four categories. Plants come in three sizes, pots by size and colour, soil and care by pack size.
- Stock and price are kept for each size and colour, and stock can never go below zero.
- Search by name or other common name, with filters for light, watering and pet safety.
- A plant tag on every plant showing light, watering and whether it is safe for pets.
- Cart kept in the browser. It holds only item numbers and quantities, and the server supplies every price and total.
- Accounts with hashed passwords and a sign-in cookie that scripts cannot read.
- Five wrong passwords for one email from one internet address block that address for that email for 15 minutes. The owner can still sign in from anywhere else.
- Checkout for Karachi addresses, with separate boxes for area, flat, building, street and landmark, and cash on delivery or a test payment that can succeed or fail. No card details are asked for.
- Clear messages under each box in the forms, and a button to show or hide the password. The server checks everything again.
- Orders and stock are saved together in one database transaction, so two people cannot buy the last item and a double click makes one order.
- Customers see only their own orders and each order's status.
- Admin area: add, edit and hide products, upload photos, change stock, and move orders through placed, shipped, delivered or cancelled. Cancelling puts the stock back. The role is checked on the server every time.
- Contact form with an email, an optional order number and a message. Messages are saved in the database and shown in the admin area. One internet address can send five in an hour.
- Delivery, returns and privacy pages, including what to do when a plant arrives damaged and how to ask for your data to be deleted.
- **SEO:** a unique title and description for every page, `/sitemap.xml`, and product data (JSON-LD) with prices in PKR and stock for every size.
- **Google Analytics 4:** `view_item`, `add_to_cart`, `begin_checkout` and `purchase`. A purchase is sent once per order. Names, emails, phone numbers and addresses are never sent, and only the live site sends anything.
- **Growth feature:** every plant page suggests a pot that fits the chosen size and the right soil. The cart suggests them again while one is missing. Orders remember which items came from a suggestion, and the admin sees what share of orders included one.

## Set up on your own computer

You need Node.js 20.9 or newer and a free [Neon](https://neon.com) Postgres database.

1. Install the packages: `npm install`
2. Copy `.env.example` to `.env` and paste your Neon connection string after `DATABASE_URL=`
3. Create the tables and add the products: `npm run db:setup`
4. Choose two test logins, add them to `.env`, and create them: `npm run db:users`
5. Start the site: `npm run dev`, then open http://localhost:3000

Open `/api/health` to check that the site can reach the database.

## Where things are

- `src/app`: one folder for each page
- `src/components`: the parts pages are made of, such as product cards and forms
- `src/lib`: the rules, such as totals, stock, sign in, messages, suggestions and analytics
- `src/actions`: what the server does when a form is sent
- `db`: the tables and the starting catalogue
- `scripts`: the two setup commands above

## Libraries used

- [Next.js](https://nextjs.org) and React: pages and server code
- [Tailwind CSS](https://tailwindcss.com): styling
- [pg](https://node-postgres.com): talks to the Postgres database
- [bcryptjs](https://www.npmjs.com/package/bcryptjs): hashes passwords
- [sharp](https://sharp.pixelplumbing.com): resizes photos uploaded by the admin
- [@vercel/functions](https://vercel.com/docs/functions): closes idle database connections on Vercel
- Schibsted Grotesk font from Google Fonts

The project started from the official `create-next-app` template.

## Photos

Every photo, its photographer and its licence is listed in [CREDITS.md](CREDITS.md).
The backgrounds were removed so that every product sits on the same plain tile.

## AI tools used

Claude Code (Anthropic) was used to write and test code for this project, and to
remove the backgrounds from the product photos.
