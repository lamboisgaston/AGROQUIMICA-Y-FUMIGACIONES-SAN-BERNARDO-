import { Request } from 'express';

export interface AuditContext {
  userId: string;
  role: string;
}

export interface AuditRecord {
  userId: string;
  role: string;
  action: string;
  detail: string;
  timestamp: string;
}

export interface AuditedRequest extends Request {
  auditContext: AuditContext;
}
