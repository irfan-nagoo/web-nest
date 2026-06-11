
export interface AppService {

  getGreetings(userName: string): Promise<string>;

}
