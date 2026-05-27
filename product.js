export class Product {

    constructor(id, title, price, category, image) {
        this.id = id;
        this.title = title;
        this.price = price;
        this.category = category;
        this.image = image;
    }


    getProductInfo() {
        return `
            Tên: ${this.title}
            Giá: ${this.price}$
            Danh mục: ${this.category}
        `;
    }
}