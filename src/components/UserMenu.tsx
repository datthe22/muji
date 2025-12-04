import { motion, AnimatePresence } from 'motion/react';
import { User, LayoutDashboard, Package, Settings, LogOut, ChevronDown } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface UserMenuProps {
  userEmail: string;
  onDashboardClick: () => void;
  onSignOut: () => void;
}

export function UserMenu({ userEmail, onDashboardClick, onSignOut }: UserMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', onClick: () => { onDashboardClick(); setIsOpen(false); } },
    { icon: Package, label: 'My Orders', onClick: () => { setIsOpen(false); } },
    { icon: Settings, label: 'Settings', onClick: () => { setIsOpen(false); } },
  ];

  return (
    <div className="relative" ref={menuRef}>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-neutral-100 transition-colors"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="size-8 rounded-full bg-neutral-800 text-white flex items-center justify-center">
          <User className="size-4" />
        </div>
        <div className="hidden md:block text-left">
          <p className="text-sm text-neutral-800">Account</p>
        </div>
        <ChevronDown className={`size-4 text-neutral-600 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-neutral-200 overflow-hidden z-50"
          >
            {/* User Info */}
            <div className="px-4 py-3 border-b border-neutral-200 bg-neutral-50">
              <p className="text-sm text-neutral-800">Signed in as</p>
              <p className="text-sm text-neutral-600 truncate">{userEmail}</p>
            </div>

            {/* Menu Items */}
            <div className="py-2">
              {menuItems.map((item, index) => (
                <motion.button
                  key={item.label}
                  onClick={item.onClick}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-neutral-700 hover:bg-neutral-50 transition-colors"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ x: 4 }}
                >
                  <item.icon className="size-4" />
                  {item.label}
                </motion.button>
              ))}
            </div>

            {/* Sign Out */}
            <div className="border-t border-neutral-200 py-2">
              <motion.button
                onClick={() => { onSignOut(); setIsOpen(false); }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                whileHover={{ x: 4 }}
              >
                <LogOut className="size-4" />
                Sign Out
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
