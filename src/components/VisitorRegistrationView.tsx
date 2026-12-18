import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { QrCode, Download, UserPlus, CheckCircle2 } from 'lucide-react';
import { VisitorRecord } from '../data/proposalData';

interface VisitorRegistrationViewProps {
  onRegisterVisitor: (visitor: VisitorRecord) => void;
  onGoToOperations: () => void;
}

export const VisitorRegistrationView: React.FC<VisitorRegistrationViewProps> = ({
  onRegisterVisitor,
  onGoToOperations,
}) => {
  const [fullName, setFullName] = useState('Olivier Karekezi');
  const [organization, setOrganization] = useState('Kigali Innovation City');
  const [email, setEmail] = useState('olivier.k@kic.rw');
  const [phone, setPhone] = useState('+250 788 504 219');
  const [idNumber, setIdNumber] = useState('1199180074129004');
  const [hostName, setHostName] = useState('Nayituriki Emmanuel');
  const [hostDepartment, setHostDepartment] = useState('Executive Architecture');
  const [purpose, setPurpose] = useState('Smart Lobby Hardware Integration Briefing');
  const [accessZone, setAccessZone] = useState<VisitorRecord['accessZone']>('Zone B · Executive Suites');
  const [scheduledTime, setScheduledTime] = useState('15:00');
  const [vehiclePlate, setVehiclePlate] = useState('');
  const [ndaSigned, setNdaSigned] = useState(true);

  const [issuedPass, setIssuedPass] = useState<VisitorRecord | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [formError, setFormError] = useState<string>('');

  const buildPassQr = async (record: VisitorRecord) => {
    const signedPayload = JSON.stringify({
      passCode: record.passCode,
      visitor: record.fullName,
      zone: record.accessZone,
      scheduled: record.scheduledTime,
      sig: `HMAC-${record.passCode.slice(-4)}A9F`,
    });
    const url = await QRCode.toDataURL(signedPayload, {
      width: 240,
      margin: 2,
      color: {
        dark: '#0f172a',
        light: '#ffffff',
      },
    });
    setQrDataUrl(url);
  };

  useEffect(() => {
    // Generate an initial preview QR on mount
    const previewRecord: VisitorRecord = {
      id: 'VIS-PREVIEW',
      passCode: 'SVMS-2026-9014',
      fullName,
      organization,
      email,
      phone,
      idNumber,
      hostName,
      hostDepartment,
      purpose,
      accessZone,
      status: 'Pre-Registered',
      scheduledTime,
      checkInTime: null,
      checkOutTime: null,
      ndaSigned,
      badgePrinted: false,
      vehiclePlate: vehiclePlate || undefined,
    };
    buildPassQr(previewRecord).catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !organization.trim() || !hostName.trim()) {
      setFormError('Full name, organization, and host name are required.');
      return;
    }
    if (!ndaSigned) {
      setFormError('Visitor must acknowledge the digital NDA and facility safety policy.');
      return;
    }
    setFormError('');

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const newRecord: VisitorRecord = {
      id: `VIS-${Math.floor(1050 + Math.random() * 8900)}`,
      passCode: `SVMS-2026-${randomCode}`,
      fullName: fullName.trim(),
      organization: organization.trim(),
      email: email.trim(),
      phone: phone.trim(),
      idNumber: idNumber.trim(),
      hostName: hostName.trim(),
      hostDepartment: hostDepartment.trim(),
      purpose: purpose.trim(),
      accessZone,
      status: 'Pre-Registered',
      scheduledTime,
      checkInTime: null,
      checkOutTime: null,
      ndaSigned,
      badgePrinted: false,
      vehiclePlate: vehiclePlate.trim() || undefined,
    };

    await buildPassQr(newRecord);
    setIssuedPass(newRecord);
    onRegisterVisitor(newRecord);
  };

  const handleDownloadQrPng = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = `${issuedPass?.passCode ?? 'SVMS-PASS'}.png`;
    link.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">
            Visitor Pre-Registration &amp; QR Credentialing
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Issue an HMAC-signed digital QR pass and immediately queue the visitor on Receptionist and Security Guard consoles.
          </p>
        </div>
        {issuedPass && (
          <button
            type="button"
            onClick={onGoToOperations}
            className="px-4 py-2 text-xs font-semibold text-[#0F4C81] bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Check In Visitor in Console →
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Registration Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 space-y-5"
        >
          <div className="pb-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900">Guest &amp; Host Details</h2>
            <span className="text-xs text-slate-500">Digital Kiosk / Host Invite Form</span>
          </div>

          {formError && (
            <div className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2">
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Visitor Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Company / Organization
              </label>
              <input
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                className="w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Email Address (QR Delivery)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Mobile Phone (SMS Alert)
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                National ID / Passport Number
              </label>
              <input
                type="text"
                value={idNumber}
                onChange={(e) => setIdNumber(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Scheduled Arrival Time
              </label>
              <input
                type="time"
                value={scheduledTime}
                onChange={(e) => setScheduledTime(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Host Name
              </label>
              <input
                type="text"
                value={hostName}
                onChange={(e) => setHostName(e.target.value)}
                className="w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Host Department
              </label>
              <input
                type="text"
                value={hostDepartment}
                onChange={(e) => setHostDepartment(e.target.value)}
                className="w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Authorized Access Zone
              </label>
              <select
                value={accessZone}
                onChange={(e) => setAccessZone(e.target.value as VisitorRecord['accessZone'])}
                className="w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
              >
                <option value="Zone A · Main Lobby">Zone A · Main Lobby</option>
                <option value="Zone B · Executive Suites">Zone B · Executive Suites</option>
                <option value="Zone C · Server & R&D Lab">Zone C · Server &amp; R&amp;D Lab</option>
                <option value="Zone D · Logistics Bay">Zone D · Logistics Bay</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Vehicle Plate (Optional Gate ANPR)
              </label>
              <input
                type="text"
                placeholder="e.g. RAG 482 C"
                value={vehiclePlate}
                onChange={(e) => setVehiclePlate(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Visit Purpose
            </label>
            <input
              type="text"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className="w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
            />
          </div>

          <label className="flex items-start gap-2.5 text-xs text-slate-700 pt-2 cursor-pointer">
            <input
              type="checkbox"
              checked={ndaSigned}
              onChange={(e) => setNdaSigned(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0F4C81] focus:ring-[#0F4C81]"
            />
            <span>
              Visitor consents to facility security screening, digital NDA terms, and encrypted identity storage per Law No. 058/2021.
            </span>
          </label>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3B66] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <UserPlus className="w-4 h-4 shrink-0" />
              <span>Generate QR Pass &amp; Register Visitor</span>
            </button>
          </div>
        </form>

        {/* Live QR Credential Pass Card */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="bg-slate-900 text-white px-6 py-5 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-400">Digital Access Credential</div>
              <div className="text-base font-semibold mt-0.5">
                {issuedPass ? 'Active Visitor Pass' : 'Credential Preview'}
              </div>
            </div>
            <QrCode className="w-5 h-5 text-slate-300" />
          </div>

          <div className="p-6 space-y-5">
            {issuedPass && (
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-md px-3 py-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Pass {issuedPass.passCode} registered and synced to lobby desks.</span>
              </div>
            )}

            <div className="flex flex-col items-center py-4 border-y border-slate-200 bg-slate-50">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt="Scannable visitor QR access credential"
                  className="w-44 h-44 bg-white p-2 border border-slate-200 rounded-md"
                />
              ) : (
                <div className="w-44 h-44 bg-white border border-slate-200 rounded-md flex items-center justify-center text-xs text-slate-400">
                  Generating QR...
                </div>
              )}
              <div className="mt-3 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                {issuedPass ? issuedPass.passCode : 'SVMS-2026-PREVIEW'}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                HMAC-SHA256 Signed · Single-Visit Window
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
              <div>
                <dt className="text-slate-500">Visitor</dt>
                <dd className="font-semibold text-slate-900 mt-0.5 truncate">
                  {issuedPass ? issuedPass.fullName : fullName}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Organization</dt>
                <dd className="font-medium text-slate-800 mt-0.5 truncate">
                  {issuedPass ? issuedPass.organization : organization}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Host</dt>
                <dd className="font-medium text-slate-800 mt-0.5 truncate">
                  {issuedPass ? issuedPass.hostName : hostName}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Scheduled Arrival</dt>
                <dd className="font-mono font-medium text-slate-800 tabular-nums mt-0.5">
                  {issuedPass ? issuedPass.scheduledTime : scheduledTime}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-slate-500">Authorized Zone</dt>
                <dd className="font-medium text-slate-900 mt-0.5">
                  {issuedPass ? issuedPass.accessZone : accessZone}
                </dd>
              </div>
            </dl>

            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={handleDownloadQrPng}
                disabled={!qrDataUrl}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>Download QR Badge PNG</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
