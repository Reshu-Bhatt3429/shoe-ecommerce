// Allbirds Clone - Main JavaScript

// ==========================================
// DOM ELEMENTS
// ==========================================
const header = document.getElementById('header');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
const mobileNavClose = document.getElementById('mobileNavClose');
const searchBtn = document.querySelector('.search-btn');
const searchModal = document.getElementById('searchModal');
const searchClose = document.getElementById('searchClose');
const searchInput = document.getElementById('searchInput');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartClose = document.getElementById('cartClose');
const cartOverlay = document.getElementById('cartOverlay');
const cartItems = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartFooter = document.getElementById('cartFooter');
const cartCount = document.getElementById('cartCount');
const cartSubtotal = document.getElementById('cartSubtotal');
const startShopping = document.getElementById('startShopping');
const quickViewModal = document.getElementById('quickViewModal');
const quickViewClose = document.getElementById('quickViewClose');
const modalOverlay = document.getElementById('modalOverlay');
const heroSlider = document.querySelector('.hero-slider');
const heroDots = document.querySelectorAll('.hero-dot');
const heroNavBtns = document.querySelectorAll('.hero-nav-btn');
const newsletterForm = document.getElementById('newsletterForm');
const newsletterSuccess = document.getElementById('newsletterSuccess');
const toastContainer = document.getElementById('toastContainer');
const searchResults = document.getElementById('searchResults');
const backToTop = document.getElementById('backToTop');

// ==========================================
// STATE
// ==========================================
let cart = loadCartFromStorage();
let currentSlide = 0;
let slideInterval;
let currentProduct = null;

// ==========================================
// LOCAL STORAGE
// ==========================================
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('sneakerbrandCart');
    return savedCart ? JSON.parse(savedCart) : [];
}

function saveCartToStorage() {
    localStorage.setItem('sneakerbrandCart', JSON.stringify(cart));
}

// ==========================================
// TOAST NOTIFICATIONS
// ==========================================
function showToast(title, message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const iconSvg = type === 'success'
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M15 9l-6 6M9 9l6 6"/></svg>';

    toast.innerHTML = `
        <div class="toast-icon">${iconSvg}</div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
        </button>
    `;

    toastContainer.appendChild(toast);

    // Close button handler
    toast.querySelector('.toast-close').addEventListener('click', () => {
        toast.classList.add('hiding');
        setTimeout(() => toast.remove(), 300);
    });

    // Auto-remove after 4 seconds
    setTimeout(() => {
        if (toast.parentNode) {
            toast.classList.add('hiding');
            setTimeout(() => toast.remove(), 300);
        }
    }, 4000);
}

// ==========================================
// HEADER SCROLL EFFECT
// ==========================================
window.addEventListener('scroll', () => {
    // Header shadow on scroll
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // Back to top button visibility
    if (window.scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

// Back to top click handler
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ==========================================
// MOBILE NAVIGATION
// ==========================================
mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    mobileNav.classList.toggle('active');
    document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
});

mobileNavClose.addEventListener('click', () => {
    mobileMenuBtn.classList.remove('active');
    mobileNav.classList.remove('active');
    document.body.style.overflow = '';
});

// Close mobile nav on link click
document.querySelectorAll('.mobile-nav-list a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ==========================================
// SEARCH MODAL
// ==========================================
searchBtn.addEventListener('click', () => {
    searchModal.classList.add('active');
    searchInput.focus();
});

searchClose.addEventListener('click', () => {
    searchModal.classList.remove('active');
    searchInput.value = '';
    searchResults.classList.remove('active');
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        searchModal.classList.remove('active');
        searchResults.classList.remove('active');
        closeCart();
        closeQuickView();
    }
});

// Live search functionality
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();

    if (query.length < 2) {
        searchResults.classList.remove('active');
        return;
    }

    const allProducts = [...products.bestsellers, ...products.newArrivals, ...products.mens, ...products.womens];
    const uniqueProducts = allProducts.filter((product, index, self) =>
        index === self.findIndex(p => p.id === product.id)
    );

    const matchedProducts = uniqueProducts.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    ).slice(0, 6);

    if (matchedProducts.length === 0) {
        searchResults.innerHTML = `
            <div class="search-no-results">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <circle cx="11" cy="11" r="8"/>
                    <path d="M21 21l-4.35-4.35"/>
                </svg>
                <p>No products found for "${query}"</p>
            </div>
        `;
    } else {
        searchResults.innerHTML = matchedProducts.map(product => `
            <div class="search-result-item" data-id="${product.id}">
                <div class="search-result-image">
                    <div class="search-result-shoe" style="--shoe-color: ${product.colors[0].shoeColor}"></div>
                </div>
                <div class="search-result-info">
                    <div class="search-result-name">${product.name}</div>
                    <div class="search-result-category">${product.category}</div>
                </div>
                <div class="search-result-price">$${product.price}</div>
            </div>
        `).join('');

        // Add click handlers to search results
        searchResults.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', () => {
                const productId = parseInt(item.dataset.id);
                searchModal.classList.remove('active');
                searchResults.classList.remove('active');
                searchInput.value = '';
                openQuickView(productId);
            });
        });
    }

    searchResults.classList.add('active');
});

