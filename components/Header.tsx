import React from 'react';
import { Menu, User, Bell, Clock, FileText, PlayCircle } from 'lucide-react';
import { COLORS } from '../constants';

const Header: React.FC = () => {
  return (
    <header 
      className="text-white shadow-md sticky top-0 z-50"
      style={{ backgroundColor: COLORS.primary }}
    >
      <div className="container mx-auto px-2 sm:px-4 h-14 flex items-center justify-between">
        {/* Left: Logo & Title */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button className="p-1 hover:bg-white/10 rounded">
            <Menu size={24} />
          </button>
          <div className="flex items-baseline gap-1">
            <h1 className="text-lg sm:text-xl font-bold tracking-wide">OPUSFESTA</h1>
            <span className="text-sm font-light text-gray-200 hidden sm:inline-block">Timesheet System</span>
          </div>
        </div>

        {/* Right: Actions & Profile */}
        <div className="flex items-center gap-3 sm:gap-6">
            
          <div className="relative group cursor-pointer">
             <div className="bg-red-500 text-white text-[10px] font-bold px-1.5 rounded-full absolute -top-1 -right-1">3</div>
             <div className="bg-[#ffffff30] p-1.5 rounded-full hover:bg-[#ffffff50] transition-colors">
                 <Clock size={20} />
             </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 text-gray-200">
            <PlayCircle size={20} className="hover:text-white cursor-pointer" />
            <FileText size={20} className="hover:text-white cursor-pointer" />
          </div>

          <div className="flex items-center gap-3 text-sm border-l border-white/20 pl-2 sm:pl-4 ml-1 sm:ml-0">
             <div className="hidden md:flex flex-col items-end">
                <span className="font-semibold">Reporting Manager: Thor Mattias Hedman</span>
                <span className="opacity-90">Boris Massesa</span>
             </div>
             <div className="w-8 h-8 bg-gray-200 rounded text-gray-600 flex items-center justify-center border-2 border-white">
                <User size={20} />
             </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;