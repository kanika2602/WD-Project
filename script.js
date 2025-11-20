/* script.js - COMPLETE & UNIFIED VERSION */

// ==========================================
// 1. FOOD DATABASE (Stalls & Items)
// ==========================================
const stallsDB = [
    { id: "redbrick", name: "Redbrick", sub: "Pasta, Pizza, Italian", img: "images/redbrick.jpg" },
    { id: "chaigaram", name: "Chaigaram", sub: "Chai, Snacks, Bun Maska", img: "images/chaigaram.jpg" },
    { id: "crunchyburger", name: "Crunchy Burger", sub: "Burgers, Fries, Shakes", img: "images/crunchyburger.jpg" },
    { id: "nescafe", name: "Nescafe", sub: "Coffee, Maggi, Sandwich", img: "images/nescafe.jpg" },
    { id: "bunkyard", name: "Bunkyard", sub: "Rolls, Wraps, Shawarma", img: "images/bunkyard.jpg" },
    { id: "whsmith", name: "WH Smith", sub: "Chips, Chocolates, Drinks", img: "images/whsmith.jpg" }
];
const db = {
    "redbrick": [
        { id: 1, name: "Cheesy White Pasta", price: 180, img: "images/pasta.jpg" },
        { id: 2, name: "Margherita Pizza", price: 250, img: "images/pizza.jpg" },
        { id: 3, name: "Garlic Bread", price: 120, img: "images/garlicbread.jpg" },
        { id: 4, name: "Mushroom Risotto", price: 220, img: "images/risotto.jpg" },
        { id: 5, name: "Coke Float", price: 90, img: "images/cokefloat.jpg" }
    ],
    "chaigaram": [
        { id: 6, name: "Masala Chai", price: 20, img: "images/masalachai.jpg" },
        { id: 7, name: "Bun Maska", price: 40, img: "images/bunmaska.jpg" },
        { id: 8, name: "Samosa (2pcs)", price: 30, img: "images/samosa.jpg" },
        { id: 9, name: "Masala Maggi", price: 50, img: "images/maggi.jpg" },
        { id: 10, name: "Filter Coffee", price: 30, img: "images/filtercoffee.jpg" }
    ],
    "crunchyburger": [
        { id: 11, name: "Crispy Veg Burger", price: 99, img: "images/vegburger.jpg" },
        { id: 12, name: "Chicken Whopper", price: 149, img: "images/chickenwhopper.jpg" },
        { id: 13, name: "Peri Peri Fries", price: 80, img: "images/perifries.jpg" },
        { id: 14, name: "Chicken Nuggets", price: 120, img: "images/nuggets.jpg" },
        { id: 15, name: "Oreo Shake", price: 110, img: "images/oreoshake.jpg" }
    ],
    "nescafe": [
        { id: 16, name: "Cold Coffee", price: 60, img: "images/coldcoffee.jpg" },
        { id: 17, name: "Grilled Sandwich", price: 80, img: "images/grilledsandwich.jpg" },
        { id: 18, name: "Choco Muffin", price: 50, img: "images/chocomuffin.jpg" },
        { id: 19, name: "Lemon Iced Tea", price: 50, img: "images/lemontea.jpg" },
        { id: 20, name: "Butter Croissant", price: 70, img: "images/croissant.jpg" }
    ],
    "bunkyard": [
        { id: 21, name: "Spicy Chicken Roll", price: 100, img: "images/chickenroll.jpg" },
        { id: 22, name: "Paneer Tikka Wrap", price: 80, img: "images/paneerwrap.jpg" },
        { id: 23, name: "Chicken Shawarma", price: 120, img: "images/shawarma.jpg" },
        { id: 24, name: "Fried Momos", price: 90, img: "images/momos.jpg" },
        { id: 25, name: "Fresh Lime Soda", price: 40, img: "images/limesoda.jpg" }
    ],
    "whsmith": [
        { id: 26, name: "Lays Chips (Blue)", price: 20, img: "images/lays.jpg" },
        { id: 27, name: "Dairy Milk Silk", price: 80, img: "images/dairymilk.jpg" },
        { id: 28, name: "Red Bull Energy", price: 125, img: "images/redbull.jpg" },
        { id: 29, name: "Protein Bar", price: 60, img: "images/proteinbar.jpg" },
        { id: 30, name: "Kinley Water", price: 20, img: "images/kinley.jpg" }
    ]
};

// ==========================================
// 2. UTILITY FUNCTIONS
// ==========================================
function formatPrice(price) {
    return "₹" + price.toFixed(2);
}

// ==========================================
// 3. LOGIN PAGE LOGIC
// ==========================================
function handleLogin() {
    const name = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    if (name.trim() !== "" && email.trim() !== "" && password.trim() !== "") {
        // Simulate login by storing user data in localStorage
        localStorage.setItem('userName', name);
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userId', 'demo-user-id'); // Dummy ID for demo
        localStorage.setItem('cart', JSON.stringify([]));
        window.location.href = "home.html";
    } else {
        alert("Please enter your name, email, and password to get started!");
    }
}

