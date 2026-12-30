# Gamla

An online houseplant store for people living in flats in Karachi. It sells
plants, pots, soil and plant care, and suggests a pot and soil that suit each
plant.

This is a student project for SEC-463 E-commerce. It is a demo store: no real
orders are delivered and no real payments are taken.

- **Business model:** B2C. The store earns a margin on each plant, pot and soil product.
- **Customer:** people in Karachi flats who want plants that suit their light, time and pets.
- **Live link:** added after the first deployment.

## Set up on your own computer

You need Node.js 20.9 or newer and a free [Neon](https://neon.com) Postgres database.

1. Install the packages: `npm install`
2. Copy `.env.example` to `.env` and paste your Neon connection string after `DATABASE_URL=`
3. Create the tables and categories: `npm run db:setup`
4. Start the site: `npm run dev`, then open http://localhost:3000

Open `/api/health` to check that the site can reach the database.

## Libraries used

- [Next.js](https://nextjs.org) and React: pages and server code
- [Tailwind CSS](https://tailwindcss.com): styling
- [pg](https://node-postgres.com): talks to the Postgres database
- [@vercel/functions](https://vercel.com/docs/functions): closes idle database connections on Vercel
- Lalezar and Mukta fonts from Google Fonts

The project started from the official `create-next-app` template.

## AI tools used

Claude Code (Anthropic) was used to write and test code for this project.
