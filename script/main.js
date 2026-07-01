/* ==========================================================================
   Veloura Collection - Core JavaScript Logic
   Mock product catalog, cart/checkout, and page interaction logic
   ========================================================================= */

// Mock Database of Premium Products - Handbags, Accessories & Lifestyle Goods
// Photography direction: single product, plain/neutral background, no lifestyle clutter
const PRODUCTS = [
    {
        id: 1,
        title: "Coach Tabby Shoulder Bag",
        category: "bags",
        categoryLabel: "Coach Bags",
        price: 425,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop&bg=white",
        description: "A structured Coach Tabby silhouette in supple pebbled leather, finished with polished gold hardware. Compact enough for evenings, roomy enough for daily essentials.",
        sizes: ["One Size"],
        specs: [
            "Material: Pebbled Leather",
            "Hardware: Polished Gold-Tone",
            "Dimensions: 9\" W x 6\" H x 3\" D",
            "Includes: Adjustable & removable strap"
        ],
        badge: "In-Store Exclusive"
    },
    {
        id: 2,
        title: "Michael Kors Jet Set Tote",
        category: "bags",
        categoryLabel: "Michael Kors Bags",
        price: 298,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop",
        description: "The signature Jet Set tote in saffiano leather - structured, spacious, and built for daily rotation. A Veloura best seller for both work and travel.",
        sizes: ["One Size"],
        specs: [
            "Material: Saffiano Leather",
            "Hardware: Silver-Tone",
            "Dimensions: 13\" W x 10\" H x 5\" D",
            "Interior: Zip pocket, 6 card slots"
        ],
        badge: "Best Seller"
    },
    {
        id: 3,
        title: "Heritage Leather Wallet",
        category: "wallets",
        categoryLabel: "Wallets & Purses",
        price: 95,
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=800&auto=format&fit=crop",
        description: "A slim bifold wallet in full-grain leather with eight card slots and a central bill compartment. Understated hardware, everyday durability.",
        sizes: ["One Size"],
        specs: [
            "Material: Full-Grain Leather",
            "Card Slots: 8",
            "Dimensions: 4.5\" x 3.5\"",
            "Color: Cognac Brown"
        ],
        badge: ""
    },
    {
        id: 4,
        title: "Coach Signature Card Case",
        category: "accessories",
        categoryLabel: "Coach Bag Accessories",
        price: 75,
        image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=800&auto=format&fit=crop",
        description: "A compact card case in Coach signature canvas with leather trim - the perfect companion piece or standalone essential for light-packing days.",
        sizes: ["One Size"],
        specs: [
            "Material: Signature Canvas & Leather Trim",
            "Card Slots: 6",
            "Dimensions: 4\" x 3\"",
            "Includes: Matching keychain loop"
        ],
        badge: "New Arrival"
    },
    {
        id: 5,
        title: "Stanley Quencher 40oz Tumbler",
        category: "stanley",
        categoryLabel: "Stanley Cups",
        price: 55,
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=800&auto=format&fit=crop",
        description: "The Stanley Quencher H2.0 FlowState tumbler - double-wall vacuum insulation, ergonomic handle, and a reusable straw. Keeps drinks cold for hours in the island heat.",
        sizes: ["40oz"],
        specs: [
            "Material: 18/8 Stainless Steel",
            "Insulation: Double-Wall Vacuum",
            "Includes: FlowState lid & straw",
            "Care: Hand wash recommended"
        ],
        badge: "Best Seller"
    },
    {
        id: 6,
        title: "Redcliffe Leather Slide Sandals",
        category: "sandals",
        categoryLabel: "Sandals",
        price: 120,
        image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?q=80&w=800&auto=format&fit=crop",
        description: "Handcrafted slide sandals in soft vegetable-tanned leather with a contoured footbed that molds to your foot over time. Effortless with resort wear or daily errands.",
        sizes: ["37", "38", "39", "40", "41", "42"],
        specs: [
            "Material: Vegetable-Tanned Leather",
            "Sole: Textured rubber",
            "Color: Rich Mahogany",
            "Fit: True to size"
        ],
        badge: ""
    },
    {
        id: 7,
        title: "Michael Kors Mini Crossbody",
        category: "bags",
        categoryLabel: "Michael Kors Bags",
        price: 210,
        image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=800&auto=format&fit=crop",
        description: "A compact crossbody in smooth leather with an adjustable chain strap - sized for the essentials and dressed up enough for evenings out.",
        sizes: ["One Size"],
        specs: [
            "Material: Smooth Leather",
            "Strap: Adjustable chain, 22\" drop",
            "Dimensions: 7\" W x 5\" H x 2.5\" D",
            "Hardware: Gold-Tone"
        ],
        badge: "Limited Stock"
    },
    {
        id: 8,
        title: "Coach Wristlet Pouch",
        category: "accessories",
        categoryLabel: "Coach Bag Accessories",
        price: 68,
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=800&auto=format&fit=crop",
        description: "A leather wristlet pouch that clips onto any Coach bag strap or carries solo - ideal for a phone, cards, and lip color on a night out.",
        sizes: ["One Size"],
        specs: [
            "Material: Pebbled Leather",
            "Closure: Zip-top",
            "Dimensions: 7\" x 4\"",
            "Includes: Detachable wrist strap"
        ],
        badge: ""
    }
];

