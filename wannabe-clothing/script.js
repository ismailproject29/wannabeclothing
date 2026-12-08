/**
 * ====================================================================
 * WANNABE CLOTHING - MAIN SCRIPT
 * Tagline: "Wanna be your favorite"
 * Pure Vanilla JavaScript (No frameworks, No build tools, GitHub Pages ready)
 * ====================================================================
 */

// Cart Storage Key
const CART_STORAGE_KEY = 'wannabe_cart_v1';

// Cart Manager with safe localStorage access
const Cart = {
  getItems: function() {
    try {
      const data = localStorage.getItem(CART_STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.warn('localStorage read error, fallback to empty cart:', e);
      return [];
    }
  },

  saveItems: function(items) {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
      this.notifyUpdate();
      return true;
    } catch (e) {
      console.error('localStorage write error:', e);
      return false;
    }
  },

  addItem: function(productSlug, colorId, size, quantity) {
    quantity = parseInt(quantity, 10) || 1;
    if (quantity < 1) quantity = 1;

    const product = getProductBySlug(productSlug);
    if (!product) return false;

    const color = getProductColor(product, colorId);
    if (!color) return false;

    const items = this.getItems();
    // Unique key: productSlug + colorId + size
    const itemKey = `${productSlug}_${color.id}_${size}`;
    const existingIndex = items.findIndex(item => item.key === itemKey);

    if (existingIndex > -1) {
      items[existingIndex].quantity += quantity;
    } else {
      items.push({
        key: itemKey,
        productSlug: product.slug,
        productName: product.name,
        category: product.category,
        price: product.price,
        colorId: color.id,
        colorName: color.name,
        colorImage: color.image,
        size: size,
        quantity: quantity
      });
    }

    this.saveItems(items);
    showToast(`Added ${quantity}x ${product.name} (${color.name}, Size ${size}) to cart`);
    return true;
  },

  updateQuantity: function(itemKey, newQty) {
    const qty = parseInt(newQty, 10);
    let items = this.getItems();

    if (qty <= 0) {
      items = items.filter(i => i.key !== itemKey);
    } else {
      const target = items.find(i => i.key === itemKey);
      if (target) {
        target.quantity = qty;
      }
    }

    this.saveItems(items);
  },

  removeItem: function(itemKey) {
    let items = this.getItems();
    const target = items.find(i => i.key === itemKey);
    items = items.filter(i => i.key !== itemKey);
    this.saveItems(items);
    if (target) {
      showToast(`Removed ${target.productName} from cart`);
    }
  },

  clearCart: function() {
    this.saveItems([]);
  },

  getTotalCount: function() {
    const items = this.getItems();
    return items.reduce((sum, item) => sum + (item.quantity || 0), 0);
  },

  getSubtotal: function() {
    const items = this.getItems();
    return items.reduce((sum, item) => sum + ((item.price || 0) * (item.quantity || 0)), 0);
  },

  notifyUpdate: function() {
    updateCartBadges();
    // Dispatch custom event for reactive page elements
    window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { items: this.getItems() } }));
  }
};

/**
 * Toast Notification system
 */
function showToast(message, icon = '✓') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span class="toast-icon">${icon}</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-exit');
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }, 3200);
}

/**
 * Update Cart Badges across headers
 */
function updateCartBadges() {
  const count = Cart.getTotalCount();
  const badges = document.querySelectorAll('.cart-badge');
  badges.forEach(badge => {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
    badge.classList.remove('bump');
    void badge.offsetWidth; // Trigger reflow for animation restart
    badge.classList.add('bump');
  });
}

/**
 * Setup Mobile Navigation Hamburger
 */
function initNavigation() {
  const hamburger = document.getElementById('hamburger-btn');
  const mobileNav = document.getElementById('mobile-nav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      hamburger.classList.toggle('active', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
    });
  }

  // Highlight active nav link based on current path
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/**
 * Floating WhatsApp Button setup
 */
