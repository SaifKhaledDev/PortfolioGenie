import React from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '../lib/utils';

const builderSteps = [
  { to: '/builder/personal-info', label: '1. Personal Info' },
  { to: '/builder/about-me', label: '2. About Me' },
  { to: '/builder/experience', label: '3. Experience' },
  { to: '/builder/projects', label: '4. Projects' },
  { to: '/builder/skills', label: '5. Skills' },
  { to: '/builder/contact', label: '6. Contact & Theme' },
];

export const BuilderTabs: React.FC = () => (
  <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4 text-sm">
    {builderSteps.map((step) => (
      <NavLink
        key={step.to}
        to={step.to}
        className={({ isActive }) =>
          cn(
            'rounded-lg px-3 py-1.5 transition-colors',
            isActive
              ? 'bg-violet-50 font-semibold text-violet-700'
              : 'text-slate-600 hover:bg-slate-100'
          )
        }
      >
        {step.label}
      </NavLink>
    ))}
  </div>
);
