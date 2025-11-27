import { Settings } from 'lucide-react';

interface SidebarProps {
  activeItem: string;
  onNavigate: (item: string) => void;
}

export function Sidebar({ activeItem, onNavigate }: SidebarProps) {

  const topMenuItems = [
    { id: 'home', label: 'Home' },
    { id: 'partners', label: 'Partners' },
    { id: 'referrals', label: 'Referrals' },
  ];

  const bottomMenuItems = [
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <aside className="w-52 bg-gray-100 border-r border-gray-300 flex flex-col">
      <div className="p-6 border-b border-gray-300">
        <div className="text-gray-800">LOGO</div>
      </div>
      
      <nav className="flex-1 p-4 flex flex-col justify-between">
        <div className="space-y-1">
          {topMenuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full text-left px-4 py-3 transition-colors ${
                activeItem === item.id
                  ? 'text-green-500'
                  : 'text-gray-900 hover:text-green-500'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="space-y-1">
          {bottomMenuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full text-left px-4 py-3 transition-colors ${
                activeItem === item.id
                  ? 'text-green-500'
                  : 'text-gray-900 hover:text-green-500'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>
    </aside>
  );
}
