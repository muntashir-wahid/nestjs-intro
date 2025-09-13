import { Body, Controller, Post } from '@nestjs/common';
import { MetaOptionsService } from './providers/meta-options.service';
import { CreateMetaOptionsDto } from './dtos/create-meta-options.dto';

@Controller('meta-options')
export class MetaOptionsController {
  constructor(public readonly metaOptionsServices: MetaOptionsService) {}

  @Post()
  public createMetaOption(@Body() createMetaOptionDto: CreateMetaOptionsDto) {
    return this.metaOptionsServices.createMetaOption(createMetaOptionDto);
  }
}