function initFloatingWhatsApp() {
  const existing = document.querySelector('.whatsapp-float-btn');
  if (existing) return;

  const btn = document.createElement('a');
  btn.className = 'whatsapp-float-btn';
  btn.href = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent('Hi Wannabe Clothing! Wanna be my favorite. I have a question about your streetwear collection.')}`;
  btn.target = '_blank';
  btn.rel = 'noopener noreferrer';
  btn.setAttribute('aria-label', 'Chat with us on WhatsApp');
  btn.innerHTML = `
    <span class="whatsapp-float-tooltip">Chat with us on WhatsApp</span>
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0012.04 2zm.01 17.72a8.21 8.21 0 01-4.18-1.14l-.3-.18-3.11.82.83-3.03-.2-.32a8.17 8.17 0 01-1.25-4.34c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 012.41 5.83c0 4.54-3.7 8.23-8.24 8.23zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.39-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.47c-.17 0-.43.06-.66.31-.22.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.54.12.17 1.74 2.65 4.21 3.72.59.25 1.05.41 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.3z"/>
    </svg>
  `;
  document.body.appendChild(btn);
}

/**
 * ====================================================================
 * PAGE: HOME (index.html)
 * ====================================================================
 */
function initHomePage() {
  const featuredContainer = document.getElementById('featured-products-grid');
  if (!featuredContainer) return;

  // Render 4 featured products
  const featured = PRODUCTS.filter(p => p.featured).slice(0, 4);
  renderProductCards(featured, featuredContainer);
}

/**
 * Helper to render Product Cards in catalog/featured grids
 */
function renderProductCards(products, targetContainer) {
  targetContainer.innerHTML = '';

  products.forEach(product => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.setAttribute('data-category', product.category);

    const defaultColor = product.colors[0];

    // Swatches HTML
    const swatchesHtml = product.colors.map((c, idx) => `
      <button type="button" 
              class="swatch-btn ${idx === 0 ? 'active' : ''}" 
              data-color-id="${c.id}" 
              data-img="${c.image}" 
              data-color-name="${c.name}"
              aria-label="Color ${c.name}"
              style="background: ${c.hex};"
              title="${c.name}">
      </button>
    `).join('');

    // Material tag if provided
    const materialHtml = product.material 
      ? `<div class="product-card-material">Material: ${product.material}</div>` 
      : '';

    card.innerHTML = `
      <a href="shop.html?product=${product.slug}" class="product-card-thumb" aria-label="${product.name}">
        <img src="${defaultColor.image}" 
             alt="${product.name} - ${defaultColor.name}" 
             loading="lazy" 
             id="card-img-${product.slug}"
             onerror="this.onerror=null; this.src=DEFAULT_PLACEHOLDER_IMG;">
        <span class="badge badge-primary product-card-badge">${product.category}</span>
      </a>
      <div class="product-card-body">
        <span class="product-card-category">${product.category}</span>
        <h3 class="product-card-name">${product.name}</h3>
        <div class="product-card-price">${formatPrice(product.price)}</div>
        ${materialHtml}
        <div class="swatch-group">
          ${swatchesHtml}
        </div>
        <div class="product-card-footer">
          <a href="shop.html?product=${product.slug}" class="btn btn-primary btn-block btn-sm">
            Buy Now
          </a>
        </div>
      </div>
    `;

    // Interactive swatches
    const swatchBtns = card.querySelectorAll('.swatch-btn');
    const cardImg = card.querySelector(`#card-img-${product.slug}`);

    swatchBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        swatchBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const newSrc = btn.getAttribute('data-img');
        const colorName = btn.getAttribute('data-color-name');
        cardImg.src = newSrc;
        cardImg.alt = `${product.name} - ${colorName}`;
      });
    });

    targetContainer.appendChild(card);
  });
}

/**
 * ====================================================================
 * PAGE: COLLECTION (collection.html)
 * ====================================================================
 */
