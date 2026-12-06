import { Injectable } from '@nestjs/common';
import { UsersProvider } from './users.provider';

@Injectable()
export class UsersService {
  constructor(private readonly usersProvider: UsersProvider) {}
}