import { Injectable } from '@nestjs/common';
import { CreatePostDto } from '../dtos/create-post.dto';

@Injectable()
export class PostsService {
  constructor() {}

  public createPost(createPostDto: CreatePostDto) {
    console.log(createPostDto);
    return 'Working on crete post';
  }
}
