import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard } from '../shared/guards/auth.guard';
import { CreateUserReqDto } from './dto/create-user.dto';
import { UpdateUserReqDto } from './dto/update-user.dto';
import { IUser } from './interfaces/user.interface';
import { GetUsersByFilterReqDto } from './dto/get-users-by-filter.dto';
import { CorrelationId } from '../shared/decorators/correlation-id.decorator';
import { ThrottlerGuard } from '@nestjs/throttler';

@Controller('users')
@UseGuards(ThrottlerGuard, AuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  async createUser(
    @Body() createUserReqDto: CreateUserReqDto,
    @CorrelationId() correlationId: string,
  ): Promise<void> {
    await this.usersService.createUser(createUserReqDto, correlationId);
  }

  @Get(':id')
  async getUserById(
    @Param('id', ParseUUIDPipe) userId: string,
    @CorrelationId() correlationId: string,
  ): Promise<IUser> {
    return this.usersService.getUserById(userId, correlationId);
  }

  @Get()
  async getUsersByFilter(
    @Query() getUsersByFilterReqDto: GetUsersByFilterReqDto,
    @CorrelationId() correlationId: string,
  ): Promise<IUser[]> {
    return this.usersService.getUsersByFilter(
      getUsersByFilterReqDto,
      correlationId,
    );
  }

  @Patch(':id')
  async updateUser(
    @Param('id', ParseUUIDPipe) userId: string,
    @Body() updateUserReqDto: UpdateUserReqDto,
    @CorrelationId() correlationId: string,
  ): Promise<void> {
    return this.usersService.updateUser(
      userId,
      updateUserReqDto,
      correlationId,
    );
  }

  @Delete(':id')
  async deleteUser(
    @Param('id', ParseUUIDPipe) userId: string,
    @CorrelationId() correlationId: string,
  ): Promise<void> {
    return this.usersService.deleteUser(userId, correlationId);
  }
}
