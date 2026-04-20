import { Response } from 'express';
import { auditService } from '../services/auditService';
import { AuditedRequest } from '../types/audit';

export const auditList = (req: AuditedRequest, res: Response) => {
  auditService.record({
    userId: req.auditContext.userId,
    role: req.auditContext.role,
    action: 'auditoria.list',
    detail: 'Listado de auditoría',
    timestamp: new Date().toISOString(),
  });

  res.json({ module: 'auditoria', action: 'list', data: auditService.list() });
};
