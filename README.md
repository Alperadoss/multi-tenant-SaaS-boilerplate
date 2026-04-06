# Multi-Tenant SaaS Boilerplate

A production-ready multi-tenant SaaS boilerplate built with **Express.js**, **Next.js**, and **MongoDB**. Provides authentication, role-based access control, tenant management, and a modular entitlement system out of the box. So you can focus on building your product's domain features.

## What's Included

- **JWT cookie-based authentication** (login, register, password reset via email)
- **Role-based access control** (admin vs regular user)
- **Multi-tenant company accounts** with user management
- **Location-based resource hierarchy** with per-user access control
- **Module entitlement system** — enable/disable feature modules per tenant
- **Admin panel** for managing users, locations, and access within a company
- **Super-admin portal** for managing companies across the platform
- **i18n support** (English & Turkish, extensible to any language)
- **Shadcn/Radix UI** component library with Tailwind CSS

## Project Structure

```
├── backend/                  # Express.js API server
│   ├── config/               # Database connection
│   ├── controllers/          # Route handlers
│   │   ├── admin/            # Admin CRUD (users, locations)
│   │   ├── company/          # Company operations
│   │   ├── locations/        # Location retrieval
│   │   └── users/            # Auth, profile, password reset
│   ├── middleware/            # Auth, validation, error handling
│   ├── models/               # Mongoose schemas
│   ├── routes/               # Express route definitions
│   ├── schemas/              # Zod validation schemas
│   ├── templates/            # Email templates (EJS)
│   └── utils/                # JWT, email, helpers
├── frontend/                 # Next.js 14 web application
│   ├── public/locales/       # i18n translation files
│   └── src/
│       ├── components/       # Reusable UI components (Shadcn/Radix)
│       ├── hooks/            # Custom React hooks
│       ├── pages/            # Next.js pages (SSR)
│       ├── utils/axios/      # API client layer
│       └── views/            # Page view components
├── admin-portal/             # Next.js 15 super-admin app
│   └── src/
│       ├── components/       # Admin CRUD forms and lists
│       ├── models/           # Mongoose models (direct DB access)
│       ├── pages/            # Admin pages + API routes
│       └── types/            # TypeScript type definitions
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB instance (local or Atlas)

### Setup

1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd multi-tenant-saas-boilerplate
   ```

2. Install dependencies for each app:
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   cd ../admin-portal && npm install
   ```

3. Create environment files from the examples:

   **`backend/.env`**
   ```
   NODE_ENV=development
   PORT=8000
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster>/<database>
   JWT_SECRET=your_jwt_secret_here
   CLIENT_URL=http://localhost:3000
   ```

   **`frontend/.env.local`**
   ```
   NEXT_PUBLIC_API_URL=http://localhost:8000
   ```

   **`admin-portal/.env`**
   ```
   NODE_ENV=development
   PORT=5002
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster>/<database>
   JWT_SECRET=your_jwt_secret_here
   ```

4. Start the development servers:
   ```bash
   # Terminal 1 — Backend
   cd backend && npm run dev

   # Terminal 2 — Frontend
   cd frontend && npm run dev

   # Terminal 3 — Admin Portal
   cd admin-portal && npm run dev
   ```

5. Create an initial super-admin user using the admin portal seed script:
   ```bash
   cd admin-portal && node create_admin.js
   ```

## Architecture Overview

```
                     BACKEND                                          FRONTEND
 ┌──────────────────────────────────────┐    ┌───────────────────────────────────────────┐
 │                                      │    │                                           │
 │  server.js                           │    │  session.state.ts                         │
 │    └─ app.use("/api/your-module",    │    │    └─ accessedModules: ["mod1", "mod2"]   │
 │         protect, yourModuleRouter)   │    │                                           │
 │                                      │    │  Routes.ts                                │
 │  routes/yourModuleRoutes.js          │    │    └─ static YourModule = "/your-module"  │
 │    └─ router.post("/",               │    │                                           │
 │         validateSchema(schema),      │    │  SideBar.tsx                              │
 │         yourController)              │    │    └─ {hasModuleAccess && <NavItem>}      │
 │                                      │    │                                           │
 │  schemas/yourModuleSchema.js         │    │  withModuleAccess(Page, "mod1")           │
 │    └─ z.object({ ... })              │    │    └─ Checks accessedModules              │
 │                                      │    │                                           │
 │  controllers/your-module/            │    │  pages/your-module.tsx                    │
 │    └─ Uses req.user (from protect)   │    │    └─ Thin wrapper → View component       │
 │    └─ Uses your Mongoose model       │    │                                           │
 │                                      │    │  views/your-module/YourModuleView.tsx     │
 │  models/yourModuleModel.js           │    │    └─ UI + form logic                     │
 │    └─ Your domain data schema        │    │                                           │
 │                                      │    │  utils/axios/requests/your-module.ts      │
 │                                      │    │    └─ Typed API calls                     │
 └──────────────────────────────────────┘    └───────────────────────────────────────────┘
