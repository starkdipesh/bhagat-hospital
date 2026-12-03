import type { HospitalConfig } from '../config/hospitalConfig';
import type { LegalPageContent } from '../pages/legalContent';

const TOKEN_KEY = 'bhagat_cms_token_v1';

export interface AuthUser {
  userId: number;
  email: string;
  name: string;
  role: 'admin' | 'editor' | 'staff';
}

export interface MediaAsset {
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
  createdAt: string;
}

export interface AppointmentRecord {
  id: number;
  patientName: string;
  phone: string;
  service: string;
  preferredDate: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  staffNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuditLogRecord {
  id: number;
  userEmail: string;
  action: string;
  entity: string;
  summary: string;
  createdAt: string;
}

export const getStoredToken = () => window.localStorage.getItem(TOKEN_KEY) ?? '';
export const setStoredToken = (token: string) => {
  if (token) window.localStorage.setItem(TOKEN_KEY, token);
  else window.localStorage.removeItem(TOKEN_KEY);
};

async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getStoredToken();
  const headers = new Headers(options.headers);
  if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const res = await fetch(path, { ...options, headers });
  const data = (await res.json().catch(() => ({}))) as { error?: string } & T;
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const cmsApi = {
  login: (email: string, password: string) =>
    apiFetch<{ token: string; user: AuthUser }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  me: () => apiFetch<{ user: AuthUser }>('/api/auth/me'),

  getAdminCms: () =>
    apiFetch<{
      config: { draft: HospitalConfig; published: HospitalConfig; updatedBy: string; updatedAt: string | null };
      legalPages: { draft: Record<string, LegalPageContent>; published: Record<string, LegalPageContent>; updatedBy: string; updatedAt: string | null };
    }>('/api/admin/cms'),

  saveCms: (payload: {
    config?: HospitalConfig;
    legalPages?: Record<string, LegalPageContent>;
    publish?: boolean;
    summary?: string;
  }) =>
    apiFetch<{ ok: boolean; published: boolean }>('/api/admin/cms', {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  publishAll: () =>
    apiFetch<{ ok: boolean }>('/api/admin/cms/publish', { method: 'POST' }),

  exportBackup: () =>
    apiFetch<{ exportedAt: string; config: HospitalConfig; legalPages: Record<string, LegalPageContent> }>(
      '/api/admin/cms/export'
    ),

  listMedia: () => apiFetch<{ assets: MediaAsset[] }>('/api/admin/media'),

  uploadImage: async (file: File, alt: string, folder = 'bhagat-hospital'): Promise<MediaAsset> => {
    const sign = await apiFetch<{
      timestamp: number;
      signature: string;
      folder: string;
      cloudName: string;
      apiKey: string;
    }>('/api/admin/media/sign', {
      method: 'POST',
      body: JSON.stringify({ folder }),
    });

    const formData = new FormData();
    formData.append('file', file);
    formData.append('api_key', sign.apiKey);
    formData.append('timestamp', String(sign.timestamp));
    formData.append('signature', sign.signature);
    formData.append('folder', sign.folder);

    const cloudRes = await fetch(
      `https://api.cloudinary.com/v1_1/${sign.cloudName}/image/upload`,
      { method: 'POST', body: formData }
    );
    if (!cloudRes.ok) {
      throw new Error('Cloudinary upload failed');
    }
    const cloudData = (await cloudRes.json()) as {
      public_id: string;
      secure_url: string;
      width?: number;
      height?: number;
      bytes?: number;
      format?: string;
    };

    const { asset } = await apiFetch<{ asset: MediaAsset }>('/api/admin/media', {
      method: 'POST',
      body: JSON.stringify({
        publicId: cloudData.public_id,
        url: cloudData.secure_url,
        alt,
        folder: sign.folder,
        width: cloudData.width,
        height: cloudData.height,
        bytes: cloudData.bytes,
        format: cloudData.format,
      }),
    });
    return asset;
  },

  updateMediaAlt: (id: number, alt: string) =>
    apiFetch<{ asset: MediaAsset }>(`/api/admin/media/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ alt }),
    }),

  deleteMedia: (id: number) =>
    apiFetch<{ ok: boolean }>(`/api/admin/media/${id}`, { method: 'DELETE' }),

  listAppointments: () =>
    apiFetch<{ appointments: AppointmentRecord[] }>('/api/admin/appointments'),

  updateAppointment: (
    id: number,
    payload: { status?: AppointmentRecord['status']; staffNotes?: string }
  ) =>
    apiFetch<{ appointment: AppointmentRecord }>(`/api/admin/appointments/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),

  deleteAppointment: (id: number) =>
    apiFetch<{ ok: boolean }>(`/api/admin/appointments/${id}`, { method: 'DELETE' }),

  listAuditLogs: () => apiFetch<{ logs: AuditLogRecord[] }>('/api/admin/audit'),

  listUsers: () =>
    apiFetch<{
      users: Array<{ id: number; name: string; email: string; role: string; isActive: boolean; createdAt: string }>;
    }>('/api/admin/users'),

  createUser: (payload: { name: string; email: string; password: string; role: 'admin' | 'editor' | 'staff' }) =>
    apiFetch<{ user: AuthUser }>('/api/admin/users', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
