import { Injectable } from '@nestjs/common';
import { CreatePostDto } from '../dtos/create-post.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Post } from '../post.entity';
import { Repository } from 'typeorm';
import { UsersService } from 'src/users/providers/users.service';
import { User } from 'src/users/user.entity';
import { TagsService } from 'src/tags/providers/tags.service';
import { PatchPostDto } from '../dtos/patch-post.dto';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private post: Repository<Post>,

    private readonly usersService: UsersService,
    private readonly tagsService: TagsService,
  ) {}

  public async createPost(createPostDto: CreatePostDto) {
    const author = (await this.usersService.findById(
      createPostDto.authorUid,
    )) as User;

    const tags = await this.tagsService.findMultipleByUid(
      createPostDto.tagsUid,
    );

    console.log(tags);
    let newPost = this.post.create({
      ...createPostDto,
      author: author,
      tags: tags,
    });
    newPost = await this.post.save(newPost);

    return newPost;
  }

  public async getPosts() {
    const posts = await this.post.find({
      relations: {
        metaOption: true,
        author: true,
        tags: true,
      },
    });

    return posts;
  }

  public async updatePostById(uid: string, patchPostDto: PatchPostDto) {
    const tags = await this.tagsService.findMultipleByUid(
      patchPostDto.tagsUid || [],
    );

    const existingPost = await this.post.findOne({
      where: { uid },
      relations: { author: true, tags: true, metaOption: true },
    });

    if (!existingPost) throw new Error(`Post with uid ${uid} not found`);

    // Update scalar fields
    existingPost.title = patchPostDto.title ?? existingPost.title;
    existingPost.description =
      patchPostDto.description ?? existingPost.description;

    // Update relations
    // if (patchPostDto.metaOption) {
    //   // @ts-ignore
    //   existingPost.metaOption = patchPostDto.metaOption;
    // }
    if (patchPostDto.authorUid) {
      const newAuthor = await this.usersService.findById(
        patchPostDto.authorUid,
      );
      // @ts-ignore
      existingPost.author = newAuthor;
    }
    if (tags.length) {
      existingPost.tags = tags;
    }

    // Save the updated entity (this persists relations too)
    const updatedPost = await this.post.save(existingPost);
    return updatedPost;
  }

  public async deletePost(uid: string) {
    const deletedPost = await this.post.delete({
      uid,
    });

    return deletedPost;
  }
}
