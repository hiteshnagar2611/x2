
import React, { ReactNode } from 'react';
import { LoadingSpinner, AlertTriangleIcon } from './icons';

interface DashboardCardProps {
  title: string;
  icon: ReactNode;
  isLoading: boolean;
  error: string | null;
  children: ReactNode;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, icon, isLoading, error, children }) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl shadow-lg h-full flex flex-col">
      <div className="flex items-center p-4 border-b border-slate-700">
        <span className="text-cyan-400 mr-3">{icon}</span>
        <h2 className="text-lg font-semibold text-white">{title}</h2>
      </div>
      <div className="p-4 flex-grow relative min-h-[200px]">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-800/30 rounded-b-xl">
            <LoadingSpinner />
          </div>
        )}
        {error && !isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-red-400">
            <AlertTriangleIcon className="h-8 w-8 mb-2" />
            <p className="font-semibold">Failed to load data</p>
            <p className="text-sm text-slate-400">{error}</p>
          </div>
        )}
        {!isLoading && !error && children}
      </div>
    </div>
  );
};

export default DashboardCard;
