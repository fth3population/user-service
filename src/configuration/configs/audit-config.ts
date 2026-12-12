import { registerAs } from '@nestjs/config';
import { z } from 'zod';
import { IAuditConfig } from '../interfaces';

const auditSchema = z.object({
  AUDIT_GRPC_HOST: z.string().min(1).default('127.0.0.1'),
  AUDIT_GRPC_PORT: z.coerce.number().int().positive().default(50051),
  AUDIT_GRPC_WRITE_TIMEOUT_MS: z.coerce.number().int().positive().default(5000),
  AUDIT_GRPC_PING_TIMEOUT_MS: z.coerce.number().int().positive().default(500),
  AUDIT_GRPC_API_KEY: z.string().min(1),
});

export const auditConfig = registerAs('audit-config', (): IAuditConfig => {
  const validatedEnv = auditSchema.parse(process.env);

  return {
    host: validatedEnv.AUDIT_GRPC_HOST,
    port: validatedEnv.AUDIT_GRPC_PORT,
    apiKey: validatedEnv.AUDIT_GRPC_API_KEY,
    timeoutWriteMs: validatedEnv.AUDIT_GRPC_WRITE_TIMEOUT_MS,
    timeoutPingMs: validatedEnv.AUDIT_GRPC_PING_TIMEOUT_MS,
  };
});
