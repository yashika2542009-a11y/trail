// Product Data
const products = [
    {
        id: 1,
        name: 'Executive Pro',
        price: 8999,
        category: 'office',
        emoji: '💼',
        description: 'High-back office chair with lumbar support',
        rating: '⭐⭐⭐⭐⭐'
    },
    {
        id: 2,
        name: 'Gaming Throne',
        price: 12999,
        category: 'gaming',
        emoji: '🎮',
        description: 'Premium gaming chair with reclining feature',
        rating: '⭐⭐⭐⭐⭐'
    },
    {
        id: 3,
        name: 'Relax Lounge',
        price: 6999,
        category: 'lounge',
        emoji: '☀️',
        description: 'Comfortable lounge chair for relaxation',
        rating: '⭐⭐⭐⭐'
    },
    {
        id: 4,
        name: 'Office Comfort',
        price: 7499,
        category: 'office',
        emoji: '🪑',
        description: 'Ergonomic office chair for daily use',
        rating: '⭐⭐⭐⭐'
    },
    {
        id: 5,
        name: 'Ultra Gaming',
        price: 15999,
        category: 'gaming',
        emoji: '🏆',
        description: 'Ultimate gaming chair with maximum comfort',
        rating: '⭐⭐⭐⭐⭐'
    },
    {
        id: 6,
        name: 'Minimalist Chair',
        price: 5499,
        category: 'lounge',
        emoji: '✨',
        description: 'Sleek and modern lounge chair',
        rating: '⭐⭐⭐⭐'
    },
    {
        id: 7,
        name: 'Boss Executive',
        price: 9999,
        category: 'office',
        emoji: '👔',
        description: 'Premium executive chair with mesh back',
        rating: '⭐⭐⭐⭐⭐'
    },
    {
        id: 8,
        name: 'Pro Streamer',
        price: 13999,
        category: 'gaming',
        emoji: '📺',
        description: 'Perfect chair for streaming and gaming',
        rating: '⭐⭐⭐⭐⭐'
    }
];

// Cart Array
let cart = [];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeCartBtn = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const totalPrice = document.getElementById('totalPrice');
const filterButtons = document.querySelectorAll('.filter-btn');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    displayProducts(products);
    setupFilterButtons();
    setupCartModal();
});

// Display Products
function displayProducts(productsToDisplay) {
    productsGrid.innerHTML = '';

    if (productsToDisplay.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #999; padding: 40px;">No products found</p>';
        return;
    }

    productsToDisplay.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <p class="product-rating">${product.rating}</p>
                <div class="product-price">₹${product.price}</div>
                <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
            </div>
        `;

        productsGrid.appendChild(productCard);
    });

    // Add event listeners to add to cart buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            addToCart(parseInt(this.dataset.id));
            
            // Button feedback
            this.textContent = '✓ Added';
            this.classList.add('added');
            setTimeout(() => {
                this.textContent = 'Add to Cart';
                this.classList.remove('added');
            }, 1500);
        });
    });
}

// Filter Products
function setupFilterButtons() {
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const filter = this.dataset.filter;
            let filteredProducts;

            if (filter === 'all') {
                filteredProducts = products;
            } else {
                filteredProducts = products.filter(p => p.category === filter);
            }

            displayProducts(filteredProducts);
        });
    });
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);

    // Check if product already in cart
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCartUI();
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

// Update Cart UI
function updateCartUI() {
    // Update cart count
    cartCount.textContent = cart.length;

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart-msg">Your cart is empty</p>';
        totalPrice.textContent = '0';
    } else {
        cartItems.innerHTML = '';
        let total = 0;

        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            cartItem.innerHTML = `
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">₹${item.price} x ${item.quantity} = ₹${itemTotal}</div>
                </div>
                <button class="remove-btn" data-id="${item.id}">Remove</button>
            `;

            cartItems.appendChild(cartItem);
        });

        totalPrice.textContent = total;

        // Add remove button listeners
        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                removeFromCart(parseInt(this.dataset.id));
            });
        });
    }
}

// Setup Cart Modal
function setupCartModal() {
    cartBtn.addEventListener('click', function() {
        cartModal.style.display = 'block';
    });

    closeCartBtn.addEventListener('click', function() {
        cartModal.style.display = 'none';
    });

    window.addEventListener('click', function(event) {
        if (event.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });

    // Checkout button
    document.querySelector('.checkout-btn').addEventListener('click', function() {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        alert('Thank you for your order! Total: ₹' + totalPrice.textContent + '\nOrder will be delivered in 3-5 business days.');
        cart = [];
        updateCartUI();
        cartModal.style.display = 'none';
    });
}

// Smooth scroll for navigation links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Form submission
document.querySelector('.submit-btn').addEventListener('click', function() {
    const inputs = document.querySelectorAll('.form-input');
    let allFilled = true;

    inputs.forEach(input => {
        if (input.value.trim() === '') {
            allFilled = false;
        }
    });

    if (allFilled) {
        alert('Thank you for your message! We will get back to you soon.');
        inputs.forEach(input => input.value = '');
    } else {
        alert('Please fill all fields!');
    }
});
