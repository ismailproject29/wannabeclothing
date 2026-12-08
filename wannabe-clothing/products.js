/**
 * ====================================================================
 * WANNABE CLOTHING - PRODUCTS DATABASE
 * Tagline: "Wanna be your favorite"
 * ====================================================================
 * 
 * HOW TO EDIT THIS FILE:
 * 1. Change Prices:
 *    Update the `price` field with numbers only (e.g., 89000).
 *    The website automatically formats it as "Rp 89.000".
 * 
 * 2. Add or Edit Colors:
 *    Inside the `colors` array of a product, add an object:
 *    { id: 'slug-color', name: 'Color Name', hex: '#HEX_CODE', image: 'images/{slug}-{color}.jpeg' }
 *    For split/combo colors, you can use a CSS gradient as hex value:
 *    hex: 'linear-gradient(135deg, #111111 50%, #6B7280 50%)'
 * 
 * 3. Update Images:
 *    Ensure the image filename in `image:` matches your file placed in the `images/` directory.
 *    All images follow the convention: images/{product-slug}-{color-slug}.jpeg
 * 
 * 4. Add a New Product:
 *    Add an object into the PRODUCTS array following the structure below.
 *    Be sure to specify slug, name, category, price, sizes, colors, and defaultColor.
 * ====================================================================
 */

const STORE_CONFIG = {
  brandName: 'Wannabe Clothing',
  tagline: 'Wanna be your favorite',
  whatsappNumber: '6282137119056', // International format for wa.me links
  whatsappDisplay: '0821-3711-9056', // Formatted for user reading
  email: 'ismailppib19@gmail.com',
  currencySymbol: 'Rp ',
  availableSizes: ['M', 'L', 'XL', 'XXL'],
  categories: ['All', 'Tees', 'Shirts', 'Hoodies']
};

/**
 * Standard neutral placeholder image data URI (SVG)
 * Used as immediate fallback if an image fails to load.
 */
const DEFAULT_PLACEHOLDER_IMG = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="700" viewBox="0 0 600 700"><rect width="100%" height="100%" fill="%23EEF3FF"/><text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="700" font-style="italic" font-size="28" fill="%231446D6">WANNABE CLOTHING</text><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-family="Poppins, sans-serif" font-size="16" fill="%2364748B">Image Preview</text></svg>';

