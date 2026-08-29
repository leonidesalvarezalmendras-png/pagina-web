// Base de datos de productos
const products = [
    { 
        id: 1, 
        name: "Hamburguesa Clásica", 
        description: "Carne 100% de res, queso cheddar, lechuga y tomate.", 
        price: 8.50, 
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80" 
    },
    { 
        id: 2, 
        name: "Hamburguesa Doble Carne", 
        description: "Doble porción de carne, queso cheddar y tocino crujiente.", 
        price: 11.00, 
        image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=500&q=80" 
    },
    { 
        id: 3, 
        name: "Hamburguesa de Pollo Crispy", 
        description: "Pechuga de pollo empanizada crujiente con mayonesa chipotle.", 
        price: 9.00, 
        image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=500&q=80" 
    },
    { 
        id: 4, 
        name: "Hamburguesa BBQ Bacon", 
        description: "Carne de res, aros de cebolla y salsa barbacoa ahumada.", 
        price: 10.50, 
        image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=500&q=80" 
    },
    { 
        id: 5, 
        name: "Papas Fritas Grandes", 
        description: "Papas doradas crujientes con salsa de la casa.", 
        price: 4.00, 
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=500&q=80" 
    },
    { 
        id: 6, 
        name: "Refresco de Cola", 
        description: "Bebida helada de 500ml.", 
        price: 2.50, 
        image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=500&q=80" 
    },
    { 
        id: 7, 
        name: "Cerveza Artesanal IPA", 
        description: "Cerveza rubia de cuerpo robusto y notas cítricas (355ml).", 
        price: 4.50, 
        image: "https://images.unsplash.com/photo-1608270104343-24bc92027b49?auto=format&fit=crop&w=500&q=80" 
    },
    { 
        id: 8, 
        name: "Cerveza Corona", 
        description: "Cerveza mexicana ligera y refrescante (355ml).", 
        price: 3.50, 
        image: "https://images.unsplash.com/photo-1618885472179-5e6f5f4f7cf4?auto=format&fit=crop&w=500&q=80" 
    }
];

let cart = [];

// Renderizar productos en el DOM
function renderProducts() {
    const productList = document.getElementById('product-list');
    productList.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div>
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                </div>
                <div>
                    <div class="price">$${product.price.toFixed(2)}</div>
                    <button onclick="addToCart(${product.id})">Añadir al Carrito</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Agregar producto al carrito
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId);

    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCart();
}

// Actualizar la vista del carrito
function updateCart() {
    const cartItemsList = document.getElementById('cart-items');
    const cartTotalPrice = document.getElementById('cart-total-price');

    if (cart.length === 0) {
        cartItemsList.innerHTML = '<li style="color: #747d8c; justify-content: center;">El carrito está vacío</li>';
        cartTotalPrice.textContent = '$0.00';
        return;
    }

    cartItemsList.innerHTML = cart.map(item => `
        <li>
            <span>${item.name} (x${item.quantity})</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </li>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalPrice.textContent = `$${total.toFixed(2)}`;
}

// Simular finalización de pedido
function realizarPedido() {
    if (cart.length === 0) {
        alert("Tu carrito está vacío. Agrega algo delicioso antes de pedir.");
        return;
    }
    alert("¡Pedido realizado con éxito! Gracias por tu compra.");
    cart = [];
    updateCart();
}

// Inicializar la aplicación
renderProducts();