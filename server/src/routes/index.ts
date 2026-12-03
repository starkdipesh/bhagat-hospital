import { Router, type NextFunction, type Request, type Response } from 'express';
import * as authCtrl from '../controllers/auth.controller.js';
import * as cmsCtrl from '../controllers/cms.controller.js';
import * as mediaCtrl from '../controllers/media.controller.js';
import * as appointmentCtrl from '../controllers/appointment.controller.js';
import * as auditCtrl from '../controllers/audit.controller.js';
import { requireAuth, requireRole } from '../middleware/auth.middleware.js';
import { createRateLimiter } from '../middleware/rateLimit.middleware.js';
import { env } from '../config/env.js';
import { isMysqlDatabase } from '../db/index.js';

type AsyncHandler = (req: Request, res: Response, next: NextFunction) => Promise<void>;

const wrap =
  (fn: AsyncHandler) =>
  (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };

const router = Router();
const loginLimiter = createRateLimiter(15, 15 * 60 * 1000);
const appointmentLimiter = createRateLimiter(20, 15 * 60 * 1000);

// Health check
router.get('/health', (_req, res) => {
  res.json({
    ok: true,
    databaseConfigured: Boolean(env.DATABASE_URL),
    dialect: env.DATABASE_URL ? (isMysqlDatabase() ? 'mysql' : 'postgresql') : 'none',
    timestamp: new Date().toISOString(),
  });
});

// Auth routes
router.post('/auth/login', loginLimiter, wrap(authCtrl.login));
router.get('/auth/me', requireAuth, wrap(authCtrl.me));
router.get('/admin/users', requireAuth, requireRole(['admin']), wrap(authCtrl.listUsers));
router.post('/admin/users', requireAuth, requireRole(['admin']), wrap(authCtrl.createUser));

// Public CMS & Appointments
router.get('/cms/public', wrap(cmsCtrl.getPublicCms));
router.post('/appointments', appointmentLimiter, wrap(appointmentCtrl.createAppointment));

// Admin CMS routes
router.get('/admin/cms', requireAuth, requireRole(['admin', 'editor']), wrap(cmsCtrl.getAdminCms));
router.put('/admin/cms', requireAuth, requireRole(['admin', 'editor']), wrap(cmsCtrl.updateCms));
router.post('/admin/cms/publish', requireAuth, requireRole(['admin', 'editor']), wrap(cmsCtrl.publishAllDrafts));
router.get('/admin/cms/export', requireAuth, requireRole(['admin']), wrap(cmsCtrl.exportBackup));

// Admin Media routes (Cloudinary signed upload + DB registry)
router.post('/admin/media/sign', requireAuth, requireRole(['admin', 'editor']), wrap(mediaCtrl.signMediaUpload));
router.get('/admin/media', requireAuth, requireRole(['admin', 'editor']), wrap(mediaCtrl.listMedia));
router.post('/admin/media', requireAuth, requireRole(['admin', 'editor']), wrap(mediaCtrl.registerMedia));
router.patch('/admin/media/:id', requireAuth, requireRole(['admin', 'editor']), wrap(mediaCtrl.updateMediaAlt));
router.delete('/admin/media/:id', requireAuth, requireRole(['admin', 'editor']), wrap(mediaCtrl.deleteMedia));

// Admin Appointments routes
router.get(
  '/admin/appointments',
  requireAuth,
  requireRole(['admin', 'editor', 'staff']),
  wrap(appointmentCtrl.listAppointments)
);
router.patch(
  '/admin/appointments/:id',
  requireAuth,
  requireRole(['admin', 'editor', 'staff']),
  wrap(appointmentCtrl.updateAppointment)
);
router.delete(
  '/admin/appointments/:id',
  requireAuth,
  requireRole(['admin']),
  wrap(appointmentCtrl.deleteAppointment)
);

// Audit logs
router.get('/admin/audit', requireAuth, requireRole(['admin']), wrap(auditCtrl.listAuditLogs));

export default router;
