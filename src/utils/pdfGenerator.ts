import { jsPDF } from 'jspdf';
import {
  FOUNDER_INFO,
  PRICING_TIERS,
  PROPOSAL_CHAPTERS,
  ROADMAP_PHASES,
  STARTUP_BUDGET_ITEMS,
} from '../data/proposalData';

export function generateProjectProposalPdf(): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 18;
  const contentWidth = pageWidth - marginX * 2;
  let y = 20;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageHeight - 20) {
      doc.addPage();
      y = 22;
      drawRunningHeader();
    }
  };

  const drawRunningHeader = () => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    doc.text('SMART VISITOR MANAGEMENT SYSTEM — EXECUTIVE PROPOSAL', marginX, 12);
    doc.text(`Project Founder: ${FOUNDER_INFO.name}`, pageWidth - marginX, 12, { align: 'right' });
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.3);
    doc.line(marginX, 14.5, pageWidth - marginX, 14.5);
  };

  // --- COVER PAGE ---
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, pageWidth, 82, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(148, 163, 184);
  doc.text('COMPLETE BUSINESS & TECHNICAL PROPOSAL', marginX, 24);

  doc.setFontSize(24);
  doc.setTextColor(255, 255, 255);
  doc.text('SMART VISITOR', marginX, 38);
  doc.text('MANAGEMENT SYSTEM', marginX, 48);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(203, 213, 225);
  const taglineLines = doc.splitTextToSize(FOUNDER_INFO.tagline, contentWidth);
  doc.text(taglineLines, marginX, 59);

  // Founder Block
  y = 96;
  doc.setDrawColor(226, 232, 240);
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(marginX, y, contentWidth, 30, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text('PROJECT FOUNDER & LEAD SYSTEMS ARCHITECT', marginX + 6, y + 9);

  doc.setFontSize(14);
  doc.setTextColor(15, 23, 42);
  doc.text(FOUNDER_INFO.name, marginX + 6, y + 17);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `${FOUNDER_INFO.email}  |  ${FOUNDER_INFO.documentDate}  |  ${FOUNDER_INFO.headquarters}`,
    marginX + 6,
    y + 24
  );

  // Document Contents Index on Cover
  y = 140;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(15, 23, 42);
  doc.text('Proposal Scope & Document Contents', marginX, y);
  y += 6;
  doc.setDrawColor(15, 76, 129);
  doc.setLineWidth(0.6);
  doc.line(marginX, y, marginX + 36, y);
  y += 9;

  PROPOSAL_CHAPTERS.forEach((chapter) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 76, 129);
    doc.text(chapter.number, marginX, y);

    doc.setTextColor(15, 23, 42);
    doc.text(chapter.title, marginX + 9, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    const subLines = doc.splitTextToSize(chapter.subtitle, contentWidth - 9);
    doc.text(subLines, marginX + 9, y + 4.5);

    y += 6 + subLines.length * 4.2 + 2.5;
  });

  // Key Summary Strip at Bottom of Cover
  y = 252;
  doc.setDrawColor(226, 232, 240);
  doc.line(marginX, y, pageWidth - marginX, y);
  y += 8;
  const coverStats = [
    { label: 'Target Check-In', value: '< 18 Seconds' },
    { label: 'Initial CapEx', value: '$24,500 USD' },
    { label: 'Projected Break-Even', value: 'Month 11' },
    { label: 'Year 3 ARR Target', value: '$420,000 USD' },
  ];
  const colW = contentWidth / 4;
  coverStats.forEach((stat, idx) => {
    const xPos = marginX + idx * colW;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    doc.text(stat.label, xPos, y);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text(stat.value, xPos, y + 6);
  });

  // --- DETAILED CHAPTERS ---
  doc.addPage();
  y = 22;
  drawRunningHeader();

  PROPOSAL_CHAPTERS.forEach((chapter) => {
    ensureSpace(52);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 76, 129);
    doc.text(`SECTION ${chapter.number}`, marginX, y);
    y += 5.5;

    doc.setFontSize(14);
    doc.setTextColor(15, 23, 42);
    doc.text(chapter.title, marginX, y);
    y += 6;

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9.5);
    doc.setTextColor(71, 85, 105);
    const subLines = doc.splitTextToSize(chapter.subtitle, contentWidth);
    doc.text(subLines, marginX, y);
    y += subLines.length * 4.5 + 3;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(30, 41, 59);
    const summaryLines = doc.splitTextToSize(chapter.summary, contentWidth);
    ensureSpace(summaryLines.length * 4.8 + 14);
    doc.text(summaryLines, marginX, y);
    y += summaryLines.length * 4.8 + 4;

    chapter.keyPoints.forEach((point) => {
      const pointLines = doc.splitTextToSize(point, contentWidth - 6);
      ensureSpace(pointLines.length * 4.6 + 3);
      doc.setFillColor(15, 76, 129);
      doc.circle(marginX + 1.5, y - 1.2, 0.9, 'F');
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(51, 65, 85);
      doc.text(pointLines, marginX + 5.5, y);
      y += pointLines.length * 4.6 + 2;
    });

    // Inline Metrics Strip
    ensureSpace(18);
    y += 2;
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.rect(marginX, y, contentWidth, 13, 'FD');
    const mCol = contentWidth / chapter.metrics.length;
    chapter.metrics.forEach((metric, mIdx) => {
      const mx = marginX + 4 + mIdx * mCol;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text(metric.label, mx, y + 4.8);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(15, 23, 42);
      doc.text(metric.value, mx, y + 9.8);
    });
    y += 21;
  });

  // --- STARTUP BUDGET TABLE ---
  ensureSpace(75);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(15, 23, 42);
  doc.text('Detailed Startup Budget Breakdown', marginX, y);
  y += 6;

  doc.setFillColor(15, 23, 42);
  doc.rect(marginX, y, contentWidth, 8, 'F');
  doc.setFontSize(8.5);
  doc.setTextColor(255, 255, 255);
  doc.text('Allocation Category', marginX + 3, y + 5.3);
  doc.text('Timeline', marginX + 108, y + 5.3);
  doc.text('Amount (USD)', pageWidth - marginX - 3, y + 5.3, { align: 'right' });
  y += 8;

  let totalBudget = 0;
  STARTUP_BUDGET_ITEMS.forEach((item, idx) => {
    totalBudget += item.amount;
    ensureSpace(11);
    if (idx % 2 === 1) {
      doc.setFillColor(248, 250, 252);
      doc.rect(marginX, y, contentWidth, 10, 'F');
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(15, 23, 42);
    doc.text(item.category, marginX + 3, y + 4.2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(item.description, marginX + 3, y + 8.2);

    doc.setFontSize(8.5);
    doc.setTextColor(51, 65, 85);
    doc.text(item.phase, marginX + 108, y + 5.8);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text(`$${item.amount.toLocaleString()}`, pageWidth - marginX - 3, y + 5.8, { align: 'right' });

    doc.setDrawColor(226, 232, 240);
    doc.line(marginX, y + 10, pageWidth - marginX, y + 10);
    y += 10;
  });

  doc.setFillColor(241, 245, 249);
  doc.rect(marginX, y, contentWidth, 9, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(15, 23, 42);
  doc.text('Total Initial Capital Requirement', marginX + 3, y + 6);
  doc.text(`$${totalBudget.toLocaleString()} USD`, pageWidth - marginX - 3, y + 6, { align: 'right' });
  y += 16;

  // --- COMMERCIAL PRICING TIERS ---
  ensureSpace(62);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(15, 23, 42);
  doc.text('SaaS Commercial Tiers & Revenue Model', marginX, y);
  y += 7;

  const tierWidth = (contentWidth - 6) / 3;
  PRICING_TIERS.forEach((tier, idx) => {
    const tx = marginX + idx * (tierWidth + 3);
    doc.setDrawColor(203, 213, 225);
    doc.setFillColor(255, 255, 255);
    doc.rect(tx, y, tierWidth, 48, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 76, 129);
    doc.text(tier.name, tx + 3.5, y + 6.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(15, 23, 42);
    doc.text(`$${tier.monthlyPrice}/mo`, tx + 3.5, y + 13.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(`Onboarding: $${tier.setupFee}`, tx + 3.5, y + 18.5);

    let ly = y + 24;
    tier.limits.forEach((lim) => {
      const lLines = doc.splitTextToSize(`• ${lim}`, tierWidth - 7);
      doc.setFontSize(7.5);
      doc.setTextColor(51, 65, 85);
      doc.text(lLines, tx + 3.5, ly);
      ly += lLines.length * 3.4 + 1;
    });
  });
  y += 56;

  // --- ROADMAP SUMMARY ---
  ensureSpace(65);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(15, 23, 42);
  doc.text('12-Month Development Roadmap & Expansion Strategy', marginX, y);
  y += 7;

  ROADMAP_PHASES.forEach((phase) => {
    ensureSpace(24);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 76, 129);
    doc.text(`${phase.phase} (${phase.window}) — ${phase.title}`, marginX, y);
    y += 4.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(51, 65, 85);
    doc.text(phase.deliverables.join('  |  '), marginX, y, { maxWidth: contentWidth });
    const dLines = doc.splitTextToSize(phase.deliverables.join('  ·  '), contentWidth);
    doc.text(dLines, marginX, y);
    y += dLines.length * 4 + 1.5;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(22, 163, 74);
    doc.text(`Target Milestone: ${phase.milestone}`, marginX, y);
    y += 7;
  });

  // Page Footer Numbers
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `Smart Visitor Management System  ·  Project Founder: ${FOUNDER_INFO.name}`,
      marginX,
      pageHeight - 9
    );
    doc.text(`Page ${p} of ${totalPages}`, pageWidth - marginX, pageHeight - 9, {
      align: 'right',
    });
  }

  doc.save('Smart_Visitor_Management_System_Proposal_Nayituriki_Emmanuel.pdf');
}
