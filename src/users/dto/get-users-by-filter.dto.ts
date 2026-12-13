import {
  IsDate,
  IsEmail,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Matches,
  Max,
  Min,
} from 'class-validator';
import { Expose } from 'class-transformer';
import { SortBy } from '../enums/sort-by.enum';
import { SortDir } from '../enums/sort-dir.enum';

export class GetUsersByFilterReqDto {
  @IsInt()
  @Min(1)
  page: number;

  @IsInt()
  @Min(1)
  @Max(100)
  limit: number;

  @IsString()
  @Matches(/\S/)
  @IsOptional()
  name?: string;

  @IsEmail()
  @IsOptional()
  email?: string;

  @Expose({ name: 'sort_by' })
  @IsEnum(SortBy)
  @IsOptional()
  sortBy?: SortBy;

  @Expose({ name: 'sort_dir' })
  @IsEnum(SortDir)
  @IsOptional()
  sortDir?: SortDir;

  @Expose({ name: 'created_from' })
  @IsDate()
  @IsOptional()
  createdFrom?: Date;

  @Expose({ name: 'created_to' })
  @IsDate()
  @IsOptional()
  createdTo?: Date;
}
