import { useState } from 'react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { MoreHorizontal, Filter } from 'lucide-react';

interface Deal {
  id: string;
  company: string;
  contact: string;
  value: number;
  status: 'new' | 'qualified' | 'proposal' | 'negotiation' | 'closed';
  date: string;
}

const mockDeals: Deal[] = [
  {
    id: '1',
    company: 'Acme Corp',
    contact: 'John Smith',
    value: 45000,
    status: 'negotiation',
    date: '2025-11-10',
  },
  {
    id: '2',
    company: 'TechStart Inc',
    contact: 'Sarah Johnson',
    value: 32000,
    status: 'proposal',
    date: '2025-11-09',
  },
  {
    id: '3',
    company: 'Global Solutions',
    contact: 'Mike Davis',
    value: 78000,
    status: 'qualified',
    date: '2025-11-08',
  },
  {
    id: '4',
    company: 'Innovation Labs',
    contact: 'Emily Chen',
    value: 56000,
    status: 'new',
    date: '2025-11-07',
  },
  {
    id: '5',
    company: 'Digital Ventures',
    contact: 'Robert Brown',
    value: 91000,
    status: 'closed',
    date: '2025-11-06',
  },
  {
    id: '6',
    company: 'Smart Systems',
    contact: 'Lisa Anderson',
    value: 43000,
    status: 'negotiation',
    date: '2025-11-05',
  },
  {
    id: '7',
    company: 'Future Tech',
    contact: 'David Wilson',
    value: 67000,
    status: 'proposal',
    date: '2025-11-04',
  },
  {
    id: '8',
    company: 'Next Gen Co',
    contact: 'Maria Garcia',
    value: 52000,
    status: 'qualified',
    date: '2025-11-03',
  },
];

const statusColors = {
  new: 'bg-blue-100 text-blue-700',
  qualified: 'bg-purple-100 text-purple-700',
  proposal: 'bg-yellow-100 text-yellow-700',
  negotiation: 'bg-orange-100 text-orange-700',
  closed: 'bg-green-100 text-green-700',
};

export function DealsTable() {
  const [deals] = useState<Deal[]>(mockDeals);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm text-gray-600">Recent Deals</h3>
        <Button variant="ghost" size="sm">
          <Filter className="w-4 h-4" />
        </Button>
      </div>

      <div className="space-y-2 max-h-[700px] overflow-y-auto">
        {deals.map((deal) => (
          <div
            key={deal.id}
            className="p-3 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors bg-white"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <div className="text-sm text-gray-900">{deal.company}</div>
                <div className="text-xs text-gray-500">{deal.contact}</div>
              </div>
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <Badge className={statusColors[deal.status]} variant="secondary">
                {deal.status}
              </Badge>
              <span className="text-sm">${deal.value.toLocaleString()}</span>
            </div>
            <div className="text-xs text-gray-400 mt-2">{deal.date}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