// Store Contact Configuration for Antigua & Barbuda
// NOTE: phone number reflects the client's real published number.
// Exact store unit number within Heritage Quay is unconfirmed - do not
// display a fabricated suite number until the client provides one.
const WHATSAPP_PHONE = "12687739972";
const BOUTIQUE_ADDRESS = "Heritage Quay, St. John's, Antigua";

// Delivery fee model: OPEN DECISION per client meeting notes.
// Flat fee is implemented as the working default; distance/parish-based
// pricing is the documented alternative pending client sign-off.
const FLAT_DELIVERY_FEE = 20;

/* --------------------------------------------------------------------------
   CART STORAGE HELPERS (localStorage, per GEMINI.md front-end standards)
   -------------------------------------------------------------------------- */
const CART_KEY = "veloura_cart";

function getCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch (e) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartBadge();
}

function addToCart(productId, size, qty = 1) {
    const cart = getCart();
    const existing = cart.find(item => item.id === productId && item.size === size);
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ id: productId, size, qty });
    }
    saveCart(cart);
}

function removeFromCart(productId, size) {
    let cart = getCart();
    cart = cart.filter(item => !(item.id === productId && item.size === size));
    saveCart(cart);
}

function updateCartQty(productId, size, qty) {
    const cart = getCart();
    const item = cart.find(i => i.id === productId && i.size === size);
    if (item) {
        item.qty = Math.max(1, qty);
        saveCart(cart);
    }
}

function getCartCount() {
    return getCart().reduce((sum, item) => sum + item.qty, 0);
}

function getCartSubtotal() {
    const cart = getCart();
    return cart.reduce((sum, item) => {
        const product = PRODUCTS.find(p => p.id === item.id);
        return sum + (product ? product.price * item.qty : 0);
    }, 0);
}

function updateCartBadge() {
    const badges = document.querySelectorAll(".cart-badge");
    const count = getCartCount();
    badges.forEach(b => {
        b.textContent = count;
        b.style.display = count > 0 ? "inline-flex" : "none";
    });
}

document.addEventListener("DOMContentLoaded", () => {
    // Determine active page
    const pathname = window.location.pathname;
    const page = pathname.substring(pathname.lastIndexOf('/') + 1) || "welcome.html";

    // Initialize specific page logics
    if (page === "browse.html") {
        initBrowsePage();
    } else if (page === "details.html") {
        initDetailsPage();
    } else if (page === "contact.html") {
        initContactPage();
    } else if (page === "cart.html") {
        initCartPage();
    } else if (page === "checkout.html") {
        initCheckoutPage();
    }

    updateCartBadge();
    highlightActiveNav(page);
});

