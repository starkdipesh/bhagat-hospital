import bcrypt from 'bcryptjs';
import { cmsStore } from '../db/store.js';
import { env } from '../config/env.js';
import { hospitalConfig } from '../../../src/config/hospitalConfig.js';
import { legalPages } from '../../../src/pages/legalContent.js';

export const ensureSeeded = async () => {
  if ((await cmsStore.countUsers()) === 0) {
    const passwordHash = await bcrypt.hash(env.ADMIN_PASSWORD, 10);
    await cmsStore.createUser({
      name: 'Hospital Admin',
      email: env.ADMIN_EMAIL,
      passwordHash,
      role: 'admin',
      isActive: true,
    });
  }

  if (!(await cmsStore.getCmsDoc('site_config'))) {
    await cmsStore.insertCmsDoc({
      key: 'site_config',
      publishedData: hospitalConfig,
      draftData: hospitalConfig,
      updatedBy: 'seed',
    });
  }

  if (!(await cmsStore.getCmsDoc('legal_pages'))) {
    await cmsStore.insertCmsDoc({
      key: 'legal_pages',
      publishedData: legalPages,
      draftData: legalPages,
      updatedBy: 'seed',
    });
  }
};

// Allow running directly: npx tsx server/src/seed/seedInitialData.ts
if (process.argv[1]?.includes('seedInitialData')) {
  ensureSeeded()
    .then(() => {
      console.log('Seed completed successfully.');
      process.exit(0);
    })
    .catch((err) => {
      console.error('Seed failed:', err);
      process.exit(1);
    });
}