// ==========================================
// CART FUNCTIONALITY
// ==========================================
cartBtn.addEventListener('click', () => {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
});

function closeCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

startShopping.addEventListener('click', (e) => {
    e.preventDefault();
    closeCart();
    document.getElementById('bestsellers').scrollIntoView({ behavior: 'smooth' });
});

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Update cart count badge
    cartCount.textContent = totalItems;
    if (totalItems > 0) {
        cartCount.classList.add('active');
    } else {
        cartCount.classList.remove('active');
    }

    // Update cart items
    if (cart.length === 0) {
        cartEmpty.style.display = 'flex';
        cartItems.style.display = 'none';
        cartFooter.classList.remove('active');
    } else {
        cartEmpty.style.display = 'none';
        cartItems.style.display = 'block';
        cartFooter.classList.add('active');
        cartSubtotal.textContent = `$${subtotal}`;

        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">
                    <div class="cart-item-shoe" style="--shoe-color: ${item.color.shoeColor}"></div>
                </div>
                <div class="cart-item-info">
                    <p class="cart-item-name">${item.name}</p>
                    <p class="cart-item-variant">Color: ${item.color.name} / Size: ${item.size}</p>
                    <p class="cart-item-price">$${item.price}</p>
                    <div class="cart-item-quantity">
                        <button class="qty-btn qty-minus" data-id="${item.id}">−</button>
                        <span class="qty-value">${item.quantity}</span>
                        <button class="qty-btn qty-plus" data-id="${item.id}">+</button>
                        <button class="cart-item-remove" data-id="${item.id}">Remove</button>
                    </div>
                </div>
            </div>
        `).join('');

        // Add event listeners for quantity buttons
        document.querySelectorAll('.qty-minus').forEach(btn => {
            btn.addEventListener('click', () => updateQuantity(parseInt(btn.dataset.id), -1));
        });

        document.querySelectorAll('.qty-plus').forEach(btn => {
            btn.addEventListener('click', () => updateQuantity(parseInt(btn.dataset.id), 1));
        });

        document.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', () => removeFromCart(parseInt(btn.dataset.id)));
        });
    }

    // Save cart to localStorage
    saveCartToStorage();
}

function addToCart(product, color, size) {
    const existingItem = cart.find(item =>
        item.id === product.id &&
        item.color.name === color.name &&
        item.size === size
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            color: color,
            size: size,
            quantity: 1
        });
    }

    updateCartUI();

    // Show toast notification
    showToast('Added to Cart', `${product.name} (${color.name}, Size ${size})`, 'success');

    // Show cart sidebar
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== productId);
        }
        updateCartUI();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

// ==========================================
// HERO SLIDER
// ==========================================
function goToSlide(index) {
    const slides = document.querySelectorAll('.hero-slide');

    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === index) {
            slide.classList.add('active');
        }
    });

    heroDots.forEach((dot, i) => {
        dot.classList.remove('active');
        if (i === index) {
            dot.classList.add('active');
        }
    });

    currentSlide = index;
}

function nextSlide() {
    const slides = document.querySelectorAll('.hero-slide');
    currentSlide = (currentSlide + 1) % slides.length;
    goToSlide(currentSlide);
}

function prevSlide() {
    const slides = document.querySelectorAll('.hero-slide');
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    goToSlide(currentSlide);
}

// Hero navigation buttons
document.querySelector('.hero-nav-btn.next').addEventListener('click', () => {
    nextSlide();
    resetSlideInterval();
});

document.querySelector('.hero-nav-btn.prev').addEventListener('click', () => {
    prevSlide();
    resetSlideInterval();
});

// Hero dots
heroDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        goToSlide(index);
        resetSlideInterval();
    });
});

function startSlideInterval() {
    slideInterval = setInterval(nextSlide, 5000);
}

function resetSlideInterval() {
    clearInterval(slideInterval);
    startSlideInterval();
}

// Start auto-slide
startSlideInterval();

// ==========================================
// PRODUCT RENDERING
// ==========================================
function createProductCard(product) {
    const defaultColor = product.colors[0];
    const hasImage = product.image || defaultColor.image;
    const imageUrl = defaultColor.image || product.image;

    return `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                <div class="product-image-inner">
                    ${hasImage
            ? `<img src="${imageUrl}" alt="${product.name}" class="product-img" data-default="${imageUrl}">`
            : `<div class="product-shoe" style="--shoe-color: ${defaultColor.shoeColor}"></div>`
        }
                </div>
                ${product.badge ? `<span class="product-badge ${product.badge.toLowerCase()}">${product.badge}</span>` : ''}
                <button class="product-quick-view" data-id="${product.id}">Quick View</button>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-category">${product.category}</p>
                <div class="product-colors">
                    ${product.colors.map((color, index) => `
                        <span class="color-dot ${index === 0 ? 'active' : ''}" 
                              style="background-color: ${color.hex}" 
                              data-color="${index}"
                              data-image="${color.image || product.image || ''}"
                              title="${color.name}"></span>
                    `).join('')}
                </div>
                <div class="product-price">
                    <span class="current-price">$${product.price}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
                </div>
            </div>
        </div>
    `;
}

function renderProducts() {
    // Render bestsellers
    const bestsellersGrid = document.getElementById('bestsellersGrid');
    if (bestsellersGrid) {
        bestsellersGrid.innerHTML = products.bestsellers.map(createProductCard).join('');
    }

    // Render new arrivals
    const newArrivalsGrid = document.getElementById('newArrivalsGrid');
    if (newArrivalsGrid) {
        newArrivalsGrid.innerHTML = products.newArrivals.map(createProductCard).join('');
    }

    // Render men's shoes
    const mensGrid = document.getElementById('mensGrid');
    if (mensGrid) {
        mensGrid.innerHTML = products.mens.map(createProductCard).join('');
    }

    // Render women's shoes
    const womensGrid = document.getElementById('womensGrid');
    if (womensGrid) {
        womensGrid.innerHTML = products.womens.map(createProductCard).join('');
    }

    // Add event listeners for product interactions
    addProductEventListeners();
}

function addProductEventListeners() {
    // Color swatches
    document.querySelectorAll('.product-card .color-dot').forEach(dot => {
        dot.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = dot.closest('.product-card');
            const productId = parseInt(card.dataset.id);
            const colorIndex = parseInt(dot.dataset.color);
            const colorImage = dot.dataset.image;

            // Update active state
            card.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
            dot.classList.add('active');

            // Find product and update shoe color or image
            const allProducts = [...products.bestsellers, ...products.newArrivals, ...products.mens, ...products.womens];
            const product = allProducts.find(p => p.id === productId);

            if (product && product.colors[colorIndex]) {
                const img = card.querySelector('.product-img');
                const shoe = card.querySelector('.product-shoe');

                if (img && colorImage) {
                    // Swap image
                    img.src = colorImage;
                } else if (shoe) {
                    // Update gradient color
                    shoe.style.setProperty('--shoe-color', product.colors[colorIndex].shoeColor);
                }
            }
        });
    });

    // Quick view buttons
    document.querySelectorAll('.product-quick-view').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = parseInt(btn.dataset.id);
            openQuickView(productId);
        });
    });

    // Product card click
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', () => {
            const productId = parseInt(card.dataset.id);
            openQuickView(productId);
        });
    });
}

// ==========================================
// QUICK VIEW MODAL
// ==========================================
function openQuickView(productId) {
    const allProducts = [...products.bestsellers, ...products.newArrivals, ...products.mens, ...products.womens];
    const product = allProducts.find(p => p.id === productId);

    if (!product) return;

    currentProduct = product;
    const defaultColor = product.colors[0];

    // Update modal content
    document.getElementById('quickViewName').textContent = product.name;
    document.getElementById('quickViewPrice').textContent = `$${product.price}`;
    document.getElementById('quickViewPriceBtn').textContent = `$${product.price}`;
    document.getElementById('quickViewDesc').textContent = product.description;

    // Update image
    const imageContainer = document.getElementById('quickViewImage');
    imageContainer.innerHTML = `<div class="quick-view-shoe" style="--shoe-color: ${defaultColor.shoeColor}"></div>`;

    // Update colors
    const colorsContainer = document.getElementById('quickViewColors');
    colorsContainer.innerHTML = product.colors.map((color, index) => `
        <span class="color-dot ${index === 0 ? 'active' : ''}" 
              style="background-color: ${color.hex}; width: 24px; height: 24px;" 
              data-color="${index}"
              title="${color.name}"></span>
    `).join('');

    // Add color swatch event listeners
    colorsContainer.querySelectorAll('.color-dot').forEach(dot => {
        dot.addEventListener('click', () => {
            colorsContainer.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
            dot.classList.add('active');

            const colorIndex = parseInt(dot.dataset.color);
            const shoe = imageContainer.querySelector('.quick-view-shoe');
            shoe.style.setProperty('--shoe-color', product.colors[colorIndex].shoeColor);
        });
    });

    // Show modal
    quickViewModal.classList.add('active');
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeQuickView() {
    quickViewModal.classList.remove('active');
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
    currentProduct = null;
}

quickViewClose.addEventListener('click', closeQuickView);
modalOverlay.addEventListener('click', closeQuickView);

// Size selection
document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

// Add to cart from quick view
document.getElementById('addToCartBtn').addEventListener('click', () => {
    if (!currentProduct) return;

    const activeColorDot = document.querySelector('#quickViewColors .color-dot.active');
    const activeSizeBtn = document.querySelector('.size-btn.active');

    const colorIndex = activeColorDot ? parseInt(activeColorDot.dataset.color) : 0;
    const size = activeSizeBtn ? activeSizeBtn.textContent : '9.5';
    const color = currentProduct.colors[colorIndex];

    addToCart(currentProduct, color, size);
    closeQuickView();
});

// ==========================================
// TAB FILTERING
// ==========================================
document.querySelectorAll('.section-tabs .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const section = btn.closest('.products-section');
        const tabs = section.querySelectorAll('.tab-btn');
        const grid = section.querySelector('.products-grid');
        const tab = btn.dataset.tab;

        // Update active tab
        tabs.forEach(t => t.classList.remove('active'));
        btn.classList.add('active');

        // Determine which product array to use
        let productArray;
        if (section.id === 'bestsellers') {
            productArray = products.bestsellers;
        } else if (section.id === 'new-arrivals') {
            productArray = products.newArrivals;
        }

        // Filter products
        let filteredProducts;
        if (tab === 'all') {
            filteredProducts = productArray;
        } else if (tab === 'mens') {
            filteredProducts = productArray.filter(p => p.gender === 'mens');
        } else if (tab === 'womens') {
            filteredProducts = productArray.filter(p => p.gender === 'womens');
        }

        // Re-render grid
        grid.innerHTML = filteredProducts.map(createProductCard).join('');
        addProductEventListeners();
    });
});

// ==========================================
// NEWSLETTER FORM
// ==========================================
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterForm.querySelector('input[type="email"]').value;

    if (email) {
        newsletterSuccess.classList.add('show');
        newsletterForm.querySelector('input[type="email"]').value = '';

        setTimeout(() => {
            newsletterSuccess.classList.remove('show');
        }, 3000);
    }
});

// ==========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerOffset = 100;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ==========================================
// INITIALIZE
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
});
