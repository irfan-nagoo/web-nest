import { Product } from "src/entity/catalog.product";
import { CatlogService } from "./catlog.service";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Injectable } from "@nestjs/common";
import { ProductResponse } from "src/response/catlog.product.response";


@Injectable()
export class CatlogServiceImpl implements CatlogService {
    
    constructor(@InjectModel('Product') private model : Model<Product>){}
    
    async createProduct(product: Product): Promise<ProductResponse> {

        const productModel = new this.model(product);
        const createdProduct =  await productModel.save();

        return new ProductResponse(
            "SUCCESS",
            "Product successfully created",
            [createdProduct]
        )
    }
    async findProducts(): Promise<ProductResponse> {
        
        const productList = await this.model.find().exec();
        return new ProductResponse(
            "SUCCESS",
            "Product list successfully retrieved",
            productList
        )
    }

   
}