```

## Building a Custom Module

This boilerplate uses a **module entitlement system**: each company tenant has an `accessedModules` array that determines which feature modules are available to its users. Here's how to add your own module end-to-end.

### Step 1: Register Your Module ID

Your module needs a unique string identifier (e.g., `"invoicing"`, `"inventory"`, `"analytics"`).

Modules are enabled per-company through the admin portal. The `accessedModules` field on the Company model accepts any string — no enum constraint — so you can define any module ID you want.

### Step 2: Create the Backend

#### 2a. Mongoose Model

Create your own model for domain data. The Location model is a clean entity (name, company, allowed users) — store your domain data in its own collection.

**`backend/models/invoiceModel.js`**
```javascript
import mongoose from "mongoose";

const invoiceSchema = new mongoose.Schema({
    locationId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Location",
        required: true,
    },
    companyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Company",
        required: true,
    },
    items: [{
        description: { type: String, required: true },
        quantity: { type: Number, required: true },
        unitPrice: { type: Number, required: true },
    }],
    total: { type: Number, required: true },
    status: {
        type: String,
        enum: ["draft", "sent", "paid"],
        default: "draft",
    },
}, { timestamps: true });

const Invoice = mongoose.model("Invoice", invoiceSchema);
export { Invoice };
```

#### 2b. Zod Validation Schema

Every POST endpoint should validate input with Zod.

**`backend/schemas/invoiceSchema.js`**
```javascript
import { z } from "zod";

export const createInvoiceSchema = z.object({
    locationId: z.string(),
    items: z.array(z.object({
        description: z.string(),
        quantity: z.number().positive(),
        unitPrice: z.number().positive(),
    })).min(1),
});
```

#### 2c. Controller

Follow this pattern — all existing controllers use `expressAsyncHandler` for async error handling. The `protect` middleware populates `req.user` with the authenticated user.

**`backend/controllers/invoices/postInvoiceController.js`**
```javascript
import expressAsyncHandler from "express-async-handler";
import { Invoice } from "../../models/invoiceModel.js";

export const createInvoice = expressAsyncHandler(async (req, res) => {
    const { locationId, items } = req.body;
    const total = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);

    const invoice = await Invoice.create({
        locationId,
        companyId: req.user.companyId,
        items,
        total,
    });

    res.status(201).json(invoice);
});
```

**`backend/controllers/invoices/getInvoiceController.js`**
```javascript
import expressAsyncHandler from "express-async-handler";
import { Invoice } from "../../models/invoiceModel.js";

export const getInvoices = expressAsyncHandler(async (req, res) => {
    const { locationId } = req.query;

    if (!locationId) {
        return res.status(400).json({ message: "Location ID is required" });
    }

    const invoices = await Invoice.find({
        locationId,
        companyId: req.user.companyId,
    }).sort({ createdAt: -1 });

    res.json(invoices);
});
```

**Key objects available in controllers:**
- `req.user` — Authenticated user (from `protect` middleware): `_id`, `name`, `email`, `admin`, `companyId`, `accessedLocations[]`
- `req.body` — Request body (validated by Zod if using `validateSchema`)

#### 2d. Routes

**`backend/routes/invoiceRoutes.js`**
```javascript
import express from "express";
import validateSchema from "../middleware/validateSchema.js";
import { createInvoiceSchema } from "../schemas/invoiceSchema.js";
import { createInvoice } from "../controllers/invoices/postInvoiceController.js";
import { getInvoices } from "../controllers/invoices/getInvoiceController.js";

