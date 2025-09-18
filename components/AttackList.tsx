
import React from 'react';
import { CyberAttack } from '../types';

interface AttackListProps {
  attacks: CyberAttack[];
}

const AttackList: React.FC<AttackListProps> = ({ attacks }) => {
  if (attacks.length === 0) {
    return <p className="text-slate-400">No recent attacks found.</p>;
  }
  return (
    <div className="space-y-4">
      {attacks.map((attack, index) => (
        <div key={index} className="border-l-4 border-red-500 pl-4 py-1">
          <div className="flex justify-between items-baseline">
            <h3 className="font-semibold text-white">{attack.target}</h3>
            <span className="text-xs text-slate-400">{attack.date}</span>
          </div>
          <p className="text-sm text-red-300 font-medium mb-1">{attack.attack_type}</p>
          <p className="text-sm text-slate-300">{attack.summary}</p>
        </div>
      ))}
    </div>
  );
};

export default AttackList;
