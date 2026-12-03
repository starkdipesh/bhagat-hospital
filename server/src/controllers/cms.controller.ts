import type { Request, Response } from 'express';
import { z } from 'zod';
import { cmsStore } from '../db/store.js';
import { env } from '../config/env.js';
import type { AuthenticatedRequest } from '../middleware/auth.middleware.js';
import { ensureSeeded } from '../seed/seedInitialData.js';
import { recordAudit } from '../utils/audit.js';
import { hospitalConfig } from '../../../src/config/hospitalConfig.js';
import { legalPages } from '../../../src/pages/legalContent.js';

const updateCmsSchema = z.object({
  config: z.record(z.string(), z.unknown()).optional(),
  legalPages: z.record(z.string(), z.unknown()).optional(),
  publish: z.boolean().optional().default(false),
  summary: z.string().max(200).optional(),
});

export const getPublicCms = async (req: Request, res: Response) => {
  if (!env.DATABASE_URL) {
    res.json({ config: hospitalConfig, legalPages, source: 'fallback' });
    return;
  }

  await ensureSeeded();
  const isPreview = req.query.preview === 'true' || req.query.preview === '1';

  const docs = await cmsStore.listCmsDocs();
  const siteDoc = docs.find((d) => d.key === 'site_config');
  const legalDoc = docs.find((d) => d.key === 'legal_pages');

  res.setHeader(
    'Cache-Control',
    isPreview ? 'no-store' : 'public, s-maxage=30, stale-while-revalidate=120'
  );
  res.json({
    config: isPreview ? siteDoc?.draftData ?? hospitalConfig : siteDoc?.publishedData ?? hospitalConfig,
    legalPages: isPreview ? legalDoc?.draftData ?? legalPages : legalDoc?.publishedData ?? legalPages,
    source: isPreview ? 'draft' : 'published',
  });
};

export const getAdminCms = async (_req: AuthenticatedRequest, res: Response) => {
  await ensureSeeded();
  const docs = await cmsStore.listCmsDocs();
  const siteDoc = docs.find((d) => d.key === 'site_config');
  const legalDoc = docs.find((d) => d.key === 'legal_pages');

  res.json({
    config: {
      draft: siteDoc?.draftData ?? hospitalConfig,
      published: siteDoc?.publishedData ?? hospitalConfig,
      updatedBy: siteDoc?.updatedBy ?? 'system',
      updatedAt: siteDoc?.updatedAt ?? null,
    },
    legalPages: {
      draft: legalDoc?.draftData ?? legalPages,
      published: legalDoc?.publishedData ?? legalPages,
      updatedBy: legalDoc?.updatedBy ?? 'system',
      updatedAt: legalDoc?.updatedAt ?? null,
    },
  });
};

export const updateCms = async (req: AuthenticatedRequest, res: Response) => {
  const { config, legalPages: nextLegal, publish, summary } = updateCmsSchema.parse(req.body);
  await ensureSeeded();
  const actor = req.user!.email;

  if (config) {
    await cmsStore.updateCmsDoc('site_config', {
      draftData: config,
      ...(publish ? { publishedData: config } : {}),
      updatedBy: actor,
    });
  }

  if (nextLegal) {
    await cmsStore.updateCmsDoc('legal_pages', {
      draftData: nextLegal,
      ...(publish ? { publishedData: nextLegal } : {}),
      updatedBy: actor,
    });
  }

  await recordAudit(
    actor,
    publish ? 'PUBLISH' : 'SAVE_DRAFT',
    'cms',
    summary || (publish ? 'Published CMS changes' : 'Saved CMS draft')
  );

  res.json({ ok: true, published: publish });
};

export const publishAllDrafts = async (req: AuthenticatedRequest, res: Response) => {
  await ensureSeeded();
  const actor = req.user!.email;
  const docs = await cmsStore.listCmsDocs();

  for (const doc of docs) {
    await cmsStore.updateCmsDoc(doc.key, {
      publishedData: doc.draftData,
      updatedBy: actor,
    });
  }

  await recordAudit(actor, 'PUBLISH_ALL', 'cms', 'Published all draft CMS documents');
  res.json({ ok: true });
};

export const exportBackup = async (_req: AuthenticatedRequest, res: Response) => {
  await ensureSeeded();
  const docs = await cmsStore.listCmsDocs();
  const siteDoc = docs.find((d) => d.key === 'site_config');
  const legalDoc = docs.find((d) => d.key === 'legal_pages');

  res.json({
    exportedAt: new Date().toISOString(),
    config: siteDoc?.draftData ?? hospitalConfig,
    legalPages: legalDoc?.draftData ?? legalPages,
  });
};
