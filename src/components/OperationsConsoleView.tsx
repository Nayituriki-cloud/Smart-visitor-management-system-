import React, { useMemo, useState } from 'react';
import {
  Search,
  ScanLine,
  LogIn,
  LogOut,
  ShieldAlert,
  Printer,
  BellRing,
  CheckCircle2,
} from 'lucide-react';
import { VisitorRecord, VisitorStatus } from '../data/proposalData';

interface OperationsConsoleViewProps {
  visitors: VisitorRecord[];
  piiMasked: boolean;
  onCheckIn: (visitorId: string) => void;
  onCheckOut: (visitorId: string) => void;
  onFlagVisitor: (visitorId: string) => void;
  onPrintBadge: (visitorId: string) => void;
}

function maskValue(val: string, masked: boolean): string {
  if (!masked || val.length < 5) return val;
  return `${val.slice(0, 3)}••••${val.slice(-3)}`;
}

export const OperationsConsoleView: React.FC<OperationsConsoleViewProps> = ({
  visitors,
  piiMasked,
  onCheckIn,
  onCheckOut,
  onFlagVisitor,
  onPrintBadge,
}) => {
  const [roleMode, setRoleMode] = useState<'receptionist' | 'guard'>('receptionist');
  const [statusFilter, setStatusFilter] = useState<'All' | VisitorStatus>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [scanInput, setScanInput] = useState('');
  const [actionMessage, setActionMessage] = useState<{ text: string; tone: 'ok' | 'warn' } | null>(null);

  const stats = useMemo(() => {
    const inside = visitors.filter((v) => v.status === 'Checked In').length;
    const expected = visitors.filter((v) => v.status === 'Pre-Registered').length;
    const departed = visitors.filter((v) => v.status === 'Checked Out').length;
    const flagged = visitors.filter((v) => v.status === 'Flagged').length;
    return { inside, expected, departed, flagged };
  }, [visitors]);

  const filteredVisitors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return visitors.filter((v) => {
      if (statusFilter !== 'All' && v.status !== statusFilter) return false;
      if (!q) return true;
      return (
        v.fullName.toLowerCase().includes(q) ||
        v.passCode.toLowerCase().includes(q) ||
        v.organization.toLowerCase().includes(q) ||
        v.hostName.toLowerCase().includes(q) ||
        (v.vehiclePlate && v.vehiclePlate.toLowerCase().includes(q))
      );
    });
  }, [visitors, statusFilter, searchQuery]);

  const handleQuickScan = (e: React.FormEvent) => {
    e.preventDefault();
    const code = scanInput.trim().toLowerCase();
    if (!code) return;
    const matched = visitors.find(
      (v) => v.passCode.toLowerCase() === code || v.id.toLowerCase() === code
    );
    if (!matched) {
      setActionMessage({
        text: `Pass code "${scanInput.trim()}" not found in today's active manifest.`,
        tone: 'warn',
      });
      return;
    }
    if (matched.status === 'Pre-Registered') {
      onCheckIn(matched.id);
      setActionMessage({
        text: `QR Verified: ${matched.fullName} checked into ${matched.accessZone}. Host ${matched.hostName} notified.`,
        tone: 'ok',
      });
    } else if (matched.status === 'Checked In') {
      onCheckOut(matched.id);
      setActionMessage({
        text: `Exit Scan Complete: ${matched.fullName} checked out and QR credential revoked.`,
        tone: 'ok',
      });
    } else {
      setActionMessage({
        text: `Pass ${matched.passCode} is currently ${matched.status}. Manual guard review required.`,
        tone: 'warn',
      });
    }
    setScanInput('');
  };

  const handleNotifyHost = (visitor: VisitorRecord) => {
    setActionMessage({
      text: `Instant arrival notification dispatched to ${visitor.hostName} (${visitor.hostDepartment}).`,
      tone: 'ok',
    });
  };

  const statusTextClass = (status: VisitorStatus) => {
    switch (status) {
      case 'Checked In':
        return 'text-emerald-700 font-semibold';
      case 'Pre-Registered':
        return 'text-[#0F4C81] font-semibold';
      case 'Checked Out':
        return 'text-slate-500 font-medium';
      case 'Flagged':
        return 'text-red-700 font-semibold';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Role Segmented Switch */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">
            {roleMode === 'receptionist'
              ? 'Receptionist Front-Desk Console'
              : 'Security Guard Gate & Perimeter Console'}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {roleMode === 'receptionist'
              ? 'Manage guest arrivals, QR check-ins, host alerts, and thermal badge issuance.'
              : 'Verify government IDs, inspect vehicle plates, monitor restricted zones, and screen watchlists.'}
          </p>
        </div>

        <div className="inline-flex items-center p-1 bg-slate-200/75 rounded-lg self-start">
          <button
            type="button"
            onClick={() => setRoleMode('receptionist')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              roleMode === 'receptionist'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Receptionist Desk
          </button>
          <button
            type="button"
            onClick={() => setRoleMode('guard')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              roleMode === 'guard'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Security Guard Gate
          </button>
        </div>
      </div>

      {/* Live Occupancy Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-lg p-4">
          <div className="text-xs text-slate-500">On-Site / Checked In</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-emerald-700 mt-1">
            {stats.inside}
          </div>
          <div className="text-xs text-slate-500 mt-1">Active muster headcount</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-4">
          <div className="text-xs text-slate-500">Pre-Registered Queue</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-[#0F4C81] mt-1">
            {stats.expected}
          </div>
          <div className="text-xs text-slate-500 mt-1">Awaiting lobby QR scan</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-4">
          <div className="text-xs text-slate-500">Checked Out Today</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1">
            {stats.departed}
          </div>
          <div className="text-xs text-slate-500 mt-1">Credentials revoked</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-4">
          <div className="text-xs text-slate-500">Security Flags</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-red-700 mt-1">
            {stats.flagged}
          </div>
          <div className="text-xs text-slate-500 mt-1">Requires guard clearance</div>
        </div>
      </div>

      {/* QR Scanner & Search Bar */}
      <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <form onSubmit={handleQuickScan} className="lg:col-span-6 flex items-center gap-2">
            <div className="relative flex-1">
              <ScanLine className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Scan or enter QR Pass Code (e.g. SVMS-2026-7712)"
                value={scanInput}
                onChange={(e) => setScanInput(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-sm font-mono text-slate-900 bg-slate-50 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3B66] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Verify Scan
            </button>
          </form>

          <div className="lg:col-span-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 justify-end">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search name, company, host, plate..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
              />
            </div>
          </div>
        </div>

        {/* Segmented Status Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-1.5">
            {(['All', 'Pre-Registered', 'Checked In', 'Checked Out', 'Flagged'] as const).map(
              (status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    statusFilter === status
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {status}
                </button>
              )
            )}
          </div>

          <div className="text-xs text-slate-500">
            Showing <span className="font-mono font-semibold text-slate-800">{filteredVisitors.length}</span> records
            {piiMasked && ' · PII Masking Active'}
          </div>
        </div>

        {actionMessage && (
          <div
            className={`flex items-center gap-2 text-xs font-medium px-3 py-2 rounded-md border ${
              actionMessage.tone === 'ok'
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-amber-50 text-amber-800 border-amber-200'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{actionMessage.text}</span>
          </div>
        )}
      </div>

      {/* High-Density Visitor Operations Table */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">Pass Code</th>
                <th className="py-3 px-4">Visitor &amp; Organization</th>
                <th className="py-3 px-4">
                  {roleMode === 'guard' ? 'ID / Vehicle' : 'Host & Department'}
                </th>
                <th className="py-3 px-4">Authorized Zone</th>
                <th className="py-3 px-4">Schedule / In / Out</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {filteredVisitors.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-sm text-slate-500">
                    No visitor records match your current search or filter.
                  </td>
                </tr>
              ) : (
                filteredVisitors.map((visitor) => (
                  <tr key={visitor.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 font-mono text-xs font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                      {visitor.passCode}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-900">{visitor.fullName}</div>
                      <div className="text-xs text-slate-500">
                        {visitor.organization} · {maskValue(visitor.phone, piiMasked)}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      {roleMode === 'guard' ? (
                        <div>
                          <div className="font-mono text-xs text-slate-800 tabular-nums">
                            ID: {maskValue(visitor.idNumber, piiMasked)}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            {visitor.vehiclePlate ? `Plate: ${visitor.vehiclePlate}` : 'Pedestrian Entry'}
                          </div>
                        </div>
                      ) : (
                        <div>
                          <div className="font-medium text-slate-900">{visitor.hostName}</div>
                          <div className="text-xs text-slate-500">{visitor.hostDepartment}</div>
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-700 whitespace-nowrap">
                      {visitor.accessZone}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-slate-700 tabular-nums whitespace-nowrap">
                      <div>Sched {visitor.scheduledTime}</div>
                      <div className="text-slate-500">
                        In {visitor.checkInTime ?? '--:--'} · Out {visitor.checkOutTime ?? '--:--'}
                      </div>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className={`text-xs ${statusTextClass(visitor.status)}`}>
                        {visitor.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5 justify-end">
                        {(visitor.status === 'Pre-Registered' || visitor.status === 'Flagged') && (
                          <button
                            type="button"
                            onClick={() => {
                              onCheckIn(visitor.id);
                              setActionMessage({
                                text: `${visitor.fullName} checked in (${visitor.passCode}).`,
                                tone: 'ok',
                              });
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded transition-colors cursor-pointer"
                          >
                            <LogIn className="w-3.5 h-3.5" />
                            <span>Check In</span>
                          </button>
                        )}
                        {visitor.status === 'Checked In' && (
                          <button
                            type="button"
                            onClick={() => {
                              onCheckOut(visitor.id);
                              setActionMessage({
                                text: `${visitor.fullName} checked out and credential revoked.`,
                                tone: 'ok',
                              });
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-900 rounded transition-colors cursor-pointer"
                          >
                            <LogOut className="w-3.5 h-3.5" />
                            <span>Check Out</span>
                          </button>
                        )}
                        {roleMode === 'receptionist' ? (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                onPrintBadge(visitor.id);
                                setActionMessage({
                                  text: `Thermal badge sent to Brother QL-820NWB for ${visitor.fullName}.`,
                                  tone: 'ok',
                                });
                              }}
                              title="Print Thermal Badge"
                              className="inline-flex items-center gap-1 px-2 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded transition-colors cursor-pointer"
                            >
                              <Printer className="w-3.5 h-3.5" />
                              <span>{visitor.badgePrinted ? 'Reprint' : 'Badge'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleNotifyHost(visitor)}
                              title="Notify Host"
                              className="inline-flex items-center gap-1 px-2 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded transition-colors cursor-pointer"
                            >
                              <BellRing className="w-3.5 h-3.5" />
                              <span>Notify</span>
                            </button>
                          </>
                        ) : (
                          visitor.status !== 'Flagged' &&
                          visitor.status !== 'Checked Out' && (
                            <button
                              type="button"
                              onClick={() => {
                                onFlagVisitor(visitor.id);
                                setActionMessage({
                                  text: `Security flag placed on ${visitor.fullName}. Gate access suspended.`,
                                  tone: 'warn',
                                });
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded transition-colors cursor-pointer"
                            >
                              <ShieldAlert className="w-3.5 h-3.5" />
                              <span>Flag</span>
                            </button>
                          )
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
