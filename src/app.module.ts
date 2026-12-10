import { Module } from '@nestjs/common';
import { ConfigModule, ConfigType } from '@nestjs/config';
import { appConfig, auditConfig, dbConfig } from './configuration/configs';
import { SequelizeModule } from '@nestjs/sequelize';
import { UsersModule } from './users/users.module';
import { HealthModule } from './health/health.module';
import { ThrottlerModule } from '@nestjs/throttler';
import { throttleConfig } from './configuration/configs';
import { AuditModule } from './audit/audit.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, dbConfig, throttleConfig, auditConfig],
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
