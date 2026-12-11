
const products = [
    {
        id: 1,
        name: "Classic Beige Blazer",
        category: "Women",
        price: 2499,
        tag: "BESTSELLER",
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600"
    },
    {
        id: 2,
        name: "Minimal White Shirt",
        category: "Men",
        price: 1299,
        tag: "NEW",
        image: "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=600"
    },
    {
        id: 3,
        name: "Everyday Tote Bag",
        category: "Accessories",
        price: 999,
        tag: "POPULAR",
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600"
    },
    {
        id: 4,
        name: "Elegant Summer Dress",
        category: "Women",
        price: 1899,
        tag: "NEW",
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600"
    },
    {
        id: 5,
        name: "Premium Casual Jacket",
        category: "Men",
        price: 2799,
        tag: "LIMITED",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600"
    },
    {
        id: 6,
        name: "Classic Sunglasses",
        category: "Accessories",
        price: 799,
        tag: "POPULAR",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
    },
    {
        id: 7,
        name: "Women's Casual Top",
        category: "Women",
        price: 1199,
        tag: "NEW",
        image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=600"
    },
    {
        id: 8,
        name: "Premium Men's T-Shirt",
        category: "Men",
        price: 899,
        tag: "BESTSELLER",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    }
];

const productGrid = document.getElementById("productGrid");
const productCount = document.getElementById("productCount");
const searchInput = document.getElementById("searchInput");

const cartButton = document.getElementById("cartButton");
const cartDrawer = document.getElementById("cartDrawer");
const closeCart = document.getElementById("closeCart");
const overlay = document.getElementById("overlay");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

const checkoutButton = document.getElementById("checkoutButton");
const checkoutModal = document.getElementById("checkoutModal");
const closeModal = document.getElementById("closeModal");

const orderPreview = document.getElementById("orderPreview");
const checkoutTotal = document.getElementById("checkoutTotal");
const checkoutForm = document.getElementById("checkoutForm");

const toast = document.getElementById("toast");

let cart = [];
let selectedCategory = "All";

const formatPrice = (price) => {
    return "₹" + price.toLocaleString("en-IN");
};

function displayProducts(items) {
    productGrid.innerHTML = "";

    productCount.textContent = `Showing ${items.length} products`;

    if (items.length === 0) {
        productGrid.innerHTML = `
            <p class="empty-message">
                No products found. Try another search.
            </p>
        `;
        return;
    }

    items.forEach(product => {
        const productCard = document.createElement("article");

        productCard.className = "product-card";

        productCard.innerHTML = `
            <div class="product-image">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

                <span class="product-tag">
                    ${product.tag}
                </span>

                <button
                    class="add-button"
                    data-id="${product.id}"
                >
                    ADD TO BAG +
                </button>
            </div>

            <div class="product-info">
                <p class="product-category">
                    ${product.category}
                </p>

                <h3>${product.name}</h3>

                <p class="product-price">
                    ${formatPrice(product.price)}
                </p>
            </div>
        `;

        productGrid.appendChild(productCard);
    });
}

function filterProducts() {
    const searchValue = searchInput.value.toLowerCase().trim();

    const filteredProducts = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(searchValue) ||
            product.category.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filteredProducts);
}

searchInput.addEventListener("input", filterProducts);

document.getElementById("categories")
    .addEventListener("click", function(event) {
        const button = event.target.closest(".category");

        if (!button) return;

        document.querySelectorAll(".category")
            .forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterProducts();
    });

productGrid.addEventListener("click", function(event) {
    const button = event.target.closest(".add-button");

    if (!button) return;

    const productId = Number(button.dataset.id);

    addToCart(productId);
});

