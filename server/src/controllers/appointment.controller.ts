import type { Request, Response } from 'express';
import { z } from 'zod';
import { cmsStore } from '../db/store.js';
import type { AuthenticatedRequest } from '../middleware/auth.middleware.js';
import { HttpError } from '../middleware/error.middleware.js';
import { recordAudit } from '../utils/audit.js';

const createAppointmentSchema = z.object({
  patientName: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(10).max(20),
  service: z.string().trim().min(2).max(120),
  preferredDate: z.string().trim().min(8).max(20),
});

const updateAppointmentSchema = z.object({
  status: z.enum(['pending', 'confirmed', 'completed', 'cancelled']).optional(),
  staffNotes: z.string().max(1000).optional(),
});

export const createAppointment = async (req: Request, res: Response) => {
  const body = createAppointmentSchema.parse(req.body);
  const created = await cmsStore.createAppointment(body);

  res.status(201).json({
    ok: true,
    appointment: {
      id: created.id,
      status: created.status,
      preferredDate: created.preferredDate,
    },
  });
};

export const listAppointments = async (_req: AuthenticatedRequest, res: Response) => {
  const rows = await cmsStore.listAppointments();
  res.json({ appointments: rows });
};

export const updateAppointment = async (req: AuthenticatedRequest, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) throw new HttpError(400, 'Invalid appointment ID');
  const body = updateAppointmentSchema.parse(req.body);

  const updated = await cmsStore.updateAppointment(id, body);
  if (!updated) throw new HttpError(404, 'Appointment not found');

  await recordAudit(
    req.user!.email,
    'UPDATE',
    'appointment',
    `Updated appointment #${id} (${updated.status})`
  );
  res.json({ appointment: updated });
};

export const deleteAppointment = async (req: AuthenticatedRequest, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) throw new HttpError(400, 'Invalid appointment ID');

  await cmsStore.deleteAppointment(id);
  await recordAudit(req.user!.email, 'DELETE', 'appointment', `Deleted appointment #${id}`);
  res.json({ ok: true });
};