function initCollectionPage() {
  const catalogGrid = document.getElementById('catalog-products-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  if (!catalogGrid) return;

  // Render all 5 products
  renderProductCards(PRODUCTS, catalogGrid);

  // Category filter handlers
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const selectedCategory = btn.getAttribute('data-category');
      const cards = catalogGrid.querySelectorAll('.product-card');

      cards.forEach(card => {
        const itemCat = card.getAttribute('data-category');
        if (selectedCategory === 'All' || itemCat === selectedCategory) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/**
 * ====================================================================
 * PAGE: SHOP & CHECKOUT (shop.html)
 * ====================================================================
 */
let currentShopProduct = null;
let currentSelectedColor = null;
let currentSelectedSize = 'M';

function initShopPage() {
  // Read ?product= parameter from URL
  const params = new URLSearchParams(window.location.search);
  const requestedSlug = params.get('product') || 'boxy-tee';
  
  // Set active product or fallback
  currentShopProduct = getProductBySlug(requestedSlug) || PRODUCTS[0];
  currentSelectedColor = currentShopProduct.colors[0];
  currentSelectedSize = currentShopProduct.sizes[0] || 'M';

  // Render elements
  renderProductSwitcher();
  renderProductDetail();
  renderCartSection();

  // Listen to Cart changes
  window.addEventListener('cartUpdated', () => {
    renderCartSection();
  });

  // Setup WhatsApp Checkout Form
  const checkoutForm = document.getElementById('checkout-form');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', handleWhatsAppCheckout);
  }
}

/**
 * Render Product Switcher Pills in shop.html
 */
function renderProductSwitcher() {
  const container = document.getElementById('product-switcher-pills');
  if (!container) return;

  container.innerHTML = '';
  PRODUCTS.forEach(prod => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `product-switch-btn ${prod.slug === currentShopProduct.slug ? 'active' : ''}`;
    btn.textContent = prod.name;
    btn.addEventListener('click', () => {
      // Update URL without full refresh
      const url = new URL(window.location);
      url.searchParams.set('product', prod.slug);
      window.history.pushState({}, '', url);

      currentShopProduct = prod;
      currentSelectedColor = prod.colors[0];
      currentSelectedSize = prod.sizes[0] || 'M';

      renderProductSwitcher();
      renderProductDetail();
    });
    container.appendChild(btn);
  });
}

/**
 * Render Product Detail Form in shop.html
 */
function renderProductDetail() {
  const prod = currentShopProduct;
  if (!prod) return;

  // Title, Category, Price
  const titleEl = document.getElementById('detail-product-name');
  const catEl = document.getElementById('detail-product-category');
  const priceEl = document.getElementById('detail-product-price');
  const descEl = document.getElementById('detail-product-desc');
  const materialWrap = document.getElementById('detail-product-material');

  if (titleEl) titleEl.textContent = prod.name;
  if (catEl) catEl.textContent = prod.category;
  if (priceEl) priceEl.textContent = formatPrice(prod.price);
  if (descEl) descEl.textContent = prod.description;

  if (materialWrap) {
    if (prod.material) {
      materialWrap.innerHTML = `<strong>Material:</strong> ${prod.material}`;
      materialWrap.style.display = 'block';
    } else {
      materialWrap.style.display = 'none';
      materialWrap.innerHTML = '';
    }
  }

  // Main Image
  updateMainGalleryImage(currentSelectedColor.image, `${prod.name} - ${currentSelectedColor.name}`);

  // Color Gallery Thumbnails
  const thumbContainer = document.getElementById('detail-thumbnails');
  if (thumbContainer) {
    thumbContainer.innerHTML = '';
    prod.colors.forEach(col => {
      const thumb = document.createElement('div');
      thumb.className = `thumb-item ${col.id === currentSelectedColor.id ? 'active' : ''}`;
      thumb.setAttribute('data-color-id', col.id);
      thumb.innerHTML = `
        <img src="${col.image}" 
             alt="${prod.name} ${col.name}" 
             loading="lazy"
             onerror="this.onerror=null; this.src=DEFAULT_PLACEHOLDER_IMG;">
      `;
      thumb.addEventListener('click', () => {
        selectProductColor(col);
      });
      thumbContainer.appendChild(thumb);
    });
  }

  // Color Selector Buttons
  const colorOptionsContainer = document.getElementById('color-options-container');
  const activeColorLabel = document.getElementById('active-color-name');
  if (activeColorLabel) activeColorLabel.textContent = currentSelectedColor.name;

  if (colorOptionsContainer) {
    colorOptionsContainer.innerHTML = '';
    prod.colors.forEach(col => {
      const colBtn = document.createElement('button');
      colBtn.type = 'button';
      colBtn.className = `color-option-btn ${col.id === currentSelectedColor.id ? 'active' : ''}`;
      colBtn.setAttribute('data-color-id', col.id);
      colBtn.innerHTML = `
        <span class="color-dot" style="background: ${col.hex};"></span>
        <span>${col.name}</span>
      `;
      colBtn.addEventListener('click', () => {
        selectProductColor(col);
      });
      colorOptionsContainer.appendChild(colBtn);
    });
  }

  // Size Selector Pills
  const sizeOptionsContainer = document.getElementById('size-options-container');
  if (sizeOptionsContainer) {
    sizeOptionsContainer.innerHTML = '';
    prod.sizes.forEach(size => {
      const sizeBtn = document.createElement('button');
      sizeBtn.type = 'button';
      sizeBtn.className = `size-option-btn ${size === currentSelectedSize ? 'active' : ''}`;
      sizeBtn.textContent = size;
      sizeBtn.addEventListener('click', () => {
        currentSelectedSize = size;
        sizeOptionsContainer.querySelectorAll('.size-option-btn').forEach(b => b.classList.remove('active'));
        sizeBtn.classList.add('active');
      });
      sizeOptionsContainer.appendChild(sizeBtn);
    });
  }

  // Quantity Stepper
  const qtyInput = document.getElementById('product-qty-input');
  const qtyMinus = document.getElementById('qty-minus-btn');
  const qtyPlus = document.getElementById('qty-plus-btn');

  if (qtyInput && qtyMinus && qtyPlus) {
    qtyInput.value = 1;
    qtyMinus.onclick = () => {
      let val = parseInt(qtyInput.value, 10) || 1;
      if (val > 1) qtyInput.value = val - 1;
    };
    qtyPlus.onclick = () => {
      let val = parseInt(qtyInput.value, 10) || 1;
      qtyInput.value = val + 1;
    };
    qtyInput.onchange = () => {
      let val = parseInt(qtyInput.value, 10) || 1;
      if (val < 1) val = 1;
      qtyInput.value = val;
    };
  }

  // Add to Cart Button
  const addToCartBtn = document.getElementById('add-to-cart-btn');
  if (addToCartBtn) {
    addToCartBtn.onclick = () => {
      const qty = parseInt(qtyInput ? qtyInput.value : 1, 10) || 1;
      Cart.addItem(prod.slug, currentSelectedColor.id, currentSelectedSize, qty);
    };
  }
}

function selectProductColor(col) {
  currentSelectedColor = col;

  // Update Main Image
  updateMainGalleryImage(col.image, `${currentShopProduct.name} - ${col.name}`);

  // Update Color Label
  const activeColorLabel = document.getElementById('active-color-name');
  if (activeColorLabel) activeColorLabel.textContent = col.name;

  // Update Color Buttons active state
  document.querySelectorAll('#color-options-container .color-option-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-color-id') === col.id);
  });

  // Update Thumbnail active state
  document.querySelectorAll('#detail-thumbnails .thumb-item').forEach(thumb => {
    thumb.classList.toggle('active', thumb.getAttribute('data-color-id') === col.id);
  });
}

