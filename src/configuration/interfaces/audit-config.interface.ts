export interface IAuditConfig {
  host: string;
  port: number;
  apiKey: string;
  timeoutWriteMs: number;
  timeoutPingMs: number;
}
