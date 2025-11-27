import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Edit, Trash2, Diamond, Circle, Menu, Download, ChevronDown } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';

interface Partner {
  id: number;
  partnerId: string;
  fullName: string;
  taxId: string;
  commissionRate: number;
  total: number;
  address: string;
}

const mockPartners: Partner[] = [
  {
    id: 1,
    partnerId: 'P001',
    fullName: 'John Doe',
    taxId: '123-45-6789',
    commissionRate: 15,
    total: 25000,
    address: '123 Main St, New York, NY',
  },
  {
    id: 2,
    partnerId: 'P002',
    fullName: 'Jane Smith',
    taxId: '234-56-7890',
    commissionRate: 18,
    total: 32000,
    address: '456 Oak Ave, Los Angeles, CA',
  },
  {
    id: 3,
    partnerId: 'P003',
    fullName: 'Mike Johnson',
    taxId: '345-67-8901',
    commissionRate: 12,
    total: 18500,
    address: '789 Pine Rd, Chicago, IL',
  },
];

export function PartnersPage() {
  const [partners, setPartners] = useState<Partner[]>(mockPartners);
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [visibleColumns, setVisibleColumns] = useState({
    patientId: true,
    fullName: true,
    taxIdentification: true,
    commissionaire: true,
    total: true,
    address: true,
  });

  const [formData, setFormData] = useState({
    fullName: '',
    taxNumber: '',
    citizenship: '',
    consultations: '',
    address: '',
    password: '',
  });

  const handleDelete = (id: number) => {
    setPartners(partners.filter(p => p.id !== id));
  };

  const toggleColumn = (column: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [column]: !prev[column] }));
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 overflow-hidden">
      {/* Header */}
      <header className="bg-white border-b border-gray-300 px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex-1 max-w-md mx-auto px-8">
            <Input
              type="text"
              placeholder="Search..."
              className="w-full rounded-full border-gray-400"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 border-2 border-gray-800 flex items-center justify-center">
              <Diamond className="w-5 h-5 text-gray-800" />
            </button>
            <button className="w-10 h-10 border-2 border-gray-800 rounded-full flex items-center justify-center">
              <Circle className="w-5 h-5 text-gray-800" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden p-8">
        <div className="max-w-7xl w-full mx-auto flex flex-col gap-6 h-full">
          {/* Create Patient Form */}
          <Card className="p-6 bg-white border-2 border-gray-300 relative shrink-0">
            <Button className="absolute top-6 right-6 bg-cyan-400 hover:bg-cyan-500 text-gray-900">
              Create Patient
            </Button>
            
            <div className="grid grid-cols-3 gap-6 pr-40">
              <div>
                <label className="block text-sm mb-2 text-gray-600">Full Name</label>
                <Input
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full"
                />
              </div>
              
              <div>
                <label className="block text-sm mb-2 text-gray-600">Tax Number</label>
                <Input
                  value={formData.taxNumber}
                  onChange={(e) => setFormData({ ...formData, taxNumber: e.target.value })}
                  className="w-full"
                />
              </div>
              
              <div>
                <label className="block text-sm mb-2 text-gray-600">Citizenship</label>
                <Input
                  value={formData.citizenship}
                  onChange={(e) => setFormData({ ...formData, citizenship: e.target.value })}
                  className="w-full"
                />
              </div>
              
              <div>
                <label className="block text-sm mb-2 text-gray-600">Consultations</label>
                <Select
                  value={formData.consultations}
                  onValueChange={(value) => setFormData({ ...formData, consultations: value })}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General</SelectItem>
                    <SelectItem value="specialist">Specialist</SelectItem>
                    <SelectItem value="emergency">Emergency</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="block text-sm mb-2 text-gray-600">Address</label>
                <Input
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full"
                />
              </div>
              
              <div>
                <label className="block text-sm mb-2 text-gray-600">Password</label>
                <Input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full"
                />
              </div>
            </div>
          </Card>

          {/* Table Section */}
          <Card className="p-6 bg-white border-2 border-gray-300 flex-1 flex flex-col min-h-0">
            {/* Table Controls */}
            <div className="flex items-center justify-between mb-6 shrink-0">
              <div className="flex items-center gap-4">
                <div>
                  <label className="block text-sm mb-2 text-gray-600">From Date</label>
                  <Input
                    type="date"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    className="w-48"
                  />
                </div>
                
                <div>
                  <label className="block text-sm mb-2 text-gray-600">To Date</label>
                  <Input
                    type="date"
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    className="w-48"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-7">
                <Button variant="outline" className="border-cyan-400 text-cyan-600 hover:bg-cyan-50">
                  Search
                </Button>
                
                <Button variant="outline" size="icon">
                  <Menu className="w-4 h-4" />
                </Button>

                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="border-cyan-400 text-cyan-600 hover:bg-cyan-50">
                      <ChevronDown className="w-4 h-4" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-64 p-4 bg-white border-2 border-orange-400">
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="patientId"
                          checked={visibleColumns.patientId}
                          onCheckedChange={() => toggleColumn('patientId')}
                        />
                        <label htmlFor="patientId" className="text-sm cursor-pointer">
                          Patient ID
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="fullName"
                          checked={visibleColumns.fullName}
                          onCheckedChange={() => toggleColumn('fullName')}
                        />
                        <label htmlFor="fullName" className="text-sm cursor-pointer">
                          Full Name
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="taxIdentification"
                          checked={visibleColumns.taxIdentification}
                          onCheckedChange={() => toggleColumn('taxIdentification')}
                        />
                        <label htmlFor="taxIdentification" className="text-sm cursor-pointer">
                          Tax Identifica...
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="commissionaire"
                          checked={visibleColumns.commissionaire}
                          onCheckedChange={() => toggleColumn('commissionaire')}
                        />
                        <label htmlFor="commissionaire" className="text-sm cursor-pointer">
                          Commissionaire's...
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="total"
                          checked={visibleColumns.total}
                          onCheckedChange={() => toggleColumn('total')}
                        />
                        <label htmlFor="total" className="text-sm cursor-pointer">
                          Total
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="address"
                          checked={visibleColumns.address}
                          onCheckedChange={() => toggleColumn('address')}
                        />
                        <label htmlFor="address" className="text-sm cursor-pointer">
                          Address
                        </label>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>

                <Button variant="outline" className="border-cyan-400 text-cyan-600 hover:bg-cyan-50">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            </div>

            {/* Table */}
            <div className="flex-1 overflow-hidden">
              <div className="h-full overflow-auto rounded-lg border border-gray-100">
                <table className="w-full">
                  <thead className="sticky top-0 bg-white">
                    <tr className="border-b-2 border-gray-300">
                      <th className="text-left py-3 px-4 text-sm">#</th>
                      {visibleColumns.patientId && (
                        <th className="text-left py-3 px-4 text-sm">Partners ID</th>
                      )}
                      {visibleColumns.fullName && (
                        <th className="text-left py-3 px-4 text-sm">Full Name</th>
                      )}
                      {visibleColumns.taxIdentification && (
                        <th className="text-left py-3 px-4 text-sm">Tax Identification Number</th>
                      )}
                      {visibleColumns.commissionaire && (
                        <th className="text-left py-3 px-4 text-sm">Commissionaire's %</th>
                      )}
                      {visibleColumns.total && (
                        <th className="text-left py-3 px-4 text-sm">Total</th>
                      )}
                      {visibleColumns.address && (
                        <th className="text-left py-3 px-4 text-sm">Address</th>
                      )}
                      <th className="text-left py-3 px-4 text-sm"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {partners.map((partner, index) => (
                      <tr key={partner.id} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="py-4 px-4 text-sm">{index + 1}</td>
                        {visibleColumns.patientId && (
                          <td className="py-4 px-4 text-sm">{partner.partnerId}</td>
                        )}
                        {visibleColumns.fullName && (
                          <td className="py-4 px-4 text-sm">{partner.fullName}</td>
                        )}
                        {visibleColumns.taxIdentification && (
                          <td className="py-4 px-4 text-sm">{partner.taxId}</td>
                        )}
                        {visibleColumns.commissionaire && (
                          <td className="py-4 px-4 text-sm">{partner.commissionRate}%</td>
                        )}
                        {visibleColumns.total && (
                          <td className="py-4 px-4 text-sm">${partner.total.toLocaleString()}</td>
                        )}
                        {visibleColumns.address && (
                          <td className="py-4 px-4 text-sm">{partner.address}</td>
                        )}
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2 justify-end">
                            <button className="p-1 hover:bg-gray-100 rounded">
                              <Edit className="w-4 h-4 text-gray-600" />
                            </button>
                            <button
                              onClick={() => handleDelete(partner.id)}
                              className="p-1 hover:bg-gray-100 rounded"
                            >
                              <Trash2 className="w-4 h-4 text-gray-600" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
