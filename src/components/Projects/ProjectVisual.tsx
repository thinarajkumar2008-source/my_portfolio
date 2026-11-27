import React from 'react';
import { ProjectItem } from '../../data/portfolio';

interface ProjectVisualProps {
  project: ProjectItem;
  compact?: boolean;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ project, compact = false }) => {
  const heightClass = compact ? 'h-48' : 'h-60 sm:h-64';

  return (
    <div
      className={`relative ${heightClass} w-full overflow-hidden rounded-2xl border border-[#C9A24D]/30 bg-[#0F2238]`}
    >
      <div
        className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
        style={{
          background:
            'radial-gradient(circle at 22% 20%, rgba(23, 50, 74, 0.9) 0%, transparent 60%), radial-gradient(circle at 85% 80%, rgba(201, 162, 77, 0.14) 0%, transparent 55%), linear-gradient(145deg, #0F2238 0%, #0A1A2A 100%)',
        }}
      />

      <div className="subtle-grid-bg absolute inset-0 opacity-45" />

      {project.visualType === 'smartkart' && (
        <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="rounded-full border border-[#C9A24D]/45 bg-[#17324A] px-3 py-1 font-mono-code text-[10px] uppercase tracking-widest text-[#C9A24D]">
              POS // Retail Core
            </span>
            <span className="font-mono-code text-[11px] text-white/75">INVENTORY + BILLING</span>
          </div>

          <div className="my-auto grid grid-cols-3 gap-3">
            <div className="col-span-2 rounded-xl border border-[#C9A24D]/25 bg-[#0A1A2A]/90 p-3.5 transition-transform duration-500 group-hover:-translate-y-1">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="font-mono-code text-[10px] text-[#C9A24D]">CHECKOUT LEDGER</span>
                <span className="h-2 w-2 rounded-full bg-[#C9A24D]" />
              </div>
              <div className="mt-2.5 space-y-2">
                {['Catalog Sync', 'Cart Engine', 'Billing Flow'].map((row, idx) => (
                  <div key={row} className="flex items-center justify-between text-[11px]">
                    <span className="text-white">{row}</span>
                    <span className="h-1.5 w-14 overflow-hidden rounded-full bg-white/10">
                      <span
                        className="block h-full rounded-full bg-[#C9A24D]"
                        style={{ width: `${72 + idx * 10}%` }}
                      />
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[#C9A24D]/25 bg-[#17324A]/90 p-3 transition-transform duration-500 group-hover:translate-y-1">
              <span className="font-mono-code text-[9px] uppercase text-[#C9A24D]">Modules</span>
              <div className="space-y-1.5 font-mono-code text-[10px] text-white">
                <div className="rounded bg-[#0F2238] px-2 py-1">Billing</div>
                <div className="rounded bg-[#0F2238] px-2 py-1">Stock</div>
                <div className="rounded bg-[#C9A24D]/20 px-2 py-1 text-[#C9A24D]">Shop</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {project.visualType === 'artiva' && (
        <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="rounded-full border border-[#C9A24D]/45 bg-[#17324A] px-3 py-1 font-mono-code text-[10px] uppercase tracking-widest text-[#C9A24D]">
              3D Spatial Gallery
            </span>
            <span className="font-mono-code text-[11px] text-white/75">CURATED EXHIBITION</span>
          </div>

          <div className="relative my-auto flex items-center justify-center gap-4">
            <div className="h-28 w-20 -rotate-6 rounded-xl border border-[#C9A24D]/35 bg-[#17324A] p-2 shadow-2xl transition-transform duration-500 group-hover:-rotate-12 group-hover:-translate-x-1">
              <div className="h-full w-full rounded-lg border border-white/10 bg-[#0F2238]" />
            </div>
            <div className="z-10 h-32 w-24 rounded-xl border border-[#C9A24D]/70 bg-[#17324A] p-2.5 shadow-[0_16px_36px_rgba(4,3,7,0.45)] transition-transform duration-500 group-hover:scale-105">
              <div className="flex h-full w-full flex-col justify-between rounded-lg border border-[#C9A24D]/35 bg-[#0A1A2A] p-2">
                <div className="h-10 w-10 self-center rounded-full bg-[#C9A24D]/80" />
                <span className="font-mono-code text-[9px] text-center text-[#C9A24D]">
                  ARTIVA 3D
                </span>
              </div>
            </div>
            <div className="h-28 w-20 rotate-6 rounded-xl border border-[#C9A24D]/35 bg-[#17324A] p-2 shadow-2xl transition-transform duration-500 group-hover:rotate-12 group-hover:translate-x-1">
              <div className="h-full w-full rounded-lg border border-white/10 bg-[#0F2238]" />
            </div>
          </div>
        </div>
      )}

      {project.visualType === 'travelmind' && (
        <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="rounded-full border border-[#C9A24D]/45 bg-[#17324A] px-3 py-1 font-mono-code text-[10px] uppercase tracking-widest text-[#C9A24D]">
              Video Discovery AI
            </span>
            <span className="font-mono-code text-[11px] text-white/75">DESTINATION ENGINE</span>
          </div>

          <div className="my-auto rounded-xl border border-[#C9A24D]/25 bg-[#0A1A2A]/90 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-lg border border-[#C9A24D]/45 bg-[#17324A]">
                <div className="ml-0.5 h-0 w-0 border-y-[6px] border-l-[10px] border-y-transparent border-l-[#C9A24D]" />
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono-code text-white">
                  <span>Frame Landmark Extraction</span>
                  <span className="text-[#C9A24D]">AI</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-3/4 rounded-full bg-[#C9A24D] transition-all duration-700 group-hover:w-11/12" />
                </div>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {['Video Context', 'Destinations', 'Interactive Maps'].map((chip) => (
                <span
                  key={chip}
                  className="rounded-md border border-[#C9A24D]/25 bg-[#17324A] px-2.5 py-1 font-mono-code text-[10px] text-white"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {project.visualType === 'peerland' && (
        <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="rounded-full border border-[#C9A24D]/45 bg-[#17324A] px-3 py-1 font-mono-code text-[10px] uppercase tracking-widest text-[#C9A24D]">
              Campus Exchange Network
            </span>
            <span className="font-mono-code text-[11px] text-white/75">PEER-TO-PEER</span>
          </div>

          <div className="my-auto grid grid-cols-3 gap-2.5">
            {[
              { label: 'Textbooks', action: 'Borrow / Share' },
              { label: 'Calculators', action: 'Rent / Swap' },
              { label: 'Lab Gear', action: 'Exchange' },
            ].map((item, idx) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#C9A24D]/25 bg-[#0A1A2A]/90 p-3 text-center transition-transform duration-500 group-hover:-translate-y-1"
                style={{ transitionDelay: `${idx * 45}ms` }}
              >
                <div className="mx-auto mb-2 h-6 w-6 rounded-lg border border-[#C9A24D]/45 bg-[#17324A]" />
                <p className="font-display text-xs font-bold text-white">{item.label}</p>
                <p className="mt-0.5 font-mono-code text-[9px] text-[#C9A24D]">{item.action}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {project.visualType === 'floodwise' && (
        <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="rounded-full border border-[#C9A24D]/45 bg-[#17324A] px-3 py-1 font-mono-code text-[10px] uppercase tracking-widest text-[#C9A24D]">
              GIS // Flood Risk Model
            </span>
            <span className="font-mono-code text-[11px] text-white/75">DAM-BREAK ANALYSIS</span>
          </div>

          <div className="my-auto rounded-xl border border-[#C9A24D]/25 bg-[#0A1A2A]/90 p-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2 font-mono-code text-[10px]">
              <span className="text-[#C9A24D]">INUNDATION CONTOUR LAYERS</span>
              <span className="text-white/80">GIS SIM</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {['Breach Model', 'Surge Path', 'Risk Zones'].map((zone) => (
                <div
                  key={zone}
                  className="rounded-lg border border-white/10 bg-[#17324A] p-2.5 text-center transition-transform duration-500 group-hover:-translate-y-0.5"
                >
                  <div className="mx-auto mb-1.5 h-2 w-8 rounded-full bg-[#C9A24D]" />
                  <p className="font-mono-code text-[10px] text-white">{zone}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {project.visualType === 'evalsystem' && (
        <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="rounded-full border border-[#C9A24D]/45 bg-[#17324A] px-3 py-1 font-mono-code text-[10px] uppercase tracking-widest text-[#C9A24D]">
              JAVA JDBC // MYSQL
            </span>
            <span className="font-mono-code text-[11px] text-white/75">ACADEMIC LEDGER</span>
          </div>

          <div className="my-auto rounded-xl border border-[#C9A24D]/25 bg-[#0A1A2A]/90 p-4">
            <div className="grid grid-cols-2 gap-2.5 font-mono-code text-[10px]">
              {[
                { label: 'Student Records', value: 'Roster' },
                { label: 'Attendance', value: 'Tracker' },
                { label: 'CIA & ESE', value: 'Marks' },
                { label: 'GPA Engine', value: 'Auto Calc' },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded-lg border border-[#C9A24D]/25 bg-[#17324A] px-3 py-2"
                >
                  <span className="text-white">{row.label}</span>
                  <span className="text-[#C9A24D]">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
