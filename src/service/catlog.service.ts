import { Product } from "src/entity/catalog.product";
import { ProductResponse } from "src/response/catlog.product.response";


export interface CatlogService {

    createProduct(product: Product): Promise<ProductResponse>;
    findProducts(): Promise<ProductResponse>
}