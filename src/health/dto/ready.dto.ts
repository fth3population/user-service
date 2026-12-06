import { DbStatus, HealthStatus } from '../interfaces/enums';

export class ReadyResDto {
  status: HealthStatus;
  db: DbStatus;
}
