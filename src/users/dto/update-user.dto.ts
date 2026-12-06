import { IsEmail, IsString, Matches, ValidateIf } from 'class-validator';

export class UpdateUserReqDto {
  @IsString()
  @ValidateIf((_, value) => value !== undefined)
  @Matches(/\S/)
  name?: string;

  @IsEmail()
  @ValidateIf((_, value) => value !== undefined)
  email?: string;
}
