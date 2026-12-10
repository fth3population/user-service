import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { LiveResDto } from './dto/live.dto';
import { DbStatus, HealthStatus } from './interfaces/enums';
import { ReadyResDto } from './dto/ready.dto';
import { InjectConnection } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class HealthService {
  constructor(
    @InjectConnection() private readonly sequelize: Sequelize,
    private readonly auditService: AuditService,
  ) {}

  live(): LiveResDto {
    return { status: HealthStatus.Ok };
  }

  async ready(): Promise<ReadyResDto & { audit: DbStatus }> {
    const [dbResult, auditResult] = await Promise.allSettled([
      this.sequelize.authenticate(),
      this.auditService.ping(),
    ]);

    const db = dbResult.status === 'fulfilled' ? DbStatus.Up : DbStatus.Down;
    const audit =
      auditResult.status === 'fulfilled' ? DbStatus.Up : DbStatus.Down;

    if (db === DbStatus.Down || audit === DbStatus.Down) {
      throw new ServiceUnavailableException({
        status: HealthStatus.Error,
        db,
        audit,
      });
    }

    return { status: HealthStatus.Ok, db, audit };
  }
}
