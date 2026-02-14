import React, { useState, useEffect } from 'react';
import { Settings, CheckSquare, Plus, Trash2 } from 'lucide-react';
import { COLORS, MOCK_WEEK_DATES, DROPDOWN_OPTIONS, INITIAL_ROWS } from '../constants';
import { TimesheetRow } from '../types';

const TimesheetEditor: React.FC = () => {
  const [rows, setRows] = useState<TimesheetRow[]>(INITIAL_ROWS);
  const [totals, setTotals] = useState<number[]>(new Array(7).fill(0));
  const [grandTotal, setGrandTotal] = useState<number>(0);

  // Calculate totals whenever rows change
  useEffect(() => {
    const newTotals = new Array(7).fill(0);
    let newGrandTotal = 0;

    rows.forEach(row => {
      row.hours.forEach((h, i) => {
        const val = Number(h) || 0;
        newTotals[i] += val;
        newGrandTotal += val;
      });
    });

    setTotals(newTotals);
    setGrandTotal(newGrandTotal);
  }, [rows]);

  const updateRow = (id: string, field: keyof TimesheetRow, value: any) => {
    setRows(prev => prev.map(row => 
      row.id === id ? { ...row, [field]: value } : row
    ));
  };

  const updateHours = (id: string, dayIndex: number, value: string) => {
    const numValue = parseFloat(value) || 0;
    setRows(prev => prev.map(row => {
      if (row.id === id) {
        const newHours = [...row.hours];
        newHours[dayIndex] = numValue;
        return { ...row, hours: newHours };
      }
      return row;
    }));
  };

  const addRow = () => {
    const newRow: TimesheetRow = {
      ...INITIAL_ROWS[0],
      id: Date.now().toString(),
      hours: [0, 0, 0, 0, 0, 0, 0],
      description: ''
    };
    setRows([...rows, newRow]);
  };

  const removeRow = (id: string) => {
    if (rows.length > 1) {
        setRows(rows.filter(r => r.id !== id));
    }
  };

  return (
    <div className="bg-white rounded shadow-sm border border-gray-200 mb-6 flex flex-col">
      <div 
        className="px-4 py-2 flex items-center gap-2 text-white font-semibold text-sm"
        style={{ backgroundColor: COLORS.primary }} // Use Primary Purple
      >
        <Settings size={16} />
        Fill Your Timesheet
      </div>

      {/* Horizontal Scroll Wrapper */}
      <div className="overflow-x-auto w-full pb-2">
        <table className="w-full text-xs text-left border-collapse min-w-[2400px]">
          <thead>
            <tr className="bg-blue-50 text-gray-700 border-b border-gray-200 h-10">
              <th className="p-2 border-r text-center w-10"><input type="checkbox" /></th>
              <th className="p-2 border-r min-w-[220px]">Project</th>
              <th className="p-2 border-r min-w-[140px]">Location</th>
              <th className="p-2 border-r min-w-[120px]">Hrs. Type</th>
              <th className="p-2 border-r min-w-[120px]">Task Type</th>
              <th className="p-2 border-r min-w-[200px]">Task Category</th>
              <th className="p-2 border-r min-w-[160px]">Task</th>
              <th className="p-2 border-r min-w-[160px]">Subtask</th>
              {MOCK_WEEK_DATES.map((day, idx) => (
                <th key={idx} className="p-2 border-r text-center min-w-[80px] bg-gray-50">
                  <div className="leading-tight">{day.dayName}</div>
                  <div className="leading-tight text-[10px]">{day.date}</div>
                </th>
              ))}
              <th className="p-2 border-r min-w-[80px] text-center font-bold">Total Hrs.</th>
              <th className="p-2 border-r min-w-[250px] text-left">Description</th>
              <th className="p-2 min-w-[80px] text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-b border-gray-100 hover:bg-gray-50 group">
                <td className="p-2 border-r text-center">
                  <input type="checkbox" className="rounded" />
                </td>
                
                {/* Dropdowns */}
                <td className="p-1 border-r">
                  <select 
                    value={row.project} 
                    onChange={(e) => updateRow(row.id, 'project', e.target.value)}
                    className="w-full border border-gray-300 rounded p-1.5 text-xs focus:border-[#5B2D8E] focus:outline-none bg-white"
                  >
                    {DROPDOWN_OPTIONS.projects.map(opt => <option key={opt}>{opt}</option>)}
                  </select>
                </td>

                <td className="p-1 border-r">
                   <select 
                    value={row.location} 
                    onChange={(e) => updateRow(row.id, 'location', e.target.value)}
                    className="w-full border border-gray-300 rounded p-1.5 text-xs focus:border-[#5B2D8E] focus:outline-none bg-white"
                  >
                    {DROPDOWN_OPTIONS.locations.map(opt => <option key={opt}>{opt}</option>)}
                  </select>
                </td>

                <td className="p-1 border-r">
                   <select 
                    value={row.hourType} 
                    onChange={(e) => updateRow(row.id, 'hourType', e.target.value)}
                    className="w-full border border-gray-300 rounded p-1.5 text-xs focus:border-[#5B2D8E] focus:outline-none bg-white"
                  >
                    {DROPDOWN_OPTIONS.hourTypes.map(opt => <option key={opt}>{opt}</option>)}
                  </select>
                </td>

                <td className="p-1 border-r">
                   <select 
                    value={row.taskType} 
                    onChange={(e) => updateRow(row.id, 'taskType', e.target.value)}
                    className="w-full border border-gray-300 rounded p-1.5 text-xs focus:border-[#5B2D8E] focus:outline-none bg-white"
                  >
                    {DROPDOWN_OPTIONS.taskTypes.map(opt => <option key={opt}>{opt}</option>)}
                  </select>
                </td>

                <td className="p-1 border-r">
                   <select 
                    value={row.taskCategory} 
                    onChange={(e) => updateRow(row.id, 'taskCategory', e.target.value)}
                    className="w-full border border-gray-300 rounded p-1.5 text-xs focus:border-[#5B2D8E] focus:outline-none bg-white"
                  >
                    {DROPDOWN_OPTIONS.taskCategories.map(opt => <option key={opt}>{opt}</option>)}
                  </select>
                </td>

                <td className="p-1 border-r">
                   <select 
                    value={row.task} 
                    onChange={(e) => updateRow(row.id, 'task', e.target.value)}
                    className="w-full border border-gray-300 rounded p-1.5 text-xs focus:border-[#5B2D8E] focus:outline-none bg-white"
                  >
                    {DROPDOWN_OPTIONS.tasks.map(opt => <option key={opt}>{opt}</option>)}
                  </select>
                </td>
                 <td className="p-1 border-r">
                   <select 
                    value={row.subtask} 
                    onChange={(e) => updateRow(row.id, 'subtask', e.target.value)}
                    className="w-full border border-gray-300 rounded p-1.5 text-xs focus:border-[#5B2D8E] focus:outline-none bg-white"
                  >
                    {DROPDOWN_OPTIONS.subtasks.map(opt => <option key={opt}>{opt}</option>)}
                  </select>
                </td>

                {/* Daily Hours Inputs */}
                {row.hours.map((h, idx) => (
                  <td key={idx} className="p-1 border-r">
                    <input 
                      type="number" 
                      min="0"
                      max="24"
                      step="0.5"
                      value={h === 0 ? '0.00' : h}
                      onChange={(e) => updateHours(row.id, idx, e.target.value)}
                      className="w-full text-center border border-gray-300 rounded p-1.5 text-xs focus:border-[#5B2D8E] focus:outline-none focus:ring-1 focus:ring-[#5B2D8E]"
                    />
                  </td>
                ))}

                {/* Row Total */}
                <td className="p-2 border-r text-center font-bold text-gray-800 bg-gray-50">
                  {row.hours.reduce((acc, curr) => acc + (Number(curr) || 0), 0).toFixed(2)}
                </td>

                 {/* Description */}
                 <td className="p-1 border-r">
                   <input 
                    type="text" 
                    value={row.description || ''}
                    onChange={(e) => updateRow(row.id, 'description', e.target.value)}
                    className="w-full border border-gray-300 rounded p-1.5 text-xs focus:border-[#5B2D8E] focus:outline-none bg-white"
                    placeholder="Optional description"
                  />
                </td>

                {/* Delete Action */}
                <td className="p-2 text-center">
                    <button 
                        onClick={() => removeRow(row.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors p-1"
                        disabled={rows.length === 1}
                    >
                        <Trash2 size={16} />
                    </button>
                </td>
              </tr>
            ))}
          </tbody>
          {/* Footer of Table - Daily Totals */}
          <tfoot className="bg-gray-100 font-bold text-gray-700">
            <tr>
              <td colSpan={8} className="p-2 text-right border-r">Total</td>
              {totals.map((t, idx) => (
                <td key={idx} className="p-2 text-center border-r border-gray-200">
                  {t.toFixed(2)}
                </td>
              ))}
              <td className="p-2 text-center border-r bg-gray-200 text-gray-900">
                {grandTotal.toFixed(2)}
              </td>
              <td className="border-r border-gray-200"></td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="p-2 bg-gray-50 border-t border-gray-200 flex justify-start">
        <button 
            onClick={addRow}
            className="flex items-center gap-1 text-xs font-bold text-[#5B2D8E] hover:bg-[#5B2D8E]/10 px-3 py-2 rounded transition-colors"
        >
            <Plus size={16} />
            Add Row
        </button>
      </div>

    </div>
  );
};

export default TimesheetEditor;