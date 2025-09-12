import {
  IsEmpty,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateTagDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(52)
  name: string;

  @IsString()
  @MinLength(3)
  @MaxLength(521)
  @IsEmpty()
  description?: string;
}
