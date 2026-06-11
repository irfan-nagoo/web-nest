import { Controller, Get, Inject, Param } from '@nestjs/common';
import type { AppService } from '../service/app.service';

@Controller('/app')
export class AppController {

  constructor(@Inject('AppService') private readonly appService: AppService) {}

  @Get(":name")
  async getGreetings(@Param('name') userName: string): Promise<string> {

    return this.appService.getGreetings(userName);
  }

}
