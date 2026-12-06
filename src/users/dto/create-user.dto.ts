import { IsEmail, IsNotEmpty, IsString, Matches } from 'class-validator';

export class CreateUserReqDto {
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/)
  name: string;

  @IsEmail()
  email: string;
}
