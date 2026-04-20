import { Request, Response } from 'express';
import { auditService } from '../services/auditService';
import { AuditedRequest } from '../types/audit';

const recordAction = (req: AuditedRequest, action: string, detail: string) => {
  auditService.record({
    userId: req.auditContext.userId,
    role: req.auditContext.role,
    action,
    detail,
    timestamp: new Date().toISOString(),
  });
};

export const listHandler = (moduleName: string) => {
  return (req: AuditedRequest, res: Response) => {
    recordAction(req, `${moduleName}.list`, `Listado de ${moduleName}`);
    res.json({ module: moduleName, action: 'list', data: [] });
  };
};

export const createHandler = (moduleName: string) => {
  return (req: AuditedRequest, res: Response) => {
    recordAction(req, `${moduleName}.create`, `Creación en ${moduleName}`);
    res.status(201).json({ module: moduleName, action: 'create', payload: req.body });
  };
};
