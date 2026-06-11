import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule, Schema } from '@nestjs/mongoose';
import { CatlogController } from 'src/controller/catalog.controller';
import { ProductSchema } from 'src/entity/catalog.product';
import { CatlogServiceImpl } from 'src/service/catlog.service.impl';


@Module({

  imports: [ 
    ConfigModule.forRoot(),
    MongooseModule.forRoot(process.env.MONGO_DB_CONNECTION || ''),
    MongooseModule.forFeature([{ name: 'Product', schema: ProductSchema}])],
  controllers: [CatlogController],
  providers: [{
    provide: 'CatlogService',
    useClass: CatlogServiceImpl

  }],

})

export class CatlogModule {}
