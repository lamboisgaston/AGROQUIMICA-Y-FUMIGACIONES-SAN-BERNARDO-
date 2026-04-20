import { NextFunction, Response } from 'express';
import { AuditedRequest } from '../types/audit';

export const requestLogger = (req: AuditedRequest, res: Response, next: NextFunction) => {
  const userId = String(req.header('x-user-id') || 'anonymous');
  const role = String(req.header('x-user-role') || 'guest');

  req.auditContext = {
    userId,
    role,
  };

  console.log(`[REQUEST] ${req.method} ${req.originalUrl} user=${userId} role=${role}`);
  next();
};
