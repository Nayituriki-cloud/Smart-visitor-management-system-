import React, { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import {
  PRICING_TIERS,
  ROADMAP_PHASES,
  STARTUP_BUDGET_ITEMS,
} from '../data/proposalData';
import { generateProjectProposalPdf } from '../utils/pdfGenerator';

export const FinancialRoadmapView: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [clientSites, setClientSites] = useState<number>(35);
  const [hardwareKitsSold, setHardwareKitsSold] = useState<number>(18);

  const totalStartupCapex = useMemo(
    () => STARTUP_BUDGET_ITEMS.reduce((sum, item) => sum + item.amount, 0),
    []
  );

  // Blended ARPU assumes 55% Standard, 35% Enterprise, 10% High-Security
  const financialProjection = useMemo(() => {
    const standardCount = Math.round(clientSites * 0.55);
    const enterpriseCount = Math.round(clientSites * 0.35);
    const govCount = Math.max(0, clientSites - standardCount - enterpriseCount);

    const stdPrice = billingCycle === 'annual' ? 69 : 79;
    const entPrice = billingCycle === 'annual' ? 169 : 199;
    const govPrice = billingCycle === 'annual' ? 389 : 449;

    const mrr = standardCount * stdPrice + enterpriseCount * entPrice + govCount * govPrice;
    const arr = mrr * 12;
    const hardwareRevenue = hardwareKitsSold * 1250;
    const hardwareMargin = Math.round(hardwareRevenue * 0.28);
    const totalYearRevenue = arr + hardwareRevenue;

    return { mrr, arr, hardwareRevenue, hardwareMargin, totalYearRevenue };
  }, [clientSites, hardwareKitsSold, billingCycle]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">
            Startup Budget, Revenue Model &amp; Expansion Roadmap
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Capital allocation, interactive B2B SaaS + hardware revenue simulator, and 12-month execution roadmap.
          </p>
        </div>
        <button
          type="button"
          onClick={generateProjectProposalPdf}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3B66] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Download className="w-4 h-4 shrink-0" />
          <span>Export Financials in Project PDF</span>
        </button>
      </div>

      {/* Startup Budget Breakdown Table */}
      <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Startup Budget Allocation (Seed / Pilot Phase)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Lean capital structure covering engineering, 5 hardware pilot kits, compliance, and commercial launch.
            </p>
          </div>
          <div className="font-mono text-base font-bold text-slate-900 tabular-nums">
            Total: ${totalStartupCapex.toLocaleString()} USD
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="py-3 px-6">Budget Line Item</th>
                <th className="py-3 px-6">Scope &amp; Deliverables</th>
                <th className="py-3 px-6">Deployment Window</th>
                <th className="py-3 px-6 text-right">Allocation (USD)</th>
                <th className="py-3 px-6 text-right">Share</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {STARTUP_BUDGET_ITEMS.map((item) => {
                const pct = ((item.amount / totalStartupCapex) * 100).toFixed(1);
                return (
                  <tr key={item.category} className="hover:bg-slate-50">
                    <td className="py-3 px-6 font-semibold text-slate-900">{item.category}</td>
                    <td className="py-3 px-6 text-xs text-slate-600">{item.description}</td>
                    <td className="py-3 px-6 font-mono text-xs text-slate-700 whitespace-nowrap">
                      {item.phase}
                    </td>
                    <td className="py-3 px-6 text-right font-mono font-semibold text-slate-900 tabular-nums">
                      ${item.amount.toLocaleString()}
                    </td>
                    <td className="py-3 px-6 text-right font-mono text-xs text-slate-600 tabular-nums">
                      {pct}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Revenue Model & Pricing Tiers */}
      <section className="space-y-4">
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Revenue Model Simulator (SaaS + Hardware Kit)
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Adjust active client buildings and annual hardware deployments to model recurring revenue.
              </p>
            </div>

            <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg self-start">
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  billingCycle === 'monthly'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Monthly Billing
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('annual')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  billingCycle === 'annual'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Annual Contract
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-2">
                <span>Active Subscribed Buildings</span>
                <span className="font-mono font-bold text-slate-900 tabular-nums">
                  {clientSites} Buildings
                </span>
              </div>
              <input
                type="range"
                min={5}
                max={150}
                step={5}
                value={clientSites}
                onChange={(e) => setClientSites(Number(e.target.value))}
                className="w-full accent-[#0F4C81] cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-400 font-mono mt-1">
                <span>5</span>
                <span>35 (Year 1)</span>
                <span>120+ (Year 3)</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-2">
                <span>Hardware Starter Kits Deployed ($1,250 / kit)</span>
                <span className="font-mono font-bold text-slate-900 tabular-nums">
                  {hardwareKitsSold} Kits
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={80}
                step={2}
                value={hardwareKitsSold}
                onChange={(e) => setHardwareKitsSold(Number(e.target.value))}
                className="w-full accent-[#0F4C81] cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-400 font-mono mt-1">
                <span>0</span>
                <span>18 Kits</span>
                <span>80 Kits</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-5 border-t border-slate-200">
            <div>
              <div className="text-xs text-slate-500">Monthly Recurring (MRR)</div>
              <div className="text-xl font-bold font-mono tabular-nums text-slate-900 mt-1">
                ${financialProjection.mrr.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Annualized SaaS (ARR)</div>
              <div className="text-xl font-bold font-mono tabular-nums text-[#0F4C81] mt-1">
                ${financialProjection.arr.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Hardware Kit Revenue</div>
              <div className="text-xl font-bold font-mono tabular-nums text-slate-900 mt-1">
                ${financialProjection.hardwareRevenue.toLocaleString()}
              </div>
              <div className="text-xs text-slate-500 mt-0.5 font-mono tabular-nums">
                Gross margin: ${financialProjection.hardwareMargin.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Combined Annual Revenue</div>
              <div className="text-xl font-bold font-mono tabular-nums text-emerald-700 mt-1">
                ${financialProjection.totalYearRevenue.toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        {/* Commercial Tiers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PRICING_TIERS.map((tier) => {
            const price = billingCycle === 'annual' ? tier.annualPrice : tier.monthlyPrice;
            return (
              <div
                key={tier.id}
                className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="text-xs text-slate-500">{tier.audience}</div>
                  <h3 className="text-lg font-bold text-slate-900">{tier.name}</h3>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-bold font-mono tabular-nums text-slate-900">
                      ${price}
                    </span>
                    <span className="text-xs text-slate-500">/ lobby / month</span>
                  </div>
                  <div className="text-xs font-mono text-slate-600">
                    Onboarding &amp; Setup: ${tier.setupFee}
                  </div>
                  <ul className="space-y-2 pt-3 border-t border-slate-200 text-xs text-slate-700">
                    {tier.limits.map((lim) => (
                      <li key={lim} className="flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0F4C81] shrink-0" />
                        <span>{lim}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Development Roadmap & Expansion Strategy */}
      <section className="space-y-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            12-Month Development Roadmap &amp; Regional Expansion Strategy
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Phased delivery from Kigali pilot buildings to East African enterprise and government scale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ROADMAP_PHASES.map((item) => (
            <div
              key={item.phase}
              className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-semibold text-[#0F4C81]">{item.phase}</span>
                  <span className="font-mono text-slate-500">{item.window}</span>
                </div>
                <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                <ul className="space-y-1.5 text-sm text-slate-600">
                  {item.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-slate-200 text-xs font-medium text-emerald-700">
                Milestone: {item.milestone}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
