import { ReadinessStatus } from '../enums/readiness-status.enum';
import { HealthStatus } from '../enums/health-status.enum';

export class ReadyResDto {
  status: HealthStatus;
  db: ReadinessStatus;
  grpc: ReadinessStatus;
}
