import React, { useState } from 'react';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import SummaryTable from './components/SummaryTable';
import TimesheetEditor from './components/TimesheetEditor';
import MtsModal from './components/MtsModal';
import LeavesModal from './components/LeavesModal';
import { COLORS } from './constants';

const App: React.FC = () => {
  const [modalType, setModalType] = useState<'none' | 'mts' | 'leaves'>('none');

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 relative pb-12">
      <Header />
      
      <main className="flex-grow container mx-auto px-2 sm:px-4 py-4 sm:py-6 mb-8">
        <FilterBar 
            onOpenMts={() => setModalType('mts')}
            onOpenLeaves={() => setModalType('leaves')}
        />
        
        <SummaryTable />
        
        <TimesheetEditor />

        {/* Action Bar */}
        <div className="bg-gray-100 p-4 rounded-md shadow-inner flex justify-center mt-6 mb-8 border border-gray-200">
            <button 
                className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-8 rounded shadow-sm text-sm transition-colors"
                style={{ backgroundColor: '#EAA622' }}
            >
                Request to Reject
            </button>
        </div>
      </main>

      <footer className="bg-[#2a4d7d] text-white text-center py-2 text-xs w-full fixed bottom-0 z-40">
         ©2026 OpusFesta Corporation. All rights reserved.
      </footer>

      {/* Modals */}
      {modalType === 'mts' && <MtsModal onClose={() => setModalType('none')} />}
      {modalType === 'leaves' && <LeavesModal onClose={() => setModalType('none')} />}
    </div>
  );
};

export default App;