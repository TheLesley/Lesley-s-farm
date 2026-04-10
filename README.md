# 🌿 Lesley's Farm — Farm-to-Market Trading Platform

A complete web application that connects local farmers directly with consumers, eliminating middlemen for fresher food at fairer prices.

![React](https://img.shields.io/badge/React-18.2-blue) ![License](https://img.shields.io/badge/License-MIT-green) ![Status](https://img.shields.io/badge/Status-Production_Ready-brightgreen)

---

## 📋 Problem Statement

In the traditional agricultural supply chain, food passes through multiple intermediaries — wholesalers, distributors, and retailers — before reaching the consumer. This system:

- **Inflates prices by 40–300%** for end consumers
- **Pays farmers only 15–25%** of the final retail price
- **Causes food waste** due to long supply chains and lack of direct market access
- **Reduces freshness** as produce spends days or weeks in cold storage and on shelves
- **Limits transparency** — consumers have no idea where their food comes from

Small-scale farmers struggle with market access and price transparency, while consumers who want fresh, locally-sourced food have limited options to connect with nearby farms.

## 💡 Solution

**Lesley's Farm** is a web-based trading platform that eliminates middlemen by connecting consumers directly with local farmers. The platform enables:

- **Farmers** to register, list products, manage stock, and receive orders with direct payment
- **Consumers** to browse verified farms, shop for fresh produce, and pay securely
- **Direct payments** ensuring farmers earn 70–90% of the sale price
- **Full transparency** on where food comes from, how it's grown, and who grew it

---

## 🚀 Features

### For Consumers
- 🛒 **Marketplace** — Browse 24+ fresh products with search, filters, and sorting
- 🏡 **Farm Profiles** — Explore verified farms with ratings, practices, and descriptions
- 🛍️ **Shopping Cart** — Add items, adjust quantities (stock-aware), and checkout
- 💳 **Secure Payment** — PayPal, Credit/Debit Card, and Bank Transfer options
- 📦 **Order Tracking** — View order history with delivery estimates
- 📧 **Email Notifications** — Farm owner receives email on every purchase

### For Farmers
- 🧑‍🌾 **Sign Up / Sign In** — Create a farm account or sign in to existing one
- 📊 **Dashboard** — View products, revenue, ratings, and incoming orders
- ➕ **Product Management** — Add, edit, and delete products with icon picker
- 📈 **Stock Tracking** — Real-time stock levels with out-of-stock detection
- 🛒 **Order Management** — View customer orders and delivery details

### Platform
- 📱 **Fully Responsive** — Works on desktop, tablet, and mobile devices
- 🌿 **Custom Favicon** — Branded browser tab icon
- ⚡ **Fast & Smooth** — Animations, transitions, and optimized rendering
- 🔒 **Secure** — Password-protected farmer accounts

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Build Tool** | Vite 6 | Fast development and production builds |
| **Frontend Framework** | React.js 18 | Component-based UI library |
| **Language** | JavaScript (ES6+) | Core programming language |
| **Styling** | CSS3 + Custom Properties | Theming, responsive design |
| **Typography** | Google Fonts (DM Sans + Playfair Display) | Beautiful, readable text |
| **Architecture** | Single Page Application (SPA) | Client-side routing |
| **State Management** | React Hooks (useState, useMemo, useCallback) | Efficient state handling |
| **Email Service** | FormSubmit.co | Zero-setup order notifications |
| **Payment** | PayPal + Bank Transfer | Secure payment options |
| **Deployment** | Netlify / Vercel / GitHub Pages | Free hosting with HTTPS |

---

## 📦 Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (version 16 or higher)
- [Git](https://git-scm.com/)

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/lesleys-farm.git
   cd lesleys-farm
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

---

## 🌐 Deployment (Free)

### Option A: Netlify (Recommended)
1. Go to [netlify.com](https://netlify.com) and sign in with GitHub
2. Click "Add new site" → "Import an existing project"
3. Select your GitHub repo
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Click "Deploy site"

### Option B: Vercel
1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click "New Project" → Import your repo
3. It auto-detects React — just click "Deploy"

---

## 📧 Email Setup

The platform uses **FormSubmit.co** for order notification emails:

1. Deploy the site to a live URL (Netlify/Vercel)
2. Place your first test order
3. Check **ihechinkwocha@gmail.com** for a confirmation email from FormSubmit
4. **Click the confirmation link** in that email (one-time only)
5. All future orders will automatically send email notifications

---

## 📁 Project Structure

```
lesleys-farm/
├── index.html              # HTML entry point with favicon
├── vite.config.js          # Vite configuration
├── public/                 # Static assets
├── src/
│   ├── main.jsx            # React entry point
│   └── App.jsx             # Main application (all components)
├── package.json            # Dependencies and scripts
└── README.md               # Project documentation
```

---

## 👥 User Roles

### Consumer (No login required)
- Browse marketplace and farm profiles
- Add products to cart and checkout
- View order history

### Farmer (Account required)
- Sign up with farm details or sign in
- Manage products (add, edit, delete)
- View incoming orders and revenue

---

## 📄 License

This project is built for educational purposes as a final school project.

---

## 👨‍💻 Author

Built with 💚 for local agriculture.

Contact: ihechinkwocha@gmail.com
