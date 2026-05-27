import { Product } from "./product.js";
export async function fetchProducts() {
    const vBASE_URL = "https://fakestoreapi.com/products";
    try {
        const response = await fetch(vBASE_URL);
        const data = await response.json();
        return data.map(item =>
            new Product(
                item.id,
                item.title,
                item.price,
                item.category,
                item.image
            )
        );

    } catch (error) {

        console.error("Lỗi fetch dữ liệu:", error);
        return [];
    }
}

export function filterProductsByCategory(products, category) {

    if (category === "all") {
        return products;
    }

    return products.filter(
        product => product.category === category
    );
}