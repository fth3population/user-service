import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';
import { resolveCorrelationId } from '../../utils/resolve-correlation-id';

export const CorrelationId = createParamDecorator(
  (_, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest<Request>();
    return typeof request.id === 'string'
      ? request.id
      : resolveCorrelationId(request);
  },
);
