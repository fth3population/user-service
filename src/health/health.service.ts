import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { LiveResDto } from './dto/live.dto';
import { ReadyResDto } from './dto/ready.dto';
import { InjectConnection } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize';
import { AuditService } from '../audit/audit.service';
import { HealthStatus } from './enums/health-status.enum';
import { ReadinessStatus } from './enums/readiness-status.enum';

@Injectable()
export class HealthService {
  constructor(
    @InjectConnection() private readonly sequelize: Sequelize,
    private readonly auditService: AuditService,
  ) {}

  live(): LiveResDto {
    return { status: HealthStatus.Ok };
  }

  async ready(): Promise<ReadyResDto> {
    const [dbResult, auditResult] = await Promise.allSettled([
      this.sequelize.authenticate(),
      this.auditService.ping(),
    ]);

    const db =
      dbResult.status === 'fulfilled'
        ? ReadinessStatus.Up
        : ReadinessStatus.Down;
    const grpc =
      auditResult.status === 'fulfilled'
        ? ReadinessStatus.Up
        : ReadinessStatus.Down;

    if (db === ReadinessStatus.Down || grpc === ReadinessStatus.Down) {
      throw new ServiceUnavailableException({
        status: HealthStatus.Error,
        db,
        grpc,
      });
    }

    return { status: HealthStatus.Ok, db, grpc };
  }
}
