import { desc, eq } from 'drizzle-orm';
import { getMysqlDb, getPgDb, isMysqlDatabase, mysqlSchema, pgSchema } from './index.js';

export interface UserRow {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
  role: string;
  isActive: boolean;
  createdAt: Date;
}

export interface CmsDocRow {
  key: string;
  publishedData: unknown;
  draftData: unknown;
  updatedBy: string;
  updatedAt: Date;
}

export interface MediaRow {
  id: number;
  publicId: string;
  url: string;
  alt: string;
  folder: string;
  width: number | null;
  height: number | null;
  bytes: number | null;
  format: string | null;
  uploadedBy: string;
  createdAt: Date;
}

export interface AppointmentRow {
  id: number;
  patientName: string;
  phone: string;
  service: string;
  preferredDate: string;
  status: string;
  staffNotes: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuditLogRow {
  id: number;
  userEmail: string;
  action: string;
  entity: string;
  summary: string;
  createdAt: Date;
}

export const cmsStore = {
  // ── Users ──────────────────────────────────────────────────────────
  async countUsers(): Promise<number> {
    if (isMysqlDatabase()) {
      const rows = await getMysqlDb().select({ id: mysqlSchema.users.id }).from(mysqlSchema.users).limit(1);
      return rows.length;
    }
    const rows = await getPgDb().select({ id: pgSchema.users.id }).from(pgSchema.users).limit(1);
    return rows.length;
  },

  async findUserByEmail(email: string): Promise<UserRow | null> {
    const normalized = email.toLowerCase();
    if (isMysqlDatabase()) {
      const [row] = await getMysqlDb()
        .select()
        .from(mysqlSchema.users)
        .where(eq(mysqlSchema.users.email, normalized))
        .limit(1);
      return row ?? null;
    }
    const [row] = await getPgDb()
      .select()
      .from(pgSchema.users)
      .where(eq(pgSchema.users.email, normalized))
      .limit(1);
    return row ?? null;
  },

  async listUsers(): Promise<Omit<UserRow, 'passwordHash'>[]> {
    if (isMysqlDatabase()) {
      return getMysqlDb()
        .select({
          id: mysqlSchema.users.id,
          name: mysqlSchema.users.name,
          email: mysqlSchema.users.email,
          role: mysqlSchema.users.role,
          isActive: mysqlSchema.users.isActive,
          createdAt: mysqlSchema.users.createdAt,
        })
        .from(mysqlSchema.users);
    }
    return getPgDb()
      .select({
        id: pgSchema.users.id,
        name: pgSchema.users.name,
        email: pgSchema.users.email,
        role: pgSchema.users.role,
        isActive: pgSchema.users.isActive,
        createdAt: pgSchema.users.createdAt,
      })
      .from(pgSchema.users);
  },

  async createUser(data: {
    name: string;
    email: string;
    passwordHash: string;
    role: string;
    isActive?: boolean;
  }): Promise<Omit<UserRow, 'passwordHash'>> {
    const email = data.email.toLowerCase();
    if (isMysqlDatabase()) {
      await getMysqlDb().insert(mysqlSchema.users).values({
        name: data.name,
        email,
        passwordHash: data.passwordHash,
        role: data.role,
        isActive: data.isActive ?? true,
      });
      const created = await this.findUserByEmail(email);
      const { passwordHash: _ph, ...safe } = created!;
      return safe;
    }
    const [created] = await getPgDb()
      .insert(pgSchema.users)
      .values({
        name: data.name,
        email,
        passwordHash: data.passwordHash,
        role: data.role,
        isActive: data.isActive ?? true,
      })
      .returning({
        id: pgSchema.users.id,
        name: pgSchema.users.name,
        email: pgSchema.users.email,
        role: pgSchema.users.role,
        isActive: pgSchema.users.isActive,
        createdAt: pgSchema.users.createdAt,
      });
    return created;
  },

  // ── CMS Documents ──────────────────────────────────────────────────
  async listCmsDocs(): Promise<CmsDocRow[]> {
    if (isMysqlDatabase()) {
      return getMysqlDb().select().from(mysqlSchema.cmsDocuments);
    }
    return getPgDb().select().from(pgSchema.cmsDocuments);
  },

  async getCmsDoc(key: string): Promise<CmsDocRow | null> {
    if (isMysqlDatabase()) {
      const [row] = await getMysqlDb()
        .select()
        .from(mysqlSchema.cmsDocuments)
        .where(eq(mysqlSchema.cmsDocuments.key, key))
        .limit(1);
      return row ?? null;
    }
    const [row] = await getPgDb()
      .select()
      .from(pgSchema.cmsDocuments)
      .where(eq(pgSchema.cmsDocuments.key, key))
      .limit(1);
    return row ?? null;
  },

  async insertCmsDoc(doc: {
    key: string;
    publishedData: unknown;
    draftData: unknown;
    updatedBy: string;
  }): Promise<void> {
    if (isMysqlDatabase()) {
      await getMysqlDb().insert(mysqlSchema.cmsDocuments).values(doc);
      return;
    }
    await getPgDb().insert(pgSchema.cmsDocuments).values(doc);
  },

  async updateCmsDoc(
    key: string,
    patch: { draftData?: unknown; publishedData?: unknown; updatedBy: string }
  ): Promise<void> {
    const values = {
      ...(patch.draftData !== undefined ? { draftData: patch.draftData } : {}),
      ...(patch.publishedData !== undefined ? { publishedData: patch.publishedData } : {}),
      updatedBy: patch.updatedBy,
      updatedAt: new Date(),
    };
    if (isMysqlDatabase()) {
      await getMysqlDb()
        .update(mysqlSchema.cmsDocuments)
        .set(values)
        .where(eq(mysqlSchema.cmsDocuments.key, key));
      return;
    }
    await getPgDb()
      .update(pgSchema.cmsDocuments)
      .set(values)
      .where(eq(pgSchema.cmsDocuments.key, key));
  },

  // ── Media Assets ───────────────────────────────────────────────────
  async listMedia(): Promise<MediaRow[]> {
    if (isMysqlDatabase()) {
      return getMysqlDb()
        .select()
        .from(mysqlSchema.mediaAssets)
        .orderBy(desc(mysqlSchema.mediaAssets.createdAt));
    }
    return getPgDb()
      .select()
      .from(pgSchema.mediaAssets)
      .orderBy(desc(pgSchema.mediaAssets.createdAt));
  },

  async insertMedia(data: Omit<MediaRow, 'id' | 'createdAt'>): Promise<MediaRow> {
    if (isMysqlDatabase()) {
      await getMysqlDb().insert(mysqlSchema.mediaAssets).values(data);
      const [row] = await getMysqlDb()
        .select()
        .from(mysqlSchema.mediaAssets)
        .where(eq(mysqlSchema.mediaAssets.publicId, data.publicId))
        .limit(1);
      return row;
    }
    const [row] = await getPgDb().insert(pgSchema.mediaAssets).values(data).returning();
    return row;
  },

  async findMediaById(id: number): Promise<MediaRow | null> {
    if (isMysqlDatabase()) {
      const [row] = await getMysqlDb()
        .select()
        .from(mysqlSchema.mediaAssets)
        .where(eq(mysqlSchema.mediaAssets.id, id))
        .limit(1);
      return row ?? null;
    }
    const [row] = await getPgDb()
      .select()
      .from(pgSchema.mediaAssets)
      .where(eq(pgSchema.mediaAssets.id, id))
      .limit(1);
    return row ?? null;
  },

  async updateMediaAlt(id: number, alt: string): Promise<MediaRow | null> {
    if (isMysqlDatabase()) {
      await getMysqlDb()
        .update(mysqlSchema.mediaAssets)
        .set({ alt })
        .where(eq(mysqlSchema.mediaAssets.id, id));
      return this.findMediaById(id);
    }
    const [row] = await getPgDb()
      .update(pgSchema.mediaAssets)
      .set({ alt })
      .where(eq(pgSchema.mediaAssets.id, id))
      .returning();
    return row ?? null;
  },

  async deleteMediaById(id: number): Promise<void> {
    if (isMysqlDatabase()) {
      await getMysqlDb().delete(mysqlSchema.mediaAssets).where(eq(mysqlSchema.mediaAssets.id, id));
      return;
    }
    await getPgDb().delete(pgSchema.mediaAssets).where(eq(pgSchema.mediaAssets.id, id));
  },

  // ── Appointments ───────────────────────────────────────────────────
  async createAppointment(data: {
    patientName: string;
    phone: string;
    service: string;
    preferredDate: string;
  }): Promise<AppointmentRow> {
    if (isMysqlDatabase()) {
      const [result] = await getMysqlDb()
        .insert(mysqlSchema.appointments)
        .values({ ...data, status: 'pending', staffNotes: '' });
      const [row] = await getMysqlDb()
        .select()
        .from(mysqlSchema.appointments)
        .where(eq(mysqlSchema.appointments.id, result.insertId))
        .limit(1);
      return row;
    }
    const [row] = await getPgDb()
      .insert(pgSchema.appointments)
      .values({ ...data, status: 'pending', staffNotes: '' })
      .returning();
    return row;
  },

  async listAppointments(): Promise<AppointmentRow[]> {
    if (isMysqlDatabase()) {
      return getMysqlDb()
        .select()
        .from(mysqlSchema.appointments)
        .orderBy(desc(mysqlSchema.appointments.createdAt));
    }
    return getPgDb()
      .select()
      .from(pgSchema.appointments)
      .orderBy(desc(pgSchema.appointments.createdAt));
  },

  async updateAppointment(
    id: number,
    patch: { status?: string; staffNotes?: string }
  ): Promise<AppointmentRow | null> {
    const values = {
      ...(patch.status ? { status: patch.status } : {}),
      ...(patch.staffNotes !== undefined ? { staffNotes: patch.staffNotes } : {}),
      updatedAt: new Date(),
    };
    if (isMysqlDatabase()) {
      await getMysqlDb()
        .update(mysqlSchema.appointments)
        .set(values)
        .where(eq(mysqlSchema.appointments.id, id));
      const [row] = await getMysqlDb()
        .select()
        .from(mysqlSchema.appointments)
        .where(eq(mysqlSchema.appointments.id, id))
        .limit(1);
      return row ?? null;
    }
    const [row] = await getPgDb()
      .update(pgSchema.appointments)
      .set(values)
      .where(eq(pgSchema.appointments.id, id))
      .returning();
    return row ?? null;
  },

  async deleteAppointment(id: number): Promise<void> {
    if (isMysqlDatabase()) {
      await getMysqlDb().delete(mysqlSchema.appointments).where(eq(mysqlSchema.appointments.id, id));
      return;
    }
    await getPgDb().delete(pgSchema.appointments).where(eq(pgSchema.appointments.id, id));
  },

  // ── Audit Logs ─────────────────────────────────────────────────────
  async insertAuditLog(data: {
    userEmail: string;
    action: string;
    entity: string;
    summary: string;
  }): Promise<void> {
    if (isMysqlDatabase()) {
      await getMysqlDb().insert(mysqlSchema.auditLogs).values(data);
      return;
    }
    await getPgDb().insert(pgSchema.auditLogs).values(data);
  },

  async listAuditLogs(limit = 100): Promise<AuditLogRow[]> {
    if (isMysqlDatabase()) {
      return getMysqlDb()
        .select()
        .from(mysqlSchema.auditLogs)
        .orderBy(desc(mysqlSchema.auditLogs.createdAt))
        .limit(limit);
    }
    return getPgDb()
      .select()
      .from(pgSchema.auditLogs)
      .orderBy(desc(pgSchema.auditLogs.createdAt))
      .limit(limit);
  },
};
