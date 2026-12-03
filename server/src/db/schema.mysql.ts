import {
  mysqlTable,
  serial,
  varchar,
  text,
  boolean,
  int,
  timestamp,
  json,
} from 'drizzle-orm/mysql-core';

export const users = mysqlTable('users', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 120 }).notNull(),
  email: varchar('email', { length: 191 }).notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  role: varchar('role', { length: 32 }).notNull().default('editor'),
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const cmsDocuments = mysqlTable('cms_documents', {
  key: varchar('key', { length: 64 }).primaryKey(),
  publishedData: json('published_data').notNull(),
  draftData: json('draft_data').notNull(),
  updatedBy: varchar('updated_by', { length: 191 }).notNull().default('system'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const mediaAssets = mysqlTable('media_assets', {
  id: serial('id').primaryKey(),
  publicId: varchar('public_id', { length: 255 }).notNull().unique(),
  url: text('url').notNull(),
  alt: varchar('alt', { length: 255 }).notNull().default(''),
  folder: varchar('folder', { length: 120 }).notNull().default('bhagat-hospital'),
  width: int('width'),
  height: int('height'),
  bytes: int('bytes'),
  format: varchar('format', { length: 32 }),
  uploadedBy: varchar('uploaded_by', { length: 191 }).notNull().default('admin'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const appointments = mysqlTable('appointments', {
  id: serial('id').primaryKey(),
  patientName: varchar('patient_name', { length: 150 }).notNull(),
  phone: varchar('phone', { length: 32 }).notNull(),
  service: varchar('service', { length: 150 }).notNull(),
  preferredDate: varchar('preferred_date', { length: 32 }).notNull(),
  status: varchar('status', { length: 32 }).notNull().default('pending'),
  staffNotes: text('staff_notes').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const auditLogs = mysqlTable('audit_logs', {
  id: serial('id').primaryKey(),
  userEmail: varchar('user_email', { length: 191 }).notNull(),
  action: varchar('action', { length: 64 }).notNull(),
  entity: varchar('entity', { length: 64 }).notNull(),
  summary: text('summary').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
