import { Type } from 'class-transformer';
import {
  IsNotEmpty,
  IsString,
  Min,
  Max,
  MinLength,
  MaxLength,
  IsInt,
} from 'class-validator';

export class CreateMovieDto {
  @IsString()
  @IsNotEmpty({ message: 'Title is required' })
  @MinLength(1, { message: 'Title cannot be empty' })
  @MaxLength(200, { message: 'Title is too long' })
  title: string;

  @Type(() => Number)
  @IsInt({ message: 'Publishing year must be an integer' })
  @IsNotEmpty({ message: 'Publishing year is required' })
  @Min(1900, { message: 'Publishing year must be 1900 or later' })
  @Max(new Date().getFullYear() + 10, {
    message: 'Publishing year is too far in the future',
  })
  publishingYear: number;
}
