export type VisitorStatus = 'Pre-Registered' | 'Checked In' | 'Checked Out' | 'Flagged';

export interface VisitorRecord {
  id: string;
  passCode: string;
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  idNumber: string;
  hostName: string;
  hostDepartment: string;
  purpose: string;
  accessZone: 'Zone A · Main Lobby' | 'Zone B · Executive Suites' | 'Zone C · Server & R&D Lab' | 'Zone D · Logistics Bay';
  status: VisitorStatus;
  scheduledTime: string;
  checkInTime: string | null;
  checkOutTime: string | null;
  ndaSigned: boolean;
  badgePrinted: boolean;
  vehiclePlate?: string;
}

export interface HardwareDevice {
  id: string;
  name: string;
  model: string;
  location: string;
  protocol: string;
  state: 'Online' | 'Locked' | 'Standby' | 'Alert';
  lastEvent: string;
  lastEventTime: string;
  throughputToday: number;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  role: 'System' | 'Receptionist' | 'Security Guard' | 'Hardware Gate' | 'Privacy Policy';
  action: string;
  target: string;
  severity: 'Nominal' | 'Notice' | 'Restricted';
}

export interface ProposalChapter {
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  keyPoints: string[];
  metrics: { label: string; value: string }[];
}

export const FOUNDER_INFO = {
  name: 'Nayituriki Emmanuel',
  role: 'Project Founder & Lead Systems Architect',
  projectTitle: 'Smart Visitor Management System',
  tagline: 'End-to-End Digital Reception, QR Access Control, and Facility Security Platform',
  documentDate: 'December 2026',
  edition: 'Executive Business & Technical Proposal',
  email: 'emmanuelnayituriki993@gmail.com',
  headquarters: 'Kigali Innovation Hub · Scalable Enterprise Deployment',
};

