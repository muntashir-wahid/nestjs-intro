import { Injectable } from '@nestjs/common';
import { CreatePostDto } from '../dtos/create-post.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Post } from '../post.entity';
import { Repository } from 'typeorm';
import { UsersService } from 'src/users/providers/users.service';
import { User } from 'src/users/user.entity';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private post: Repository<Post>,

    private readonly usersService: UsersService,
  ) {}

  public async createPost(createPostDto: CreatePostDto) {
    const author = (await this.usersService.findById(
      createPostDto.authorUid,
    )) as User;

    let newPost = this.post.create({ ...createPostDto, author: author });
    newPost = await this.post.save(newPost);

    return newPost;
  }

  public async getPosts() {
    const posts = await this.post.find({
      relations: {
        metaOption: true,
        author: true,
      },
    });

    return posts;
  }

  public async deletePost(uid: string) {
    const deletedPost = await this.post.delete({
      uid,
    });

    return deletedPost;
  }
}
