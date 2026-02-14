import React from 'react';
import { ChevronDown } from 'lucide-react';

interface FilterBarProps {
  onOpenMts: () => void;
  onOpenLeaves: () => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ onOpenMts, onOpenLeaves }) => {
  return (
    <div className="bg-white p-4 rounded shadow-sm border border-gray-200 mb-4">
      <div className="flex items-center gap-2 mb-4 text-gray-700 font-semibold text-sm">
        <span className="text-lg">Timesheet Entry</span>
      </div>
      
      {/* Responsive Grid: 1 col mobile, 2 cols tablet, 4 cols desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Year */}
        <div className="relative">
          <label className="block text-xs font-bold text-gray-700 mb-1">Year</label>
          <div className="relative">
            <select className="w-full border border-gray-300 rounded px-3 py-2 text-sm appearance-none focus:outline-none focus:border-purple-500 bg-white">
              <option>2026</option>
              <option>2025</option>
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
          </div>
        </div>

        {/* Month */}
        <div className="relative">
          <label className="block text-xs font-bold text-gray-700 mb-1">Month</label>
           <div className="relative">
            <select className="w-full border border-gray-300 rounded px-3 py-2 text-sm appearance-none focus:outline-none focus:border-purple-500 bg-white">
              <option>Feb</option>
              <option>Jan</option>
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
          </div>
        </div>

        {/* Weekend Date */}
        <div className="relative">
          <label className="block text-xs font-bold text-gray-700 mb-1">Weekend date</label>
           <div className="relative">
            <select className="w-full border border-gray-300 rounded px-3 py-2 text-sm appearance-none focus:outline-none focus:border-purple-500 bg-white">
              <option>08 Feb 2026</option>
              <option>01 Feb 2026</option>
            </select>
             <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
          </div>
        </div>

        {/* Employee */}
        <div className="relative">
          <label className="block text-xs font-bold text-gray-700 mb-1">Employee</label>
           <div className="relative">
            <select className="w-full bg-gray-100 border border-gray-300 rounded px-3 py-2 text-sm appearance-none focus:outline-none text-gray-600 cursor-not-allowed" disabled>
              <option>Boris Massesa - 123300</option>
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mt-4 border-b border-gray-200 pb-2 gap-3 sm:gap-0">
         <div className="flex gap-6 text-sm font-semibold">
            <button 
                onClick={onOpenMts}
                className="text-[#5B2D8E] border-b-2 border-[#5B2D8E] pb-2 px-1 hover:bg-purple-50 transition-colors"
            >
                MTS
            </button>
            <button 
                onClick={onOpenLeaves}
                className="text-gray-500 hover:text-[#5B2D8E] pb-2 px-1 hover:bg-gray-50 transition-colors"
            >
                View Leaves
            </button>
         </div>
         <div className="text-xs text-blue-600 font-medium">
            Submitted On: Feb 14 2026 3:30AM
         </div>
      </div>
    </div>
  );
};

export default FilterBar;