export const PROPOSAL_CHAPTERS: ProposalChapter[] = [
  {
    number: '01',
    title: 'Executive Business & Technical Proposal',
    subtitle: 'Replacing manual paper logbooks with verifiable digital identity and instant perimeter visibility.',
    summary:
      'Commercial towers, ministries, hospitals, universities, and industrial campuses still rely on handwritten lobby ledgers that create 4–7 minute check-in bottlenecks, illegible audit trails, and zero real-time occupancy visibility during emergencies. The Smart Visitor Management System unifies cloud pre-registration, cryptographic QR credentials, guard verification, and turnstile hardware into a single zero-paper operational workflow.',
    keyPoints: [
      'Reduces average lobby check-in latency from 5.2 minutes to under 18 seconds via pre-issued dynamic QR passes.',
      'Provides instant emergency muster lists showing exact headcount and zone occupancy across multi-tenant buildings.',
      'Modular REST & MQTT microservices architecture built on React, TypeScript, PostgreSQL, and edge IoT gate controllers.',
    ],
    metrics: [
      { label: 'Target Check-In Speed', value: '18 sec' },
      { label: 'Paper Ledger Reduction', value: '100%' },
      { label: 'System Availability SLA', value: '99.95%' },
    ],
  },
  {
    number: '02',
    title: 'Visitor Registration & QR Code System',
    subtitle: 'Self-service pre-registration, host invitations, and HMAC-signed time-bound QR credentials.',
    summary:
      'Hosts schedule appointments in advance or walk-in guests complete registration on a lobby kiosk or mobile web portal. Upon approval, the system generates an encrypted, time-bound QR code containing a signed token (pass ID, permitted zones, validity window) delivered via email or SMS, eliminating duplicate data entry at the front desk.',
    keyPoints: [
      'Cryptographically signed QR payloads prevent screenshot reuse outside the scheduled 15-minute arrival window.',
      'Automatic digital NDA, safety briefing acknowledgment, and photo/ID capture prior to badge issuance.',
      'Walk-in kiosk mode supports QR scan-to-form or instant OCR national ID / passport prefill.',
    ],
    metrics: [
      { label: 'QR Validation Latency', value: '120 ms' },
      { label: 'Token Signature', value: 'HMAC-SHA256' },
      { label: 'Pass Delivery Channels', value: 'Email · SMS · Wallet' },
    ],
  },
  {
    number: '03',
    title: 'Security Guard & Receptionist Dashboards',
    subtitle: 'Dedicated role-based consoles tailored to front-desk hospitality and perimeter enforcement.',
    summary:
      'Receptionists and security guards share a synchronized live roster while operating views optimized for their responsibilities. Receptionists manage VIP arrivals, host notifications, and thermal badge printing, while security personnel execute ID verification, watchlist screening, vehicle plate logging, and gate override controls.',
    keyPoints: [
      'One-click check-in and check-out via handheld barcode/QR scanner, webcam scanner, or pass code lookup.',
      'Real-time host notification triggers via email, Slack, Teams, or SMS the moment a guest clears the lobby.',
      'Automatic overstay alerts when a visitor remains inside a restricted zone past scheduled departure.',
    ],
    metrics: [
      { label: 'Concurrent Desks', value: 'Unlimited' },
      { label: 'Overstay Alert Trigger', value: '+15 min' },
      { label: 'Role Isolation', value: 'RBAC Enforced' },
    ],
  },
  {
    number: '04',
    title: 'Visitor Check-In & Check-Out Lifecycle',
    subtitle: 'Closed-loop entry, zone tracking, badge expiry, and verified departure reconciliation.',
    summary:
      'Every visit follows an immutable state machine: Pre-Registered → Verified → Checked In → Checked Out. At departure, scanning the visitor badge at the exit turnstile or receptionist desk immediately revokes QR and RFID credentials, logs dwell duration, and updates building evacuation headcount.',
    keyPoints: [
      'Automated end-of-day reconciliation flags unclosed passes for security follow-up.',
      'Support for multi-day contractor passes with daily morning re-validation checkpoints.',
      'Instant temporary badge reprint and lost-badge instant revocation in a single action.',
    ],
    metrics: [
      { label: 'Credential Revocation', value: 'Immediate' },
      { label: 'Audit Retention', value: '365 Days' },
      { label: 'Badge Print Time', value: '2.4 sec' },
    ],
  },
  {
    number: '05',
    title: 'Access Control & Hardware Integration',
    subtitle: 'Direct orchestration of optical turnstiles, smart locks, RFID encoders, and elevator dispatch.',
    summary:
      'Rather than operating as an isolated software log, the platform connects directly to physical perimeter hardware over Wiegand, OSDP v2, TCP/IP relay controllers, and MQTT edge gateways. Each visitor QR pass grants access strictly to authorized turnstile lanes and destination elevator floors.',
    keyPoints: [
      'Optical speed-gate turnstiles unlock only when QR signature, schedule window, and host approval all validate true.',
      'Offline edge cache inside lobby controllers ensures uninterrupted gate validation during internet outages.',
      'Compatible with thermal badge printers (Zebra/Brother), 2D optical scanners, and Hikvision/ZKTeco/HID readers.',
    ],
    metrics: [
      { label: 'Hardware Protocols', value: 'OSDP · MQTT · Wiegand' },
      { label: 'Offline Fail-Safe', value: '72 hr Cache' },
      { label: 'Gate Actuation', value: '< 350 ms' },
    ],
  },
  {
    number: '06',
    title: 'Privacy & Cybersecurity Architecture',
    subtitle: 'Zero-trust transport, PII minimization, encryption at rest, and statutory retention controls.',
    summary:
      'Visitor registries hold sensitive personal identification data. The architecture enforces GDPR and Rwanda Law No. 058/2021 (Personal Data Protection and Privacy) principles through field-level encryption, strict role-based PII masking, tamper-evident audit logs, and automated anonymization schedules.',
    keyPoints: [
      'TLS 1.3 in transit and AES-256-GCM encryption at rest with customer-managed key rotation.',
      'Privacy screen masking prevents lobby bystanders or unauthorized roles from viewing national IDs or phone numbers.',
      'Automated data retention policies purge or anonymize personal details after 30, 90, or 365 days per compliance tier.',
    ],
    metrics: [
      { label: 'Encryption Standard', value: 'AES-256 + TLS 1.3' },
      { label: 'Compliance Alignment', value: 'GDPR · Law 058/2021' },
      { label: 'Audit Trail', value: 'Append-Only' },
    ],
  },
  {
    number: '07',
    title: 'Startup Budget & Revenue Model',
    subtitle: 'Lean $24,500 initial capital plan paired with recurring B2B SaaS and hardware deployment margins.',
    summary:
      'A disciplined initial capital outlay funds core platform engineering, pilot hardware kits, legal/cybersecurity certification, and commercial onboarding for the first 10 enterprise sites. Revenue combines predictable monthly SaaS subscriptions per lobby terminal with upfront hardware integration packages.',
    keyPoints: [
      'Three tiered SaaS plans: Standard Lobby ($79/mo), Enterprise Campus ($199/mo), and High-Security Government ($449/mo).',
      'Hardware Starter Kit (tablet kiosk, 2D QR scanner, thermal printer, relay controller) sold at $1,250 with 28% gross margin.',
      'Projected break-even at Month 11 with 32 active client buildings and 84% recurring software gross margin.',
    ],
    metrics: [
      { label: 'Initial Startup CapEx', value: '$24,500' },
      { label: 'SaaS Gross Margin', value: '84%' },
      { label: 'Projected Break-Even', value: 'Month 11' },
    ],
  },
  {
    number: '08',
    title: 'Development Roadmap & Expansion Strategy',
    subtitle: '12-month phased execution from MVP pilot to regional multi-tenant enterprise rollout.',
    summary:
      'Execution is structured across four 90-day milestones: Core Web & QR Engine (Q1), Hardware & Guard Console Pilots (Q2), Enterprise Compliance & Multi-Site Rollout (Q3), and East African Regional Expansion with Telecom/ID API integrations (Q4).',
    keyPoints: [
      'Phase 1 (Months 1–3): Registration portal, QR pass engine, receptionist console, and 2-building Kigali pilot.',
      'Phase 2 (Months 4–6): Turnstile OSDP/MQTT bridge, thermal badge printing, and offline edge sync.',
      'Phase 3–4 (Months 7–12): Multi-campus analytics, banking/ministry security audits, and expansion to Nairobi, Kampala, and Addis Ababa.',
    ],
    metrics: [
      { label: 'Pilot Launch', value: 'Month 3' },
      { label: 'Year 1 Target Sites', value: '35 Buildings' },
      { label: 'Year 3 ARR Target', value: '$420,000' },
    ],
  },
];

