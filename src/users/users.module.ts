import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from './models/user.model';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { UsersProvider } from './users.provider';
import { AuditModule } from '../audit/audit.module';

@Module({
  imports: [SequelizeModule.forFeature([User]), AuditModule],
  controllers: [UsersController],
  providers: [UsersService, UsersProvider],
  exports: [UsersService],
})
export class UsersModule {}
