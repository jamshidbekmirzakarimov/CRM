import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from './ui/alert-dialog';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { Badge } from './ui/badge';
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from './ui/pagination';
import { Calendar, Search, RotateCcw, Edit, Trash2 } from 'lucide-react';

interface Referral {
  id: number;
  date: string;
  patientId: string;
  fullName: string;
  partnerName: string;
  diseaseType: string;
  totalPayment: number;
  status: 'Pending' | 'Completed' | 'Cancelled';
  caseDescription: string;
}

const initialReferrals: Referral[] = [
  {
    id: 1,
    date: '2024-11-10',
    patientId: 'PAT-2024-001',
    fullName: 'Alice Williams',
    partnerName: 'Dr. Sarah Johnson',
    diseaseType: 'Kardiologiya',
    totalPayment: 1200,
    status: 'Pending',
    caseDescription: 'Urgent cardiology consultation required for chest pain',
  },
  {
    id: 2,
    date: '2024-11-08',
    patientId: 'PAT-2024-002',
    fullName: 'Robert Brown',
    partnerName: 'Dr. Michael Chen',
    diseaseType: 'Ortopediya',
    totalPayment: 850,
    status: 'Completed',
    caseDescription: 'Follow-up after knee surgery and physical therapy',
  },
  {
    id: 3,
    date: '2024-11-12',
    patientId: 'PAT-2024-003',
    fullName: 'Maria Garcia',
    partnerName: 'Dr. Emily Rodriguez',
    diseaseType: 'Pediatriya',
    totalPayment: 450,
    status: 'Completed',
    caseDescription: 'Regular pediatric checkup and vaccination',
  },
  {
    id: 4,
    date: '2024-11-05',
    patientId: 'PAT-2024-004',
    fullName: 'James Wilson',
    partnerName: 'Dr. Sarah Johnson',
    diseaseType: 'Nevrologiya',
    totalPayment: 1500,
    status: 'Pending',
    caseDescription: 'MRI scan required for persistent headaches',
  },
  {
    id: 5,
    date: '2024-11-03',
    patientId: 'PAT-2024-005',
    fullName: 'Emma Thompson',
    partnerName: 'Dr. Michael Chen',
    diseaseType: 'Dermatologiya',
    totalPayment: 300,
    status: 'Cancelled',
    caseDescription: 'Patient cancelled appointment due to personal reasons',
  },
  {
    id: 6,
    date: '2024-11-11',
    patientId: 'PAT-2024-006',
    fullName: 'David Martinez',
    partnerName: 'Dr. Emily Rodriguez',
    diseaseType: 'Oftalmologiya',
    totalPayment: 650,
    status: 'Completed',
    caseDescription: 'Eye examination and prescription glasses',
  },
  {
    id: 7,
    date: '2024-11-09',
    patientId: 'PAT-2024-007',
    fullName: 'Sophia Anderson',
    partnerName: 'Dr. Sarah Johnson',
    diseaseType: 'Endokrinologiya',
    totalPayment: 980,
    status: 'Pending',
    caseDescription: 'Diabetes management and blood sugar monitoring',
  },
  {
    id: 8,
    date: '2024-11-07',
    patientId: 'PAT-2024-008',
    fullName: 'Michael Lee',
    partnerName: 'Dr. Michael Chen',
    diseaseType: 'Gastroenterologiya',
    totalPayment: 1100,
    status: 'Completed',
    caseDescription: 'Endoscopy procedure for stomach pain diagnosis',
  },
];