const router = express.Router();

router.post("/", validateSchema(createInvoiceSchema), createInvoice);
router.get("/", getInvoices);

export default router;
```

#### 2e. Register in server.js

Add one line to `backend/server.js`:
```javascript
import invoiceRouter from "./routes/invoiceRoutes.js";
// ...
app.use("/api/invoices", protect, invoiceRouter);
```

The `protect` middleware ensures all requests require a valid JWT. Add `forceAdmin` for admin-only routes:
```javascript
app.use("/api/invoices", protect, forceAdmin, invoiceRouter);
```

### Step 3: Create the Frontend

#### 3a. Route Definition

**`frontend/src/Routes.ts`**
```typescript
export default class Routes {
  static Home = "/home";
  static Login = "/";
  static ForgotPassword = "/forgot-password";
  static ResetPassword = "/reset-password/[token]";
  static AdminPanel = "/adminpanel";
  static Settings = "/settings";
  static Invoices = "/invoices";          // Add your route
}
```

#### 3b. API Client

**`frontend/src/utils/axios/requests/invoices.ts`**
```typescript
import api from "../api";

export type Invoice = {
    _id: string;
    locationId: string;
    companyId: string;
    items: { description: string; quantity: number; unitPrice: number }[];
    total: number;
    status: "draft" | "sent" | "paid";
    createdAt: string;
};

export type CreateInvoiceRequest = {
    locationId: string;
    items: { description: string; quantity: number; unitPrice: number }[];
};

export const createInvoice = async (data: CreateInvoiceRequest) => {
    const response = await api.post("/invoices", data);
    return response.data as Invoice;
};

