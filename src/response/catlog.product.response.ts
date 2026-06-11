import { Product } from "src/entity/catalog.product";

export class ProductResponse {
    code: string;
    message: string;
    products: Array<Product>;

    constructor(code: string, message: string, products: Array<Product>){
        this.code = code;
        this.message = message;
        this.products = products;
    }
}