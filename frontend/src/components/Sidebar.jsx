import { NavLink } from 'react-router-dom';
import { BookOpen, BrainCircuit, ClipboardList, GraduationCap, UserCircle, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'FlashCards',             path: '/flashcards', icon: BookOpen      },
  { label: 'AI Research Assistant',  path: '/research',   icon: BrainCircuit  },
  { label: 'Quiz Generator',         path: '/quiz',       icon: ClipboardList },
];

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <aside
      className={[
        'fixed top-0 left-0 z-40 h-screen w-[260px] flex flex-col',
        'bg-[#0F172A] border-r border-slate-800',
        'transition-transform duration-300 ease-in-out',
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
      ].join(' ')}
    >
      {/* Logo */}
      <div className="flex items-center justify-between px-6 pt-7 pb-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-blue-600 shadow-sm flex-shrink-0">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-[15px] font-bold text-white leading-tight tracking-tight">Study Buddy</p>
            <p className="text-[11px] text-slate-500 font-medium tracking-wider uppercase">AI Learning Platform</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-slate-800 transition-colors"
          aria-label="Close sidebar"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Divider */}
      <div className="mx-6 h-px bg-slate-800 mb-4" />

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto scrollbar-hide">
        {NAV_ITEMS.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            onClick={() => { if (window.innerWidth < 1024) onClose(); }}
            className={({ isActive }) =>
              [
                'flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[14px] font-medium transition-all duration-200 group',
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white',
              ].join(' ')
            }
          >
            {({ isActive }) => (
              <>
                <Icon className={['w-4 h-4 flex-shrink-0 transition-colors', isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'].join(' ')} />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom user section */}
      <div className="px-3 pb-6 pt-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer">
          <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center flex-shrink-0 ring-1 ring-slate-600">
            <UserCircle className="w-5 h-5 text-slate-400" />
          </div>
          <div className="min-w-0">
            <p className="text-[13px] font-semibold text-white truncate">Shanr</p>
            <p className="text-[11px] text-slate-500 truncate">Pro Plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