export function HospitalReferralsPage() {
  const [referrals, setReferrals] = useState<Referral[]>(initialReferrals);
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [filterPartner, setFilterPartner] = useState('all');
  const [filterPatientId, setFilterPatientId] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [editingReferral, setEditingReferral] = useState<Referral | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const handleSearch = () => {
    // Filtering logic is already handled in filteredReferrals
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setFromDate('');
    setToDate('');
    setFilterPartner('all');
    setFilterPatientId('');
    setFilterStatus('all');
    setCurrentPage(1);
  };

  const handleEdit = (referral: Referral) => {
    setEditingReferral({ ...referral });
    setIsEditDialogOpen(true);
  };

  const handleSaveEdit = () => {
    if (editingReferral) {
      setReferrals(referrals.map(r => 
        r.id === editingReferral.id ? editingReferral : r
      ));
      setIsEditDialogOpen(false);
      setEditingReferral(null);
    }
  };

  const handleDeleteConfirm = () => {
    if (deleteId !== null) {
      setReferrals(referrals.filter(r => r.id !== deleteId));
      setDeleteId(null);
    }
  };

  const filteredReferrals = referrals.filter(referral => {
    const matchesPartner = filterPartner === 'all' || referral.partnerName === filterPartner;
    const matchesStatus = filterStatus === 'all' || referral.status.toLowerCase() === filterStatus;
    const matchesPatientId = !filterPatientId || referral.patientId.toLowerCase().includes(filterPatientId.toLowerCase());
    const matchesDate = (!fromDate || referral.date >= fromDate) && 
                       (!toDate || referral.date <= toDate);
    return matchesPartner && matchesStatus && matchesPatientId && matchesDate;
  });

  // Pagination
  const totalPages = Math.ceil(filteredReferrals.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedReferrals = filteredReferrals.slice(startIndex, startIndex + itemsPerPage);

  const statusColors = {
    Pending: 'bg-yellow-100 text-yellow-700 border-yellow-300',
    Completed: 'bg-green-100 text-green-700 border-green-300',
    Cancelled: 'bg-red-100 text-red-700 border-red-300',
  };

  return (
    <div className="p-8 bg-gradient-to-br from-blue-50 to-white min-h-screen">
      {/* Page Title */}
      <div className="mb-8">
        <h1 className="text-blue-900">Referrals</h1>
      </div>

      {/* Filter Section */}
      <Card className="p-6 mb-8 bg-white border border-blue-100 shadow-sm rounded-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          {/* Date Range - From */}
          <div>
            <Label className="text-blue-900 mb-2 block text-sm">From Date</Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
              <Input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="pl-10 border-blue-200 focus:border-blue-400 focus:ring-blue-400 rounded-lg"
              />
            </div>
          </div>

          {/* Date Range - To */}
          <div>
            <Label className="text-blue-900 mb-2 block text-sm">To Date</Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
              <Input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="pl-10 border-blue-200 focus:border-blue-400 focus:ring-blue-400 rounded-lg"
              />
            </div>
          </div>

          {/* Partner Name */}
          <div>
            <Label className="text-blue-900 mb-2 block text-sm">Partner Name</Label>
            <Select value={filterPartner} onValueChange={setFilterPartner}>
              <SelectTrigger className="border-blue-200 focus:border-blue-400 focus:ring-blue-400 rounded-lg">
                <SelectValue placeholder="Select Partner" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Partners</SelectItem>
                <SelectItem value="Dr. Sarah Johnson">Dr. Sarah Johnson</SelectItem>
                <SelectItem value="Dr. Michael Chen">Dr. Michael Chen</SelectItem>
                <SelectItem value="Dr. Emily Rodriguez">Dr. Emily Rodriguez</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Patient ID */}
          <div>
            <Label className="text-blue-900 mb-2 block text-sm">Patient ID</Label>
            <Input
              type="text"
              placeholder="Search Patient ID..."
              value={filterPatientId}
              onChange={(e) => setFilterPatientId(e.target.value)}
              className="border-blue-200 focus:border-blue-400 focus:ring-blue-400 rounded-lg"
            />
          </div>

          {/* Status */}
          <div>
            <Label className="text-blue-900 mb-2 block text-sm">Status</Label>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="border-blue-200 focus:border-blue-400 focus:ring-blue-400 rounded-lg">
                <SelectValue placeholder="Select Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Buttons */}
          <div className="flex items-end gap-2">
            <Button
              onClick={handleSearch}
              className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-md rounded-lg transition-all hover:shadow-lg"
            >
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
            <Button
              onClick={handleResetFilters}
              variant="outline"
              className="flex-1 border-blue-300 text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset
            </Button>
          </div>
        </div>
      </Card>

      {/* Data Table */}
      <Card className="p-6 bg-white border border-blue-100 shadow-sm rounded-xl">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-blue-100">
                <th className="text-left py-4 px-4 text-sm text-blue-900">#</th>
                <th className="text-left py-4 px-4 text-sm text-blue-900">Date</th>
                <th className="text-left py-4 px-4 text-sm text-blue-900">Patient ID</th>
                <th className="text-left py-4 px-4 text-sm text-blue-900">Full Name</th>
                <th className="text-left py-4 px-4 text-sm text-blue-900">Partner's Name</th>
                <th className="text-left py-4 px-4 text-sm text-blue-900">Kasallik turi</th>
                <th className="text-left py-4 px-4 text-sm text-blue-900">Total Payment</th>
                <th className="text-left py-4 px-4 text-sm text-blue-900">Status</th>
                <th className="text-left py-4 px-4 text-sm text-blue-900">Case Description</th>
                <th className="text-left py-4 px-4 text-sm text-blue-900">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedReferrals.map((referral, index) => (
                <tr 
                  key={referral.id} 
                  className="border-b border-blue-50 hover:bg-blue-50 transition-all duration-200 cursor-pointer"
                >
                  <td className="py-4 px-4 text-sm text-gray-900">{startIndex + index + 1}</td>
                  <td className="py-4 px-4 text-sm text-gray-700">{referral.date}</td>
                  <td className="py-4 px-4 text-sm text-blue-600">{referral.patientId}</td>
                  <td className="py-4 px-4 text-sm text-gray-900">{referral.fullName}</td>
                  <td className="py-4 px-4 text-sm text-gray-700">{referral.partnerName}</td>
                  <td className="py-4 px-4 text-sm text-gray-700">{referral.diseaseType}</td>
                  <td className="py-4 px-4 text-sm text-gray-900">${referral.totalPayment.toLocaleString()}</td>
                  <td className="py-4 px-4">
                    <Badge 
                      variant="outline"
                      className={`${statusColors[referral.status]} border rounded-lg px-3 py-1`}
                    >
                      {referral.status}
                    </Badge>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-600 max-w-xs">
                    <div className="truncate" title={referral.caseDescription}>
                      {referral.caseDescription}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <TooltipProvider>
                      <div className="flex items-center gap-2">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEdit(referral)}
                              className="text-blue-600 hover:text-blue-700 hover:bg-blue-100 rounded-lg transition-all p-2"
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Edit Referral</p>
                          </TooltipContent>
                        </Tooltip>

                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setDeleteId(referral.id)}
                              className="text-red-600 hover:text-red-700 hover:bg-red-100 rounded-lg transition-all p-2"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Delete Referral</p>
                          </TooltipContent>
                        </Tooltip>
                      </div>
                    </TooltipProvider>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-6 flex justify-center">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious 
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                />
              </PaginationItem>
              
              {[...Array(totalPages)].map((_, i) => (
                <PaginationItem key={i + 1}>
                  <PaginationLink
                    onClick={() => setCurrentPage(i + 1)}
                    isActive={currentPage === i + 1}
                    className="cursor-pointer"
                  >
                    {i + 1}
                  </PaginationLink>
                </PaginationItem>
              ))}

              <PaginationItem>
                <PaginationNext 
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  className={currentPage === totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="bg-white max-w-2xl rounded-xl shadow-xl">
          <DialogHeader>
            <DialogTitle className="text-blue-900">Edit Referral</DialogTitle>
          </DialogHeader>
          {editingReferral && (
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                <Label className="text-blue-900 text-sm">Date</Label>
                <Input
                  type="date"
                  value={editingReferral.date}
                  onChange={(e) => setEditingReferral({ ...editingReferral, date: e.target.value })}
                  className="mt-1 border-blue-200 focus:border-blue-400 rounded-lg"
                />
              </div>
              <div>
                <Label className="text-blue-900 text-sm">Patient ID</Label>
                <Input
                  value={editingReferral.patientId}
                  onChange={(e) => setEditingReferral({ ...editingReferral, patientId: e.target.value })}
                  className="mt-1 border-blue-200 focus:border-blue-400 rounded-lg"
                />
              </div>
              <div>
                <Label className="text-blue-900 text-sm">Full Name</Label>
                <Input
                  value={editingReferral.fullName}
                  onChange={(e) => setEditingReferral({ ...editingReferral, fullName: e.target.value })}
                  className="mt-1 border-blue-200 focus:border-blue-400 rounded-lg"
                />
              </div>
              <div>
                <Label className="text-blue-900 text-sm">Partner's Name</Label>
                <Select
                  value={editingReferral.partnerName}
                  onValueChange={(value) => setEditingReferral({ ...editingReferral, partnerName: value })}
                >
                  <SelectTrigger className="mt-1 border-blue-200 rounded-lg">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Dr. Sarah Johnson">Dr. Sarah Johnson</SelectItem>
                    <SelectItem value="Dr. Michael Chen">Dr. Michael Chen</SelectItem>
                    <SelectItem value="Dr. Emily Rodriguez">Dr. Emily Rodriguez</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-blue-900 text-sm">Kasallik turi</Label>
                <Input
                  value={editingReferral.diseaseType}
                  onChange={(e) => setEditingReferral({ ...editingReferral, diseaseType: e.target.value })}
                  className="mt-1 border-blue-200 focus:border-blue-400 rounded-lg"
                />
              </div>
              <div>
                <Label className="text-blue-900 text-sm">Total Payment</Label>
                <Input
                  type="number"
                  value={editingReferral.totalPayment}
                  onChange={(e) => setEditingReferral({ ...editingReferral, totalPayment: parseFloat(e.target.value) })}
                  className="mt-1 border-blue-200 focus:border-blue-400 rounded-lg"
                />
              </div>
              <div>
                <Label className="text-blue-900 text-sm">Status</Label>
                <Select
                  value={editingReferral.status}
                  onValueChange={(value: any) => setEditingReferral({ ...editingReferral, status: value })}
                >
                  <SelectTrigger className="mt-1 border-blue-200 rounded-lg">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                    <SelectItem value="Cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="col-span-2">
                <Label className="text-blue-900 text-sm">Case Description</Label>
                <Input
                  value={editingReferral.caseDescription}
                  onChange={(e) => setEditingReferral({ ...editingReferral, caseDescription: e.target.value })}
                  className="mt-1 border-blue-200 focus:border-blue-400 rounded-lg"
                />
              </div>
              <div className="col-span-2 flex gap-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setIsEditDialogOpen(false)}
                  className="flex-1 border-blue-300 text-blue-600 hover:bg-blue-50 rounded-lg"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSaveEdit}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg shadow-md"
                >
                  Save Changes
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent className="bg-white rounded-xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-blue-900">Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the referral record.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-blue-300 text-blue-600 hover:bg-blue-50 rounded-lg">
              No
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteConfirm}
              className="bg-red-600 hover:bg-red-700 text-white rounded-lg"
            >
              Yes
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
