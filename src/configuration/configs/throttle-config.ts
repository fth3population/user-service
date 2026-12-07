import { z } from 'zod';
import { registerAs } from '@nestjs/config';
import { IThrottleConfig } from '../interfaces';

const throttleSchema = z.object({
  THROTTLE_TTL: z.coerce.number().int().positive().default(60000),
  THROTTLE_LIMIT: z.coerce.number().int().positive().default(120),
});

export const throttleConfig = registerAs(
  'throttle-config',
  (): IThrottleConfig => {
    const validatedEnv = throttleSchema.parse(process.env);

    return {
      ttl: validatedEnv.THROTTLE_TTL,
      limit: validatedEnv.THROTTLE_LIMIT,
    };
  },
);
