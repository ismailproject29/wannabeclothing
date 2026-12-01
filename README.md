# Wannabe Clothing — Plain Streetwear Website

> **Tagline:** *"Wanna be your favorite"*  
> Complete, production-ready static website built with pure semantic **HTML**, **CSS**, and vanilla **JavaScript**. No frameworks, no build step, no backend required. Fully optimized for hosting on **GitHub Pages**.

---

## 📁 File Structure

```text
wannabe-clothing/
├── index.html            # Home page (Hero, Brand Highlights, Featured Drops, Philosophy)
├── collection.html       # Full catalog with category filters (All, Tees, Shirts, Hoodies)
├── shop.html             # Transaction page (Product detail, Swatches, Cart, WhatsApp checkout)
├── about.html            # Brand story, 3 Core Values, Boxy Fit & Size Guide
├── contact.html          # Contact form, direct WhatsApp chat, official email link
├── style.css             # Streetwear design system, Poppins typography, responsive layout
├── script.js             # Cart engine, localStorage sync, WhatsApp order formatter, toast UI
├── products.js           # Central product catalog, pricing, color definitions, config
├── images/               # High-resolution product mockups and circular logo
│   ├── logo.jpeg         # Circular WNNB streetwear logo
│   ├── boxy-tee-*.jpeg
│   ├── short-sleeve-shirt-*.jpeg
│   ├── long-sleeve-shirt-*.jpeg
│   ├── hoodie-*.jpeg
│   └── double-long-sleeve-*.jpeg
└── README.md             # Store setup and deployment guide
```

---

## 🎨 Brand & Design System

- **Primary Blue:** `#1446D6` & `#2563FE`
- **Streetwear Pink-Red Accent:** `#F0245F`
- **Dark Ink Contrast:** `#0F172A`
- **Soft Blue Background Surface:** `#EEF3FF`
- **Clean White:** `#FFFFFF`
- **Font Family:** `Poppins` via Google Fonts (Bold italic uppercase streetwear headlines)
- **Logo:** `images/logo.jpeg` rendered in a circle with `border-radius: 50%`

---

## 🛠️ How to Customize Your Store

All store configuration is centralized inside **`products.js`**. You do not need to touch the HTML files to change prices or update product data.

### 1. Changing Prices
Open `products.js`, locate the `PRODUCTS` array, and change the `price` property to your new number (in IDR):
```javascript
// products.js
{
  slug: 'boxy-tee',
  name: 'Boxy Tee',
  price: 95000, // Change from 89000 to 95000 (auto-formats as Rp 95.000)
  ...
}
```

### 2. Changing the WhatsApp Number or Display
Open `products.js` and locate `STORE_CONFIG`:
```javascript
const STORE_CONFIG = {
  brandName: 'Wannabe Clothing',
  tagline: 'Wanna be your favorite',
  whatsappNumber: '6282137119056', // International format for wa.me links (digits only, no '+' or leading '0')
  whatsappDisplay: '0821-3711-9056', // Formatted display text
  email: 'ismailppib19@gmail.com',
  ...
};
```

### 3. Adding a New Product
In `products.js`, add a new object to the `PRODUCTS` array:
```javascript
{
  id: 6,
  slug: 'cargo-pants',
  name: 'Boxy Cargo Pants',
  category: 'Pants',
  price: 219000,
  featured: true,
  material: null, // Only set if verified
  description: 'Relaxed wide-leg cargo pants with deep utility pockets and comfortable waistband.',
  sizes: ['M', 'L', 'XL', 'XXL'],
  defaultColor: 'black',
  colors: [
    { id: 'black', name: 'Black', hex: '#111111', image: 'images/cargo-pants-black.jpeg' },
    { id: 'olive', name: 'Olive Green', hex: '#4B5320', image: 'images/cargo-pants-olive.jpeg' }
  ]
}
```

### 4. Adding or Replacing Product Images
Place your JPEG photos into the `images/` directory using the naming pattern:
`{product-slug}-{color-id}.jpeg` (e.g., `boxy-tee-black.jpeg`).
Each `<img>` tag contains an automatic `onerror` fallback to a neutral SVG placeholder so missing images never break the site's layout.

---

## 🖼️ Expected Image Filenames (25 Assets)

