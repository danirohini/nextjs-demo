import React from 'react';

type Props = {
  companies?: string[];
};

export default function PlacementPartners({
  companies = ['Infosys', 'Deloitte', 'IBM', 'TCS', 'Capgemini', 'Wipro'],
}: Props) {
  const loopCompanies = [...companies, ...companies];

  return (
    <div className="px-6 py-2 max-w-7xl mx-auto">
      <section className="rounded-[2rem] border border-[#1D4E89]/20 bg-gradient-to-br from-[#1D4E89]/10 to-[#1D4E89]/5 p-10 shadow-xl shadow-slate-900/5 dark:shadow-slate-950/40 backdrop-blur-xl">
        <div className="text-center mb-8">
          <p className="text-sm uppercase tracking-[0.3em] text-[#1D4E89] dark:text-[#F2C94C] mb-3">Placement Partners</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">Where our students are placed</h2>
          <p className="mt-3 text-slate-600 dark:text-white max-w-2xl mx-auto">
            Leading companies that hire IIIT Pune graduates, showcasing our strong industry connections.
          </p>
        </div>

        <div className="marquee-container">
          <div className="marquee">
            {loopCompanies.map((company, idx) => (
              <div
                key={`${company}-${idx}`}
                className="flex h-20 min-w-[10rem] items-center justify-center rounded-2xl border border-[#1D4E89]/30 bg-gradient-to-br from-[#1D4E89]/30 to-[#1D4E89]/10 text-center text-sm font-semibold text-white backdrop-blur-sm shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#1D4E89]/60 hover:shadow-md"
              >
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
