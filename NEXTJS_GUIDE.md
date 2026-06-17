# Next.js & Project Guide

Welcome to the **Weather Planner** project! This guide is designed to help you understand how this Next.js application is structured and how the core concepts of Next.js work.

## 1. Project Structure

Here is a high-level overview of the important files and folders in this repository:

```text
weather-planner/
├── app/                # The heart of the application (App Router)
│   ├── layout.tsx      # Root layout (shared UI like navbars/footers)
│   ├── page.tsx        # The main entry point (Home page)
│   └── globals.css     # Global styles (Tailwind CSS)
├── public/             # Static assets like images and icons
├── .next/              # Automatically generated build files (ignore this)
├── node_modules/       # External libraries (React, Next.js, etc.)
├── package.json        # Project metadata and dependencies
├── tailwind.config.ts  # Styling configuration
└── tsconfig.json       # TypeScript configuration
```

---

## 2. How Next.js Works (The Basics)

Next.js is a framework built on top of **React**. While React is a library for building user interfaces, Next.js provides the "scaffolding" like routing, optimization, and server-side features.

### A. Routing (The `app/` Directory)
Next.js uses **File-System Routing**. This means the folders and files inside the `app/` directory define your URL paths.
- `app/page.tsx` → maps to `/` (the homepage)
- `app/about/page.tsx` → would map to `/about`
- `app/layout.tsx` → This file wraps every page. It's used for UI that stays the same when you navigate (like a header or sidebar).

### B. Server vs. Client Components
By default, every file in the `app/` folder is a **Server Component**.
- **Server Components:** Render on the server. They are faster for the user because less JavaScript is sent to the browser. You cannot use hooks like `useState` or `useEffect` here.
- **Client Components:** If you need interactivity (buttons, forms, state), you must add the directive `'use client';` at the very top of the file.

### C. Where to put Logic?
- **Data Fetching:** Usually happens inside Server Components (in `page.tsx` or specialized data files).
- **Business Logic:** Create a `lib/` or `utils/` folder in the root for helper functions.
- **State Management:** Keep state as close to where it's used as possible. Use React's `useState` in Client Components.

---

## 3. Core Files in this Project

### `app/layout.tsx`
This is the "shell" of your app. It contains the `<html>` and `<body>` tags. Any UI put here will appear on every single page.

### `app/page.tsx`
This is the content of your homepage. When you visit your site, Next.js looks for this file inside `app/` and renders it inside the Root Layout.

### `globals.css`
We use **Tailwind CSS** for styling. This file imports Tailwind's utilities so you can style your components using class names like `className="flex min-h-screen items-center"`.

---

## 4. How to Learn from this Project

1. **Start with `app/page.tsx`**: Look at how the HTML-like syntax (JSX) is written.
2. **Modify a Component**: Try changing some text in `page.tsx` and see it update in your browser.
3. **Add a Client Component**: If you want to make a clickable counter, remember to add `'use client'` at the top.
4. **Explore `package.json`**: See the `scripts` section. `npm run dev` is what starts your development server.

## 5. Summary Table

| Feature | Next.js Implementation |
| :--- | :--- |
| **Router** | Folder-based (inside `app/`) |
| **Views** | `page.tsx` files |
| **Layouts** | `layout.tsx` files |
| **Styling** | Tailwind CSS (`globals.css`) |
| **Rendering** | Server-side by default, Client-side with `'use client'` |
