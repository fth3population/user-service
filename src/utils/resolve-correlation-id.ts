import { randomUUID } from 'node:crypto';
import type { IncomingMessage } from 'node:http';
import { isUUID } from 'class-validator';

export function resolveCorrelationId(request: IncomingMessage): string {
  const requestId = request.headers['x-request-id'];

  return typeof requestId === 'string' && isUUID(requestId)
    ? requestId
    : randomUUID();
}
