import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  constructor() {}

  public login(email: string, password: string, id: string) {
    console.log(email, password, id);
    return {
      token: 'token',
    };
  }

  public isAuthenticated() {
    return true;
  }
}
