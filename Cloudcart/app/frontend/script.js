const API_URL = "http://127.0.0.1:5000/api/products";

let cart = [];

async function loadProducts() {
    const productList = document.getElementById("product-list");

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load products");
        }

        const products = await response.json();

        productList.innerHTML = "";

        products.forEach(product => {
            const card = document.createElement("div");
            card.className = "product-card";

            const name = document.createElement("h3");
            name.textContent = product.name;

            const price = document.createElement("p");
            price.textContent = `Price: ₹${product.price}`;

            const button = document.createElement("button");
            button.textContent = "Add to Cart";

            button.addEventListener("click", () => {
                addToCart(product);
            });

            card.append(name, price, button);
            productList.appendChild(card);
        });

    } catch (error) {
        productList.textContent =
            "Unable to connect to the server. Please start the backend.";
        console.error(error);
    }
}

function addToCart(product) {
    cart.push(product);

    document.getElementById("cart-count").textContent = cart.length;

    alert(product.name + " added to cart!");
}

function shopNow() {
    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}

loadProducts();