export const STARTUP_BUDGET_ITEMS = [
  { category: 'Software Engineering & Cloud Dev', description: 'Full-stack portal, QR engine, RBAC APIs & QA', phase: 'Months 1–4', amount: 8500 },
  { category: 'Pilot Hardware & IoT Kits (5 Sites)', description: '2D QR scanners, kiosk tablets, thermal printers, relay boards', phase: 'Months 2–5', amount: 5200 },
  { category: 'Cloud Infrastructure & Security Audit', description: 'Managed Postgres, VPC, TLS, penetration testing', phase: 'Months 1–12', amount: 3400 },
  { category: 'Legal, Data Privacy & IP Registration', description: 'Compliance filing, NDA templates, company licensing', phase: 'Months 1–3', amount: 2200 },
  { category: 'B2B Sales, Demos & Pilot Onboarding', description: 'Site surveys, installations, training manuals', phase: 'Months 3–9', amount: 3200 },
  { category: 'Operational Contingency Reserve', description: 'Hardware replacement buffer & working capital', phase: 'Reserve', amount: 2000 },
];

export const PRICING_TIERS = [
  {
    id: 'standard',
    audience: 'For single-lobby offices & clinics',
    name: 'Standard Lobby',
    monthlyPrice: 79,
    annualPrice: 69,
    setupFee: 350,
    limits: [
      '1 reception kiosk & 1,500 monthly visitors',
      'Email/SMS QR pass delivery & digital NDA',
      'Receptionist check-in/out & evacuation list',
      '90-day encrypted audit log retention',
    ],
  },
  {
    id: 'enterprise',
    audience: 'For corporate towers & universities',
    name: 'Enterprise Campus',
    monthlyPrice: 199,
    annualPrice: 169,
    setupFee: 850,
    limits: [
      'Up to 5 lobbies & unlimited monthly visitors',
      'Dual Receptionist + Security Guard consoles',
      'Turnstile, smart lock & thermal printer bridge',
      'Custom watchlist alerts & 365-day audit logs',
    ],
  },
  {
    id: 'government',
    audience: 'For ministries, banks & data centers',
    name: 'High-Security Facility',
    monthlyPrice: 449,
    annualPrice: 389,
    setupFee: 1800,
    limits: [
      'Unlimited gates, zones & multi-site command',
      'Offline 72-hour edge gate controller failover',
      'National ID OCR, vehicle plate & escort enforcement',
      'Dedicated tenant encryption keys & SLA 99.95%',
    ],
  },
];

