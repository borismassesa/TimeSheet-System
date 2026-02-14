import React from 'react';
import { MOCK_SUMMARY, MOCK_WEEK_DATES, COLORS } from '../constants';
import { FileText } from 'lucide-react';

const SummaryTable: React.FC = () => {
  return (
    <div className="bg-white rounded shadow-sm border border-gray-200 mb-6 overflow-hidden">
      <div 
        className="px-4 py-2 flex items-center gap-2 text-white font-semibold text-sm"
        style={{ backgroundColor: COLORS.primary }}
      >
        <FileText size={16} />
        Timesheet Summary
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-xs text-center border-collapse">
          <thead>
            <tr className="bg-blue-50 text-gray-700 font-bold border-b border-gray-200">
              <th className="p-3 border-r border-gray-200">Employee ID(Old)</th>
              <th className="p-3 border-r border-gray-200">Employee ID(New)</th>
              <th className="p-3 border-r border-gray-200">Location</th>
              <th className="p-3 border-r border-gray-200 min-w-[200px]">Project</th>
              <th className="p-3 border-r border-gray-200">Status</th>
              <th className="p-3 border-r border-gray-200">Task Type</th>
              <th className="p-3 border-r border-gray-200">Task Category</th>
              <th className="p-3 border-r border-gray-200 bg-[#5B2D8E]/10">Total Efforts</th>
              {MOCK_WEEK_DATES.map((day, idx) => (
                <th key={idx} className="p-3 border-r border-gray-200 bg-gray-50">
                  <div className="whitespace-nowrap">{day.dayName}</div>
                  <div className="whitespace-nowrap font-normal">{day.date}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="text-gray-600 hover:bg-gray-50">
              <td className="p-3 border-r border-gray-200">{MOCK_SUMMARY.empIdOld}</td>
              <td className="p-3 border-r border-gray-200">{MOCK_SUMMARY.empIdNew}</td>
              <td className="p-3 border-r border-gray-200">{MOCK_SUMMARY.location}</td>
              <td className="p-3 border-r border-gray-200 text-left">{MOCK_SUMMARY.project}</td>
              <td className="p-3 border-r border-gray-200">
                <span className="text-green-600 font-bold">{MOCK_SUMMARY.status}</span>
              </td>
              <td className="p-3 border-r border-gray-200">{MOCK_SUMMARY.taskType}</td>
              <td className="p-3 border-r border-gray-200">{MOCK_SUMMARY.taskCategory}</td>
              <td className="p-3 border-r border-gray-200 bg-[#5B2D8E]/10 font-bold text-gray-800">
                {MOCK_SUMMARY.totalEfforts.toFixed(2)}
              </td>
              {MOCK_SUMMARY.dailyEfforts.map((effort, idx) => (
                <td key={idx} className="p-3 border-r border-gray-200">
                  {effort.toFixed(2)}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SummaryTable;