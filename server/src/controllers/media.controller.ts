import type { Response } from 'express';
import { z } from 'zod';
import {
  createSignedUploadParams,
  deleteCloudinaryAsset,
  isCloudinaryConfigured,
} from '../config/cloudinary.js';
import { cmsStore } from '../db/store.js';
import type { AuthenticatedRequest } from '../middleware/auth.middleware.js';
import { HttpError } from '../middleware/error.middleware.js';
import { recordAudit } from '../utils/audit.js';

const signSchema = z.object({
  folder: z.string().max(60).optional().default('bhagat-hospital'),
});

const registerMediaSchema = z.object({
  publicId: z.string().min(1),
  url: z.string().url(),
  alt: z.string().max(240).optional().default(''),
  folder: z.string().max(60).optional().default('bhagat-hospital'),
  width: z.number().int().optional(),
  height: z.number().int().optional(),
  bytes: z.number().int().optional(),
  format: z.string().max(20).optional(),
});

const updateAltSchema = z.object({
  alt: z.string().max(240),
});

export const signMediaUpload = async (req: AuthenticatedRequest, res: Response) => {
  if (!isCloudinaryConfigured()) {
    throw new HttpError(
      503,
      'Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.'
    );
  }
  const { folder } = signSchema.parse(req.body ?? {});
  const params = createSignedUploadParams(folder);
  res.json(params);
};

export const listMedia = async (_req: AuthenticatedRequest, res: Response) => {
  const assets = await cmsStore.listMedia();
  res.json({ assets });
};

export const registerMedia = async (req: AuthenticatedRequest, res: Response) => {
  const body = registerMediaSchema.parse(req.body);
  const asset = await cmsStore.insertMedia({
    publicId: body.publicId,
    url: body.url,
    alt: body.alt,
    folder: body.folder,
    width: body.width ?? null,
    height: body.height ?? null,
    bytes: body.bytes ?? null,
    format: body.format ?? null,
    uploadedBy: req.user!.email,
  });

  await recordAudit(req.user!.email, 'UPLOAD', 'media', `Uploaded image ${body.publicId}`);
  res.status(201).json({ asset });
};

export const updateMediaAlt = async (req: AuthenticatedRequest, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) throw new HttpError(400, 'Invalid media ID');
  const { alt } = updateAltSchema.parse(req.body);

  const updated = await cmsStore.updateMediaAlt(id, alt);
  if (!updated) throw new HttpError(404, 'Media asset not found');
  res.json({ asset: updated });
};

export const deleteMedia = async (req: AuthenticatedRequest, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) throw new HttpError(400, 'Invalid media ID');

  const existing = await cmsStore.findMediaById(id);
  if (!existing) throw new HttpError(404, 'Media asset not found');

  await deleteCloudinaryAsset(existing.publicId);
  await cmsStore.deleteMediaById(id);
  await recordAudit(req.user!.email, 'DELETE', 'media', `Deleted image ${existing.publicId}`);

  res.json({ ok: true });
};
