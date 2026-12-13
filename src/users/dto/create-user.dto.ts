import { IsEmail, IsString, Matches } from 'class-validator';

export class CreateUserReqDto {
  @IsString()
  @Matches(/\S/)
  name: string;

  @IsEmail()
  email: string;
}
