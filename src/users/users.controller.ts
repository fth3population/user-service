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

@Controller('users')
@UseGuards(AuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  async createUser(@Body() createUserReqDto: CreateUserReqDto): Promise<void> {
    await this.usersService.createUser(createUserReqDto);
  }

  @Get(':id')
  async getUserById(
    @Param('id', ParseUUIDPipe) userId: string,
  ): Promise<IUser> {
    return this.usersService.getUserById(userId);
  }

  @Get()
  async getUsersByFilter(
    @Query() getUsersByFilterReqDto: GetUsersByFilterReqDto,
  ): Promise<IUser[]> {
    return this.usersService.getUsersByFilter(getUsersByFilterReqDto);
  }

  @Patch(':id')
  async updateUser(
    @Param('id', ParseUUIDPipe) userId: string,
    @Body() updateUserReqDto: UpdateUserReqDto,
  ): Promise<void> {
    return this.usersService.updateUser(userId, updateUserReqDto);
  }

  @Delete(':id')
  async deleteUser(@Param('id', ParseUUIDPipe) userId: string): Promise<void> {
    return this.usersService.deleteUser(userId);
  }
}
