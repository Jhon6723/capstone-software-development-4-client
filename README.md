# 🌄 Wasi Quatu - Client

The **Wasi Quatu Client** is the user-facing web application of the Wasi Quatu marketplace platform, built with **SvelteKit**, **Vite**, and **TailwindCSS**.
It delivers a responsive, accessible, and culturally inspired user experience, allowing users to explore and interact seamlessly with the marketplace.

---

## 🧭 Overview

This client represents the **frontend layer** of the Wasi Quatu ecosystem.
Its main purpose is to connect with the backend service, render marketplace data, and provide interactive features such as navigation, product display, and user authentication (in future versions).

The interface design incorporates **Andean cultural elements** within a minimalist and modern layout created in **Figma**.

---

## 🧰 Technology Stack

* ⚡ **SvelteKit** — Reactive framework for building fast, component-based UIs
* 🚀 **Vite** — Lightning-fast bundler and development server
* 🎨 **TailwindCSS** — Utility-first CSS framework for consistent, responsive design
* 💻 **JavaScript (ES6+)**
* 🐳 **Docker** *(optional for containerized builds)*

---

## ✨ Features

* 📱 Responsive layout for desktop, tablet, and mobile
* 🔄 Dynamic routing with **SvelteKit**
* 🧩 Reusable UI components (header, footer, banners, modals)
* 🛍️ Product listing and filtering components
* 🧠 State management using **Svelte stores**
* 🌐 Environment-based configuration for backend API URLs
* 🧹 Linting and formatting with **ESLint** and **Prettier**

---

## 🎨 Design Guidelines

The visual design was developed in **Figma**, emphasizing cultural authenticity and usability.
It follows the principles of **clarity**, **accessibility**, and **visual harmony**.

**Key design elements include:**

* 🧭 Responsive header with navigation and authentication options
* 🧱 Product grid layouts for improved browsing
* 🌈 Cohesive color palette inspired by Andean culture
* ✍️ Consistent typography and spacing via TailwindCSS utilities

---

## 🗂️ Folder Structure

```bash
client/
├── src/
│   ├── components/        # Reusable UI components (header, footer, cards, modals)
│   ├── lib/               # Svelte stores, helpers, and shared logic
│   ├── routes/            # Application pages and layouts
│   │   ├── app.css        # Global styles
│   │   └── app.html       # Base HTML template
│   └── assets/            # Images, icons, and custom styles
│
├── static/                # Static files served as-is
│
├── .svelte-kit/           # Build output (auto-generated)
├── .gitignore
├── eslint.config.js
├── jsconfig.json
├── package.json
├── svelte.config.js
├── vite.config.js
└── README.md
```

---

## ⚙️ Step-by-step Setup (Requirements and Commands)

This section explains step by step what software is required and which commands to run to start the front-end application successfully.

### 🧱 Software requirements

* **Node.js** — Recommended: **v18** or higher
* **npm** *(bundled with Node)* or **yarn** — package manager
* **Git** — to clone the repository
* 🐳 Optional: **Docker** & **Docker Compose** for containerized builds
* 🧑‍💻 Development tools (recommended): **VS Code**, Chrome, or Firefox

---

### 🧩 Commands to run (local development)

1. **📥 Clone the repository**

   ```bash
   git clone https://gitlab.com/jala-university1/cohort-3/ES.CSSD-245.GA.T2.25.M2/SA/capstone/grupo-a/client/client.git
   cd client
   ```

2. **📦 Install dependencies**

   ```bash
   npm install
   ```

3. **🚀 Start development server**

   ```bash
   npm run dev
   ```

   The app will run at 👉 `http://localhost:5173`

---

### 🔧 Common npm scripts

* 🧑‍💻 `dev` — run Vite in development mode (hot reload)
* 🏗️ `build` — produce a production-ready build
* 👀 `preview` — locally serve the production build
* 🧹 `lint` — run ESLint
* ✨ `format` — run Prettier
