import { Type } from 'class-transformer';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  MinLength,
  ValidateNested,
} from 'class-validator';
import { CreateMetaOptionsDto } from 'src/meta-options/dtos/create-meta-options.dto';

export class CreatePostDto {
  @IsString()
  @MinLength(4)
  @MaxLength(512)
  @IsNotEmpty()
  title: string;

  @IsString()
  @MinLength(3)
  @IsOptional()
  description: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => CreateMetaOptionsDto)
  metaOption?: CreateMetaOptionsDto | null;

  @IsNotEmpty()
  @IsUUID()
  authorUid: string;
}
