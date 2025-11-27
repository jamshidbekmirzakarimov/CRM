import React, { useState } from "react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../components/ui/alert-dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../../components/ui/tooltip";
import { Badge } from "../../components/ui/badge";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../../components/ui/pagination";
import { Calendar, Search, RotateCcw, Edit, Trash2 } from "lucide-react";

interface Referral {
  id: number;
  date: string;
  partner_id: string;
  fullName: string;
  partnerName: string;
  patient_Id: string;
  phone: string;
  diseaseType: string;
  totalPayment: number;
  status: "Process" | "Payed" | "Not_paid";
  caseDescription: string;
}

const initialReferrals: Referral[] = [
  {
    id: 1,
    date: "2024-11-10",
    partner_id: "PRT-2024-001",
    fullName: "Alice Williams",
    patient_Id: "PAT-2024-001",
    partnerName: "Dr. Sarah Johnson",
    phone: "+998907774309",
    diseaseType: "Kardiologiya",
    totalPayment: 1200,
    status: "Process",
    caseDescription: "Urgent cardiology consultation required for chest pain",
  },
  {
    id: 2,
    date: "2024-11-08",
    partner_id: "PRT-2024-002",
    fullName: "Robert Brown",
    patient_Id: "PAT-2024-001",
    partnerName: "Dr. Michael Chen",
    phone: "+998907774309",
    diseaseType: "Ortopediya",
    totalPayment: 850,
    status: "Payed",
    caseDescription: "Follow-up after knee surgery and physical therapy",
  },
  {
    id: 3,
    date: "2024-11-12",
    partner_id: "PRT-2024-003",
    fullName: "Maria Garcia",
    patient_Id: "PAT-2024-001",
    partnerName: "Dr. Emily Rodriguez",
    phone: "+998907774309",
    diseaseType: "Pediatriya",
    totalPayment: 450,
    status: "Payed",
    caseDescription: "Regular pediatric checkup and vaccination",
  },
  {
    id: 4,
    date: "2024-11-05",
    partner_id: "PRT-2024-004",
    fullName: "James Wilson",
    patient_Id: "PAT-2024-001",
    partnerName: "Dr. Sarah Johnson",
    phone: "+998907774309",
    diseaseType: "Nevrologiya",
    totalPayment: 1500,
    status: "Process",
    caseDescription: "MRI scan required for persistent headaches",
  },
  {
    id: 5,
    date: "2024-11-03",
    partner_id: "PRT-2024-005",
    fullName: "Emma Thompson",
    patient_Id: "PAT-2024-001",
    partnerName: "Dr. Michael Chen",
    phone: "+998907774309",
    diseaseType: "Dermatologiya",
    totalPayment: 300,
    status: "Not_paid",
    caseDescription: "Patient Not_paid appointment due to personal reasons",
  },
  {
    id: 6,
    date: "2024-11-11",
    partner_id: "PRT-2024-006",
    fullName: "David Martinez",
    patient_Id: "PAT-2024-001",
    partnerName: "Dr. Emily Rodriguez",
    phone: "+998907774309",
    diseaseType: "Oftalmologiya",
    totalPayment: 650,
    status: "Payed",
    caseDescription: "Eye examination and prescription glasses",
  },
  {
    id: 7,
    date: "2024-11-09",
    partner_id: "PRT-2024-007",
    fullName: "Sophia Anderson",
    patient_Id: "PAT-2024-001",
    partnerName: "Dr. Sarah Johnson",
    phone: "+998907774309",
    diseaseType: "Endokrinologiya",
    totalPayment: 980,
    status: "Process",
    caseDescription: "Diabetes management and blood sugar monitoring",
  },
  {
    id: 8,
    date: "2024-11-07",
    partner_id: "PRT-2024-008",
    fullName: "Michael Lee",
    patient_Id: "PAT-2024-001",
    partnerName: "Dr. Michael Chen",
    phone: "+998907774309",
    diseaseType: "Gastroenterologiya",
    totalPayment: 1100,
    status: "Payed",
    caseDescription: "Endoscopy procedure for stomach pain diagnosis",
  },
];

