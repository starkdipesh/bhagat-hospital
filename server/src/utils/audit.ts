import { cmsStore } from '../db/store.js';

export const recordAudit = async (
  userEmail: string,
  action: string,
  entity: string,
  summary: string
) => {
  try {
    await cmsStore.insertAuditLog({ userEmail, action, entity, summary });
  } catch {
    // Audit logging should never break primary mutations
  }
};
