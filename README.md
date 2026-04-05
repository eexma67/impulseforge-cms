# ImpulseForge CMS

Production-ready full-stack Next.js 14 CMS with MongoDB, JWT auth, and role-based access control.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 (App Router), React 18, Tailwind CSS |
| Backend | Next.js API Routes (Node.js runtime) |
| Database | MongoDB + Mongoose ODM |
| Auth | JWT via `jose` (edge-compatible), httpOnly cookies |
| Email | Nodemailer / SMTP |
| Uploads | Local filesystem (`/public/uploads`) |
| Forms | react-hook-form + Zod validation |

## Folder Structure

```
impulseforge-cms/
├── app/
│   ├── (public pages)    Home, About, Blog, Contact
│   ├── admin/            Protected CMS dashboard
│   ├── login/            Authentication page
│   └── api/              REST API routes
├── components/
│   ├── admin/            AdminSidebar, PostEditor, UserTable, etc.
│   └── public/           Navigation, Footer, BlogCard, ContactForm
├── lib/
│   ├── db.ts             MongoDB singleton connection
│   ├── auth.ts           JWT sign/verify/cookie helpers
│   ├── email.ts          Nodemailer service
│   └── utils.ts          Shared utilities
├── models/
│   ├── User.ts           User schema (bcrypt, roles)
│   ├── Post.ts           Blog/news/page schema
│   ├── Media.ts          File upload tracking
│   └── Setting.ts        Key-value site settings
├── middleware.ts          Edge middleware — route protection
├── scripts/seed.js       Database seeder
└── .env.example          Environment variable template
```

## Quick Start

### 1. Clone and install

```bash
git clone <repo-url> impulseforge-cms
cd impulseforge-cms
npm install
```

### 2. Configure environment

```bash
cp .env.example .env.local
```

Edit `.env.local` with your:
- **MONGODB_URI** — MongoDB connection string
- **JWT_SECRET** — Random 32+ character secret
- **SMTP_*** — Email server credentials

### 3. Seed the database

```bash
npm run seed
```

This creates the admin user and sample content.

### 4. Start development server

```bash
npm run dev
```

Visit http://localhost:3000

### 5. Access admin panel

Go to http://localhost:3000/login

- **Email:** admin@impulseforge.io
- **Password:** Admin@123456 *(change immediately!)*

## API Reference

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login → returns JWT cookie |
| POST | `/api/auth/logout` | Clears cookie |
| GET | `/api/auth/me` | Current user |

### Posts
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/posts` | Public | List published posts |
| POST | `/api/posts` | Editor+ | Create post |
| GET | `/api/posts/:id` | Public | Get single post |
| PUT | `/api/posts/:id` | Editor+ | Update post |
| DELETE | `/api/posts/:id` | Admin | Delete post |

### Users (Admin only)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | List all users |
| POST | `/api/users` | Create user |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |

### Media (Editor+)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/media` | List uploads |
| POST | `/api/media` | Upload file (multipart) |

## Role-Based Access Control

| Role | Permissions |
|------|------------|
| `user` | Read public content |
| `editor` | + Create/edit posts, upload media |
| `admin` | + Manage users, delete posts, settings |

## Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

Set environment variables in the Vercel dashboard.

### Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t impulseforge-cms .
docker run -p 3000:3000 --env-file .env.local impulseforge-cms
```

### Environment Variables for Production

```env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/impulseforge
JWT_SECRET=<generate with: openssl rand -hex 32>
NEXT_PUBLIC_APP_URL=https://impulseforge.co.uk
NODE_ENV=production
```

## Database Schema

### User
```typescript
{ name, email, password (bcrypt), role: admin|editor|user, active, lastLogin }
```

### Post
```typescript
{ title, slug, excerpt, content, type: blog|news|page,
  status: draft|published|archived, category, tags[], author→User,
  seo: { metaTitle, metaDescription, ogImage }, views, publishedAt }
```

### Media
```typescript
{ filename, originalName, mimeType, size, url, alt, uploadedBy→User }
```

### Setting
```typescript
{ key, value, label, group }
```

## Performance

- **ISR** — Blog pages revalidate every 60 seconds
- **Connection pooling** — Mongoose singleton prevents connection exhaustion
- **Edge middleware** — Route protection runs at the CDN edge
- **Image optimisation** — Next.js `<Image>` component with lazy loading
