import {
  IsDate,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';
import { SortBy, SortDir } from '../interfaces/enums';
import { Expose } from 'class-transformer';

export class GetUsersByFilterReqDto {
  @IsInt()
  @Min(1)
  page: number;

  @IsInt()
  @Min(1)
  @Max(100)
  limit: number;

  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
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
