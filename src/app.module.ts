import { Module } from '@nestjs/common';
import { ConfigModule, ConfigType } from '@nestjs/config';
import { appConfig, auditConfig, dbConfig } from './configuration/configs';
import { SequelizeModule } from '@nestjs/sequelize';
import { UsersModule } from './users/users.module';
import { HealthModule } from './health/health.module';
import { ThrottlerModule } from '@nestjs/throttler';
import { throttleConfig } from './configuration/configs';
import { AuditModule } from './audit/audit.module';
import { LoggerModule } from 'nestjs-pino';
import { resolveCorrelationId } from './utils/resolve-correlation-id';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, dbConfig, throttleConfig, auditConfig],
    }),
    LoggerModule.forRoot({
      pinoHttp: {
        genReqId: resolveCorrelationId,
        customAttributeKeys: { reqId: 'correlationId' },
        quietReqLogger: true,
        serializers: {
          req: (req) => ({ method: req.method, url: req.url }),
          res: (res) => ({ statusCode: res.statusCode }),
        },
      },
    }),
    SequelizeModule.forRootAsync(dbConfig.asProvider()),
    ThrottlerModule.forRootAsync({
      inject: [throttleConfig.KEY],
      useFactory: (cfg: ConfigType<typeof throttleConfig>) => [
        { ttl: cfg.ttl, limit: cfg.limit },
      ],
    }),
    UsersModule,
    HealthModule,
    AuditModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
