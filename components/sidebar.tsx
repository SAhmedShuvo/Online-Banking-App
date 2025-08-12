'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, User, LogOut, Send, Banknote, ArrowRightLeft } from 'lucide-react'; // Added ArrowRightLeft icon
import { useUser } from '@/contexts/UserContext';

const menuItems = [
  { label: 'Dashboard', icon: <Home size={18} />, href: '/userdashboard' },
  { label: 'Profile', icon: <User size={18} />, href: '/userdashboard/profile' },
  { label: 'Deposit', icon: <Banknote size={18} />, href: '/userdashboard/depositrequest' },
  { label: 'Withdraw', icon: <Send size={18} />, href: '/userdashboard/withdrawrequest' },
  { label: 'Transfer Balance', icon: <ArrowRightLeft size={18} />, href: '/userdashboard/transfer' }, // ✅ New item
  // Logout will be handled differently below
];

export default function Sidebar() {
  const pathname = usePathname();
  const { logout } = useUser();

  return (
    <div className="h-screen w-64 bg-gray-900 text-white flex flex-col px-4 py-6 shadow-lg">
      <div className="text-2xl font-bold mb-8 flex items-center justify-center">
        <span className="text-blue-400 mr-2">⚛</span> NeoTrust
      </div>
      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-3 py-2 rounded-md transition 
              ${pathname === item.href ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
          >
            {item.icon}
            <span>{item.label}</span>
          </Link>
        ))}

        {/* Logout button */}
        <button
          onClick={logout}
          className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-700 transition w-full text-left"
          type="button"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </nav>
    </div>
  );
}
