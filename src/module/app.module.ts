import { Module } from '@nestjs/common';
import { AppController } from '../controller/app.controller';
import { AppServiceImpl } from '../service/app.service.impl';


@Module({

  imports: [],
  controllers: [AppController],
  providers: [{
    provide: 'AppService',
    useClass: AppServiceImpl

  }],

})

export class AppModule {}