| Category | Product Name | Expected Filename | Description |
| :--- | :--- | :--- | :--- |
| **Brand** | Circular Logo | `images/logo.jpeg` | WNNB circular streetwear emblem |
| **Tees** | Boxy Tee | `images/boxy-tee-black.jpeg` | Black colorway |
| **Tees** | Boxy Tee | `images/boxy-tee-white.jpeg` | White colorway |
| **Tees** | Boxy Tee | `images/boxy-tee-grey.jpeg` | Grey colorway |
| **Tees** | Boxy Tee | `images/boxy-tee-navy.jpeg` | Navy colorway |
| **Shirts** | Boxy Short Sleeve Shirt | `images/short-sleeve-shirt-black.jpeg` | Black colorway |
| **Shirts** | Boxy Short Sleeve Shirt | `images/short-sleeve-shirt-white.jpeg` | White colorway |
| **Shirts** | Boxy Short Sleeve Shirt | `images/short-sleeve-shirt-grey.jpeg` | Grey colorway |
| **Shirts** | Boxy Short Sleeve Shirt | `images/short-sleeve-shirt-navy.jpeg` | Navy colorway |
| **Shirts** | Boxy Short Sleeve Shirt | `images/short-sleeve-shirt-navy-white.jpeg` | Navy & White combo |
| **Shirts** | Boxy Long Sleeve Shirt | `images/long-sleeve-shirt-black.jpeg` | Black colorway |
| **Shirts** | Boxy Long Sleeve Shirt | `images/long-sleeve-shirt-white.jpeg` | White colorway |
| **Shirts** | Boxy Long Sleeve Shirt | `images/long-sleeve-shirt-grey.jpeg` | Grey colorway |
| **Shirts** | Boxy Long Sleeve Shirt | `images/long-sleeve-shirt-navy.jpeg` | Navy colorway |
| **Shirts** | Boxy Long Sleeve Shirt | `images/long-sleeve-shirt-black-grey.jpeg` | Black & Grey combo |
| **Hoodies** | Boxy Hoodie | `images/hoodie-black.jpeg` | Black colorway |
| **Hoodies** | Boxy Hoodie | `images/hoodie-white.jpeg` | White colorway |
| **Hoodies** | Boxy Hoodie | `images/hoodie-grey.jpeg` | Grey colorway |
| **Hoodies** | Boxy Hoodie | `images/hoodie-navy.jpeg` | Navy colorway |
| **Hoodies** | Boxy Hoodie | `images/hoodie-black-grey.jpeg` | Black & Grey combo |
| **Tees** | Double Layer Long Sleeve Tee | `images/double-long-sleeve-black.jpeg` | Black colorway |
| **Tees** | Double Layer Long Sleeve Tee | `images/double-long-sleeve-white.jpeg` | White colorway |
| **Tees** | Double Layer Long Sleeve Tee | `images/double-long-sleeve-grey.jpeg` | Grey colorway |
| **Tees** | Double Layer Long Sleeve Tee | `images/double-long-sleeve-navy.jpeg` | Navy colorway |
| **Tees** | Double Layer Long Sleeve Tee | `images/double-long-sleeve-black-white.jpeg` | Black & White combo |

---

## 🚀 How to Deploy to GitHub Pages

Because this website uses **relative paths only** and **no build step**, deployment takes less than two minutes:

1. **Create a GitHub Repository**:
   - Go to [GitHub](https://github.com) and click **New Repository**.
   - Name it `wannabe-clothing` (or `<your-username>.github.io`).
   - Choose **Public**.

2. **Push the Files**:
   Open PowerShell or terminal in the project directory:
   ```bash
   git init
   git add .
   git commit -m "Initial release of Wannabe Clothing website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/wannabe-clothing.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**:
   - Open your repository on GitHub.
   - Go to **Settings** > **Pages** (under the "Code and automation" section).
   - Under **Build and deployment** > **Branch**, select `main` and folder `/ (root)`.
   - Click **Save**.

4. **Your Site is Live!**:
   - After about 30 seconds, your site will be accessible at:  
     `https://<your-username>.github.io/wannabe-clothing/`

---

## 🛍️ WhatsApp Checkout Flow

1. Customer selects a product on `collection.html` or `shop.html`.
2. Customer picks color and size (`M`, `L`, `XL`, `XXL`), and clicks **Add to Cart**.
3. Cart persists across pages using `localStorage`.
4. In `shop.html#cart`, customer fills out their **Full Name**, **WhatsApp Number**, and **Shipping Address**.
5. Clicking **Checkout via WhatsApp** compiles a formatted invoice and opens `https://wa.me/6282137119056?text={encoded_message}` ready for the customer to press send!
