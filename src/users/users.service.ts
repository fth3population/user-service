import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UsersProvider } from './users.provider';
import { CreateUserReqDto } from './dto/create-user.dto';
import { IUser } from './interfaces/user.interface';
import { UpdateUserReqDto } from './dto/update-user.dto';
import { GetUsersByFilterReqDto } from './dto/get-users-by-filter.dto';
import { UniqueConstraintError } from 'sequelize';

@Injectable()
export class UsersService {
  constructor(private readonly usersProvider: UsersProvider) {}

  async createUser(createUserReqDto: CreateUserReqDto): Promise<IUser> {
    try {
      return await this.usersProvider.createOne(createUserReqDto);
    } catch (error) {
      console.error('An error occurred while creating user', error.message);
      if (error instanceof UniqueConstraintError) {
        throw new ConflictException(
          `User with email: ${createUserReqDto.email} already exists`,
        );
      }
      throw error;
    }
  }

  async getUserById(userId: string): Promise<IUser> {
    try {
      const user = await this.usersProvider.findOneById(userId);
      if (!user) {
        throw new NotFoundException(`User with id ${userId} not found`);
      }

      return user;
    } catch (error) {
      console.error('An error occurred while getting user', error.message);
      throw error;
    }
  }

  async getUsersByFilter(
    getUsersByFilterReqDto: GetUsersByFilterReqDto,
  ): Promise<IUser[]> {
    try {
      const { createdFrom, createdTo } = getUsersByFilterReqDto;
      if (createdFrom && createdTo && createdFrom > createdTo) {
        throw new BadRequestException(
          `сreated_from must be on or before created_to`,
        );
      }

      return await this.usersProvider.findByFilter(getUsersByFilterReqDto);
    } catch (error) {
      console.error('An error occurred while getting users', error.message);
      throw error;
    }
  }

  async updateUser(
    userId: string,
    updateUserReqDto: UpdateUserReqDto,
  ): Promise<void> {
    try {
      if (!updateUserReqDto.name && !updateUserReqDto.email) {
        throw new BadRequestException(
          'Provide at least one field to update: name or email',
        );
      }

      const affectedCount = await this.usersProvider.updateOneById(
        userId,
        updateUserReqDto,
      );
      if (!affectedCount) {
        throw new NotFoundException(`User with id ${userId} not found`);
      }
    } catch (error) {
      console.error('An error occurred while updating user', error.message);
      if (error instanceof UniqueConstraintError) {
        throw new ConflictException(
          `User with email: ${updateUserReqDto.email} already exists`,
        );
      }
      throw error;
    }
  }

  async deleteUser(userId: string): Promise<void> {
    try {
      const affectedCount = await this.usersProvider.deleteOneById(userId);
      if (!affectedCount) {
        throw new NotFoundException(`User with id ${userId} not found`);
      }
    } catch (error) {
      console.error('An error occurred while deleting user', error.message);
      throw error;
    }
  }
}
