import React from 'react';
import { X } from 'lucide-react';
import { COLORS } from '../constants';

interface LeavesModalProps {
  onClose: () => void;
}

const LeavesModal: React.FC<LeavesModalProps> = ({ onClose }) => {
  const leaves = [
    { type: 'PT-Holiday', startDate: '25 Dec 2025', endDate: '25 Dec 2025', days: 1, status: 'Approved', reason: 'Christmas' },
    { type: 'PT-Sick', startDate: '10 Jan 2026', endDate: '11 Jan 2026', days: 2, status: 'Approved', reason: 'Flu' },
    { type: 'PT-AL(Annual Leave)', startDate: '20 Mar 2026', endDate: '24 Mar 2026', days: 3, status: 'Pending', reason: 'Personal Trip' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
        
        {/* Header */}
        <div 
          className="flex justify-between items-center px-4 py-3 text-white"
          style={{ backgroundColor: COLORS.primary }}
        >
          <h2 className="text-lg font-bold">Leave History</h2>
          <button onClick={onClose} className="hover:bg-white/20 p-1 rounded transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-4 flex-grow bg-gray-50">
          <div className="bg-white border border-gray-200 rounded shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-gray-700 border-b border-gray-200">
                    <th className="p-3 border-r font-semibold">Leave Type</th>
                    <th className="p-3 border-r font-semibold">Start Date</th>
                    <th className="p-3 border-r font-semibold">End Date</th>
                    <th className="p-3 border-r font-semibold text-center">Days</th>
                    <th className="p-3 border-r font-semibold text-center">Status</th>
                    <th className="p-3 font-semibold">Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {leaves.map((leave, idx) => (
                    <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="p-3 border-r">{leave.type}</td>
                      <td className="p-3 border-r">{leave.startDate}</td>
                      <td className="p-3 border-r">{leave.endDate}</td>
                      <td className="p-3 border-r text-center">{leave.days}</td>
                      <td className="p-3 border-r text-center">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${
                          leave.status === 'Approved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {leave.status}
                        </span>
                      </td>
                      <td className="p-3 text-gray-600">{leave.reason}</td>
                    </tr>
                  ))}
                  {leaves.length === 0 && (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-gray-500">No leave records found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
        {/* Footer info */}
         <div className="bg-gray-100 p-3 text-xs text-gray-500 border-t border-gray-200 text-right">
            Showing last 3 months
         </div>
      </div>
    </div>
  );
};

export default LeavesModal;