const PRODUCTS = [
  {
    id: 1,
    slug: 'boxy-tee',
    name: 'Boxy Tee',
    category: 'Tees',
    price: 89000,
    featured: true,
    material: '100% cotton combed 20s', // Explicit material claim
    description: 'The definitive daily streetwear tee. Cut in our signature relaxed boxy profile with drop shoulders, crafted from premium heavy combed cotton for substantial drape and breathability.',
    sizes: ['M', 'L', 'XL', 'XXL'],
    defaultColor: 'black',
    colors: [
      { id: 'black', name: 'Black', hex: '#111111', image: 'images/boxy-tee-black.jpeg' },
      { id: 'white', name: 'White', hex: '#F9FAFB', border: true, image: 'images/boxy-tee-white.jpeg' },
      { id: 'grey', name: 'Grey', hex: '#6B7280', image: 'images/boxy-tee-grey.jpeg' },
      { id: 'navy', name: 'Navy', hex: '#1E293B', image: 'images/boxy-tee-navy.jpeg' }
    ]
  },
  {
    id: 2,
    slug: 'short-sleeve-shirt',
    name: 'Boxy Short Sleeve Shirt',
    category: 'Shirts',
    price: 129000,
    featured: true,
    material: null, // No invented material claim
    description: 'Clean, structured boxy short sleeve button-up shirt. Built with a relaxed silhouette and clean front placket for an effortless summer streetwear statement.',
    sizes: ['M', 'L', 'XL', 'XXL'],
    defaultColor: 'black',
    colors: [
      { id: 'black', name: 'Black', hex: '#111111', image: 'images/short-sleeve-shirt-black.jpeg' },
      { id: 'white', name: 'White', hex: '#F9FAFB', border: true, image: 'images/short-sleeve-shirt-white.jpeg' },
      { id: 'grey', name: 'Grey', hex: '#6B7280', image: 'images/short-sleeve-shirt-grey.jpeg' },
      { id: 'navy', name: 'Navy', hex: '#1E293B', image: 'images/short-sleeve-shirt-navy.jpeg' },
      { id: 'navy-white', name: 'Navy & White Combo', hex: 'linear-gradient(135deg, #1E293B 50%, #F9FAFB 50%)', isCombo: true, image: 'images/short-sleeve-shirt-navy-white.jpeg' }
    ]
  },
  {
    id: 3,
    slug: 'long-sleeve-shirt',
    name: 'Boxy Long Sleeve Shirt',
    category: 'Shirts',
    price: 139000,
    featured: false,
    material: null, // No invented material claim
    description: 'A versatile streetwear layering staple with a wide boxy cut, durable seam details, and relaxed cuffs. Ready to wear buttoned up or open over a plain tee.',
    sizes: ['M', 'L', 'XL', 'XXL'],
    defaultColor: 'black',
    colors: [
      { id: 'black', name: 'Black', hex: '#111111', image: 'images/long-sleeve-shirt-black.jpeg' },
      { id: 'white', name: 'White', hex: '#F9FAFB', border: true, image: 'images/long-sleeve-shirt-white.jpeg' },
      { id: 'grey', name: 'Grey', hex: '#6B7280', image: 'images/long-sleeve-shirt-grey.jpeg' },
      { id: 'navy', name: 'Navy', hex: '#1E293B', image: 'images/long-sleeve-shirt-navy.jpeg' },
      { id: 'black-grey', name: 'Black & Grey Combo', hex: 'linear-gradient(135deg, #111111 50%, #6B7280 50%)', isCombo: true, image: 'images/long-sleeve-shirt-black-grey.jpeg' }
    ]
  },
  {
    id: 4,
    slug: 'hoodie',
    name: 'Boxy Hoodie',
    category: 'Hoodies',
    price: 199000,
    featured: true,
    material: null, // No invented material claim
    description: 'Heavyweight boxy pullover hoodie featuring a double-layered structured hood, seamless drop shoulders, front pouch pocket, and snug ribbed trims.',
    sizes: ['M', 'L', 'XL', 'XXL'],
    defaultColor: 'black',
    colors: [
      { id: 'black', name: 'Black', hex: '#111111', image: 'images/hoodie-black.jpeg' },
      { id: 'white', name: 'White', hex: '#F9FAFB', border: true, image: 'images/hoodie-white.jpeg' },
      { id: 'grey', name: 'Grey', hex: '#6B7280', image: 'images/hoodie-grey.jpeg' },
      { id: 'navy', name: 'Navy', hex: '#1E293B', image: 'images/hoodie-navy.jpeg' },
      { id: 'black-grey', name: 'Black & Grey Combo', hex: 'linear-gradient(135deg, #111111 50%, #6B7280 50%)', isCombo: true, image: 'images/hoodie-black-grey.jpeg' }
    ]
  },
  {
    id: 5,
    slug: 'double-long-sleeve',
    name: 'Double Layer Long Sleeve Tee',
    category: 'Tees',
    price: 119000,
    featured: true,
    material: null, // No invented material claim
    description: 'An iconic 90s-inspired double sleeve aesthetic combined into a single breathable piece. Boxy chest silhouette with extended inner sleeve illusion.',
    sizes: ['M', 'L', 'XL', 'XXL'],
    defaultColor: 'black',
    colors: [
      { id: 'black', name: 'Black', hex: '#111111', image: 'images/double-long-sleeve-black.jpeg' },
      { id: 'white', name: 'White', hex: '#F9FAFB', border: true, image: 'images/double-long-sleeve-white.jpeg' },
      { id: 'grey', name: 'Grey', hex: '#6B7280', image: 'images/double-long-sleeve-grey.jpeg' },
      { id: 'navy', name: 'Navy', hex: '#1E293B', image: 'images/double-long-sleeve-navy.jpeg' },
      { id: 'black-white', name: 'Black & White Combo', hex: 'linear-gradient(135deg, #111111 50%, #F9FAFB 50%)', isCombo: true, image: 'images/double-long-sleeve-black-white.jpeg' }
    ]
  }
];

// Helper functions for currency and lookups
function formatPrice(amount) {
  if (typeof amount !== 'number') return 'Rp 0';
  return 'Rp ' + amount.toLocaleString('id-ID');
}

function getProductBySlug(slug) {
  return PRODUCTS.find(p => p.slug === slug) || null;
}

function getProductColor(product, colorId) {
  if (!product || !product.colors) return null;
  return product.colors.find(c => c.id === colorId) || product.colors[0];
}