// Highlight Active Nav Item
function highlightActiveNav(pageName) {
    const navLinks = document.querySelectorAll(".nav-links a");
    navLinks.forEach(link => {
        const href = link.getAttribute("href");
        if (href === pageName) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
}

// --------------------------------------------------------------------------
// BROWSE PAGE LOGIC
// --------------------------------------------------------------------------
function initBrowsePage() {
    const productsGrid = document.getElementById("productsGrid");
    const searchInput = document.getElementById("searchInput");
    const filterButtons = document.querySelectorAll(".filter-btn");

    let currentCategory = "all";
    let searchQuery = "";

    function renderProducts() {
        if (!productsGrid) return;
        productsGrid.innerHTML = "";

        const filtered = PRODUCTS.filter(product => {
            const matchesCategory = currentCategory === "all" || product.category === currentCategory;
            const matchesSearch = product.title.toLowerCase().includes(searchQuery) ||
                                 product.description.toLowerCase().includes(searchQuery) ||
                                 product.categoryLabel.toLowerCase().includes(searchQuery);
            return matchesCategory && matchesSearch;
        });

        if (filtered.length === 0) {
            productsGrid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 40px 0; color: var(--text-muted);">
                    <i class="bi bi-search" style="font-size: 32px; display: block; margin-bottom: 12px; color: var(--accent);"></i>
                    <p>No products match your criteria. Try adjusting your search or filters.</p>
                </div>
            `;
            return;
        }

        filtered.forEach(product => {
            const card = document.createElement("article");
            card.className = "product-card";
            card.setAttribute("aria-label", product.title);

            card.addEventListener("click", () => {
                window.location.href = `details.html?id=${product.id}`;
            });

            card.innerHTML = `
                <div class="product-image-container">
                    ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                    <img class="product-image" src="${product.image}" alt="${product.title}" loading="lazy">
                </div>
                <div class="product-info">
                    <span class="product-category">${product.categoryLabel}</span>
                    <h3 class="product-title">${product.title}</h3>
                    <div class="product-meta-row">
                        <span class="product-price">$${product.price} USD</span>
                        <span class="product-action-link">View Details <i class="bi bi-arrow-right"></i></span>
                    </div>
                </div>
            `;
            productsGrid.appendChild(card);
        });
    }

    filterButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentCategory = btn.getAttribute("data-category");
            renderProducts();
        });
    });

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchQuery = e.target.value.toLowerCase().trim();
            renderProducts();
        });
    }

    renderProducts();
}

// --------------------------------------------------------------------------
// DETAILS PAGE LOGIC
// --------------------------------------------------------------------------
function initDetailsPage() {
    const params = new URLSearchParams(window.location.search);
    const productId = parseInt(params.get("id"));
    const product = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];

    const mainImg = document.getElementById("mainProductImg");
    const title = document.getElementById("productTitle");
    const category = document.getElementById("productCategory");
    const price = document.getElementById("productPrice");
    const desc = document.getElementById("productDesc");
    const specList = document.getElementById("productSpecs");
    const sizeSelector = document.getElementById("sizeSelector");
    const whatsappBtn = document.getElementById("whatsappReserveBtn");
    const addToCartBtn = document.getElementById("addToCartBtn");
    const badgeContainer = document.getElementById("badgeContainer");
    const qtyValue = document.getElementById("qtyValue");
    const qtyMinus = document.getElementById("qtyMinus");
    const qtyPlus = document.getElementById("qtyPlus");
    const cartConfirm = document.getElementById("cartConfirmMsg");

    if (mainImg) { mainImg.src = product.image; mainImg.alt = product.title; }
    if (title) title.textContent = product.title;
    if (category) {
        category.textContent = product.categoryLabel;
        category.setAttribute("aria-label", `Category: ${product.categoryLabel}`);
    }
    if (price) price.textContent = `$${product.price} USD`;
    if (desc) desc.textContent = product.description;

    if (specList) {
        specList.innerHTML = "";
        product.specs.forEach(spec => {
            const li = document.createElement("li");
            li.textContent = spec;
            specList.appendChild(li);
        });
    }

    if (badgeContainer) {
        badgeContainer.innerHTML = "";
        if (product.badge) {
            badgeContainer.innerHTML = `<span class="product-badge" style="position:static; margin-bottom: 12px; display:inline-block;">${product.badge}</span>`;
        }
    }

    let selectedSize = product.sizes[0] || "One Size";
    let quantity = 1;

    if (sizeSelector) {
        sizeSelector.innerHTML = "";
        product.sizes.forEach(size => {
            const btn = document.createElement("button");
            btn.className = "size-btn";
            if (size === selectedSize) btn.classList.add("active");
            btn.textContent = size;

            btn.addEventListener("click", () => {
                sizeSelector.querySelectorAll(".size-btn").forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                selectedSize = size;
                updateWhatsAppLink();
            });
            sizeSelector.appendChild(btn);
        });
    }

    function updateWhatsAppLink() {
        if (!whatsappBtn) return;
        const text = `Hi Veloura Collection! I have a question about the "${product.title}" (${selectedSize}) before I order. Is it currently in stock?`;
        whatsappBtn.href = `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(text)}`;
    }
    updateWhatsAppLink();

    if (qtyValue) qtyValue.textContent = quantity;
    if (qtyMinus) qtyMinus.addEventListener("click", () => {
        quantity = Math.max(1, quantity - 1);
        qtyValue.textContent = quantity;
    });
    if (qtyPlus) qtyPlus.addEventListener("click", () => {
        quantity = quantity + 1;
        qtyValue.textContent = quantity;
    });

    if (addToCartBtn) {
        addToCartBtn.addEventListener("click", () => {
            addToCart(product.id, selectedSize, quantity);
            if (cartConfirm) {
                cartConfirm.style.display = "flex";
                clearTimeout(window._cartConfirmTimeout);
                window._cartConfirmTimeout = setTimeout(() => { cartConfirm.style.display = "none"; }, 2800);
            }
        });
    }
}

// --------------------------------------------------------------------------
// CART PAGE LOGIC
// --------------------------------------------------------------------------
function initCartPage() {
    const cartItemsEl = document.getElementById("cartItems");
    const cartEmptyEl = document.getElementById("cartEmpty");
    const cartSummaryEl = document.getElementById("cartSummary");
    const subtotalEl = document.getElementById("cartSubtotal");

    function render() {
        const cart = getCart();
        if (!cartItemsEl) return;

        if (cart.length === 0) {
            if (cartEmptyEl) cartEmptyEl.style.display = "block";
            cartItemsEl.style.display = "none";
            if (cartSummaryEl) cartSummaryEl.style.display = "none";
            return;
        }

        if (cartEmptyEl) cartEmptyEl.style.display = "none";
        cartItemsEl.style.display = "flex";
        if (cartSummaryEl) cartSummaryEl.style.display = "block";

        cartItemsEl.innerHTML = "";
        cart.forEach(item => {
            const product = PRODUCTS.find(p => p.id === item.id);
            if (!product) return;
            const row = document.createElement("div");
            row.className = "cart-row";
            row.innerHTML = `
                <img class="cart-row-img" src="${product.image}" alt="${product.title}">
                <div class="cart-row-info">
                    <h4>${product.title}</h4>
                    <span class="cart-row-meta">Size: ${item.size}</span>
                    <div class="cart-qty-control">
                        <button class="qty-btn cart-qty-minus" aria-label="Decrease quantity">-</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn cart-qty-plus" aria-label="Increase quantity">+</button>
                    </div>
                </div>
                <div class="cart-row-price">$${product.price * item.qty} USD</div>
                <button class="cart-row-remove" aria-label="Remove item"><i class="bi bi-trash"></i></button>
            `;
            row.querySelector(".cart-qty-minus").addEventListener("click", () => {
                updateCartQty(item.id, item.size, item.qty - 1);
                render();
            });
            row.querySelector(".cart-qty-plus").addEventListener("click", () => {
                updateCartQty(item.id, item.size, item.qty + 1);
                render();
            });
            row.querySelector(".cart-row-remove").addEventListener("click", () => {
                removeFromCart(item.id, item.size);
                render();
            });
            cartItemsEl.appendChild(row);
        });

        if (subtotalEl) subtotalEl.textContent = `$${getCartSubtotal()} USD`;
    }

    render();
}

// --------------------------------------------------------------------------
// CHECKOUT PAGE LOGIC
// --------------------------------------------------------------------------
function initCheckoutPage() {
    const cart = getCart();
    const orderItemsEl = document.getElementById("orderItems");
    const subtotalEl = document.getElementById("checkoutSubtotal");
    const feeRow = document.getElementById("deliveryFeeRow");
    const feeAmountEl = document.getElementById("deliveryFeeAmount");
    const totalEl = document.getElementById("checkoutTotal");
    const fulfillmentRadios = document.querySelectorAll('input[name="fulfillment"]');
    const deliveryFields = document.getElementById("deliveryFields");
    const checkoutForm = document.getElementById("checkoutForm");
    const checkoutFormWrap = document.getElementById("checkoutFormWrap");
    const checkoutConfirm = document.getElementById("checkoutConfirm");

    if (cart.length === 0 && orderItemsEl) {
        orderItemsEl.innerHTML = `<p style="color:var(--text-muted); font-size:14px;">Your cart is empty. <a href="browse.html">Browse the collection</a> to add items.</p>`;
    }

    function renderTotals() {
        const subtotal = getCartSubtotal();
        const fulfillment = document.querySelector('input[name="fulfillment"]:checked')?.value || "pickup";
        const fee = fulfillment === "delivery" ? FLAT_DELIVERY_FEE : 0;

        if (orderItemsEl && cart.length > 0) {
            orderItemsEl.innerHTML = "";
            cart.forEach(item => {
                const product = PRODUCTS.find(p => p.id === item.id);
                if (!product) return;
                const row = document.createElement("div");
                row.className = "order-summary-row";
                row.innerHTML = `<span>${product.title} (${item.size}) x${item.qty}</span><span>$${product.price * item.qty}</span>`;
                orderItemsEl.appendChild(row);
            });
        }

        if (subtotalEl) subtotalEl.textContent = `$${subtotal} USD`;
        if (feeRow) feeRow.style.display = fee > 0 ? "flex" : "none";
        if (feeAmountEl) feeAmountEl.textContent = `$${fee} USD`;
        if (totalEl) totalEl.textContent = `$${subtotal + fee} USD`;
        if (deliveryFields) deliveryFields.style.display = fulfillment === "delivery" ? "block" : "none";
    }

    fulfillmentRadios.forEach(r => r.addEventListener("change", renderTotals));
    renderTotals();

    if (checkoutForm) {
        checkoutForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("custName").value;
            const email = document.getElementById("custEmail").value;
            const fulfillment = document.querySelector('input[name="fulfillment"]:checked')?.value || "pickup";

            if (!name || !email) return;

            if (checkoutFormWrap) checkoutFormWrap.style.display = "none";
            if (checkoutConfirm) {
                checkoutConfirm.style.display = "block";
                checkoutConfirm.querySelector("#confirmFulfillment").textContent =
                    fulfillment === "delivery"
                        ? "delivered to the address you provided (a flat $20 delivery fee applies)"
                        : "held for pickup at our Heritage Quay boutique";
                checkoutConfirm.querySelector("#confirmName").textContent = name;
            }

            localStorage.removeItem(CART_KEY);
            updateCartBadge();
        });
    }
}

// --------------------------------------------------------------------------
// CONTACT & APPOINTMENT BOOKING LOGIC
// --------------------------------------------------------------------------
function initContactPage() {
    const contactForm = document.getElementById("contactForm");
    const formSuccessMessage = document.getElementById("formSuccessMessage");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = document.getElementById("clientName").value;
            const email = document.getElementById("clientEmail").value;
            const date = document.getElementById("appointmentDate").value;
            const service = document.getElementById("stylingService").value;

            if (!name || !email) return;

            contactForm.style.display = "none";
            if (formSuccessMessage) {
                formSuccessMessage.innerHTML = `
                    <div style="text-align: center; padding: 24px;">
                        <i class="bi bi-calendar-check-fill" style="font-size: 48px; color: var(--accent); display: block; margin-bottom: 16px;"></i>
                        <h4 style="font-size: 20px; font-family: var(--font-serif); margin-bottom: 12px; color: var(--primary);">Thank You, ${name}!</h4>
                        <p style="color: var(--text-muted); font-size: 14px; margin-bottom: 20px;">
                            We have received your request for a <strong>${service}</strong> on <strong>${date}</strong>.
                        </p>
                        <p style="color: var(--text-muted); font-size: 14px; margin-bottom: 24px;">
                            A member of our Heritage Quay boutique team will reach out via email (${email}) or WhatsApp to confirm.
                        </p>
                        <button onclick="window.location.reload()" class="btn btn-dark btn-sm" style="padding: 10px 20px; font-size: 11px;">Book Another Slot</button>
                    </div>
                `;
                formSuccessMessage.style.display = "block";
            }
        });
    }
}
