import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Mail, Phone, Building, Award } from 'lucide-react';

interface Partner {
  id: number;
  name: string;
  title: string;
  specialization: string;
  email: string;
  phone: string;
  cases: number;
  experience: string;
  status: 'Active' | 'On Leave' | 'Available';
}

const mockPartners: Partner[] = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    title: 'Senior Partner',
    specialization: 'Corporate Law',
    email: 'sarah.mitchell@lawfirm.com',
    phone: '+1 (555) 123-4567',
    cases: 18,
    experience: '15 years',
    status: 'Active',
  },
  {
    id: 2,
    name: 'Michael Chen',
    title: 'Partner',
    specialization: 'Intellectual Property',
    email: 'michael.chen@lawfirm.com',
    phone: '+1 (555) 234-5678',
    cases: 12,
    experience: '10 years',
    status: 'Active',
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    title: 'Partner',
    specialization: 'Family Law',
    email: 'emily.rodriguez@lawfirm.com',
    phone: '+1 (555) 345-6789',
    cases: 15,
    experience: '12 years',
    status: 'Available',
  },
  {
    id: 4,
    name: 'David Thompson',
    title: 'Senior Partner',
    specialization: 'Criminal Defense',
    email: 'david.thompson@lawfirm.com',
    phone: '+1 (555) 456-7890',
    cases: 8,
    experience: '20 years',
    status: 'On Leave',
  },
];

export function LawFirmPartners() {
  const [partners] = useState<Partner[]>(mockPartners);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPartners = partners.filter(partner =>
    partner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    partner.specialization.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 bg-gray-50">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Partners</h1>
        <p className="text-gray-600">Manage and view all law firm partners and their specializations.</p>
      </div>

      {/* Search and Filter */}
      <Card className="p-6 mb-6 bg-white border border-gray-200">
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Search by name or specialization..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border-gray-300 focus:border-blue-500"
            />
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            Add Partner
          </Button>
        </div>
      </Card>

      {/* Partners Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPartners.map((partner) => (
          <Card key={partner.id} className="p-6 bg-white border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-900 text-xl">
                  {partner.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-gray-900 mb-1">{partner.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{partner.title}</p>
                  <Badge className="bg-blue-100 text-blue-700">
                    {partner.specialization}
                  </Badge>
                </div>
              </div>
              <Badge
                variant="outline"
                className={`${
                  partner.status === 'Active'
                    ? 'border-green-300 text-green-700 bg-green-50'
                    : partner.status === 'Available'
                    ? 'border-blue-300 text-blue-700 bg-blue-50'
                    : 'border-gray-300 text-gray-700 bg-gray-50'
                }`}
              >
                {partner.status}
              </Badge>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Mail className="w-4 h-4" />
                <span>{partner.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Phone className="w-4 h-4" />
                <span>{partner.phone}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <div className="text-sm text-gray-900">{partner.cases}</div>
                  <div className="text-xs text-gray-500">Active Cases</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-900">{partner.experience}</div>
                  <div className="text-xs text-gray-500">Experience</div>
                </div>
              </div>
              <Button variant="outline" size="sm" className="border-blue-300 text-blue-600 hover:bg-blue-50">
                View Profile
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
