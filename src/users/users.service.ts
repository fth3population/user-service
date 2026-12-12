import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { UsersProvider } from './users.provider';
import { CreateUserReqDto } from './dto/create-user.dto';
import { IUser } from './interfaces/user.interface';
import { UpdateUserReqDto } from './dto/update-user.dto';
import { GetUsersByFilterReqDto } from './dto/get-users-by-filter.dto';
import { UniqueConstraintError } from 'sequelize';
import { AuditService } from '../audit/audit.service';
import { LogAction } from '../audit/enums/log-action.enum';
import { LogEntityType } from '../audit/enums/log-entity-type.enum';

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);

  constructor(
    private readonly usersProvider: UsersProvider,
    private readonly auditService: AuditService,
  ) {}

  async createUser(
    createUserReqDto: CreateUserReqDto,
    correlationId: string,
  ): Promise<IUser> {
    try {
      const user = await this.usersProvider.createOne(createUserReqDto);
      this.logger.log(
        `Successfully created user with email: ${user.email}, correlationId: ${correlationId}`,
      );

      await this.auditService.createLog(
        {
          action: LogAction.UserCreated,
          entityType: LogEntityType.User,
          entityId: user.id,
          timestamp: new Date().toISOString(),
        },
        correlationId,
      );

      return user;
    } catch (error) {
      this.logger.error(
        `An error occurred while creating user: ${error.message}, correlationId: ${correlationId}`,
      );
      if (error instanceof UniqueConstraintError) {
        throw new ConflictException(
          `User with email: ${createUserReqDto.email} already exists`,
        );
      }
      throw error;
    }
  }

  async getUserById(userId: string, correlationId: string): Promise<IUser> {
    try {
      const user = await this.usersProvider.findOneById(userId);
      if (!user) {
        throw new NotFoundException(`User with id ${userId} not found`);
      }

      await this.auditService.createLog(
        {
          action: LogAction.UserViewed,
          entityType: LogEntityType.User,
          entityId: user.id,
          timestamp: new Date().toISOString(),
        },
        correlationId,
      );

      this.logger.log(
        `Successfully found user with email: ${user.email}, correlationId: ${correlationId}`,
      );

      return user;
    } catch (error) {
      this.logger.error(
        `An error occurred while getting user: ${error.message}, correlationId: ${correlationId}`,
      );
      throw error;
    }
  }

  async getUsersByFilter(
    getUsersByFilterReqDto: GetUsersByFilterReqDto,
    correlationId: string,
  ): Promise<IUser[]> {
    try {
      const { createdFrom, createdTo } = getUsersByFilterReqDto;
      if (createdFrom && createdTo && createdFrom > createdTo) {
        throw new BadRequestException(
          `сreated_from must be on or before created_to`,
        );
      }

      const users = await this.usersProvider.findByFilter(
        getUsersByFilterReqDto,
      );
      this.logger.log(
        `Successfully found users: ${users.length}, correlationId: ${correlationId}`,
      );

      await this.auditService.createLog(
        {
          action: LogAction.UsersSearched,
          entityType: LogEntityType.User,
          entityId: '*',
          timestamp: new Date().toISOString(),
        },
        correlationId,
      );

      return users;
    } catch (error) {
      this.logger.error(
        `An error occurred while getting users: ${error.message}, correlationId: ${correlationId}`,
      );
      throw error;
    }
  }

  async updateUser(
    userId: string,
    updateUserReqDto: UpdateUserReqDto,
    correlationId: string,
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

      await this.auditService.createLog(
        {
          action: LogAction.UserUpdated,
          entityType: LogEntityType.User,
          entityId: userId,
          timestamp: new Date().toISOString(),
        },
        correlationId,
      );

      this.logger.log(
        `Successfully updated user with id: ${userId}, correlationId: ${correlationId}`,
      );
    } catch (error) {
      this.logger.error(
        `An error occurred while updating user: ${error.message}, correlationId: ${correlationId}`,
      );
      if (error instanceof UniqueConstraintError) {
        throw new ConflictException(
          `User with email: ${updateUserReqDto.email} already exists`,
        );
      }
      throw error;
    }
  }

  async deleteUser(userId: string, correlationId: string): Promise<void> {
    try {
      const affectedCount = await this.usersProvider.deleteOneById(userId);
      if (!affectedCount) {
        throw new NotFoundException(`User with id ${userId} not found`);
      }

      await this.auditService.createLog(
        {
          action: LogAction.UserDeleted,
          entityType: LogEntityType.User,
          entityId: userId,
          timestamp: new Date().toISOString(),
        },
        correlationId,
      );

      this.logger.log(
        `Successfully deleted user with id: ${userId}, correlationId: ${correlationId}`,
      );
    } catch (error) {
      this.logger.error(
        `An error occurred while deleting user: ${error.message}, correlationId: ${correlationId}`,
      );
      throw error;
    }
  }
}
