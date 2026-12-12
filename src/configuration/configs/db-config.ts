import { z } from 'zod';
import { registerAs } from '@nestjs/config';
import { IDBConfig } from '../interfaces';

const dbSchema = z.object({
  DB_DIALECT: z.literal('postgres'),
  DB_HOST: z.string().min(1),
  DB_PORT: z.coerce.number().int().positive().default(5432),
  DB_USERNAME: z.string().min(1),
  DB_PASSWORD: z.string().min(1),
  DB_DATABASE: z.string().min(1),
  DB_AUTO_LOAD_MODELS: z.stringbool().default(true),
  DB_SYNCHRONIZE: z.stringbool().default(false),
  DB_LOGGING: z.stringbool().default(false),
});

export const dbConfig = registerAs('db-config', (): IDBConfig => {
  const validatedEnv = dbSchema.parse(process.env);

  return {
    dialect: validatedEnv.DB_DIALECT,
    host: validatedEnv.DB_HOST,
    port: validatedEnv.DB_PORT,
    username: validatedEnv.DB_USERNAME,
    password: validatedEnv.DB_PASSWORD,
    database: validatedEnv.DB_DATABASE,
    autoLoadModels: validatedEnv.DB_AUTO_LOAD_MODELS,
    synchronize: validatedEnv.DB_SYNCHRONIZE,
    logging: validatedEnv.DB_LOGGING,
  };
});
