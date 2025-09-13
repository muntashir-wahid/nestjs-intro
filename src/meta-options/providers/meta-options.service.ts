import { Injectable } from '@nestjs/common';
import { MetaOption } from '../meta-option.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMetaOptionsDto } from '../dtos/create-meta-options.dto';

@Injectable()
export class MetaOptionsService {
  constructor(
    @InjectRepository(MetaOption)
    private metaOption: Repository<MetaOption>,
  ) {}

  public async createMetaOption(createMetaOptionDto: CreateMetaOptionsDto) {
    let newMetaOption = this.metaOption.create(createMetaOptionDto);
    newMetaOption = await this.metaOption.save(newMetaOption);

    return newMetaOption;
  }
}
