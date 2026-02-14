import React from 'react';
import { COLORS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer 
      className="text-white py-3 mt-auto text-xs text-center"
      style={{ backgroundColor: '#2e5b8e' }} // Keeping the darker blue-ish tone for footer from screenshot, or could be #5B2D8E
    >
        <div style={{ backgroundColor: COLORS.primary }} className="absolute bottom-0 w-full py-3">
             ©2026 OpusFesta Corporation. All rights reserved.
        </div>
    </footer>
  );
};

export default Footer;