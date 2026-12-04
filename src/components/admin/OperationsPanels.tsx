import React, { useRef, useState } from 'react';
import { toast } from 'sonner';
import {
  Check,
  Copy,
  Download,
  MessageCircle,
  Plus,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  cmsApi,
  type AppointmentRecord,
  type AuditLogRecord,
  type AuthUser,
  type MediaAsset,
} from '../../api/cmsClient';
import { Badge, Button, Card, ConfirmModal, Input, Select } from '../ui';

export const MediaLibraryPanel: React.FC<{
  assets: MediaAsset[];
  onRefresh: () => Promise<void>;
}> = ({ assets, onRefresh }) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [pendingDelete, setPendingDelete] = useState<MediaAsset | null>(null);
  const [deleting, setDeleting] = useState(false);

  const handleConfirmDelete = async () => {
    if (!pendingDelete) return;
    setDeleting(true);
    try {
      await cmsApi.deleteMedia(pendingDelete.id);
      await onRefresh();
      toast.success('Image deleted');
      setPendingDelete(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete image');
    } finally {
      setDeleting(false);
    }
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setUploading(true);
    try {
      await cmsApi.uploadImage(file, file.name.replace(/\.[^.]+$/, ''));
      await onRefresh();
      toast.success('Image uploaded to Media Library');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Upload failed';
      setError(message);
      toast.error(message);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-xl text-[#1f1b16]">Media Library</h3>
          <p className="text-xs text-[#7b7266]">
            Upload and manage photos used across the hospital website
          </p>
        </div>
        <div>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
          <Button
            variant="primary"
            size="lg"
            loading={uploading}
            icon={<Upload className="w-4 h-4" />}
            onClick={() => fileRef.current?.click()}
          >
            {uploading ? 'Uploading...' : 'Upload Image'}
          </Button>
        </div>
      </div>

      {error && <p className="text-xs text-red-700">{error}</p>}

      {assets.length === 0 ? (
        <p className="text-sm text-[#7b7266]">No images uploaded yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {assets.map((asset) => (
            <Card key={asset.id} variant="muted" padding="none" className="overflow-hidden flex flex-col">
              <div className="aspect-[16/10] bg-[#efe9df]">
                <img src={asset.url} alt={asset.alt} className="w-full h-full object-cover" />
              </div>
              <div className="p-3 space-y-2 flex-1 flex flex-col justify-between">
                <Input
                  className="h-9 px-2.5 text-xs"
                  defaultValue={asset.alt}
                  placeholder="Alt text"
                  onBlur={(e) => {
                    if (e.target.value !== asset.alt) {
                      void cmsApi
                        .updateMediaAlt(asset.id, e.target.value)
                        .then(async () => {
                          await onRefresh();
                          toast.success('Image alt text updated');
                        })
                        .catch((err) => {
                          toast.error(err instanceof Error ? err.message : 'Failed to update alt text');
                        });
                    }
                  }}
                />
                <div className="flex items-center justify-between gap-2 text-xs text-[#7b7266]">
                  <span className="font-mono tabular-nums">
                    {asset.width && asset.height ? `${asset.width}×${asset.height}` : asset.format ?? 'image'}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <Button
                      variant="secondary"
                      size="sm"
                      icon={
                        copiedId === asset.id ? (
                          <Check className="w-3.5 h-3.5 text-[#0f766e]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )
                      }
                      onClick={() => {
                        void navigator.clipboard.writeText(asset.url);
                        setCopiedId(asset.id);
                        toast.success('Image URL copied');
                        setTimeout(() => setCopiedId(null), 1500);
                      }}
                    >
                      {copiedId === asset.id ? 'Copied' : 'URL'}
                    </Button>
                    <Button
                      variant="danger"
                      size="icon"
                      aria-label="Delete image"
                      icon={<Trash2 className="w-3.5 h-3.5" />}
                      onClick={() => setPendingDelete(asset)}
                    />
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <ConfirmModal
        isOpen={Boolean(pendingDelete)}
        onClose={() => setPendingDelete(null)}
        onConfirm={handleConfirmDelete}
        title="Delete image?"
        description="This will permanently remove the image from the Media Library and Cloudinary."
        confirmLabel="Delete image"
        tone="danger"
        busy={deleting}
      />
    </Card>
  );
};

export const AppointmentsPanel: React.FC<{
  appointments: AppointmentRecord[];
  hospitalName: string;
  onRefresh: () => Promise<void>;
}> = ({ appointments, hospitalName, onRefresh }) => {
  const [filter, setFilter] = useState<'all' | AppointmentRecord['status']>('all');
  const [query, setQuery] = useState('');
  const [savedNoteId, setSavedNoteId] = useState<number | null>(null);

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = appointments.filter((a) => {
    if (filter !== 'all' && a.status !== filter) return false;
    if (!normalizedQuery) return true;
    return (
      a.patientName.toLowerCase().includes(normalizedQuery) ||
      a.phone.toLowerCase().includes(normalizedQuery) ||
      a.service.toLowerCase().includes(normalizedQuery)
    );
  });

  const pendingCount = appointments.filter((a) => a.status === 'pending').length;
  const confirmedCount = appointments.filter((a) => a.status === 'confirmed').length;
  const completedCount = appointments.filter((a) => a.status === 'completed').length;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-[#1f1b16]/10 bg-[#fdfbf7] px-4 py-3">
          <div className="text-xs text-[#7b7266]">Pending</div>
          <div className="mt-0.5 font-mono tabular-nums text-xl font-medium text-[#0f766e]">
            {pendingCount}
          </div>
        </div>
        <div className="rounded-xl border border-[#1f1b16]/10 bg-[#fdfbf7] px-4 py-3">
          <div className="text-xs text-[#7b7266]">Confirmed</div>
          <div className="mt-0.5 font-mono tabular-nums text-xl font-medium text-[#1f1b16]">
            {confirmedCount}
          </div>
        </div>
        <div className="rounded-xl border border-[#1f1b16]/10 bg-[#fdfbf7] px-4 py-3">
          <div className="text-xs text-[#7b7266]">Completed</div>
          <div className="mt-0.5 font-mono tabular-nums text-xl font-medium text-[#5e554a]">
            {completedCount}
          </div>
        </div>
      </div>

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-xl text-[#1f1b16]">Appointment Requests</h3>
            <p className="text-xs text-[#7b7266]">
              Manage patient consultation requests submitted via the booking modal
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-52">
              <Search className="w-3.5 h-3.5 text-[#7b7266] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search patient or phone"
                className="w-full h-9 pl-8 pr-3 rounded-lg border border-[#1f1b16]/12 bg-[#f7f4ee] text-xs text-[#1f1b16] focus:outline-none focus:border-[#0f766e] focus-visible:ring-2 focus-visible:ring-[#0f766e]/20 transition-colors"
              />
            </div>
            <select
              className="h-9 px-3 rounded-lg border border-[#1f1b16]/12 bg-[#f7f4ee] text-xs font-medium text-[#1f1b16] focus:outline-none focus:border-[#0f766e] focus-visible:ring-2 focus-visible:ring-[#0f766e]/20 transition-colors"
              value={filter}
              onChange={(e) => setFilter(e.target.value as typeof filter)}
            >
              <option value="all">All ({appointments.length})</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="text-sm text-[#7b7266]">No appointment requests in this view.</p>
        ) : (
          <div className="space-y-3">
            {filtered.map((appt) => {
              const digits = appt.phone.replace(/\D/g, '');
              const waPhone = digits.length === 10 ? `91${digits}` : digits;
              const waMsg = `Hello ${appt.patientName}, this is ${hospitalName} regarding your appointment request for ${appt.service} on ${appt.preferredDate}.`;
              return (
                <div
                  key={appt.id}
                  className="p-4 rounded-xl border border-[#1f1b16]/10 bg-[#f7f4ee] space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="font-medium text-sm text-[#1f1b16]">{appt.patientName}</div>
                      <div className="text-xs text-[#5e554a] mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                        <span>{appt.service}</span>
                        <span>·</span>
                        <span>
                          Preferred: <span className="font-mono tabular-nums">{appt.preferredDate}</span>
                        </span>
                        <span>·</span>
                        <a href={`tel:${appt.phone}`} className="font-mono tabular-nums text-[#0f766e] hover:underline">
                          {appt.phone}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        className="h-9 px-2.5 rounded-lg border border-[#1f1b16]/12 bg-[#fdfbf7] text-xs font-medium text-[#1f1b16] focus:outline-none focus:border-[#0f766e] focus-visible:ring-2 focus-visible:ring-[#0f766e]/20 transition-colors"
                        value={appt.status}
                        onChange={(e) => {
                          const nextStatus = e.target.value as AppointmentRecord['status'];
                          void cmsApi
                            .updateAppointment(appt.id, {
                              status: nextStatus,
                            })
                            .then(async () => {
                              await onRefresh();
                              toast.success(`Appointment marked as ${nextStatus}`);
                            })
                            .catch((err) => {
                              toast.error(err instanceof Error ? err.message : 'Failed to update status');
                            });
                        }}
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                      <a
                        href={`https://wa.me/${waPhone}?text=${encodeURIComponent(waMsg)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-[#0f766e] text-white text-xs font-medium hover:bg-[#115e59] transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                  <div className="relative">
                    <input
                      className="w-full h-9 px-3 pr-14 rounded-lg border border-[#1f1b16]/10 bg-[#fdfbf7] text-xs text-[#1f1b16] focus:outline-none focus:border-[#0f766e] focus-visible:ring-2 focus-visible:ring-[#0f766e]/20 transition-colors"
                      defaultValue={appt.staffNotes}
                      placeholder="Internal staff notes (saves automatically)"
                      onBlur={(e) => {
                        if (e.target.value !== appt.staffNotes) {
                          void cmsApi
                            .updateAppointment(appt.id, { staffNotes: e.target.value })
                            .then(async () => {
                              await onRefresh();
                              setSavedNoteId(appt.id);
                              toast.success('Staff notes saved');
                              setTimeout(() => setSavedNoteId((curr) => (curr === appt.id ? null : curr)), 1500);
                            })
                            .catch((err) => {
                              toast.error(err instanceof Error ? err.message : 'Failed to save staff notes');
                            });
                        }
                      }}
                    />
                    {savedNoteId === appt.id && (
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-medium text-[#0f766e]">
                        Saved
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
};

export const SystemPanel: React.FC<{
  user: AuthUser;
  logs: AuditLogRecord[];
  users: Array<{ id: number; name: string; email: string; role: string; isActive: boolean; createdAt: string }>;
  onRefresh: () => Promise<void>;
}> = ({ user, logs, users, onRefresh }) => {
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newRole, setNewRole] = useState<'editor' | 'staff' | 'admin'>('editor');

  const handleExport = async () => {
    try {
      const data = await cmsApi.exportBackup();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `bhagat-hospital-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success('CMS backup exported');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Export failed');
    }
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await cmsApi.createUser({
        name: newName,
        email: newEmail,
        password: newPassword,
        role: newRole,
      });
      setNewName('');
      setNewEmail('');
      setNewPassword('');
      await onRefresh();
      toast.success('Team user created');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to create user');
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-xl text-[#1f1b16]">Backup &amp; Export</h3>
            <p className="text-xs text-[#7b7266]">
              Download a full JSON snapshot of all CMS content and legal pages.
            </p>
          </div>
          {user.role === 'admin' && (
            <Button
              variant="ghost"
              size="lg"
              icon={<Download className="w-4 h-4 text-[#0f766e]" />}
              onClick={handleExport}
            >
              Export JSON Backup
            </Button>
          )}
        </div>
      </Card>

      {user.role === 'admin' && (
        <Card>
          <h3 className="font-display text-xl text-[#1f1b16]">Team &amp; Roles</h3>
          <form onSubmit={handleCreateUser} className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            <Input
              required
              placeholder="Full name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />
            <Input
              required
              type="email"
              placeholder="Email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
            />
            <Input
              required
              type="password"
              minLength={6}
              placeholder="Password (min 6)"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <Select
              value={newRole}
              onChange={(e) => setNewRole(e.target.value as typeof newRole)}
            >
              <option value="editor">Editor</option>
              <option value="staff">Staff (Appointments)</option>
              <option value="admin">Admin</option>
            </Select>
            <Button type="submit" variant="primary" size="lg" icon={<Plus className="w-4 h-4" />}>
              Add User
            </Button>
          </form>
          <div className="space-y-2">
            {users.map((u) => (
              <div
                key={u.id}
                className="flex items-center justify-between gap-2 p-3 rounded-lg border border-[#1f1b16]/10 bg-[#f7f4ee] text-xs"
              >
                <div className="min-w-0 truncate">
                  <span className="font-medium text-[#1f1b16]">{u.name}</span>{' '}
                  <span className="text-[#7b7266]">({u.email})</span>
                </div>
                <Badge tone="teal" className="font-mono">
                  {u.role}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      )}

      {user.role === 'admin' && (
        <Card>
          <h3 className="font-display text-xl text-[#1f1b16]">Recent Activity Log</h3>
          {logs.length === 0 ? (
            <p className="text-sm text-[#7b7266]">No activity logged yet.</p>
          ) : (
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {logs.map((log) => (
                <div
                  key={log.id}
                  className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-lg border border-[#1f1b16]/10 bg-[#f7f4ee] text-xs"
                >
                  <div className="min-w-0">
                    <span className="font-mono text-[#0f766e] font-medium mr-2">{log.action}</span>
                    <span className="text-[#1f1b16]">{log.summary}</span>
                    <span className="text-[#7b7266] ml-2">by {log.userEmail}</span>
                  </div>
                  <span className="font-mono tabular-nums text-[#7b7266]">
                    {new Date(log.createdAt).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}
    </div>
  );
};
