import type { ReactNode } from 'react';

interface ChartCardProps {
  title: string;
  children: ReactNode;
}

export function ChartCard({ title, children }: ChartCardProps) {
  return (
    <div className="chart-card">
      <div className="chart-title">{title}</div>
      <div className="chart-container">{children}</div>
    </div>
  );
}
