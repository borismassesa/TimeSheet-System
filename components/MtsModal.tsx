import React from 'react';
import { X, Printer, FileSpreadsheet } from 'lucide-react';
import { COLORS } from '../constants';

interface MtsModalProps {
  onClose: () => void;
}

const MtsModal: React.FC<MtsModalProps> = ({ onClose }) => {
  const weeks = [
    { date: '01 Feb 2026', data: null },
    { 
      date: '08 Feb 2026', 
      data: [
        {
          project: 'REVEL - Strategy & Design Bench',
          status: 'Completed',
          hrType: 'Non Billable',
          taskType: 'NB-Training',
          taskName: 'Not Required',
          efforts: 40.00,
          days: [8.00, 8.00, 8.00, 8.00, 8.00, 0.00, 0.00],
          dates: ['Mon 2 Feb', 'Tue 3 Feb', 'Wed 4 Feb', 'Thu 5 Feb', 'Fri 6 Feb', 'Sat 7 Feb', 'Sun 8 Feb']
        }
      ]
    },
    { 
      date: '15 Feb 2026', 
      data: [
        {
          project: 'REVEL - Strategy & Design Bench',
          status: 'Completed',
          hrType: 'Non Billable',
          taskType: 'NB-Training',
          taskName: 'Not Required',
          efforts: 40.00,
          days: [8.00, 8.00, 8.00, 8.00, 8.00, 0.00, 0.00],
          dates: ['Mon 9 Feb', 'Tue 10 Feb', 'Wed 11 Feb', 'Thu 12 Feb', 'Fri 13 Feb', 'Sat 14 Feb', 'Sun 15 Feb']
        }
      ]
    },
    { date: '22 Feb 2026', data: null },
    { date: '28 Feb 2026', data: null },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-6xl max-h-[90vh] flex flex-col overflow-hidden">
        
        {/* Header */}
        <div 
          className="flex justify-between items-center px-4 py-3 text-white"
          style={{ backgroundColor: COLORS.primary }}
        >
          <h2 className="text-lg font-bold">MTS</h2>
          <button onClick={onClose} className="hover:bg-white/20 p-1 rounded transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Info Bar */}
        <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-gray-800">
            <div>
              <span className="font-bold">Employee: </span>
              Boris Massesa - 123300
            </div>
            <div>
              <span className="font-bold">Month: </span>
              February
            </div>
            <div>
              <span className="font-bold">Total Hours: </span>
              80.00
            </div>
          </div>
          <div className="flex gap-2">
             <button className="p-1.5 hover:bg-gray-200 rounded text-gray-600 border border-gray-300 bg-white" title="Print">
                <Printer size={20} />
             </button>
             <button className="p-1.5 hover:bg-green-100 rounded text-green-700 border border-gray-300 bg-white" title="Export Excel">
                <FileSpreadsheet size={20} />
             </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-4 flex-grow bg-gray-100 space-y-4">
          
          {weeks.map((week, idx) => (
            <div key={idx} className="bg-white border border-gray-300 rounded-sm shadow-sm">
              <div className="bg-gray-50 px-3 py-2 text-xs font-bold text-center border-b border-gray-200 text-gray-700">
                {week.date}
              </div>
              
              {!week.data ? (
                <div className="p-4 text-center text-sm text-gray-500 italic">
                  No Record Found
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse min-w-[1000px]">
                    <thead>
                      <tr className="bg-[#eaf4fc] text-gray-700 font-semibold border-b border-gray-200">
                         <th className="p-2 border-r w-48 text-center">Project Name</th>
                         <th className="p-2 border-r w-20 text-center">Status</th>
                         <th className="p-2 border-r w-24 text-center">HrsType</th>
                         <th className="p-2 border-r w-24 text-center">TaskType</th>
                         <th className="p-2 border-r w-24 text-center">TaskName</th>
                         <th className="p-2 border-r w-20 text-center">Efforts(Hrs.)</th>
                         {week.data[0].dates.map((d, i) => (
                           <th key={i} className="p-2 border-r w-16 text-center leading-tight">
                             {d.split(' ').slice(0, 1)}<br/>{d.split(' ').slice(1).join(' ')}
                           </th>
                         ))}
                         <th className="p-2 text-center">Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {week.data.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-gray-50 text-gray-700">
                          <td className="p-2 border-r border-gray-200">{row.project}</td>
                          <td className="p-2 border-r border-gray-200 text-center">{row.status}</td>
                          <td className="p-2 border-r border-gray-200 text-center">{row.hrType}</td>
                          <td className="p-2 border-r border-gray-200 text-center">{row.taskType}</td>
                          <td className="p-2 border-r border-gray-200 text-center">{row.taskName}</td>
                          <td className="p-2 border-r border-gray-200 text-center font-bold">{row.efforts.toFixed(2)}</td>
                          {row.days.map((val, dIdx) => (
                             <td key={dIdx} className="p-2 border-r border-gray-200 text-center">{val.toFixed(2)}</td>
                          ))}
                          <td className="p-2 text-center"></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default MtsModal;