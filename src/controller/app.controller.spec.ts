import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppServiceImpl } from '../service/app.service.impl';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [{
        provide: 'AppService',
        useClass: AppServiceImpl
  }],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('should return "Hello, Mike"', async () => {
      expect(await appController.getGreetings('Mike')).toBe('Hello, MIKE');
    });
  });
});
