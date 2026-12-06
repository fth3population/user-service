import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './models/user.model';

@Injectable()
export class UsersProvider {
  constructor(@InjectModel(User) private readonly userModel: typeof User) {}
}