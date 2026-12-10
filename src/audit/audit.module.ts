import { Module } from '@nestjs/common';
import { join } from 'path';
import { ConfigType } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AUDIT_CLIENT_NAME } from './audit.constants';
import { auditConfig } from '../configuration/configs';
import { AuditService } from './audit.service';
import { AuditProvider } from './audit.provider';

@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        name: AUDIT_CLIENT_NAME,
        inject: [auditConfig.KEY],
        useFactory: (config: ConfigType<typeof auditConfig>) => ({
          transport: Transport.GRPC,
          options: {
            url: `${config.host}:${config.port}`,
            package: 'audit',
            protoPath: join(__dirname, '../proto/audit/audit.proto'),
            loader: { enums: String, longs: String, defaults: true },
          },
        }),
      },
    ]),
  ],
  providers: [AuditService, AuditProvider],
  exports: [AuditService],
})
export class AuditModule {}
