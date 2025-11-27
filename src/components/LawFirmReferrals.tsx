import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar, User, FileText } from 'lucide-react';

interface Referral {
  id: string;
  clientName: string;
  referredBy: string;
  caseType: string;
  status: 'Pending' | 'Accepted' | 'Declined' | 'In Review';
  date: string;
  priority: 'High' | 'Medium' | 'Low';
  notes: string;
}

const mockReferrals: Referral[] = [
  {
    id: 'REF-2024-001',
    clientName: 'Alice Williams',
    referredBy: 'Dr. James Patterson',
    caseType: 'Personal Injury',
    status: 'Pending',
    date: '2024-11-10',
    priority: 'High',
    notes: 'Motor vehicle accident case',
  },
  {
    id: 'REF-2024-002',
    clientName: 'Robert Johnson',
    referredBy: 'Smith & Associates',
    caseType: 'Real Estate',
    status: 'Accepted',
    date: '2024-11-08',
    priority: 'Medium',
    notes: 'Property dispute resolution',
  },
  {
    id: 'REF-2024-003',
    clientName: 'Maria Garcia',
    referredBy: 'City Legal Aid',
    caseType: 'Immigration',
    status: 'In Review',
    date: '2024-11-12',
    priority: 'High',
    notes: 'Visa application assistance',
  },
  {
    id: 'REF-2024-004',
    clientName: 'Thomas Brown',
    referredBy: 'Corporate Partners LLC',
    caseType: 'Business Law',
    status: 'Accepted',
    date: '2024-11-05',
    priority: 'Medium',
    notes: 'Contract review and negotiation',
  },
  {
    id: 'REF-2024-005',
    clientName: 'Jennifer Lee',
    referredBy: 'Family Services Center',
    caseType: 'Family Law',
    status: 'Declined',
    date: '2024-11-01',
    priority: 'Low',
    notes: 'Custody arrangement dispute',
  },
];

export function LawFirmReferrals() {
  const [referrals] = useState<Referral[]>(mockReferrals);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredReferrals = filterStatus === 'all' 
    ? referrals 
    : referrals.filter(ref => ref.status.toLowerCase() === filterStatus);

  return (
    <div className="p-8 bg-gray-50">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Referrals</h1>
        <p className="text-gray-600">Manage incoming client referrals and track their status.</p>
      </div>

      {/* Filters */}
      <Card className="p-6 mb-6 bg-white border border-gray-200">
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-64 border-gray-300">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Referrals</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="accepted">Accepted</SelectItem>
                <SelectItem value="in review">In Review</SelectItem>
                <SelectItem value="declined">Declined</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            New Referral
          </Button>
        </div>
      </Card>

      {/* Referrals Table */}
      <Card className="p-6 bg-white border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-4 px-4 text-sm text-gray-700">Referral ID</th>
                <th className="text-left py-4 px-4 text-sm text-gray-700">Client Name</th>
                <th className="text-left py-4 px-4 text-sm text-gray-700">Referred By</th>
                <th className="text-left py-4 px-4 text-sm text-gray-700">Case Type</th>
                <th className="text-left py-4 px-4 text-sm text-gray-700">Priority</th>
                <th className="text-left py-4 px-4 text-sm text-gray-700">Date</th>
                <th className="text-left py-4 px-4 text-sm text-gray-700">Status</th>
                <th className="text-left py-4 px-4 text-sm text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredReferrals.map((referral) => (
                <tr key={referral.id} className="border-b border-gray-100 hover:bg-blue-50 transition-colors">
                  <td className="py-4 px-4 text-sm text-gray-900">{referral.id}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-900 text-xs">
                        {referral.clientName.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-sm text-gray-900">{referral.clientName}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-600">{referral.referredBy}</td>
                  <td className="py-4 px-4">
                    <Badge variant="outline" className="border-blue-300 text-blue-700">
                      {referral.caseType}
                    </Badge>
                  </td>
                  <td className="py-4 px-4">
                    <Badge
                      variant="secondary"
                      className={`text-xs ${
                        referral.priority === 'High'
                          ? 'bg-red-100 text-red-700'
                          : referral.priority === 'Medium'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {referral.priority}
                    </Badge>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-600">{referral.date}</td>
                  <td className="py-4 px-4">
                    <Badge
                      className={`${
                        referral.status === 'Accepted'
                          ? 'bg-green-100 text-green-700'
                          : referral.status === 'Pending'
                          ? 'bg-yellow-100 text-yellow-700'
                          : referral.status === 'In Review'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {referral.status}
                    </Badge>
                  </td>
                  <td className="py-4 px-4">
                    <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                      View Details
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
