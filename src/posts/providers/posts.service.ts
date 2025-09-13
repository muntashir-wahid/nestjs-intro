import { Injectable } from '@nestjs/common';
import { CreatePostDto } from '../dtos/create-post.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Post } from '../post.entity';
import { Repository } from 'typeorm';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private post: Repository<Post>,
  ) {}

  public async createPost(createPostDto: CreatePostDto) {
    let newPost = this.post.create(createPostDto);
    newPost = await this.post.save(newPost);

    return newPost;
  }

  public async getPosts() {
    const posts = await this.post.find({
      relations: {
        metaOption: true,
      },
    });

    return posts;
  }

  public async deletePost(uid: string) {
    const deletedPost = await this.post.delete({
      uid,
    });

    console.log(deletedPost);

    return deletedPost;
  }
}
