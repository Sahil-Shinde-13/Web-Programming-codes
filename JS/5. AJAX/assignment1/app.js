const refToMain = document.getElementById("main");
const helper = new XMLHttpRequest();

// Show a loading state first
refToMain.innerHTML = `<p class="loading">Loading products…</p>`;

helper.onreadystatechange = () => {
    if (helper.readyState !== 4) return;

    if (helper.status !== 200) {
        refToMain.innerHTML = `<p class="error">Failed to load products (HTTP ${helper.status}).</p>`;
        return;
    }

    const { products } = JSON.parse(helper.responseText);

    const renderStars = (rating) => {
        const full = Math.round(rating);
        return "★".repeat(full) + "☆".repeat(5 - full);
    };

    refToMain.innerHTML = products
        .map(p => {
            const hasDiscount = p.discountPercentage > 0;
            const oldPrice = hasDiscount
                ? `$${(p.price / (1 - p.discountPercentage / 100)).toFixed(2)}`
                : "";

            return `
                <article class="product-card">
                    <div class="card-image">
                        <img src="${p.thumbnail}" alt="${p.title}" loading="lazy">
                        ${hasDiscount
                            ? `<span class="badge-discount">-${Math.round(p.discountPercentage)}%</span>`
                            : ""}
                    </div>

                    <div class="card-body">
                        <span class="card-category">${p.category}</span>
                        <h3 class="card-title">${p.title}</h3>

                        <div class="card-rating">
                            <span class="stars">${renderStars(p.rating)}</span>
                            <span>${p.rating.toFixed(1)}</span>
                        </div>

                        <div class="card-footer">
                            <div class="card-price">
                                $${p.price}
                                ${oldPrice ? `<span class="old-price">${oldPrice}</span>` : ""}
                            </div>
                            <button class="card-btn">View</button>
                        </div>
                    </div>
                </article>
            `;
        })
        .join("");
};

helper.onerror = () => {
    refToMain.innerHTML = `<p class="error">Network error — could not reach the server.</p>`;
};

helper.open("GET", "https://dummyjson.com/products");
helper.send();