export const ROADMAP_PHASES = [
  {
    phase: 'Phase 01',
    window: 'Months 1–3',
    title: 'Core Platform & QR MVP',
    deliverables: [
      'Visitor pre-registration web portal & host invite workflow',
      'HMAC-SHA256 QR pass generator and email/SMS dispatch',
      'Receptionist check-in/check-out dashboard & emergency roster',
      'Pilot deployment across 2 commercial buildings in Kigali',
    ],
    milestone: '2 Live Pilot Lobbies · < 20s Check-In Verified',
  },
  {
    phase: 'Phase 02',
    window: 'Months 4–6',
    title: 'Hardware Integration & Guard Ops',
    deliverables: [
      'MQTT / OSDP v2 edge bridge for optical speed-gate turnstiles',
      'Thermal visitor badge printer & 2D desk scanner drivers',
      'Dedicated Security Guard console with watchlist & vehicle logs',
      '72-hour offline edge cache for uninterrupted gate access',
    ],
    milestone: '10 Paying Sites · Hardware Kit Production Ready',
  },
  {
    phase: 'Phase 03',
    window: 'Months 7–9',
    title: 'Compliance, Analytics & Scale',
    deliverables: [
      'Independent penetration test & Law 058/2021 privacy certification',
      'Automated PII retention engine & multi-tenant occupancy reports',
      'Slack, Microsoft Teams & Active Directory host directory sync',
      'Channel partnerships with regional physical security integrators',
    ],
    milestone: '22 Active Buildings · Break-Even Run Rate Approached',
  },
  {
    phase: 'Phase 04',
    window: 'Months 10–12+',
    title: 'Regional East Africa Expansion',
    deliverables: [
      'Multi-currency billing & localized regulatory templates',
      'Enterprise deployments across Nairobi, Kampala, and Addis Ababa',
      'National ID / Passport OCR verification & elevator API dispatch',
      'Series-ready recurring telemetry targeting 120+ campuses by Year 3',
    ],
    milestone: '35+ Year 1 Sites · $420k ARR Trajectory by Year 3',
  },
];

export const INITIAL_VISITORS: VisitorRecord[] = [
  {
    id: 'VIS-1041',
    passCode: 'SVMS-2026-8419',
    fullName: 'Aline Uwimana',
    organization: 'Rwanda Development Partners',
    email: 'aline.uwimana@rdp.rw',
    phone: '+250 788 412 908',
    idNumber: '1199270048291014',
    hostName: 'Nayituriki Emmanuel',
    hostDepartment: 'Executive Architecture',
    purpose: 'Infrastructure Partnership Review',
    accessZone: 'Zone B · Executive Suites',
    status: 'Checked In',
    scheduledTime: '09:30',
    checkInTime: '09:24',
    checkOutTime: null,
    ndaSigned: true,
    badgePrinted: true,
    vehiclePlate: 'RAG 482 C',
  },
  {
    id: 'VIS-1042',
    passCode: 'SVMS-2026-3920',
    fullName: 'Jean-Claude Habimana',
    organization: 'Kigali Fiber Networks',
    email: 'jc.habimana@kfn.rw',
    phone: '+250 783 904 115',
    idNumber: '1198880031940221',
    hostName: 'Diane Mukamana',
    hostDepartment: 'Network Operations',
    purpose: 'Core Switch Maintenance',
    accessZone: 'Zone C · Server & R&D Lab',
    status: 'Checked In',
    scheduledTime: '10:00',
    checkInTime: '10:06',
    checkOutTime: null,
    ndaSigned: true,
    badgePrinted: true,
  },
  {
    id: 'VIS-1043',
    passCode: 'SVMS-2026-7712',
    fullName: 'Sarah Ndiaye',
    organization: 'East Africa Ventures',
    email: 's.ndiaye@eaventures.co.ke',
    phone: '+254 712 558 301',
    idNumber: 'PP-KE-8841209',
    hostName: 'Nayituriki Emmanuel',
    hostDepartment: 'Executive Architecture',
    purpose: 'Seed Investment Due Diligence',
    accessZone: 'Zone B · Executive Suites',
    status: 'Pre-Registered',
    scheduledTime: '14:00',
    checkInTime: null,
    checkOutTime: null,
    ndaSigned: true,
    badgePrinted: false,
  },
  {
    id: 'VIS-1044',
    passCode: 'SVMS-2026-5104',
    fullName: 'Patrick Mugisha',
    organization: 'SecureTech Hardware Ltd',
    email: 'p.mugisha@securetech.rw',
    phone: '+250 789 221 640',
    idNumber: '1199080054112008',
    hostName: 'Eric Nshimiyimana',
    hostDepartment: 'Facilities & Security',
    purpose: 'OSDP Turnstile Firmware Calibration',
    accessZone: 'Zone A · Main Lobby',
    status: 'Checked Out',
    scheduledTime: '08:15',
    checkInTime: '08:11',
    checkOutTime: '11:42',
    ndaSigned: true,
    badgePrinted: true,
    vehiclePlate: 'RAE 915 K',
  },
  {
    id: 'VIS-1045',
    passCode: 'SVMS-2026-6638',
    fullName: 'Chantal Ingabire',
    organization: 'Horizon Logistics',
    email: 'chingabire@horizonlog.rw',
    phone: '+250 782 119 470',
    idNumber: '1199570091283019',
    hostName: 'Eric Nshimiyimana',
    hostDepartment: 'Facilities & Security',
    purpose: 'Courier Freight Delivery',
    accessZone: 'Zone D · Logistics Bay',
    status: 'Pre-Registered',
    scheduledTime: '15:30',
    checkInTime: null,
    checkOutTime: null,
    ndaSigned: false,
    badgePrinted: false,
    vehiclePlate: 'RAF 207 B',
  },
];

