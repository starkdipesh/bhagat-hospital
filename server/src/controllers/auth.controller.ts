import type { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { cmsStore } from '../db/store.js';
import {
  signAuthToken,
  type AuthenticatedRequest,
  type UserRole,
} from '../middleware/auth.middleware.js';
import { HttpError } from '../middleware/error.middleware.js';
import { ensureSeeded } from '../seed/seedInitialData.js';
import { recordAudit } from '../utils/audit.js';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const createUserSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  password: z.string().min(6).max(100),
  role: z.enum(['admin', 'editor', 'staff']).default('editor'),
});

export const login = async (req: Request, res: Response) => {
  const { email, password } = loginSchema.parse(req.body);
  await ensureSeeded();

  const user = await cmsStore.findUserByEmail(email);
  if (!user || !user.isActive) {
    throw new HttpError(401, 'Invalid email or password');
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    throw new HttpError(401, 'Invalid email or password');
  }

  const payload = {
    userId: user.id,
    email: user.email,
    name: user.name,
    role: user.role as UserRole,
  };
  const token = signAuthToken(payload);

  await recordAudit(user.email, 'LOGIN', 'auth', 'Signed in to CMS dashboard');
  res.json({ token, user: payload });
};

export const me = async (req: AuthenticatedRequest, res: Response) => {
  res.json({ user: req.user });
};

export const listUsers = async (_req: AuthenticatedRequest, res: Response) => {
  const rows = await cmsStore.listUsers();
  res.json({ users: rows });
};

export const createUser = async (req: AuthenticatedRequest, res: Response) => {
  const body = createUserSchema.parse(req.body);
  const existing = await cmsStore.findUserByEmail(body.email);
  if (existing) {
    throw new HttpError(409, 'A user with this email already exists');
  }

  const passwordHash = await bcrypt.hash(body.password, 10);
  const created = await cmsStore.createUser({
    name: body.name,
    email: body.email,
    passwordHash,
    role: body.role,
    isActive: true,
  });

  await recordAudit(req.user!.email, 'CREATE', 'user', `Created ${body.role} user ${body.email}`);
  res.status(201).json({ user: created });
};
