// Q6 - E-Commerce Dashboard: Product Card Fetcher
// Works in Node 18+ (global fetch) and in the browser.

const API_URL = "https://fakestoreapi.com/products";

async function loadProducts() {
  try {
    const response = await fetch(API_URL);

    // fetch() doesn't throw on HTTP errors, so check manually
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const products = await response.json();

    products.forEach((product) => {
      console.log(`Product: ${product.title}`);
      console.log(`Price: $${product.price}`);
      console.log(`Image: ${product.image}`);
      console.log(""); // blank line between products
    });

    // Bonus: only runs in a browser, where `document` exists
    if (typeof document !== "undefined") {
      renderCards(products);
    }
  } catch (error) {
    console.error("Failed to load products. Please try again.");
    if (typeof document !== "undefined") {
      const msg = document.createElement("p");
      msg.textContent = "Failed to load products. Please try again.";
      document.body.appendChild(msg);
    }
  }
}

// Bonus: build product cards dynamically
function renderCards(products) {
  const container = document.createElement("div");
  container.style.cssText = "display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:16px;padding:16px;";

  products.forEach((product) => {
    const card = document.createElement("div");
    card.style.cssText = "border:1px solid #ccc;border-radius:8px;padding:12px;text-align:center;";

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.title;
    img.style.cssText = "height:150px;max-width:100%;object-fit:contain;";

    const title = document.createElement("h3");
    title.textContent = product.title;
    title.style.fontSize = "14px";

    const price = document.createElement("p");
    price.textContent = `$${product.price}`;

    card.append(img, title, price);
    container.appendChild(card);
  });

  document.body.appendChild(container);
}

loadProducts();
