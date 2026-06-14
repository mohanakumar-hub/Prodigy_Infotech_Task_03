
const products = [
    { id: 1, name: "Fresh Apple (1 kg)", price: 180, image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400", reviews: ["Very juicy and fresh.", "Good quality apples."] },
    { id: 2, name: "Fresh Banana (1 Dozen)", price: 60, image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400", reviews: ["Perfect ripeness.", "Sweet taste."] },
    { id: 4, name: "Fresh Potatoes (1 kg)", price: 40, image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400", reviews: ["Good size.", "Perfect for baking."] },
    { id: 5, name: "Fresh Onions (1 kg)", price: 45, image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=400", reviews: ["Good shelf life.", "Strong flavor."] },
    { id: 6, name: "Red Tomatoes (1 kg)", price: 35, image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400", reviews: ["Ripe and firm.", "Great for curry."] },
    { id: 7, name: "Fresh Milk (1 L)", price: 60, image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400", reviews: ["Pure milk.", "Tastes good."] },
    { id: 8, name: "Organic Eggs (1 Dozen)", price: 85, image: "https://images.unsplash.com/photo-1516448620398-c5f44bf9f441?w=400", reviews: ["Fresh eggs.", "Safely packed."] },
    { id: 9, name: "Amul Butter (500 g)", price: 260, image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400", reviews: ["Classic taste.", "Fresh and creamy."] },
    { id: 10, name: "White Bread (1 Pack)", price: 40, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400", reviews: ["Very soft.", "Good for sandwiches."] },
    { id: 11, name: "Basmati Rice (1 kg)", price: 120, image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400", reviews: ["Long grain rice.", "Amazing aroma."] },
    { id: 13, name: "Organic Honey (250 g)", price: 150, image: "https://images.unsplash.com/photo-1471943311424-646960669fbc?w=400", reviews: ["Pure honey.", "Good packaging."] },
    { id: 14, name: "Green Tea (25 Bags)", price: 140, image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=400", reviews: ["Very refreshing.", "Good brand."] },
    { id: 16, name: "Almonds / Badam (200 g)", price: 240, image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=400", reviews: ["Healthy nuts.", "Fresh stock."] },
    { id: 17, name: "Orange Juice (1 L)", price: 95, image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400", reviews: ["Real fruit taste.", "Great flavor."] },
    { id: 18, name: "Dairy Milk Chocolate", price: 80, image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400", reviews: ["Kids love it.", "Delicious."] },
    { id: 19, name: "Butter Cookies (200 g)", price: 50, image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400", reviews: ["Melts in mouth.", "Perfect with tea."] },
];

let cart = [];

function displayProducts() {
    const container = document.getElementById("products-container");
    container.innerHTML = "";
    
    products.forEach(product => {
        let reviewHTML = "";
        product.reviews.forEach(r => {
            reviewHTML += `<li>${r}</li>`;
        });

        const productCard = `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">₹${product.price}</p>
                <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
                
                <div class="review-section">
                    <h4>Reviews:</h4>
                    <ul class="review-list" id="review-list-${product.id}">
                        ${reviewHTML}
                    </ul>
                    <div class="review-form">
                        <input type="text" id="review-input-${product.id}" placeholder="Write a review...">
                        <button onclick="addReview(${product.id})">Post</button>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += productCard;
    });
}

function sortProducts() {
    const sortBy = document.getElementById("sort-price").value;
    
    if (sortBy === "low-high") {
        products.sort((a, b) => a.price - b.price);
    } else if (sortBy === "high-low") {
        products.sort((a, b) => b.price - a.price);
    }
    displayProducts();
}

function addReview(productId) {
    const input = document.getElementById(`review-input-${productId}`);
    const reviewText = input.value.trim();
    
    if (reviewText === "") return;

    const product = products.find(p => p.id === productId);
    product.reviews.push(reviewText);
    
    input.value = "";
    displayProducts();
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCartUI();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateCartUI() {
    const cartContainer = document.getElementById("cart-items-container");
    const totalDisplay = document.getElementById("total-price");
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `<p class="empty-message">Your cart is empty.</p>`;
        totalDisplay.innerText = "0";
        return;
    }

    cartContainer.innerHTML = "";
    let totalPrice = 0;

    cart.forEach(item => {
        totalPrice += (item.price * item.quantity);
        const cartItemHTML = `
            <div class="cart-item">
                <div>
                    <h4>${item.name}</h4>
                    <small>₹${item.price} x ${item.quantity}</small>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">X</button>
            </div>
        `;
        cartContainer.innerHTML += cartItemHTML;
    });
    totalDisplay.innerText = totalPrice;
}

displayProducts();