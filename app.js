import {
    fetchProducts,
    filterProductsByCategory
} from "./productService.js";

const vLoadBtn = document.getElementById("load-btn");
const vProductList = document.getElementById("product-list");
const vCategoryFilter = document.getElementById("category-filter");

let gProducts = [];
function renderProducts(products) {

    vProductList.innerHTML = "";

    products.forEach(product => {

        const vProductHTML = `
            <div class="product-card">
                <img src="${product.image}" alt="${product.title}">

                <h3>${product.title}</h3>

                <p><strong>Giá:</strong> ${product.price}$</p>

                <p><strong>Danh mục:</strong> ${product.category}</p>
            </div>
        `;

        vProductList.innerHTML += vProductHTML;
    });
}

function renderCategories(products) {
    const categories = [
        ...new Set(products.map(product => product.category))
    ];

    categories.forEach(category => {

        const option = document.createElement("option");

        option.value = category;
        option.textContent = category;

        vCategoryFilter.appendChild(option);
    });
}


vLoadBtn.addEventListener("click", async function () {

    gProducts = await fetchProducts();

    renderProducts(gProducts);

    renderCategories(gProducts);
});

vCategoryFilter.addEventListener("change", function () {

    const vSelectedCategory = vCategoryFilter.value;

    const vFilteredProducts =
        filterProductsByCategory(
            gProducts,
            vSelectedCategory
        );

    renderProducts(vFilteredProducts);
});