function addToCart(productId) {
    const product = products.find(item => item.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    showToast(`${product.name} added to your bag`);
}

function updateCart() {
    cartItems.innerHTML = "";

    let totalItems = 0;
    let totalPrice = 0;

    cart.forEach(item => {
        totalItems += item.quantity;

        totalPrice += item.price * item.quantity;

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">

            <div>
                <h3>${item.name}</h3>

                <p>${formatPrice(item.price)}</p>

                <div class="quantity-controls">
                    <button
                        data-action="decrease"
                        data-id="${item.id}"
                        aria-label="Decrease quantity"
                    >−</button>

                    <span>${item.quantity}</span>

                    <button
                        data-action="increase"
                        data-id="${item.id}"
                        aria-label="Increase quantity"
                    >+</button>

                    <button
                        class="remove-button"
                        data-action="remove"
                        data-id="${item.id}"
                    >
                        Remove
                    </button>
                </div>
            </div>
        `;

        cartItems.appendChild(cartItem);
    });

    cartCount.textContent = totalItems;

    cartTotal.textContent = formatPrice(totalPrice);

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <p style="font-size:35px;text-align:center;">♡</p>

                <h3 style="text-align:center;margin:15px 0;">
                    Your bag is empty
                </h3>

                <p style="text-align:center;color:#777;font-size:12px;">
                    Discover something you love.
                </p>
            </div>
        `;
    }
}

cartItems.addEventListener("click", function(event) {
    const button = event.target.closest("button");

    if (!button) return;

    const productId = Number(button.dataset.id);

    const action = button.dataset.action;

    const item = cart.find(product => product.id === productId);

    if (!item) return;

    if (action === "increase") {
        item.quantity++;
    }

    else if (action === "decrease") {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(product => product.id !== productId);
        }
    }

    else if (action === "remove") {
        cart = cart.filter(product => product.id !== productId);

        showToast("Product removed from bag");
    }

    updateCart();
});

function openCart() {
    cartDrawer.classList.add("open");

    overlay.classList.add("show");
}

function closeCartDrawer() {
    cartDrawer.classList.remove("open");

    overlay.classList.remove("show");
}

cartButton.addEventListener("click", openCart);

closeCart.addEventListener("click", closeCartDrawer);

overlay.addEventListener("click", closeCartDrawer);

checkoutButton.addEventListener("click", function() {
    if (cart.length === 0) {
        showToast("Your shopping bag is empty");
        return;
    }

    let total = 0;

    orderPreview.innerHTML = "";

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        const preview = document.createElement("div");

        preview.className = "preview-item";

        preview.innerHTML = `
            <span>
                ${item.name} × ${item.quantity}
            </span>

            <strong>
                ${formatPrice(itemTotal)}
            </strong>
        `;

        orderPreview.appendChild(preview);
    });

    checkoutTotal.textContent = formatPrice(total);

    closeCartDrawer();

    checkoutModal.classList.add("show");
});

closeModal.addEventListener("click", function() {
    checkoutModal.classList.remove("show");
});

checkoutModal.addEventListener("click", function(event) {
    if (event.target === checkoutModal) {
        checkoutModal.classList.remove("show");
    }
});

checkoutForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (cart.length === 0) return;

    const customerName =
        document.getElementById("customerName").value.trim();

    const customerEmail =
        document.getElementById("customerEmail").value.trim();

    const customerAddress =
        document.getElementById("customerAddress").value.trim();

    const paymentMethod =
        document.getElementById("paymentMethod").value;

    if (!customerName || !customerEmail ||
        !customerAddress || !paymentMethod) {
        showToast("Please complete all details");
        return;
    }

    const orderNumber =
        "LX" + Date.now().toString().slice(-7);

    const orderTotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    console.log("Order Details:", {
        orderNumber,
        customerName,
        customerEmail,
        customerAddress,
        paymentMethod,
        items: cart,
        total: orderTotal
    });

    checkoutModal.classList.remove("show");

    cart = [];

    updateCart();

    checkoutForm.reset();

    showToast(`Order ${orderNumber} placed successfully!`);
});

let toastTimeout;

function showToast(message) {
    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {
        toast.classList.remove("show");
    }, 2800);
}

displayProducts(products);

updateCart();
