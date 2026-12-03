import type { Response } from 'express';
import { cmsStore } from '../db/store.js';
import type { AuthenticatedRequest } from '../middleware/auth.middleware.js';

export const listAuditLogs = async (_req: AuthenticatedRequest, res: Response) => {
  const logs = await cmsStore.listAuditLogs(100);
  res.json({ logs });
};