export const INITIAL_HARDWARE: HardwareDevice[] = [
  {
    id: 'HW-GATE-01',
    name: 'Main Lobby Speed-Gate Lane A',
    model: 'ZKTeco SBTL-8000 Optical',
    location: 'Ground Floor · North Entrance',
    protocol: 'OSDP v2 / TCP Relay',
    state: 'Online',
    lastEvent: 'QR Pass SVMS-2026-8419 Granted',
    lastEventTime: '09:24:18',
    throughputToday: 142,
  },
  {
    id: 'HW-GATE-02',
    name: 'Server Lab Biometric & QR Lock',
    model: 'HID Signo 40 + Maglock',
    location: 'Level 3 · Zone C Entry',
    protocol: 'OSDP v2 Encrypted',
    state: 'Online',
    lastEvent: 'QR Pass SVMS-2026-3920 Granted',
    lastEventTime: '10:06:44',
    throughputToday: 29,
  },
  {
    id: 'HW-KIOSK-01',
    name: 'Self-Service Visitor Kiosk',
    model: '15.6" Touch + 2D Optical Imager',
    location: 'Ground Floor · Reception',
    protocol: 'HTTPS / WebSocket',
    state: 'Online',
    lastEvent: 'Digital NDA Signed (VIS-1041)',
    lastEventTime: '09:23:51',
    throughputToday: 38,
  },
  {
    id: 'HW-PRINT-01',
    name: 'Thermal Pass Badge Printer',
    model: 'Brother QL-820NWB Network',
    location: 'Reception Desk 01',
    protocol: 'IPP / Raw TCP 9100',
    state: 'Standby',
    lastEvent: 'Badge Printed (VIS-1042)',
    lastEventTime: '10:06:12',
    throughputToday: 34,
  },
  {
    id: 'HW-BARRIER-01',
    name: 'Logistics Bay Vehicle Boom',
    model: 'ANPR Camera + Relay Gate',
    location: 'Perimeter · Gate D',
    protocol: 'MQTT Edge Broker',
    state: 'Locked',
    lastEvent: 'Departure Logged (RAE 915 K)',
    lastEventTime: '11:42:05',
    throughputToday: 14,
  },
];

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'AUD-901',
    timestamp: '11:42:05',
    actor: 'Gate D Controller',
    role: 'Hardware Gate',
    action: 'Checked out visitor & revoked QR credential',
    target: 'Patrick Mugisha (SVMS-2026-5104)',
    severity: 'Nominal',
  },
  {
    id: 'AUD-902',
    timestamp: '10:06:44',
    actor: 'Guard Station 01',
    role: 'Security Guard',
    action: 'Verified National ID & unlocked Zone C Server Lab',
    target: 'Jean-Claude Habimana (SVMS-2026-3920)',
    severity: 'Restricted',
  },
  {
    id: 'AUD-903',
    timestamp: '09:24:18',
    actor: 'Reception Desk 01',
    role: 'Receptionist',
    action: 'Issued thermal badge & notified host Nayituriki Emmanuel',
    target: 'Aline Uwimana (SVMS-2026-8419)',
    severity: 'Nominal',
  },
  {
    id: 'AUD-904',
    timestamp: '08:00:00',
    actor: 'Retention Daemon',
    role: 'Privacy Policy',
    action: 'Anonymized 14 expired visitor PII records (>90 days)',
    target: 'Compliance Batch #2026-12-17',
    severity: 'Notice',
  },
];