function updateMainGalleryImage(src, alt) {
  const mainImg = document.getElementById('detail-main-img');
  if (!mainImg) return;
  mainImg.style.opacity = '0.4';
  setTimeout(() => {
    mainImg.src = src;
    mainImg.alt = alt;
    mainImg.style.opacity = '1';
  }, 120);
}

/**
 * Render Cart Section on shop.html
 */
function renderCartSection() {
  const cartContainer = document.getElementById('cart-items-container');
  const cartEmptyState = document.getElementById('cart-empty-state');
  const cartSummarySection = document.getElementById('cart-summary-section');
  const checkoutSection = document.getElementById('checkout-card');
  const subtotalEl = document.getElementById('cart-subtotal-val');
  const grandTotalEl = document.getElementById('cart-grand-total-val');

  if (!cartContainer) return;

  const items = Cart.getItems();

  if (items.length === 0) {
    if (cartContainer) cartContainer.innerHTML = '';
    if (cartEmptyState) cartEmptyState.style.display = 'block';
    if (cartSummarySection) cartSummarySection.style.display = 'none';
    if (checkoutSection) checkoutSection.style.display = 'none';
    return;
  }

  if (cartEmptyState) cartEmptyState.style.display = 'none';
  if (cartSummarySection) cartSummarySection.style.display = 'block';
  if (checkoutSection) checkoutSection.style.display = 'block';

  cartContainer.innerHTML = '';
  items.forEach(item => {
    const itemRow = document.createElement('div');
    itemRow.className = 'cart-item';
    itemRow.innerHTML = `
      <div class="cart-item-thumb">
        <img src="${item.colorImage}" 
             alt="${item.productName} - ${item.colorName}" 
             loading="lazy"
             onerror="this.onerror=null; this.src=DEFAULT_PLACEHOLDER_IMG;">
      </div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.productName}</div>
        <div class="cart-item-meta">Color: <strong>${item.colorName}</strong> | Size: <strong>${item.size}</strong></div>
        <div class="cart-item-price">${formatPrice(item.price)} each</div>
      </div>
      <div class="cart-item-actions">
        <div class="cart-stepper">
          <button type="button" class="cart-stepper-btn btn-step-down" aria-label="Decrease quantity">−</button>
          <span class="cart-stepper-val">${item.quantity}</span>
          <button type="button" class="cart-stepper-btn btn-step-up" aria-label="Increase quantity">+</button>
        </div>
        <button type="button" class="cart-remove-btn" aria-label="Remove item">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>
          Remove
        </button>
      </div>
    `;

    // Steppers
    const downBtn = itemRow.querySelector('.btn-step-down');
    const upBtn = itemRow.querySelector('.btn-step-up');
    const removeBtn = itemRow.querySelector('.cart-remove-btn');

    downBtn.addEventListener('click', () => {
      Cart.updateQuantity(item.key, item.quantity - 1);
    });

    upBtn.addEventListener('click', () => {
      Cart.updateQuantity(item.key, item.quantity + 1);
    });

    removeBtn.addEventListener('click', () => {
      Cart.removeItem(item.key);
    });

    cartContainer.appendChild(itemRow);
  });

  const subtotal = Cart.getSubtotal();
  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
  if (grandTotalEl) grandTotalEl.textContent = formatPrice(subtotal);
}