export const getInvoices = async (locationId: string) => {
    const response = await api.get("/invoices", {
        params: { locationId },
    });
    return response.data as Invoice[];
};
```

The `api` instance (from `utils/axios/api.ts`) is pre-configured with:
- Base URL: `{API_URL}/api`
- 30-second timeout
- `withCredentials: true` (sends JWT cookie automatically)

#### 3c. Page

Pages are thin wrappers — SSR translations + optional module access gate.

**`frontend/src/pages/invoices.tsx`**
```typescript
import { GetServerSideProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import InvoicesView from "@/views/invoices/InvoicesView";
import withModuleAccess from "@/components/withModuleAccess";

export const getServerSideProps: GetServerSideProps = async ({ locale }) => ({
    props: {
        ...(await serverSideTranslations(locale ?? "en", ["common"])),
    },
});

// Wrap with module entitlement check — user's company must have "invoicing" in accessedModules
export default withModuleAccess(function InvoicesPage() {
    return <InvoicesView />;
}, "invoicing");
```

The `withModuleAccess` HOC checks `sessionState.accessedModules` — if the user's company doesn't have the module enabled, it renders an `AccessDenied` screen. Admin users bypass all module checks.

#### 3d. View Component

Views contain all UI logic. The existing codebase uses `react-hook-form` for forms:

**`frontend/src/views/invoices/InvoicesView.tsx`**
```tsx
import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { useTranslation } from "next-i18next";
import { Button } from "@/components/ui/button";
import { createInvoice, CreateInvoiceRequest } from "@/utils/axios/requests/invoices";
import { toast } from "react-toastify";

const InvoicesView = () => {
    const { t } = useTranslation(["common"]);
    const { handleSubmit, control, register, reset } = useForm<CreateInvoiceRequest>({
        defaultValues: {
            locationId: "",
            items: [{ description: "", quantity: 1, unitPrice: 0 }],
        },
    });

    const { fields, append, remove } = useFieldArray({ control, name: "items" });

    const onSubmit = async (data: CreateInvoiceRequest) => {
        try {
            await createInvoice(data);
            toast.success("Invoice created!");
            reset();
        } catch {
            toast.error("Failed to create invoice");
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">{t("common:Invoices")}</h1>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Location selector, item rows, submit button */}
            </form>
        </div>
    );
};

export default InvoicesView;
```

#### 3e. Sidebar Navigation

Add your module's nav item to `frontend/src/views/layout/SideBar.tsx`, gated by `accessedModules`:

```tsx
const snap = useSnapshot(sessionState);
const hasInvoicingAccess = snap.accessedModules?.includes("invoicing");

// Inside the sidebar JSX:
{hasInvoicingAccess && (
    <Button variant="ghost" onClick={() => router.push(Routes.Invoices)}>
        <InvoiceIcon /> {t("common:Invoices")}
    </Button>
)}
```

#### 3f. Translations

Add display strings to both locale files:

**`frontend/public/locales/en/common.json`**
```json
{
    "Invoices": "Invoices",
    "CreateInvoice": "Create Invoice"
}
```

**`frontend/public/locales/tr/common.json`**
```json
{
    "Invoices": "Faturalar",
    "CreateInvoice": "Fatura Olustur"
}
```

### Step 4: Enable the Module for a Tenant

Use the **admin portal** to create or edit a company and add your module ID (e.g., `"invoicing"`) to its accessed modules. The admin portal provides a text input where you type the module ID and click "Add".

## Integration Checklist

### Backend (5+ files)
- [ ] `models/yourModuleModel.js` — Mongoose model for your domain data
- [ ] `schemas/yourModuleSchema.js` — Zod validation schema
- [ ] `controllers/your-module/*.js` — POST and GET controllers
- [ ] `routes/yourModuleRoutes.js` — Express router
- [ ] `server.js` — Register route: `app.use("/api/your-module", protect, router)`

### Frontend (5+ files)
- [ ] `utils/axios/requests/your-module.ts` — API client with types
- [ ] `pages/your-module.tsx` — Page (thin SSR wrapper + `withModuleAccess`)
- [ ] `views/your-module/YourModuleView.tsx` — Main view with form/UI logic
- [ ] `Routes.ts` — Add route constant
- [ ] `views/layout/SideBar.tsx` — Add nav item gated by `accessedModules`
- [ ] `public/locales/*/common.json` — Add translation strings

### Admin Portal (enable per tenant)
- [ ] Add your module ID to a company via the admin portal UI

## Data Flow

```
1. Super-admin creates company with accessedModules: ["invoicing"]
   (via admin-portal → POST /api/companies)

2. User logs in → GET /api/users/me returns { accessedModules: ["invoicing"] }
   (backend reads company.accessedModules, returns in auth response)

3. Frontend stores in sessionState.accessedModules via updateSession()
   (Valtio proxy — reactive across all components)

4. SideBar checks snap.accessedModules?.includes("invoicing")
   → Shows/hides nav item

5. Page wrapped with withModuleAccess(Page, "invoicing")
   → Renders AccessDenied if not entitled, otherwise renders the page

6. User submits form → POST /api/invoices
   → protect middleware validates JWT
   → validateSchema middleware validates body with Zod
   → Controller processes data, saves to your model
   → Returns response

7. User views data → GET /api/invoices?locationId=xxx
   → protect middleware validates JWT
   → Controller reads from your model
   → Returns data
```

## Key Conventions

1. **expressAsyncHandler** — Wrap all controller functions. It catches async errors and passes them to the global error handler.
2. **Zod for validation** — Use `validateSchema(schema)` middleware on POST routes. Don't validate in controllers.
3. **Module entitlement is company-level** — All users in a company share the same modules. Individual user permissions are location-level (`accessedLocations`).
4. **Admin bypass** — Admin users (`admin: true`) have access to all modules and all locations.
5. **API client pattern** — Use typed axios calls in `utils/axios/requests/`. The `api` instance handles base URL and credentials.
6. **Page / View separation** — Pages are thin (SSR props + HOC wrapping). Views contain all UI logic.
7. **i18n** — All user-facing strings go through `t("common:Key")`. Add keys to both `en/common.json` and `tr/common.json`.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Express.js, MongoDB/Mongoose, Zod, JWT, Nodemailer |
| Frontend | Next.js 14, React 18, Valtio, React Hook Form, Tailwind CSS, Radix UI |
| Admin Portal | Next.js 15, React 19, Tailwind CSS v4 |
| Auth | JWT stored in HTTP-only cookies |
| Validation | Zod (backend), React Hook Form + Zod resolvers (frontend) |
| i18n | next-i18next (EN, TR) |

## License

[MIT](LICENSE)
