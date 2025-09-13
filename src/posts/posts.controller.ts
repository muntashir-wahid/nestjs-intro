import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
} from '@nestjs/common';
import { PostsService } from './providers/posts.service';
import { CreatePostDto } from './dtos/create-post.dto';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  public createPost(@Body() createPostDto: CreatePostDto) {
    return this.postsService.createPost(createPostDto);
  }

  @Get()
  public getPosts() {
    return this.postsService.getPosts();
  }
  @Delete('/:uid')
  public deletePost(@Param('uid', new ParseUUIDPipe()) uid: string) {
    return this.postsService.deletePost(uid);
  }
}
