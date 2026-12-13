import { Injectable, Logger } from '@nestjs/common';
import { AuditProvider } from './audit.provider';
import { CreateLogDto } from './dto/create-log.dto';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AuditService {
  private readonly logger = new Logger(AuditService.name);
  constructor(private readonly auditProvider: AuditProvider) {}

  async createLog(
    createLogDto: CreateLogDto,
    requestId: string,
  ): Promise<void> {
    try {
      await firstValueFrom(
        this.auditProvider.createLog(createLogDto, requestId),
      );
    } catch (error) {
      this.logger.error(
        `An error occurred while trying to create audit log, error: ${error.message}`,
      );
    }
  }

  async ping(): Promise<void> {
    await firstValueFrom(this.auditProvider.ping());
  }
}
