import { Injectable } from '@nestjs/common';
import { UsersService } from 'src/users/providers/users.service';

@Injectable()
export class PostsService {
  constructor(private readonly usersService: UsersService) {}

  public findAll(page: number, limit: number) {
    console.log(page, limit);
    const user = this.usersService.findOne(1);
    return {
      user,

      posts: [{ title: 'Hello' }],
    };
  }
}
