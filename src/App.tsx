import { useEffect, useState } from 'react';
import {
  FileText,
  QrCode,
  Users,
  Cpu,
  ShieldCheck,
  BarChart3,
  Download,
  Menu,
  X,
} from 'lucide-react';
import {
  AuditLogEntry,
  FOUNDER_INFO,
  HardwareDevice,
  INITIAL_AUDIT_LOGS,
  INITIAL_HARDWARE,
  INITIAL_VISITORS,
  VisitorRecord,
} from './data/proposalData';
import { generateProjectProposalPdf } from './utils/pdfGenerator';
import { ProposalView } from './components/ProposalView';
import { VisitorRegistrationView } from './components/VisitorRegistrationView';
import { OperationsConsoleView } from './components/OperationsConsoleView';
import { HardwareAccessView } from './components/HardwareAccessView';
import { SecurityPrivacyView } from './components/SecurityPrivacyView';
import { FinancialRoadmapView } from './components/FinancialRoadmapView';

type TabKey = 'proposal' | 'register' | 'operations' | 'hardware' | 'security' | 'financials';

const NAV_ITEMS: { key: TabKey; label: string; icon: typeof FileText }[] = [
  { key: 'proposal', label: 'Project Proposal & PDF', icon: FileText },
  { key: 'register', label: 'Registration & QR Pass', icon: QrCode },
  { key: 'operations', label: 'Receptionist & Guard', icon: Users },
  { key: 'hardware', label: 'Access & Hardware', icon: Cpu },
  { key: 'security', label: 'Privacy & Cybersecurity', icon: ShieldCheck },
  { key: 'financials', label: 'Budget & Roadmap', icon: BarChart3 },
];

function nowTimeString(): string {
  const d = new Date();
  return d.toTimeString().slice(0, 5);
}

