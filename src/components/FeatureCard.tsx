import React from "react";

type Props = {
  title: string;
  desc: string;
  icon?: React.ReactNode;
};

export default function FeatureCard({ title, desc, icon }: Props) {
  return (
    <article
      tabIndex={0}
      className="group p-5 rounded-2xl bg-white shadow-sm hover:shadow-md transition transform hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-200"
      aria-labelledby={title.replace(/\s+/g, "-").toLowerCase()}
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 font-semibold text-lg shrink-0">
          {icon ?? (
            <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 2v20M2 12h20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </div>

        <div>
          <h4 id={title.replace(/\s+/g, "-").toLowerCase()} className="font-semibold text-slate-900">
            {title}
          </h4>
          <p className="text-sm text-slate-600 mt-1">{desc}</p>
        </div>
      </div>
    </article>
  );
}
