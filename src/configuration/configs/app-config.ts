import { IAppConfig } from '../interfaces';
import { z } from 'zod';
import { registerAs } from '@nestjs/config';

const appSchema = z.object({
  PORT: z.coerce.number().int().positive().default(3000),
});

export const appConfig = registerAs('app-config', (): IAppConfig => {
  const validatedEnv = appSchema.parse(process.env);

  return {
    port: validatedEnv.PORT,
  };
});