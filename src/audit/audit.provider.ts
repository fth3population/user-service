import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { AuditRpc } from './interfaces/audit-rpc.interface';
import { ClientGrpc } from '@nestjs/microservices';
import { AUDIT_CLIENT_NAME, AUDIT_SERVICE_NAME } from './audit.constants';
import { CreateLogDto } from './dto/create-log.dto';
import { Observable } from 'rxjs';
import { Metadata } from '@grpc/grpc-js';
import { ConfigType } from '@nestjs/config';
import { auditConfig } from '../configuration/configs';

@Injectable()
export class AuditProvider implements OnModuleInit {
  private auditService: AuditRpc;

  constructor(
    @Inject(AUDIT_CLIENT_NAME) private readonly client: ClientGrpc,
    @Inject(auditConfig.KEY)
    private readonly auditConfigToken: ConfigType<typeof auditConfig>,
  ) {}

  onModuleInit(): void {
    this.auditService = this.client.getService<AuditRpc>(AUDIT_SERVICE_NAME);
  }

  createLog(createLogDto: CreateLogDto, requestId: string): Observable<void> {
    const metadata = new Metadata();
    metadata.add('x-request-id', requestId);
    metadata.add('x-api-key', this.auditConfigToken.apiKey);

    return this.auditService.CreateLog(createLogDto, metadata, {
      deadline: new Date(Date.now() + this.auditConfigToken.timeoutWriteMs),
    });
  }

  ping(): Observable<void> {
    const metadata = new Metadata();
    metadata.add('x-api-key', this.auditConfigToken.apiKey);

    return this.auditService.Ping(
      {},
      metadata,
      {
        deadline: new Date(Date.now() + this.auditConfigToken.timeoutPingMs),
      },
    );
  }
}
