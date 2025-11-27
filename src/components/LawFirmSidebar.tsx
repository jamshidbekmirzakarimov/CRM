import { Home, Users, FileText } from 'lucide-react';

interface LawFirmSidebarProps {
  activeItem: string;
  onNavigate: (item: string) => void;
}

export function LawFirmSidebar({ activeItem, onNavigate }: LawFirmSidebarProps) {
  const menuItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'partners', icon: Users, label: 'Partners' },
    { id: 'referrals', icon: FileText, label: 'Referrals' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-900 rounded flex items-center justify-center">
            <span className="text-white">⚖️</span>
          </div>
          <div>
            <div className="text-blue-900 tracking-tight">LawFirm</div>
            <div className="text-xs text-gray-500">Legal Solutions</div>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 p-4">
        <div className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeItem === item.id
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </aside>
  );
}
