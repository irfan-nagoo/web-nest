import { Body, Controller, Get, Inject, Param, Post } from '@nestjs/common';
import { Product } from 'src/entity/catalog.product';
import { ProductResponse } from 'src/response/catlog.product.response';
import type { CatlogService } from 'src/service/catlog.service';

@Controller('/catalogs')
export class CatlogController {

  constructor(@Inject('CatlogService') private readonly catlogService: CatlogService) {}


  @Post()
  async createProduct(@Body() product : Product): Promise<ProductResponse> {
    return this.catlogService.createProduct(product);
  }


  @Get()
  async findProducts(): Promise<ProductResponse> {
    return this.catlogService.findProducts();
  }

}
