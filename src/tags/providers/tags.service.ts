import { Injectable } from '@nestjs/common';
import { CreateTagDto } from '../dtos/create-tag.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Tag } from '../tag.entity';
import { In, Repository } from 'typeorm';

@Injectable()
export class TagsService {
  constructor(
    @InjectRepository(Tag)
    private tag: Repository<Tag>,
  ) {}

  public async createTag(createTagDto: CreateTagDto) {
    let newTag = this.tag.create(createTagDto);
    newTag = await this.tag.save(newTag);

    return newTag;
  }

  public async findAll() {
    const tags = await this.tag.find();

    return tags;
  }

  public async findMultipleByUid(uids: string[]) {
    console.log(uids);
    const tags = await this.tag.find({
      where: {
        uid: In(uids),
      },
    });

    console.log(tags);

    return tags;
  }
}
