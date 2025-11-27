import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Checkbox } from './ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Diamond, Circle, ChevronDown } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';

interface Referral {
  id: number;
  name: string;
  patientId: string;
  kassalikTuri: string;
  status: string;
  orders: string;
  comments: string;
  unit: string;
}

const mockReferrals: Referral[] = [
  {
    id: 1,
    name: 'John Smith',
    patientId: 'PT-1001',
    kassalikTuri: 'General Checkup',
    status: 'Pending',
    orders: 'Blood Test, X-Ray',
    comments: 'Routine examination',
    unit: 'Unit A',
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    patientId: 'PT-1002',
    kassalikTuri: 'Specialist Consultation',
    status: 'Completed',
    orders: 'MRI Scan',
    comments: 'Follow-up required',
    unit: 'Unit B',
  },
  {
    id: 3,
    name: 'Michael Brown',
    patientId: 'PT-1003',
    kassalikTuri: 'Emergency',
    status: 'In Progress',
    orders: 'CT Scan, ECG',
    comments: 'Urgent care needed',
    unit: 'Unit C',
  },
  {
    id: 4,
    name: 'Emily Davis',
    patientId: 'PT-1004',
    kassalikTuri: 'Follow-up',
    status: 'Scheduled',
    orders: 'Blood Test',
    comments: 'Post-surgery checkup',
    unit: 'Unit A',
  },
  {
    id: 5,
    name: 'Robert Wilson',
    patientId: 'PT-1005',
    kassalikTuri: 'General Checkup',
    status: 'Pending',
    orders: 'Physical Exam',
    comments: 'Annual checkup',
    unit: 'Unit B',
  },
];

