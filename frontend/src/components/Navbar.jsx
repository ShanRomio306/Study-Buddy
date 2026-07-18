import { useState, useRef, useEffect } from 'react';
import { Menu, ChevronDown, UserCircle, Mail, LogOut } from 'lucide-react';

const Navbar = ({ onMenuClick }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header className="sticky top-0 z-20 h-14 bg-white border-b border-[#E2E8F0] flex items-center justify-between px-4 sm:px-6 lg:px-8">
      {/* Hamburger — mobile only */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
        aria-label="Open menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Avatar dropdown */}
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setDropdownOpen((v) => !v)}
          className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl hover:bg-slate-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          aria-haspopup="true"
          aria-expanded={dropdownOpen}
        >
          <div className="w-7 h-7 rounded-full bg-slate-100 border border-[#E2E8F0] flex items-center justify-center">
            <UserCircle className="w-4 h-4 text-slate-500" />
          </div>
          <ChevronDown className={['w-3.5 h-3.5 text-slate-400 transition-transform duration-200', dropdownOpen ? 'rotate-180' : ''].join(' ')} />
        </button>

        {dropdownOpen && (
          <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl border border-[#E2E8F0] shadow-lg shadow-slate-200/60 py-1 z-50 animate-fade-in">
            {/* User info */}
            <div className="px-4 py-3 border-b border-[#E2E8F0]">
              <p className="text-[13px] font-semibold text-[#0F172A]">Shanr</p>
              <div className="flex items-center gap-1.5 mt-1">
                <Mail className="w-3 h-3 text-slate-400" />
                <p className="text-[12px] text-[#64748B] truncate">shanr@example.com</p>
              </div>
            </div>
            {/* Actions */}
            <div className="py-1">
              <button
                className="w-full flex items-center gap-2.5 px-4 py-2 text-[13px] text-red-600 hover:bg-red-50 transition-colors"
                onClick={() => {
                  // TODO: Connect backend logout API
                  setDropdownOpen(false);
                }}
              >
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
