import { AuditRecord } from '../types/audit';

const auditLog: AuditRecord[] = [];

export const auditService = {
  record: (record: AuditRecord) => {
    auditLog.push(record);
    console.log('[AUDIT]', JSON.stringify(record));
  },
  list: () => auditLog,
};