export function Referrals() {
  const [referrals, setReferrals] = useState<Referral[]>(initialReferrals);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [filterPartner, setFilterPartner] = useState("all");
  const [filterpartner_id, setFilterpartner_id] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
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
    setFromDate("");
    setToDate("");
    setFilterPartner("all");
    setFilterpartner_id("");
    setFilterStatus("all");
    setCurrentPage(1);
  };

  const handleEdit = (referral: Referral) => {
    setEditingReferral({ ...referral });
    setIsEditDialogOpen(true);
  };

  const handleSaveEdit = () => {
    if (editingReferral) {
      setReferrals(
        referrals.map((r) =>
          r.id === editingReferral.id ? editingReferral : r
        )
      );
      setIsEditDialogOpen(false);
      setEditingReferral(null);
    }
  };

  const handleDeleteConfirm = () => {
    if (deleteId !== null) {
      setReferrals(referrals.filter((r) => r.id !== deleteId));
      setDeleteId(null);
    }
  };

  const filteredReferrals = referrals.filter((referral) => {
    const matchesPartner =
      filterPartner === "all" || referral.partnerName === filterPartner;
    const matchesStatus =
      filterStatus === "all" || referral.status.toLowerCase() === filterStatus;
    const matchespartner_id =
      !filterpartner_id ||
      referral.partner_id
        .toLowerCase()
        .includes(filterpartner_id.toLowerCase());
    const matchesDate =
      (!fromDate || referral.date >= fromDate) &&
      (!toDate || referral.date <= toDate);
    return matchesPartner && matchesStatus && matchespartner_id && matchesDate;
  });

  // Pagination
  const totalPages = Math.ceil(filteredReferrals.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedReferrals = filteredReferrals.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const statusColors = {
    Process: "bg-yellow-100 text-yellow-700 border-yellow-300",
    Payed: "bg-green-100 text-green-700 border-green-300",
    Not_paid: "bg-red-100 text-red-700 border-red-300",
  };

  function formatUzbPhone(phone) {
    // faqat oxirgi 9 raqamni olib, +998 XX XXX XX XX formatiga qo‘yish
    const digits = phone.replace(/\D/g, ""); // faqat raqamlarni qoldiradi
    if (digits.length === 9) {
      // misol: 90 7774309
      return `+998 ${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(
        5,
        7
      )} ${digits.slice(7, 9)}`;
    } else if (digits.length === 12 && digits.startsWith("998")) {
      // misol: 998907774309
      return `+998 ${digits.slice(3, 5)} ${digits.slice(5, 8)} ${digits.slice(
        8,
        10
      )} ${digits.slice(10, 12)}`;
    } else {
      return phone; // format mos kelmasa shunchaki chiqaradi
    }
  }

  return (
    <div className="flex h-full flex-col bg-gradient-to-br from-blue-50 to-white p-6 md:p-8 overflow-hidden">
      <div className="flex flex-col gap-6 h-full">
        {/* Page Title */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <h1 className="text-blue-900 text-2xl md:text-3xl">Referrals</h1>
        </div>

        {/* Filter Section */}
        <Card className="p-6 bg-white border border-blue-100 shadow-sm rounded-xl shrink-0">
          <div className="flex flex-wrap items-end gap-4">
            {/* Date Range - From */}
            <div className="min-w-[220px] flex-1 md:flex-none">
              <Label className="text-blue-900 mb-2 block text-sm">
                From Date
              </Label>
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
            <div className="min-w-[220px] flex-1 md:flex-none">
              <Label className="text-blue-900 mb-2 block text-sm">
                To Date
              </Label>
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
            <div className="min-w-[220px] flex-1 md:flex-none">
              <Label className="text-blue-900 mb-2 block text-sm">
                Partner Name
              </Label>
              <Select value={filterPartner} onValueChange={setFilterPartner}>
                <SelectTrigger className="border-blue-200 focus:border-blue-400 focus:ring-blue-400 rounded-lg">
                  <SelectValue placeholder="Select Partner" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Partners</SelectItem>
                  <SelectItem value="Dr. Sarah Johnson">
                    Dr. Sarah Johnson
                  </SelectItem>
                  <SelectItem value="Dr. Michael Chen">
                    Dr. Michael Chen
                  </SelectItem>
                  <SelectItem value="Dr. Emily Rodriguez">
                    Dr. Emily Rodriguez
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Patient ID */}
            <div className="min-w-[200px] flex-1 md:flex-none">
              <Label className="text-blue-900 mb-2 block text-sm">
                Patient ID
              </Label>
              <Input
                type="text"
                placeholder="Search Patient ID..."
                value={filterpartner_id}
                onChange={(e) => setFilterpartner_id(e.target.value)}
                className="border-blue-200 focus:border-blue-400 focus:ring-blue-400 rounded-lg"
              />
            </div>

            {/* Status */}
            <div className="min-w-[180px] flex-1 md:flex-none">
              <Label className="text-blue-900 mb-2 block text-sm">Status</Label>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="border-blue-200 focus:border-blue-400 focus:ring-blue-400 rounded-lg">
                  <SelectValue placeholder="Select Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="Process">Process</SelectItem>
                  <SelectItem value="Payed">Payed</SelectItem>
                  <SelectItem value="Not_paid">Not_paid</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Buttons */}
            <div className="flex min-w-[220px] flex-1 items-end gap-2">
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
        <Card className="p-6 bg-white border border-blue-100 shadow-sm rounded-xl flex-1 flex flex-col min-h-0">
          <div className="flex-1 overflow-hidden">
            <div className="h-full overflow-auto rounded-xl">
              <table className="w-full">
                <thead className="sticky top-0 bg-white">
                  <tr className="border-b-2 border-blue-100">
                    <th className="text-left py-4 px-2 text-sm text-blue-900">
                      Id
                    </th>
                    <th className="text-left py-4 px-2 text-sm text-blue-900">
                      Date
                    </th>
                    <th className="text-left py-4 px-2 text-sm text-blue-900">
                      Partner’s Id
                    </th>
                    <th className="text-left py-4 px-2 text-sm text-blue-900">
                      Partner’s Name
                    </th>
                    <th className="text-left py-4 px-2 text-sm text-blue-900">
                      Patient Id
                    </th>
                    <th className="text-left py-4 px-2 text-sm text-blue-900">
                      Patient Name
                    </th>
                    <th className="text-left py-4 px-2 text-sm text-blue-900">
                      Phone
                    </th>
                    <th className="text-left py-4 px-2 text-sm text-blue-900">
                      Type of Illness
                    </th>
                    <th className="text-left py-4 px-2 text-sm text-blue-900">
                      Total Payment
                    </th>
                    <th className="text-left py-4 px-2 text-sm text-blue-900">
                      Description
                    </th>
                    <th className="text-left py-4 px-2 text-sm text-blue-900">
                      Status
                    </th>
                    <th className="text-left py-4 px-2 text-sm text-blue-900">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedReferrals.map((referral, index) => (
                    <tr
                      key={referral.id}
                      className="border-b border-blue-50 hover:bg-blue-50 transition-all duration-200 cursor-pointer"
                    >
                      <td className="py-4 px-2 text-sm text-gray-900">
                        {startIndex + index + 1}
                      </td>
                      <td className="py-4 px-2 text-sm text-gray-700">
                        {referral.date}
                      </td>
                      <td className="py-4 px-2 text-sm text-blue-600">
                        <div className="truncate">{referral.partner_id}</div>
                      </td>
                      <td className="py-4 px-2 text-sm text-gray-700">
                        {referral.partnerName}
                      </td>
                      <td className="py-4 px-2 text-sm text-blue-600">
                        <div className="truncate">{referral.patient_Id}</div>
                      </td>

                      <td className="py-4 px-2 text-sm text-gray-900">
                        {referral.fullName}
                      </td>
                      <td className="py-4 px-2 text-sm text-gray-600 max-w-min-2">
                        <div className="truncate">
                          {formatUzbPhone(referral.phone)}
                        </div>
                      </td>
                      <td className="py-4 px-2 text-sm text-gray-700">
                        {referral.diseaseType}
                      </td>
                      <td className="py-4 px-2 text-sm text-gray-900">
                        ${referral.totalPayment.toLocaleString()}
                      </td>
                      <td className="py-4 px-2 text-sm text-gray-600 max-w-min">
                        <div
                          className="truncate"
                          title={referral.caseDescription}
                        >
                          {referral.caseDescription}
                        </div>
                      </td>
                      <td className="py-4 px-2">
                        <Badge
                          variant="outline"
                          className={`${
                            statusColors[referral.status]
                          } border rounded-lg px-3 py-1`}
                        >
                          {referral.status}
                        </Badge>
                      </td>
                      <td className="py-4 px-2">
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
          </div>

          {/* Pagination */}
          <div className="mt-6 flex justify-center shrink-0">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    onClick={() =>
                      setCurrentPage((prev) => Math.max(1, prev - 1))
                    }
                    className={
                      currentPage === 1
                        ? "pointer-events-none opacity-50"
                        : "cursor-pointer"
                    }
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
                    onClick={() =>
                      setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                    }
                    className={
                      currentPage === totalPages
                        ? "pointer-events-none opacity-50"
                        : "cursor-pointer"
                    }
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </Card>
      </div>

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
                  onChange={(e) =>
                    setEditingReferral({
                      ...editingReferral,
                      date: e.target.value,
                    })
                  }
                  className="mt-1 border-blue-200 focus:border-blue-400 rounded-lg"
                />
              </div>
              <div>
                <Label className="text-blue-900 text-sm">Patient ID</Label>
                <Input
                  value={editingReferral.partner_id}
                  onChange={(e) =>
                    setEditingReferral({
                      ...editingReferral,
                      partner_id: e.target.value,
                    })
                  }
                  className="mt-1 border-blue-200 focus:border-blue-400 rounded-lg"
                />
              </div>
              <div>
                <Label className="text-blue-900 text-sm">Full Name</Label>
                <Input
                  value={editingReferral.fullName}
                  onChange={(e) =>
                    setEditingReferral({
                      ...editingReferral,
                      fullName: e.target.value,
                    })
                  }
                  className="mt-1 border-blue-200 focus:border-blue-400 rounded-lg"
                />
              </div>
              <div>
                <Label className="text-blue-900 text-sm">Partner's Name</Label>
                <Select
                  value={editingReferral.partnerName}
                  onValueChange={(value) =>
                    setEditingReferral({
                      ...editingReferral,
                      partnerName: value,
                    })
                  }
                >
                  <SelectTrigger className="mt-1 border-blue-200 rounded-lg">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Dr. Sarah Johnson">
                      Dr. Sarah Johnson
                    </SelectItem>
                    <SelectItem value="Dr. Michael Chen">
                      Dr. Michael Chen
                    </SelectItem>
                    <SelectItem value="Dr. Emily Rodriguez">
                      Dr. Emily Rodriguez
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-blue-900 text-sm">Type of Illness</Label>
                <Input
                  value={editingReferral.diseaseType}
                  onChange={(e) =>
                    setEditingReferral({
                      ...editingReferral,
                      diseaseType: e.target.value,
                    })
                  }
                  className="mt-1 border-blue-200 focus:border-blue-400 rounded-lg"
                />
              </div>
              <div>
                <Label className="text-blue-900 text-sm">Total Payment</Label>
                <Input
                  type="number"
                  value={editingReferral.totalPayment}
                  onChange={(e) =>
                    setEditingReferral({
                      ...editingReferral,
                      totalPayment: parseFloat(e.target.value),
                    })
                  }
                  className="mt-1 border-blue-200 focus:border-blue-400 rounded-lg"
                />
              </div>
              <div>
                <Label className="text-blue-900 text-sm">Status</Label>
                <Select
                  value={editingReferral.status}
                  onValueChange={(value: any) =>
                    setEditingReferral({ ...editingReferral, status: value })
                  }
                >
                  <SelectTrigger className="mt-1 border-blue-200 rounded-lg">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Process">Process</SelectItem>
                    <SelectItem value="Payed">Payed</SelectItem>
                    <SelectItem value="Not_paid">Not_paid</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="col-span-2">
                <Label className="text-blue-900 text-sm">
                  Case Description
                </Label>
                <Input
                  value={editingReferral.caseDescription}
                  onChange={(e) =>
                    setEditingReferral({
                      ...editingReferral,
                      caseDescription: e.target.value,
                    })
                  }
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
      <AlertDialog
        open={deleteId !== null}
        onOpenChange={() => setDeleteId(null)}
      >
        <AlertDialogContent className="bg-white rounded-xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-blue-900">
              Are you sure?
            </AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              referral record.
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