// ==========================================
// 4. HOME & NAVIGATION LOGIC
// ==========================================
function loadUser() {
    const user = localStorage.getItem('userName');
    if (user) {
        const display = document.getElementById('user-display');
        if (display) {
            display.innerText = "Hi, " + user;
        }
        updateCartCount();
    } else {
        // If no user found (accessed page directly), send back to login
        // Note: You can comment this out while testing if it's annoying
        // window.location.href = "index.html";
    }
}

function selectStall(stallName) {
    localStorage.setItem('currentStall', stallName);
    window.location.href = "menu.html";
}

// ==========================================
// 5. MENU PAGE LOGIC (Displays Items)
// ==========================================
function loadMenu() {
    loadUser(); // Ensure user is logged in/displayed

    // Get the stall clicked on previous page, default to 'redbrick' if null
    let stall = localStorage.getItem('currentStall');
    if (!stall || !db[stall]) {
        stall = 'redbrick';
    }

    const menuContainer = document.getElementById('menu-container');
    const titleElement = document.getElementById('stall-title');

    // Update Title
    if (titleElement) {
        titleElement.innerText = stall.toUpperCase() + " MENU";
    }

    const items = db[stall];

    // Render Cards
    if (menuContainer && items) {
        menuContainer.innerHTML = items.map(item => `
            <div class="card">
                <img src="${item.img}" alt="${item.name}">
                <div class="card-info">
                    <div class="card-title">${item.name}</div>
                    <span class="price">${formatPrice(item.price)}</span>
                    <button class="btn add-btn" onclick="addToCart(${item.id}, '${item.name}', ${item.price})">
                        Add to Cart
                    </button>
                </div>
            </div>
        `).join('');
    }
}

// ==========================================
// 6. CART & BILLING SYSTEM
// ==========================================

function addToCart(id, name, price) {
    // Get current cart or create empty array
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Add item
    cart.push({ id, name, price });

    // Save back to storage
    localStorage.setItem('cart', JSON.stringify(cart));

    // Update the number on the cart icon
    updateCartCount();

    // Visual Feedback: Change button text briefly
    const btn = event.target;
    const originalText = btn.innerText;
    btn.innerText = "Added ✔";
    btn.style.background = "#22c55e"; // Green color

    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.background = ""; // Revert color
    }, 1000);
}

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const badges = document.querySelectorAll('.cart-count');
    badges.forEach(b => {
        b.innerText = cart.length;
    });
}

// ==========================================
// 7. MODAL & PAYMENT LOGIC
// ==========================================

function openCart() {
    const modal = document.getElementById('cart-modal');
    const cartList = document.getElementById('cart-items');
    const totalSpan = document.getElementById('cart-total');
    const payBtn = document.getElementById('pay-btn');

    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Show Modal
    modal.style.display = 'flex';

    // Handle Empty Cart
    if (cart.length === 0) {
        cartList.innerHTML = "<p style='text-align:center; color:#94a3b8; padding:20px;'>Your cart is empty.</p>";
        totalSpan.innerText = formatPrice(0);
        if (payBtn) payBtn.style.display = "none"; // Hide pay button if empty
        return;
    }

    if (payBtn) payBtn.style.display = "block"; // Show pay button

    let total = 0;

    // Render List of Items in Cart
    cartList.innerHTML = cart.map((item, index) => {
        total += item.price;
        return `
            <div class="cart-item">
                <div style="display:flex; gap:10px;">
                    <span style="color:var(--primary);">${index + 1}.</span>
                    <span>${item.name}</span>
                </div>
                <span style="font-weight:bold;">${formatPrice(item.price)}</span>
            </div>
        `;
    }).join('');

    totalSpan.innerText = formatPrice(total);
}

function closeCart() {
    document.getElementById('cart-modal').style.display = 'none';
}

function proceedToPay() {
    // Redirect to payment page
    window.location.href = "payment.html";
}

function loadPayment() {
    loadUser(); // Ensure user is logged in

    const summaryItems = document.getElementById('summary-items');
    const summaryTotal = document.getElementById('summary-total');

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let total = 0;

    summaryItems.innerHTML = cart.map((item, index) => {
        total += item.price;
        return `
            <div style="display:flex; justify-content:space-between; margin-bottom:10px; border-bottom:1px solid #334155; padding-bottom:10px;">
                <span>${index + 1}. ${item.name}</span>
                <span>${formatPrice(item.price)}</span>
            </div>
        `;
    }).join('');

    summaryTotal.innerText = formatPrice(total);

    // Form submission
    document.getElementById('paymentForm').addEventListener('submit', async(e) => {
        e.preventDefault();

        const formData = {
            fullName: document.getElementById('fullName').value,
            phone: document.getElementById('phone').value,
            cardNumber: document.getElementById('cardNumber').value,
            expiry: document.getElementById('expiry').value,
            cvv: document.getElementById('cvv').value,
            cardName: document.getElementById('cardName').value,
            order: cart,
            total: total
        };

        // Simulate payment processing
        const btn = document.querySelector('#paymentForm button');
        btn.innerText = "Processing...";
        btn.disabled = true;

        setTimeout(() => {
            alert("✅ Payment Successful! Your order has been placed.");
            localStorage.setItem('cart', JSON.stringify([]));
            window.location.href = "home.html";
        }, 2000);
    });
}