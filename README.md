# Food Ordering App

A full-stack food ordering web app built with Next.js App Router, React 19, TypeScript, Tailwind CSS, Framer Motion, Zustand, and PostgreSQL via Prisma.

## Pages
- `/` Menu landing page with hero, category filters, and add-to-cart cards.
- `/cart` Full cart management page with quantity controls.
- `/checkout` Checkout form and order summary.
- `/orders` Order tracking by customer email with status stepper.
- `/admin/login` Admin-only access page.
- `/admin` Admin dashboard for viewing and updating order statuses (protected).

## API Routes
- `POST /api/orders` Create a new order.
- `GET /api/orders?email=` Fetch orders for a customer.
- `PATCH /api/orders/[id]/status` Update order status.
- `GET /api/admin/orders` Fetch all orders for admin dashboard.

## Environment variables
Create `.env.local`:

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/food_ordering"
ADMIN_PANEL_KEY="your_admin_access_key"
```

## Setup
1. `npm install`
2. `npm run prisma:generate`
3. `npm run prisma:migrate`
4. `npm run dev`

## Scripts
- `npm run dev`
- `npm run build`
- `npm run start`
- `npm run lint`
- `npm run prisma:generate`
- `npm run prisma:migrate`
- `npm run prisma:studio`

## Deployment
Deploy to Vercel and set both `DATABASE_URL` and `ADMIN_PANEL_KEY` in project environment variables.
