import { useState } from 'react';
import { LawFirmSidebar } from './LawFirmSidebar';
import { LawFirmHeader } from './LawFirmHeader';
import { LawFirmHome } from './LawFirmHome';
import { LawFirmPartners } from './LawFirmPartners';
import { LawFirmReferrals } from './LawFirmReferrals';

export function LawFirmDashboard() {
  const [activePage, setActivePage] = useState('home');

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <LawFirmHome />;
      case 'partners':
        return <LawFirmPartners />;
      case 'referrals':
        return <LawFirmReferrals />;
      default:
        return <LawFirmHome />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <LawFirmSidebar activeItem={activePage} onNavigate={setActivePage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <LawFirmHeader />
        <main className="flex-1 overflow-auto">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
