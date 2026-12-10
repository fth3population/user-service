import { Observable } from 'rxjs';
import { CreateLogDto } from '../dto/create-log.dto';
import { CallOptions, Metadata } from '@grpc/grpc-js';

export interface AuditRpc {
  CreateLog(
    createLogDto: CreateLogDto,
    metadata: Metadata,
    options: CallOptions,
  ): Observable<void>;
  Ping(pingDto: Record<string, never>, options: CallOptions): Observable<void>;
}
