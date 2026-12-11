import React from 'react';
import { cn } from '../../lib/utils';

export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  children,
  ...props
}) => (
  <div
    className={cn('rounded-2xl border border-slate-200 bg-white p-6', className)}
    {...props}
  >
    {children}
  </div>
);