export function ReferralsPage() {
  const [referrals] = useState<Referral[]>(mockReferrals);
  const [selectedReferral, setSelectedReferral] = useState<Referral | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [visibleColumns, setVisibleColumns] = useState({
    name: true,
    patientId: true,
    kassalikTuri: true,
    status: true,
    orders: true,
    comments: true,
    unit: true,
  });

  const toggleColumn = (column: keyof typeof visibleColumns) => {
    setVisibleColumns(prev => ({ ...prev, [column]: !prev[column] }));
  };

  const handleRowClick = (referral: Referral) => {
    setSelectedReferral(referral);
    setIsDialogOpen(true);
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
        <div className="max-w-7xl w-full mx-auto h-full flex flex-col">
          <Card className="p-6 bg-white border-2 border-gray-300 flex-1 flex flex-col min-h-0">
            {/* Table Controls */}
            <div className="flex items-center justify-between mb-6 shrink-0">
              <div className="flex items-center gap-2">
                <Button variant="outline" className="border-cyan-400 text-cyan-600 hover:bg-cyan-50">
                  Filter
                </Button>
              </div>

              <div className="flex items-center gap-2">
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
                          id="name"
                          checked={visibleColumns.name}
                          onCheckedChange={() => toggleColumn('name')}
                        />
                        <label htmlFor="name" className="text-sm cursor-pointer">
                          Name
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="orders"
                          checked={visibleColumns.orders}
                          onCheckedChange={() => toggleColumn('orders')}
                        />
                        <label htmlFor="orders" className="text-sm cursor-pointer">
                          Orders
                        </label>
                      </div>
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
                          id="comments"
                          checked={visibleColumns.comments}
                          onCheckedChange={() => toggleColumn('comments')}
                        />
                        <label htmlFor="comments" className="text-sm cursor-pointer">
                          Comments
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="unit"
                          checked={visibleColumns.unit}
                          onCheckedChange={() => toggleColumn('unit')}
                        />
                        <label htmlFor="unit" className="text-sm cursor-pointer">
                          Unit
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="status"
                          checked={visibleColumns.status}
                          onCheckedChange={() => toggleColumn('status')}
                        />
                        <label htmlFor="status" className="text-sm cursor-pointer">
                          Status
                        </label>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            {/* Table */}
            <div className="flex-1 overflow-hidden">
              <div className="h-full overflow-auto rounded-lg border border-gray-100">
                <table className="w-full">
                  <thead className="sticky top-0 bg-white">
                    <tr className="border-b-2 border-gray-300">
                      <th className="text-left py-3 px-4 text-sm">#</th>
                      {visibleColumns.name && (
                        <th className="text-left py-3 px-4 text-sm">Name</th>
                      )}
                      {visibleColumns.patientId && (
                        <th className="text-left py-3 px-4 text-sm">Patient ID</th>
                      )}
                      {visibleColumns.kassalikTuri && (
                        <th className="text-left py-3 px-4 text-sm">Kassalik turi</th>
                      )}
                      {visibleColumns.status && (
                        <th className="text-left py-3 px-4 text-sm">Status</th>
                      )}
                      {visibleColumns.orders && (
                        <th className="text-left py-3 px-4 text-sm">Orders</th>
                      )}
                      {visibleColumns.comments && (
                        <th className="text-left py-3 px-4 text-sm">Comments</th>
                      )}
                      {visibleColumns.unit && (
                        <th className="text-left py-3 px-4 text-sm">Unit</th>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {referrals.map((referral, index) => (
                      <tr
                        key={referral.id}
                        className="border-b border-gray-200 hover:bg-gray-50 cursor-pointer"
                        onClick={() => handleRowClick(referral)}
                      >
                        <td className="py-4 px-4 text-sm">{index + 1}</td>
                        {visibleColumns.name && (
                          <td className="py-4 px-4 text-sm">{referral.name}</td>
                        )}
                        {visibleColumns.patientId && (
                          <td className="py-4 px-4 text-sm">{referral.patientId}</td>
                        )}
                        {visibleColumns.kassalikTuri && (
                          <td className="py-4 px-4 text-sm">{referral.kassalikTuri}</td>
                        )}
                        {visibleColumns.status && (
                          <td className="py-4 px-4 text-sm">{referral.status}</td>
                        )}
                        {visibleColumns.orders && (
                          <td className="py-4 px-4 text-sm">{referral.orders}</td>
                        )}
                        {visibleColumns.comments && (
                          <td className="py-4 px-4 text-sm">{referral.comments}</td>
                        )}
                        {visibleColumns.unit && (
                          <td className="py-4 px-4 text-sm">{referral.unit}</td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Card>
        </div>
      </main>

      {/* Referral Detail Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl bg-cyan-50 border-2 border-red-400">
          <DialogHeader>
            <DialogTitle className="sr-only">Referral Details</DialogTitle>
          </DialogHeader>
          
          <div className="relative">
            {/* Column Selection Menu */}
            <div className="absolute top-0 right-0 bg-white border-2 border-red-400 rounded p-3 shadow-lg">
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <Checkbox id="dialog-name" defaultChecked />
                  <label htmlFor="dialog-name" className="cursor-pointer">Name</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="dialog-orders" defaultChecked />
                  <label htmlFor="dialog-orders" className="cursor-pointer">Orders</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="dialog-patientId" defaultChecked />
                  <label htmlFor="dialog-patientId" className="cursor-pointer">Patient ID</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="dialog-comments" defaultChecked />
                  <label htmlFor="dialog-comments" className="cursor-pointer">Comments</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="dialog-unit" defaultChecked />
                  <label htmlFor="dialog-unit" className="cursor-pointer">Unit</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="dialog-status" defaultChecked />
                  <label htmlFor="dialog-status" className="cursor-pointer">Status</label>
                </div>
              </div>
            </div>

            {/* Form Content */}
            <div className="pr-32">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm mb-2 text-gray-700">Name</label>
                  <Input
                    defaultValue={selectedReferral?.name}
                    className="w-full bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2 text-gray-700">Patient ID</label>
                  <Input
                    defaultValue={selectedReferral?.patientId}
                    className="w-full bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2 text-gray-700">Kassalik turi</label>
                  <Input
                    defaultValue={selectedReferral?.kassalikTuri}
                    className="w-full bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2 text-gray-700">Status</label>
                  <Input
                    defaultValue={selectedReferral?.status}
                    className="w-full bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2 text-gray-700">Orders</label>
                  <Input
                    defaultValue={selectedReferral?.orders}
                    className="w-full bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2 text-gray-700">Unit</label>
                  <Input
                    defaultValue={selectedReferral?.unit}
                    className="w-full bg-white"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm mb-2 text-gray-700">Comments</label>
                  <Input
                    defaultValue={selectedReferral?.comments}
                    className="w-full bg-white"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 mt-6">
                <Button 
                  variant="outline" 
                  onClick={() => setIsDialogOpen(false)}
                  className="border-cyan-400 text-cyan-600 hover:bg-cyan-100"
                >
                  Cancel
                </Button>
                <Button 
                  className="bg-cyan-400 hover:bg-cyan-500 text-gray-900"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Save
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
