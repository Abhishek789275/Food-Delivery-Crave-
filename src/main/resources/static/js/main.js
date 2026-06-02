const API_URL = '/api/foods';

let foodItems = [];
let cart = [];
let categories = [];

const elements = {
    foodGrid: document.getElementById('foodGrid'),
    categoryList: document.getElementById('categoryList'),
    loader: document.getElementById('loader'),
    searchInput: document.getElementById('searchInput'),
    searchBtn: document.getElementById('searchBtn'),
    currentCategoryTitle: document.getElementById('currentCategoryTitle'),
    cartIcon: document.getElementById('cartIcon'),
    cartSidebar: document.getElementById('cartSidebar'),
    closeCart: document.getElementById('closeCart'),
    overlay: document.getElementById('overlay'),
    cartItemsContainer: document.getElementById('cartItems'),
    cartCount: document.getElementById('cartCount'),
    cartTotal: document.getElementById('cartTotal')
};

async function init() {
    const user = localStorage.getItem('currentUser');
    if (!user) {
        window.location.href = 'index.html';
        return;
    }

    setupEventListeners();
    
    // Load cart from localStorage if exists
    const savedCart = localStorage.getItem('craveCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
    
    await fetchCategories();
    await fetchFoods();
}

function setupEventListeners() {
    elements.searchBtn.addEventListener('click', () => {
        fetchFoods(elements.searchInput.value, null);
        elements.currentCategoryTitle.innerText = `Search results for "${elements.searchInput.value}"`;
    });

    elements.searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            elements.searchBtn.click();
        }
    });

    // Cart Sidebar Toggles
    elements.cartIcon.addEventListener('click', toggleCart);
    elements.closeCart.addEventListener('click', toggleCart);
    elements.overlay.addEventListener('click', toggleCart);

    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            localStorage.setItem('craveCart', JSON.stringify(cart));
            window.location.href = 'checkout.html';
        });
    }
}

function toggleCart() {
    elements.cartSidebar.classList.toggle('open');
    elements.overlay.classList.toggle('show');
}

async function fetchCategories() {
    try {
        const response = await fetch(`${API_URL}/categories`);
        categories = await response.json();
        renderCategories();
    } catch (error) {
        console.error('Error fetching categories', error);
    }
}

async function fetchFoods(search = '', category = 'All') {
    elements.loader.style.display = 'block';
    elements.foodGrid.innerHTML = '';
    
    try {
        let url = new URL(window.location.origin + API_URL);
        if (search) url.searchParams.append('search', search);
        if (category && category !== 'All') url.searchParams.append('category', category);

        const response = await fetch(url);
        foodItems = await response.json();
        
        elements.loader.style.display = 'none';
        renderFoods(foodItems);
    } catch (error) {
        console.error('Error fetching foods', error);
        elements.loader.style.display = 'none';
        elements.foodGrid.innerHTML = '<p>Failed to load food items.</p>';
    }
}

function renderCategories() {
    categories.forEach(category => {
        const btn = document.createElement('button');
        btn.className = 'category-btn';
        btn.dataset.category = category;
        btn.innerText = category;
        
        btn.addEventListener('click', () => {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            elements.currentCategoryTitle.innerText = `${category} Foods`;
            fetchFoods('', category);
        });
        
        elements.categoryList.appendChild(btn);
    });

    // All button logic
    const allBtn = document.querySelector('.category-btn[data-category="All"]');
    allBtn.addEventListener('click', () => {
        document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
        allBtn.classList.add('active');
        elements.currentCategoryTitle.innerText = 'All Delicious Foods';
        fetchFoods('', 'All');
    });
}

function renderFoods(items) {
    if (items.length === 0) {
        elements.foodGrid.innerHTML = '<p>No items found.</p>';
        return;
    }

    const fragment = document.createDocumentFragment();
    
    // Render all items up to a reasonable limit, but since the request says 500+, we will render all.
    // In a real prod environment we would implement pagination or intersection observer.
    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'food-card';
        card.innerHTML = `
            <img src="${item.imageUrl}" alt="${item.name}" class="food-img" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400';">
            <div class="food-info">
                <span class="food-category">${item.category}</span>
                <h3 class="food-name">${item.name}</h3>
                <p class="food-desc">${item.description}</p>
                <div class="food-footer">
                    <span class="food-price">₹${item.price.toFixed(2)}</span>
                    <button class="add-btn" onclick="addToCart(${item.id})">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        `;
        fragment.appendChild(card);
    });

    elements.foodGrid.appendChild(fragment);
}

window.addToCart = (id) => {
    const item = foodItems.find(f => f.id === id);
    if (!item) return;

    const existingItem = cart.find(c => c.id === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    
    updateCartUI();
    
    // Micro-animation for cart icon
    elements.cartIcon.classList.add('animate');
    setTimeout(() => elements.cartIcon.classList.remove('animate'), 300);
}

window.updateCartQuantity = (id, delta) => {
    const itemIndex = cart.findIndex(c => c.id === id);
    if (itemIndex > -1) {
        cart[itemIndex].quantity += delta;
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }
        updateCartUI();
    }
}

function updateCartUI() {
    elements.cartItemsContainer.innerHTML = '';
    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.imageUrl}" alt="${item.name}" class="cart-item-img" onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=100';">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div class="cart-item-price">₹${(item.price * item.quantity).toFixed(2)}</div>
                <div class="cart-controls">
                    <button onclick="updateCartQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateCartQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
        `;
        elements.cartItemsContainer.appendChild(cartItem);
    });

    elements.cartCount.innerText = count;
    elements.cartTotal.innerText = `₹${total.toFixed(2)}`;
}

// Add CSS animation for cart bounce dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes bounce {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.3); }
    }
    .cart-icon.animate .fa-cart-shopping {
        animation: bounce 0.3s ease;
        color: var(--primary-color);
    }
`;
document.head.appendChild(style);

window.logout = () => {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
};

document.addEventListener('DOMContentLoaded', init);
