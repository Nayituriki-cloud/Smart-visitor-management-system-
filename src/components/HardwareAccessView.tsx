import React, { useState } from 'react';
import { Lock, Unlock, Zap, CheckCircle2, AlertTriangle } from 'lucide-react';
import { HardwareDevice } from '../data/proposalData';

interface HardwareAccessViewProps {
  devices: HardwareDevice[];
  emergencyLockdown: boolean;
  onToggleLockdown: () => void;
  onTriggerDevice: (deviceId: string, action: 'unlock' | 'lock' | 'pulse') => void;
}

const ZONE_MATRIX = [
  {
    zone: 'Zone A · Main Lobby',
    hardware: 'Speed-Gate Lane A + Reception Kiosk',
    authMethod: 'Signed QR / Guest Pass',
    escortRequired: 'No',
    failSafe: '72h Edge Cache',
  },
  {
    zone: 'Zone B · Executive Suites',
    hardware: 'Destination Elevator Dispatch + Smart Lock',
    authMethod: 'QR + Host Approval',
    escortRequired: 'Recommended',
    failSafe: 'Fail-Secure Maglock',
  },
  {
    zone: 'Zone C · Server & R&D Lab',
    hardware: 'HID Signo 40 OSDP v2 + Mantrap',
    authMethod: 'QR + Guard National ID Check',
    escortRequired: 'Mandatory Escort',
    failSafe: 'Dual-Auth Locked',
  },
  {
    zone: 'Zone D · Logistics Bay',
    hardware: 'ANPR Camera + MQTT Boom Barrier',
    authMethod: 'Registered Plate + QR',
    escortRequired: 'Loading Marshal',
    failSafe: 'Manual Guard Key',
  },
];

export const HardwareAccessView: React.FC<HardwareAccessViewProps> = ({
  devices,
  emergencyLockdown,
  onToggleLockdown,
  onTriggerDevice,
}) => {
  const [feedback, setFeedback] = useState<string>('');

  const handleAction = (device: HardwareDevice, action: 'unlock' | 'lock' | 'pulse') => {
    onTriggerDevice(device.id, action);
    const label =
      action === 'unlock'
        ? `Unlocked ${device.name} via ${device.protocol}.`
        : action === 'lock'
        ? `Locked ${device.name} perimeter state.`
        : `Sent test actuation pulse to ${device.name} (< 350ms).`;
    setFeedback(label);
  };

  const stateColor = (state: HardwareDevice['state']) => {
    switch (state) {
      case 'Online':
        return 'text-emerald-700 font-semibold';
      case 'Standby':
        return 'text-[#0F4C81] font-semibold';
      case 'Locked':
        return 'text-amber-700 font-semibold';
      case 'Alert':
        return 'text-red-700 font-semibold';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">
            Access Control &amp; Hardware Integration
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Direct orchestration of OSDP v2 readers, optical speed-gate turnstiles, thermal badge printers, and MQTT perimeter relays.
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleLockdown}
          className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            emergencyLockdown
              ? 'bg-emerald-700 hover:bg-emerald-800 text-white'
              : 'bg-red-700 hover:bg-red-800 text-white'
          }`}
        >
          {emergencyLockdown ? (
            <>
              <Unlock className="w-4 h-4 shrink-0" />
              <span>Release Emergency Lockdown</span>
            </>
          ) : (
            <>
              <Lock className="w-4 h-4 shrink-0" />
              <span>Trigger Emergency Lockdown</span>
            </>
          )}
        </button>
      </div>

      {emergencyLockdown && (
        <div className="flex items-center gap-2.5 text-xs font-semibold text-red-800 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>
            FACILITY LOCKDOWN ACTIVE: All visitor turnstiles and zone locks are forced to Locked state. Only fire-exit egress remains free.
          </span>
        </div>
      )}

      {feedback && !emergencyLockdown && (
        <div className="flex items-center gap-2 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-2.5">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {/* Hardware Endpoints Table */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-900">Connected Edge Controllers &amp; Terminals</h2>
          <span className="text-xs text-slate-500 font-mono">
            {devices.length} Endpoints · OSDP / MQTT / IPP
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">Device ID</th>
                <th className="py-3 px-4">Hardware Endpoint</th>
                <th className="py-3 px-4">Protocol</th>
                <th className="py-3 px-4">Last Access Event</th>
                <th className="py-3 px-4 text-right">Today</th>
                <th className="py-3 px-4">State</th>
                <th className="py-3 px-4 text-right">Controls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {devices.map((device) => (
                <tr key={device.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-mono text-xs font-semibold text-slate-900 whitespace-nowrap">
                    {device.id}
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-semibold text-slate-900">{device.name}</div>
                    <div className="text-xs text-slate-500">
                      {device.model} · {device.location}
                    </div>
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-700 whitespace-nowrap">
                    {device.protocol}
                  </td>
                  <td className="py-3 px-4">
                    <div className="text-xs text-slate-800">{device.lastEvent}</div>
                    <div className="font-mono text-xs text-slate-500 tabular-nums">
                      {device.lastEventTime}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums">
                    {device.throughputToday}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className={`text-xs ${stateColor(device.state)}`}>
                      {device.state}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleAction(device, 'pulse')}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded transition-colors cursor-pointer"
                      >
                        <Zap className="w-3.5 h-3.5" />
                        <span>Pulse</span>
                      </button>
                      {device.state === 'Locked' ? (
                        <button
                          type="button"
                          onClick={() => handleAction(device, 'unlock')}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded transition-colors cursor-pointer"
                        >
                          <Unlock className="w-3.5 h-3.5" />
                          <span>Unlock</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleAction(device, 'lock')}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded transition-colors cursor-pointer"
                        >
                          <Lock className="w-3.5 h-3.5" />
                          <span>Lock</span>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Zone Permission Architecture Table */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200">
          <h2 className="text-sm font-semibold text-slate-900">
            Physical Access Zone Policy Matrix
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Defines credential rules, escort mandates, and offline fail-safe modes per building perimeter.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">Access Zone</th>
                <th className="py-3 px-4">Hardware Stack</th>
                <th className="py-3 px-4">Verification Rule</th>
                <th className="py-3 px-4">Escort Policy</th>
                <th className="py-3 px-4">Offline Behavior</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {ZONE_MATRIX.map((row) => (
                <tr key={row.zone} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-semibold text-slate-900">{row.zone}</td>
                  <td className="py-3 px-4 text-xs text-slate-700">{row.hardware}</td>
                  <td className="py-3 px-4 text-xs font-medium text-[#0F4C81]">{row.authMethod}</td>
                  <td className="py-3 px-4 text-xs text-slate-700">{row.escortRequired}</td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-700">{row.failSafe}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