/**
 * Handle WhatsApp Checkout Action
 */
function handleWhatsAppCheckout(e) {
  e.preventDefault();

  const items = Cart.getItems();
  if (items.length === 0) {
    alert('Your cart is empty. Please add at least one product before checkout.');
    return;
  }

  const nameInput = document.getElementById('checkout-name');
  const phoneInput = document.getElementById('checkout-phone');
  const addressInput = document.getElementById('checkout-address');
  const notesInput = document.getElementById('checkout-notes');

  const customerName = nameInput ? nameInput.value.trim() : '';
  const customerPhone = phoneInput ? phoneInput.value.trim() : '';
  const customerAddress = addressInput ? addressInput.value.trim() : '';
  const customerNotes = notesInput ? notesInput.value.trim() : '';

  // Form Validation
  if (!customerName) {
    alert('Please enter your full name.');
    if (nameInput) nameInput.focus();
    return;
  }

  if (!customerPhone) {
    alert('Please enter your active WhatsApp / phone number.');
    if (phoneInput) phoneInput.focus();
    return;
  }

  if (!customerAddress) {
    alert('Please enter your complete shipping address.');
    if (addressInput) addressInput.focus();
    return;
  }

  // Format Order Summary Message for WhatsApp
  let message = `*ORDER SUMMARY - WANNABE CLOTHING*\n`;
  message += `"${STORE_CONFIG.tagline}"\n`;
  message += `----------------------------------------\n`;
  message += `*Items Ordered:*\n`;

  items.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    message += `${index + 1}. *${item.productName}*\n`;
    message += `   • Color: ${item.colorName}\n`;
    message += `   • Size: ${item.size}\n`;
    message += `   • Qty: ${item.quantity}x ${formatPrice(item.price)} = ${formatPrice(itemTotal)}\n\n`;
  });

  const subtotal = Cart.getSubtotal();
  message += `----------------------------------------\n`;
  message += `*Subtotal:* ${formatPrice(subtotal)}\n`;
  message += `*Shipping:* (Calculated via WhatsApp)\n`;
  message += `*Total Order:* ${formatPrice(subtotal)}\n`;
  message += `----------------------------------------\n`;
  message += `*Customer Information:*\n`;
  message += `• Name: ${customerName}\n`;
  message += `• Phone/WA: ${customerPhone}\n`;
  message += `• Shipping Address: ${customerAddress}\n`;
  if (customerNotes) {
    message += `• Order Notes: ${customerNotes}\n`;
  }
  message += `----------------------------------------\n`;
  message += `Hello Wannabe Clothing team! I would like to confirm my order. Please share payment and shipping details. Thank you!`;

  const waUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(waUrl, '_blank');
}

/**
 * ====================================================================
 * PAGE: CONTACT (contact.html)
 * ====================================================================
 */
function initContactPage() {
  const contactForm = document.getElementById('contact-form');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const messageInput = document.getElementById('contact-message');

    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const userMsg = messageInput ? messageInput.value.trim() : '';

    if (!name || !email || !userMsg) {
      alert('Please fill out all fields (name, email, and message).');
      return;
    }

    let waText = `*MESSAGE FROM WANNABE CLOTHING WEBSITE*\n`;
    waText += `----------------------------------------\n`;
    waText += `• Name: ${name}\n`;
    waText += `• Email: ${email}\n`;
    waText += `----------------------------------------\n`;
    waText += `• Message:\n${userMsg}\n`;

    const waUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(waText)}`;
    window.open(waUrl, '_blank');
  });
}

/**
 * Global Initialization on DOMContentLoaded
 */
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  updateCartBadges();
  initFloatingWhatsApp();

  const page = document.body.getAttribute('data-page');
  switch (page) {
    case 'home':
      initHomePage();
      break;
    case 'collection':
      initCollectionPage();
      break;
    case 'shop':
      initShopPage();
      break;
    case 'contact':
      initContactPage();
      break;
    default:
      break;
  }
});
