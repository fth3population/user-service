import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { LiveResDto } from './dto/live.dto';
import { DbStatus, HealthStatus } from './interfaces/enums';
import { ReadyResDto } from './dto/ready.dto';
import { InjectConnection } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize';

@Injectable()
export class HealthService {
  constructor(@InjectConnection() private readonly sequelize: Sequelize) {}

  live(): LiveResDto {
    return { status: HealthStatus.Ok };
  }

  async ready(): Promise<ReadyResDto> {
    try {
      await this.sequelize.authenticate();
      return { status: HealthStatus.Ok, db: DbStatus.Up };
    } catch {
      throw new ServiceUnavailableException({
        status: HealthStatus.Error,
        db: DbStatus.Down,
      });
    }
  }
}
