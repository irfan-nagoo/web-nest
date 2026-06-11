import { Injectable } from '@nestjs/common';
import { AppService } from './app.service';

@Injectable()
export class AppServiceImpl implements AppService {
    
  async getGreetings(userName: string): Promise<string> {
    return 'Hello, ' + userName.toUpperCase();
  }
 
}
