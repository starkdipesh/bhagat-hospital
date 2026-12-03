import React, { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import {
  Calendar,
  ExternalLink,
  Eye,
  FileText,
  Image as ImageIcon,
  LoaderCircle,
  LogOut,
  Menu,
  Save,
  Send,
  Shield,
  X,
} from 'lucide-react';
import {
  cmsApi,
  getStoredToken,
  setStoredToken,
  type AppointmentRecord,
  type AuditLogRecord,
  type AuthUser,
  type MediaAsset,
} from '../api/cmsClient';
import {
  hospitalConfig,
  mergeSectionLayout,
  type HospitalConfig,
} from '../config/hospitalConfig';
import { legalPages as defaultLegalPages, type LegalPageContent } from '../pages/legalContent';
import { ContentEditors, type ContentTabId } from '../components/admin/ContentEditors';
import {
  AppointmentsPanel,
  MediaLibraryPanel,
  SystemPanel,
} from '../components/admin/OperationsPanels';
import { clearPreviewBundle, useHospitalContent, writePreviewBundle } from '../context/CmsContext';

type AdminTab = ContentTabId | 'media' | 'appointments' | 'system';
type NavGroup = 'Content' | 'Operations' | 'System';

const tabs: Array<{ id: AdminTab; label: string; group: NavGroup; roles: AuthUser['role'][] }> = [
  { id: 'global', label: 'Global & Banner', group: 'Content', roles: ['admin', 'editor'] },
  { id: 'layout', label: 'Page Sections', group: 'Content', roles: ['admin', 'editor'] },
  { id: 'navigation', label: 'Navbar & Footer', group: 'Content', roles: ['admin', 'editor'] },
  { id: 'hero_about', label: 'Hero & About', group: 'Content', roles: ['admin', 'editor'] },
  { id: 'doctor', label: 'Doctor Profile', group: 'Content', roles: ['admin', 'editor'] },
  { id: 'services_journey', label: 'Services & Journey', group: 'Content', roles: ['admin', 'editor'] },
  { id: 'facilities_testimonials', label: 'Facilities & Reviews', group: 'Content', roles: ['admin', 'editor'] },
  { id: 'contact_seo', label: 'Contact, CTA & SEO', group: 'Content', roles: ['admin', 'editor'] },
  { id: 'legal', label: 'Legal Pages', group: 'Content', roles: ['admin', 'editor'] },
  { id: 'media', label: 'Media Library', group: 'Operations', roles: ['admin', 'editor'] },
  { id: 'appointments', label: 'Appointments', group: 'Operations', roles: ['admin', 'editor', 'staff'] },
  { id: 'system', label: 'System & Audit', group: 'System', roles: ['admin'] },
];

const navGroups: Array<{ id: NavGroup; label: string }> = [
  { id: 'Content', label: 'Website content' },
  { id: 'Operations', label: 'Operations' },
  { id: 'System', label: 'Administration' },
];

export const AdminDashboard: React.FC = () => {
  const { refreshCms } = useHospitalContent();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('global');
  const [draftConfig, setDraftConfig] = useState<HospitalConfig>(hospitalConfig);
  const [draftLegal, setDraftLegal] = useState<Record<string, LegalPageContent>>(defaultLegalPages);
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>([]);
  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogRecord[]>([]);
  const [teamUsers, setTeamUsers] = useState<
    Array<{ id: number; name: string; email: string; role: string; isActive: boolean; createdAt: string }>
  >([]);

  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const loadWorkspace = useCallback(async (currentUser: AuthUser) => {
    const tasks: Promise<void>[] = [];

    if (currentUser.role !== 'staff') {
      tasks.push(
        cmsApi.getAdminCms().then((res) => {
          const incomingConfig = res.config.draft;
          setDraftConfig({
            ...hospitalConfig,
            ...incomingConfig,
            contact: {
              ...hospitalConfig.contact,
              ...incomingConfig.contact,
            },
            sectionHeaders: {
              ...hospitalConfig.sectionHeaders,
              ...incomingConfig.sectionHeaders,
            },
            sectionLayout: mergeSectionLayout(incomingConfig.sectionLayout),
          });
          setDraftLegal(res.legalPages.draft);
        }),
        cmsApi.listMedia().then((res) => setMediaAssets(res.assets))
      );
    }

    tasks.push(cmsApi.listAppointments().then((res) => setAppointments(res.appointments)));

    if (currentUser.role === 'admin') {
      tasks.push(
        cmsApi.listAuditLogs().then((res) => setAuditLogs(res.logs)),
        cmsApi.listUsers().then((res) => setTeamUsers(res.users))
      );
    }

    await Promise.allSettled(tasks);
  }, []);

  useEffect(() => {
    const token = getStoredToken();
    if (!token) {
      setCheckingAuth(false);
      return;
    }
    cmsApi
      .me()
      .then(async (res) => {
        setUser(res.user);
        if (res.user.role === 'staff') setActiveTab('appointments');
        await loadWorkspace(res.user);
      })
      .catch(() => {
        setStoredToken('');
      })
      .finally(() => setCheckingAuth(false));
  }, [loadWorkspace]);

  useEffect(() => {
    if (!dirty) return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [dirty]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const res = await cmsApi.login(email, password);
      setStoredToken(res.token);
      setUser(res.user);
      if (res.user.role === 'staff') setActiveTab('appointments');
      await loadWorkspace(res.user);
      toast.success(`Signed in as ${res.user.name}`);
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleSave = async (publish: boolean) => {
    setSaving(true);
    try {
      await cmsApi.saveCms({
        config: draftConfig,
        legalPages: draftLegal,
        publish,
        summary: publish ? `Published changes from ${activeTab}` : `Saved draft in ${activeTab}`,
      });
      setDirty(false);
      clearPreviewBundle();
      if (publish) {
        await refreshCms();
      }
      toast.success(publish ? 'Published live to website' : 'Draft saved');
      if (user?.role === 'admin') {
        const logs = await cmsApi.listAuditLogs();
        setAuditLogs(logs.logs);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#f7f4ee] flex items-center justify-center text-[#5e554a]">
        <LoaderCircle className="w-6 h-6 animate-spin text-[#0f766e]" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#f7f4ee] flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-2xl border border-[#1f1b16]/10 bg-[#fdfbf7] p-8 shadow-sm space-y-6">
          <div>
            <p className="text-xs font-medium text-[#0f766e]">Bhagat Hospital CMS</p>
            <h1 className="mt-1 font-display text-3xl text-[#1f1b16]">Admin Sign In</h1>
            <p className="mt-1 text-xs text-[#7b7266]">
              Manage hospital content, doctor profile, images, and appointment requests.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#5e554a] mb-1.5">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@bhagathospital.in"
                className="w-full h-10 px-3 rounded-lg border border-[#1f1b16]/12 bg-[#f7f4ee] text-sm text-[#1f1b16] focus:outline-none focus:border-[#0f766e] focus-visible:ring-2 focus-visible:ring-[#0f766e]/20 transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5e554a] mb-1.5">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-[#1f1b16]/12 bg-[#f7f4ee] text-sm text-[#1f1b16] focus:outline-none focus:border-[#0f766e] focus-visible:ring-2 focus-visible:ring-[#0f766e]/20 transition-colors"
              />
            </div>
            {loginError && <p className="text-xs text-red-700">{loginError}</p>}
            <button
              type="submit"
              disabled={loggingIn}
              className="w-full h-10 rounded-lg bg-[#0f766e] text-white text-sm font-medium hover:bg-[#115e59] disabled:opacity-60 transition-colors"
            >
              {loggingIn ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <a href="/" className="block text-center text-xs text-[#7b7266] hover:text-[#0f766e]">
            &larr; Return to Bhagat Hospital website
          </a>
        </div>
      </div>
    );
  }

  const allowedTabs = tabs.filter((t) => t.roles.includes(user.role));
  const activeTabMeta = allowedTabs.find((t) => t.id === activeTab) ?? allowedTabs[0];
  const isContentTab = !['media', 'appointments', 'system'].includes(activeTab);
  const pendingCount = appointments.filter((a) => a.status === 'pending').length;

  const renderSidebarNav = () => (
    <div className="flex flex-col h-full">
      <div className="h-14 px-4 border-b border-[#1f1b16]/10 flex items-center justify-between gap-2 shrink-0">
        <div className="min-w-0">
          <span className="font-display text-lg text-[#1f1b16] truncate block">Bhagat Hospital</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="px-2 py-0.5 rounded bg-[#0f766e]/10 text-[#0f766e] font-mono text-[11px]">
            {user.role}
          </span>
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Close navigation"
            className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#5e554a] hover:bg-[#f7f4ee]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <nav aria-label="CMS sections" className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {navGroups.map((group) => {
          const groupTabs = allowedTabs.filter((t) => t.group === group.id);
          if (groupTabs.length === 0) return null;
          return (
            <div key={group.id}>
              <div className="px-2.5 mb-1.5 text-xs font-medium text-[#7b7266]">{group.label}</div>
              <div className="space-y-0.5">
                {groupTabs.map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(tab.id);
                        setMobileNavOpen(false);
                      }}
                      className={`w-full h-9 px-2.5 rounded-lg text-[13px] font-medium flex items-center justify-between gap-2 text-left transition-colors ${
                        active
                          ? 'bg-[#0f766e]/10 text-[#0f766e]'
                          : 'text-[#5e554a] hover:bg-[#f7f4ee] hover:text-[#1f1b16]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className="w-4 h-4 shrink-0 flex items-center justify-center">
                          {tab.id === 'media' && <ImageIcon className="w-4 h-4" />}
                          {tab.id === 'appointments' && <Calendar className="w-4 h-4" />}
                          {tab.id === 'system' && <Shield className="w-4 h-4" />}
                          {!['media', 'appointments', 'system'].includes(tab.id) && (
                            <FileText className="w-4 h-4" />
                          )}
                        </span>
                        <span className="truncate">{tab.label}</span>
                      </span>
                      {tab.id === 'appointments' && (
                        <span
                          className={`font-mono tabular-nums text-[11px] px-1.5 py-0.5 rounded ${
                            active
                              ? 'bg-[#0f766e] text-white'
                              : 'bg-[#1f1b16]/6 text-[#5e554a]'
                          }`}
                        >
                          {pendingCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      <div className="p-3 border-t border-[#1f1b16]/10 space-y-2 shrink-0">
        <div className="px-2.5 py-1">
          <div className="text-xs font-medium text-[#1f1b16] truncate">{user.name}</div>
          <div className="text-[11px] text-[#7b7266] truncate">{user.email}</div>
        </div>
        <button
          type="button"
          onClick={() => {
            setStoredToken('');
            setUser(null);
          }}
          className="w-full h-9 px-2.5 rounded-lg text-xs font-medium text-[#5e554a] hover:bg-red-50 hover:text-red-700 flex items-center gap-2.5 transition-colors"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f7f4ee] text-[#1f1b16] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-[#1f1b16]/10 bg-[#fdfbf7] sticky top-0 h-screen">
        {renderSidebarNav()}
      </aside>

      {/* Mobile Navigation Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#1f1b16]/30 backdrop-blur-[1px]"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[82vw] bg-[#fdfbf7] border-r border-[#1f1b16]/10 h-full shadow-xl">
            {renderSidebarNav()}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 border-b border-[#1f1b16]/10 bg-[#fdfbf7]/95 backdrop-blur-md">
          <div className="px-4 sm:px-6 lg:px-8 min-h-14 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                aria-label="Open navigation"
                className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#1f1b16]/12 bg-[#f7f4ee] text-[#1f1b16] hover:bg-[#efe9df] shrink-0 transition-colors"
              >
                <Menu className="w-4 h-4" />
              </button>
              <h1 className="font-display text-lg sm:text-xl text-[#1f1b16] truncate">
                {activeTabMeta?.label}
              </h1>
              {dirty && (
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                  <span className="hidden sm:inline">Unsaved changes</span>
                  <span className="sm:hidden">Unsaved</span>
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <a
                href="/?preview=true"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => writePreviewBundle({ config: draftConfig, legalPages: draftLegal })}
                title="Preview unsaved changes"
                className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-[#1f1b16]/12 bg-[#fdfbf7] text-xs font-medium text-[#1f1b16] hover:bg-[#f7f4ee] transition-colors"
              >
                <Eye className="w-4 h-4 text-[#5e554a]" />
                <span className="hidden sm:inline">Preview</span>
              </a>
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                title="Open live website"
                className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-[#1f1b16]/12 bg-[#fdfbf7] text-xs font-medium text-[#1f1b16] hover:bg-[#f7f4ee] transition-colors"
              >
                <ExternalLink className="w-4 h-4 text-[#5e554a]" />
                <span className="hidden sm:inline">Live</span>
              </a>
              {isContentTab && (
                <>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => handleSave(false)}
                    className="inline-flex items-center gap-1.5 h-9 px-3 sm:px-3.5 rounded-lg border border-[#1f1b16]/12 bg-[#fdfbf7] text-xs font-medium text-[#1f1b16] hover:bg-[#f7f4ee] disabled:opacity-60 transition-colors"
                  >
                    <Save className="w-4 h-4 text-[#5e554a]" />
                    <span>Save Draft</span>
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => handleSave(true)}
                    className="inline-flex items-center gap-1.5 h-9 px-3.5 sm:px-4 rounded-lg bg-[#0f766e] text-white text-xs font-medium hover:bg-[#115e59] disabled:opacity-60 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>{saving ? 'Saving...' : 'Publish Live'}</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Main Workspace */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-5xl w-full mx-auto space-y-5">
          {isContentTab && (
            <ContentEditors
              tab={activeTab as ContentTabId}
              config={draftConfig}
              legalPages={draftLegal}
              onConfigChange={(next) => {
                setDraftConfig(next);
                setDirty(true);
              }}
              onLegalChange={(next) => {
                setDraftLegal(next);
                setDirty(true);
              }}
              mediaAssets={mediaAssets}
              onMediaAdded={(asset) => setMediaAssets((prev) => [asset, ...prev])}
            />
          )}

          {activeTab === 'media' && (
            <MediaLibraryPanel
              assets={mediaAssets}
              onRefresh={async () => {
                const res = await cmsApi.listMedia();
                setMediaAssets(res.assets);
              }}
            />
          )}

          {activeTab === 'appointments' && (
            <AppointmentsPanel
              appointments={appointments}
              hospitalName={draftConfig.name}
              onRefresh={async () => {
                const res = await cmsApi.listAppointments();
                setAppointments(res.appointments);
              }}
            />
          )}

          {activeTab === 'system' && (
            <SystemPanel
              user={user}
              logs={auditLogs}
              users={teamUsers}
              onRefresh={async () => {
                const [logsRes, usersRes] = await Promise.all([
                  cmsApi.listAuditLogs(),
                  cmsApi.listUsers(),
                ]);
                setAuditLogs(logsRes.logs);
                setTeamUsers(usersRes.users);
              }}
            />
          )}
        </main>
      </div>
    </div>
  );
};
