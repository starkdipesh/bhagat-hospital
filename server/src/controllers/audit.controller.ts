import type { Response } from 'express';
import { cmsStore } from '../db/store';
import type { AuthenticatedRequest } from '../middleware/auth.middleware';

export const listAuditLogs = async (_req: AuthenticatedRequest, res: Response) => {
  const logs = await cmsStore.listAuditLogs(100);
  res.json({ logs });
};
