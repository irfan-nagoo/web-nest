import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { CatlogModule } from './module/catalog.module';


async function bootstrap() {

  const app = await NestFactory.create(CatlogModule);

  const config = new DocumentBuilder()
                      .setTitle('Web Nestjs APIs')
                      .setDescription('Web Nestjs service APIs')
                      .setVersion('1.0')
                      .addTag('web')
                      .build();

  const swaggerDocFactory = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger-ui', app, swaggerDocFactory)

  await app.listen(process.env.PORT ?? 8080);
}

bootstrap();
