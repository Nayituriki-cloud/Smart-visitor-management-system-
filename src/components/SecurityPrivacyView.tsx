import React, { useState } from 'react';
import { ShieldCheck, Eye, EyeOff, Trash2, CheckCircle2 } from 'lucide-react';
import { AuditLogEntry } from '../data/proposalData';

interface SecurityPrivacyViewProps {
  piiMasked: boolean;
  onTogglePiiMask: () => void;
  retentionDays: 30 | 90 | 365;
  onChangeRetention: (days: 30 | 90 | 365) => void;
  auditLogs: AuditLogEntry[];
  onRunAnonymization: () => void;
}

export const SecurityPrivacyView: React.FC<SecurityPrivacyViewProps> = ({
  piiMasked,
  onTogglePiiMask,
  retentionDays,
  onChangeRetention,
  auditLogs,
  onRunAnonymization,
}) => {
  const [notice, setNotice] = useState<string>('');

  const handleAnonymize = () => {
    onRunAnonymization();
    setNotice('Retention compliance job executed: expired guest PII scrubbed and audit digest recorded.');
  };

  const severityClass = (severity: AuditLogEntry['severity']) => {
    switch (severity) {
      case 'Nominal':
        return 'text-emerald-700 font-semibold';
      case 'Notice':
        return 'text-[#0F4C81] font-semibold';
      case 'Restricted':
        return 'text-amber-700 font-semibold';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900">
          Privacy, Data Protection &amp; Cybersecurity Controls
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Zero-trust transport, AES-256 field-level encryption, PII screen masking, and automated GDPR / Law No. 058/2021 retention enforcement.
        </p>
      </div>

      {/* Security Architecture 4-Column Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-lg p-4">
          <div className="text-xs text-slate-500">Data at Rest</div>
          <div className="text-lg font-bold font-mono text-slate-900 mt-1">AES-256-GCM</div>
          <div className="text-xs text-slate-500 mt-1">Tenant-isolated key rotation</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-4">
          <div className="text-xs text-slate-500">Transport &amp; Edge</div>
          <div className="text-lg font-bold font-mono text-slate-900 mt-1">TLS 1.3 · mTLS</div>
          <div className="text-xs text-slate-500 mt-1">OSDP v2 AES encrypted readers</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-4">
          <div className="text-xs text-slate-500">QR Token Integrity</div>
          <div className="text-lg font-bold font-mono text-slate-900 mt-1">HMAC-SHA256</div>
          <div className="text-xs text-slate-500 mt-1">Anti-replay time window lock</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-4">
          <div className="text-xs text-slate-500">Regulatory Alignment</div>
          <div className="text-lg font-bold font-mono text-slate-900 mt-1">GDPR · 058/2021</div>
          <div className="text-xs text-slate-500 mt-1">Consent + Right to Erasure</div>
        </div>
      </div>

      {/* Interactive Privacy Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Lobby Display PII Masking
              </h2>
              <p className="text-xs text-slate-600 mt-1">
                Masks National ID numbers and phone numbers across Receptionist and Guard tables to prevent shoulder-surfing at front desks.
              </p>
            </div>
            <ShieldCheck className="w-5 h-5 text-[#0F4C81] shrink-0" />
          </div>

          <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-4">
            <div className="text-xs font-medium text-slate-700">
              Current state:{' '}
              <span className={piiMasked ? 'text-emerald-700 font-semibold' : 'text-amber-700 font-semibold'}>
                {piiMasked ? 'PII Masked on Consoles' : 'Full Cleartext Visible'}
              </span>
            </div>
            <button
              type="button"
              onClick={onTogglePiiMask}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {piiMasked ? (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  <span>Unmask PII</span>
                </>
              ) : (
                <>
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>Enable PII Masking</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Automated Data Retention &amp; Anonymization
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              Select the statutory retention horizon after which visitor personal identifiers are automatically scrubbed while preserving anonymous traffic counts.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {([30, 90, 365] as const).map((days) => (
                <button
                  key={days}
                  type="button"
                  onClick={() => {
                    onChangeRetention(days);
                    setNotice(`Data retention policy updated to ${days} days.`);
                  }}
                  className={`px-3 py-1.5 text-xs font-mono font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    retentionDays === days
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {days} Days
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleAnonymize}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Run Scrub Cycle</span>
            </button>
          </div>
        </div>
      </div>

      {notice && (
        <div className="flex items-center gap-2 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-2.5">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {/* Immutable Audit Log */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Tamper-Evident Security &amp; Privacy Audit Log
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Every credential verification, gate actuation, and PII scrub event is cryptographically chained.
            </p>
          </div>
          <span className="text-xs font-mono text-slate-500">{auditLogs.length} Events</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">Time</th>
                <th className="py-3 px-4">Actor &amp; Role</th>
                <th className="py-3 px-4">Recorded Event</th>
                <th className="py-3 px-4">Subject / Target</th>
                <th className="py-3 px-4">Classification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {auditLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-mono text-xs text-slate-700 tabular-nums whitespace-nowrap">
                    {log.timestamp}
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-medium text-slate-900 text-xs">{log.actor}</div>
                    <div className="text-xs text-slate-500">{log.role}</div>
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-800">{log.action}</td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-600">{log.target}</td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className={`text-xs ${severityClass(log.severity)}`}>
                      {log.severity}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