function nowFullTimeString(): string {
  const d = new Date();
  return d.toTimeString().slice(0, 8);
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('proposal');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [visitors, setVisitors] = useState<VisitorRecord[]>(() => {
    try {
      const saved = localStorage.getItem('svms_visitors_v1');
      return saved ? (JSON.parse(saved) as VisitorRecord[]) : INITIAL_VISITORS;
    } catch {
      return INITIAL_VISITORS;
    }
  });

  const [devices, setDevices] = useState<HardwareDevice[]>(() => {
    try {
      const saved = localStorage.getItem('svms_devices_v1');
      return saved ? (JSON.parse(saved) as HardwareDevice[]) : INITIAL_HARDWARE;
    } catch {
      return INITIAL_HARDWARE;
    }
  });

  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(() => {
    try {
      const saved = localStorage.getItem('svms_audit_v1');
      return saved ? (JSON.parse(saved) as AuditLogEntry[]) : INITIAL_AUDIT_LOGS;
    } catch {
      return INITIAL_AUDIT_LOGS;
    }
  });

  const [piiMasked, setPiiMasked] = useState<boolean>(false);
  const [retentionDays, setRetentionDays] = useState<30 | 90 | 365>(90);
  const [emergencyLockdown, setEmergencyLockdown] = useState<boolean>(false);

  useEffect(() => {
    try {
      localStorage.setItem('svms_visitors_v1', JSON.stringify(visitors));
    } catch {
      // ignore storage quota errors
    }
  }, [visitors]);

  useEffect(() => {
    try {
      localStorage.setItem('svms_devices_v1', JSON.stringify(devices));
    } catch {
      // ignore storage quota errors
    }
  }, [devices]);

  useEffect(() => {
    try {
      localStorage.setItem('svms_audit_v1', JSON.stringify(auditLogs));
    } catch {
      // ignore storage quota errors
    }
  }, [auditLogs]);

  const appendAudit = (
    actor: string,
    role: AuditLogEntry['role'],
    action: string,
    target: string,
    severity: AuditLogEntry['severity'] = 'Nominal'
  ) => {
    const entry: AuditLogEntry = {
      id: `AUD-${Math.floor(100 + Math.random() * 899)}`,
      timestamp: nowFullTimeString(),
      actor,
      role,
      action,
      target,
      severity,
    };
    setAuditLogs((prev) => [entry, ...prev].slice(0, 30));
  };

  const handleRegisterVisitor = (newVisitor: VisitorRecord) => {
    setVisitors((prev) => [newVisitor, ...prev]);
    appendAudit(
      'Registration Portal',
      'System',
      'Issued HMAC-SHA256 QR visitor pass',
      `${newVisitor.fullName} (${newVisitor.passCode})`
    );
  };

  const handleCheckIn = (visitorId: string) => {
    const time = nowTimeString();
    let checkedVisitor: VisitorRecord | undefined;
    setVisitors((prev) =>
      prev.map((v) => {
        if (v.id !== visitorId) return v;
        checkedVisitor = v;
        return {
          ...v,
          status: 'Checked In',
          checkInTime: v.checkInTime ?? time,
          checkOutTime: null,
        };
      })
    );
    if (checkedVisitor) {
      setDevices((prev) =>
        prev.map((d) =>
          d.id === 'HW-GATE-01'
            ? {
                ...d,
                lastEvent: `QR Pass ${checkedVisitor!.passCode} Granted`,
                lastEventTime: nowFullTimeString(),
                throughputToday: d.throughputToday + 1,
              }
            : d
        )
      );
      appendAudit(
        'Reception Desk 01',
        'Receptionist',
        `Checked in visitor to ${checkedVisitor.accessZone}`,
        `${checkedVisitor.fullName} (${checkedVisitor.passCode})`
      );
    }
  };

  const handleCheckOut = (visitorId: string) => {
    const time = nowTimeString();
    let outVisitor: VisitorRecord | undefined;
    setVisitors((prev) =>
      prev.map((v) => {
        if (v.id !== visitorId) return v;
        outVisitor = v;
        return {
          ...v,
          status: 'Checked Out',
          checkOutTime: time,
        };
      })
    );
    if (outVisitor) {
      appendAudit(
        'Gate Exit Reader',
        'Hardware Gate',
        'Checked out visitor & revoked QR credential',
        `${outVisitor.fullName} (${outVisitor.passCode})`
      );
    }
  };

  const handleFlagVisitor = (visitorId: string) => {
    let flaggedVisitor: VisitorRecord | undefined;
    setVisitors((prev) =>
      prev.map((v) => {
        if (v.id !== visitorId) return v;
        flaggedVisitor = v;
        return { ...v, status: 'Flagged' };
      })
    );
    if (flaggedVisitor) {
      appendAudit(
        'Guard Station 01',
        'Security Guard',
        'Placed security hold on visitor pass',
        `${flaggedVisitor.fullName} (${flaggedVisitor.passCode})`,
        'Restricted'
      );
    }
  };

  const handlePrintBadge = (visitorId: string) => {
    let printedVisitor: VisitorRecord | undefined;
    setVisitors((prev) =>
      prev.map((v) => {
        if (v.id !== visitorId) return v;
        printedVisitor = v;
        return { ...v, badgePrinted: true };
      })
    );
    if (printedVisitor) {
      setDevices((prev) =>
        prev.map((d) =>
          d.id === 'HW-PRINT-01'
            ? {
                ...d,
                lastEvent: `Badge Printed (${printedVisitor!.id})`,
                lastEventTime: nowFullTimeString(),
                throughputToday: d.throughputToday + 1,
              }
            : d
        )
      );
    }
  };

  const handleToggleLockdown = () => {
    const next = !emergencyLockdown;
    setEmergencyLockdown(next);
    setDevices((prev) =>
      prev.map((d) => ({
        ...d,
        state: next ? 'Locked' : d.id === 'HW-PRINT-01' ? 'Standby' : 'Online',
        lastEvent: next ? 'Emergency Lockdown Enforced' : 'Normal Access Restored',
        lastEventTime: nowFullTimeString(),
      }))
    );
    appendAudit(
      'Security Command',
      'Security Guard',
      next ? 'Triggered facility-wide perimeter lockdown' : 'Released perimeter lockdown',
      'All Gate Controllers',
      next ? 'Restricted' : 'Notice'
    );
  };

  const handleTriggerDevice = (deviceId: string, action: 'unlock' | 'lock' | 'pulse') => {
    setDevices((prev) =>
      prev.map((d) => {
        if (d.id !== deviceId) return d;
        const nextState =
          action === 'lock' ? 'Locked' : action === 'unlock' ? 'Online' : d.state;
        const eventText =
          action === 'lock'
            ? 'Manual Perimeter Lock'
            : action === 'unlock'
            ? 'Remote Gate Unlocked'
            : 'Test Actuation Pulse OK';
        return {
          ...d,
          state: nextState,
          lastEvent: eventText,
          lastEventTime: nowFullTimeString(),
          throughputToday: action === 'pulse' ? d.throughputToday + 1 : d.throughputToday,
        };
      })
    );
    appendAudit(
      'Hardware Console',
      'Hardware Gate',
      `Executed ${action} command on ${deviceId}`,
      deviceId,
      action === 'lock' ? 'Restricted' : 'Nominal'
    );
  };

  const handleRunAnonymization = () => {
    appendAudit(
      'Retention Daemon',
      'Privacy Policy',
      `Executed PII scrub for records older than ${retentionDays} days`,
      'Visitor Archive',
      'Notice'
    );
  };

  const activeNavLabel = NAV_ITEMS.find((n) => n.key === activeTab)?.label ?? 'Overview';

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex">
      {/* Desktop Sidebar (260px) */}
      <aside className="hidden lg:flex lg:w-[260px] lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r border-slate-200 z-30">
        <div className="px-5 py-5 border-b border-slate-200">
          <div className="font-display text-sm font-bold tracking-tight text-slate-900 whitespace-nowrap">
            Smart Visitor Management
          </div>
          <div className="text-xs text-slate-500 mt-1">
            Founder: {FOUNDER_INFO.name}
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveTab(item.key)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#0F4C81] text-white'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-200 space-y-3">
          <div className="text-xs text-slate-500 leading-relaxed">
            Complete proposal &amp; interactive system covering QR passes, guard desks, hardware &amp; financials.
          </div>
          <button
            type="button"
            onClick={generateProjectProposalPdf}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            <span>Download Project PDF</span>
          </button>
        </div>
      </aside>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] bg-white h-full border-r border-slate-200 flex flex-col">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <div className="font-display text-sm font-bold text-slate-900">
                  Smart Visitor Management
                </div>
                <div className="text-xs text-slate-500">{FOUNDER_INFO.name}</div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-slate-600 hover:text-slate-900 cursor-pointer"
                aria-label="Close navigation"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 p-3 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.key);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#0F4C81] text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 lg:pl-[260px] flex flex-col min-w-0">
        {/* Contextual Top Bar */}
        <header className="sticky top-0 z-20 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 text-slate-700 hover:text-slate-900 cursor-pointer"
              aria-label="Open navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-xs sm:text-sm min-w-0">
              <span className="text-slate-500 hidden sm:inline whitespace-nowrap">
                Smart Visitor Management System
              </span>
              <span className="text-slate-400 hidden sm:inline" aria-hidden="true">
                /
              </span>
              <span className="font-semibold text-slate-900 truncate">
                {activeNavLabel}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={generateProjectProposalPdf}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3B66] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>Download Project PDF</span>
            </button>
          </div>
        </header>

        {/* Active Workspace Viewport */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 lg:py-8 max-w-[1280px] w-full mx-auto">
          {activeTab === 'proposal' && (
            <ProposalView onNavigateTab={(tab) => setActiveTab(tab)} />
          )}
          {activeTab === 'register' && (
            <VisitorRegistrationView
              onRegisterVisitor={handleRegisterVisitor}
              onGoToOperations={() => setActiveTab('operations')}
            />
          )}
          {activeTab === 'operations' && (
            <OperationsConsoleView
              visitors={visitors}
              piiMasked={piiMasked}
              onCheckIn={handleCheckIn}
              onCheckOut={handleCheckOut}
              onFlagVisitor={handleFlagVisitor}
              onPrintBadge={handlePrintBadge}
            />
          )}
          {activeTab === 'hardware' && (
            <HardwareAccessView
              devices={devices}
              emergencyLockdown={emergencyLockdown}
              onToggleLockdown={handleToggleLockdown}
              onTriggerDevice={handleTriggerDevice}
            />
          )}
          {activeTab === 'security' && (
            <SecurityPrivacyView
              piiMasked={piiMasked}
              onTogglePiiMask={() => setPiiMasked((prev) => !prev)}
              retentionDays={retentionDays}
              onChangeRetention={setRetentionDays}
              auditLogs={auditLogs}
              onRunAnonymization={handleRunAnonymization}
            />
          )}
          {activeTab === 'financials' && <FinancialRoadmapView />}
        </main>

        {/* Quiet Editorial Footer */}
        <footer className="border-t border-slate-200 bg-white px-4 sm:px-6 lg:px-8 py-4 mt-8">
          <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
            <div>
              Smart Visitor Management System · Project Founder: {FOUNDER_INFO.name}
            </div>
            <div>{FOUNDER_INFO.headquarters}</div>
          </div>
        </footer>
      </div>
    </div>
  );
}
