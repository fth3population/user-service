import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { Request } from 'express';
import { isUUID } from 'class-validator';

type ReqWithCorrelationId = Request & { correlationId?: string };

export const CorrelationId = createParamDecorator(
  (_, ctx: ExecutionContext): string => {
    const http = ctx.switchToHttp();
    const request = http.getRequest<ReqWithCorrelationId>();

    if (!request.correlationId) {
      const requestId = request.headers['x-request-id'];

      const id =
        typeof requestId === 'string' && isUUID(requestId)
          ? requestId
          : randomUUID();

      request.correlationId = id;
    }

    return request.correlationId;
  },
);
