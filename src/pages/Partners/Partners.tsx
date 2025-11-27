import { useState } from "react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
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
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../../components/ui/pagination";
import {
  Search,
  Plus,
  Calendar,
  RotateCcw,
  Edit,
  Trash2,
  Filter,
} from "lucide-react";
import { Link } from "react-router-dom";

interface Partner {
  id: number;
  partnerId: string;
  fullName: string;
  phoneNumber: string;
  username: string;
  commissions: number;
  address: string;
  password: string;
  totalReferrals: number;
  dateAdded: string;
}

const initialPartners: Partner[] = [
  {
    id: 1,
    partnerId: "DR-2024-001",
    fullName: "Dr. Sarah Johnson",
    phoneNumber: "+998 97 142 36 84",
    username: "sjohnson",
    commissions: 15,
    address: "123 Medical Plaza, New York, NY 10001",
    password: "pass123",
    totalReferrals: 45,
    dateAdded: "2024-01-15",
  },
  {
    id: 2,
    partnerId: "DR-2024-002",
    fullName: "Dr. Michael Chen",
    phoneNumber: "+998 97 142 36 84",
    username: "mchen",
    commissions: 12,
    address: "456 Healthcare Ave, Los Angeles, CA 90001",
    password: "secure456",
    totalReferrals: 38,
    dateAdded: "2024-02-20",
  },
  {
    id: 3,
    partnerId: "DR-2024-003",
    fullName: "Dr. Emily Rodriguez",
    phoneNumber: "+998 97 142 36 84",
    username: "erodriguez",
    commissions: 18,
    address: "789 Wellness Blvd, Chicago, IL 60601",
    password: "med789",
    totalReferrals: 52,
    dateAdded: "2024-03-10",
  },
  {
    id: 4,
    partnerId: "DR-2024-004",
    fullName: "Dr. James Wilson",
    phoneNumber: "+998 97 142 36 84",
    username: "jwilson",
    commissions: 20,
    address: "321 Health Street, Houston, TX 77001",
    password: "secure789",
    totalReferrals: 61,
    dateAdded: "2024-01-25",
  },
  {
    id: 5,
    partnerId: "DR-2024-005",
    fullName: "Dr. Lisa Anderson",
    phoneNumber: "+998 97 142 36 84",
    username: "landerson",
    commissions: 10,
    address: "654 Medical Center, Miami, FL 33101",
    password: "pass456",
    totalReferrals: 29,
    dateAdded: "2024-04-05",
  },
  {
    id: 6,
    partnerId: "DR-2024-006",
    fullName: "Dr. Robert Martinez",
    phoneNumber: "+998 97 142 36 84",
    username: "rmartinez",
    commissions: 16,
    address: "987 Care Avenue, Seattle, WA 98101",
    password: "med123",
    totalReferrals: 43,
    dateAdded: "2024-05-12",
  },
];

export function Partners() {
  const [partners, setPartners] = useState<Partner[]>(initialPartners);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingPartner, setEditingPartner] = useState<Partner | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Filters
  const [searchTerm, setSearchTerm] = useState("");
  const [commissionFrom, setCommissionFrom] = useState("");
  const [commissionTo, setCommissionTo] = useState("");
  const [dateAdded, setDateAdded] = useState("");

  // Form data
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    username: "",
    commissions: "",
    address: "",
    password: "",
  });

  const handleCreatePartner = () => {
    if (
      formData.fullName &&
      formData.phoneNumber &&
      formData.username &&
      formData.commissions
    ) {
      const newPartner: Partner = {
        id: partners.length + 1,
        partnerId: `PRT-2024-${String(partners.length + 1).padStart(3, "0")}`,
        fullName: formData.fullName,
        phoneNumber: formData.phoneNumber,
        username: formData.username,
        commissions: parseFloat(formData.commissions),
        address: formData.address,
        password: formData.password,
        totalReferrals: 0,
        dateAdded: new Date().toISOString().split("T")[0],
      };
      setPartners([...partners, newPartner]);
      setFormData({
        fullName: "",
        phoneNumber: "",
        username: "",
        commissions: "",
        address: "",
        password: "",
      });
      setIsCreateDialogOpen(false);
    }
  };

  const handleEdit = (partner: Partner) => {
    setEditingPartner({ ...partner });
    setIsEditDialogOpen(true);
  };

  const handleSaveEdit = () => {
    if (editingPartner) {
      setPartners(
        partners.map((p) => (p.id === editingPartner.id ? editingPartner : p))
      );
      setIsEditDialogOpen(false);
      setEditingPartner(null);
    }
  };

  const handleDeleteConfirm = () => {
    if (deleteId !== null) {
      setPartners(partners.filter((p) => p.id !== deleteId));
      setDeleteId(null);
    }
  };

  const handleResetFilters = () => {
    setSearchTerm("");
    setCommissionFrom("");
    setCommissionTo("");
    setDateAdded("");
    setCurrentPage(1);
  };

  const filteredPartners = partners.filter((partner) => {
    const matchesSearch =
      !searchTerm ||
      partner.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      partner.partnerId.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCommissionFrom =
      !commissionFrom || partner.commissions >= parseFloat(commissionFrom);
    const matchesCommissionTo =
      !commissionTo || partner.commissions <= parseFloat(commissionTo);
    const matchesDate = !dateAdded || partner.dateAdded === dateAdded;

    return (
      matchesSearch &&
      matchesCommissionFrom &&
      matchesCommissionTo &&
      matchesDate
    );
  });

  // Calculate total earnings
  const calculateTotal = (referrals: number, commission: number) => {
    const avgReferralValue = 800; // Average value per referral
    return (referrals * avgReferralValue * commission) / 100;
  };

  // Pagination
  const totalPages = Math.ceil(filteredPartners.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedPartners = filteredPartners.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <div className="flex h-full flex-col bg-gradient-to-br from-blue-50 to-white p-6 md:p-8 overflow-hidden">
      <div className="flex flex-col gap-6 h-full">
        {/* Page Title */}
        <div className="flex flex-wrap gap-3 items-center justify-between">
          <h1 className="text-3xl text-blue-900">Partners</h1>
          <Button
            onClick={() => setIsCreateDialogOpen(true)}
            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-md rounded-lg transition-all hover:shadow-lg"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Partner
          </Button>
        </div>

        {/* Filters Section - Inline Horizontal Layout */}
        <Card className="p-6 bg-white border border-blue-100 shadow-sm rounded-xl shrink-0">
          <div className="flex flex-wrap items-end gap-3">
          {/* Search Input */}
          <div className="flex-1 min-w-[200px]">
            <Label className="text-blue-900 mb-2 block text-sm">Search</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
              <Input
                type="text"
                placeholder="Search by name or Partner ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-blue-200 focus:border-blue-400 focus:ring-blue-400 rounded-lg shadow-sm hover:shadow transition-shadow"
              />
            </div>
          </div>

          {/* Commission % From */}
          <div className="w-32">
            <Label className="text-blue-900 mb-2 block text-sm">From (%)</Label>
            <Input
              type="number"
              placeholder="0"
              value={commissionFrom}
              onChange={(e) => setCommissionFrom(e.target.value)}
              className="border-blue-200 focus:border-blue-400 focus:ring-blue-400 rounded-lg shadow-sm hover:shadow transition-shadow"
            />
          </div>

          {/* Commission % To */}
          <div className="w-32">
            <Label className="text-blue-900 mb-2 block text-sm">To (%)</Label>
            <Input
              type="number"
              placeholder="100"
              value={commissionTo}
              onChange={(e) => setCommissionTo(e.target.value)}
              className="border-blue-200 focus:border-blue-400 focus:ring-blue-400 rounded-lg shadow-sm hover:shadow transition-shadow"
            />
          </div>

          {/* Date Added */}
          <div className="w-44">
            <Label className="text-blue-900 mb-2 block text-sm">
              Date Added
            </Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none z-10" />
              <Input
                type="date"
                value={dateAdded}
                onChange={(e) => setDateAdded(e.target.value)}
                className="pl-10 border-blue-200 focus:border-blue-400 focus:ring-blue-400 rounded-lg shadow-sm hover:shadow transition-shadow"
              />
            </div>
          </div>

          {/* Apply Filter Button */}
          <Button
            onClick={() => setCurrentPage(1)}
            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg shadow-md hover:shadow-lg transition-all"
          >
            <Filter className="w-4 h-4 mr-2" />
            Apply Filter
          </Button>

          {/* Reset Button */}
          <Button
            onClick={handleResetFilters}
            variant="outline"
            className="border-blue-300 text-blue-600 hover:bg-blue-50 rounded-lg shadow-sm hover:shadow transition-all"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>
          </div>
        </Card>

        {/* Partners Table */}
        <Card className="p-6 bg-white border border-blue-100 shadow-sm rounded-xl flex-1 flex flex-col min-h-0">
          <div className="flex-1 overflow-hidden">
            <div className="h-full overflow-auto">
              <table className="w-full">
                <thead className="sticky top-0 bg-white">
                  <tr className="border-b-2 border-blue-100">
                <th className="text-left py-4 px-4 text-sm text-blue-900">#</th>
                <th className="text-left py-4 px-4 text-sm text-blue-900">
                  Partner ID
                </th>
                <th className="text-left py-4 px-4 text-sm text-blue-900">
                  Full Name
                </th>
                <th className="text-left py-4 px-4 text-sm text-blue-900">
                  Phone
                </th>
                <th className="text-left py-4 px-4 text-sm text-blue-900">
                  Total Referrals
                </th>
                <th className="text-left py-4 px-4 text-sm text-blue-900">
                  Commissions %
                </th>
                <th className="text-left py-4 px-4 text-sm text-blue-900">
                  Total %
                </th>
                <th className="text-left py-4 px-4 text-sm text-blue-900">
                  Address
                </th>
                <th className="text-left py-4 px-4 text-sm text-blue-900">
                  Actions
                </th>
              </tr>
                </thead>
                <tbody>
                  {paginatedPartners.map((partner, index) => (
                    <tr
                      key={partner.id}
                      className="border-b border-blue-50 hover:bg-blue-50 transition-all duration-200"
                    >
                      <td className="py-4 px-4 text-sm text-gray-900">
                        {startIndex + index + 1}
                      </td>
                      <Link to={`/partners/${partner.id}`}>
                        <td className="py-4 px-4 text-sm text-blue-600">
                          {partner.partnerId}
                        </td>
                      </Link>
                      <td className="py-4 px-4 text-sm text-gray-900">
                        {partner.fullName}
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-900">
                        {partner.phoneNumber}
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-700">
                        {partner.totalReferrals}
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-900">
                        {partner.commissions}%
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-900">45 %</td>
                      <td className="py-4 px-4 text-sm text-gray-600 max-w-min">
                        <div className="truncate" title={partner.address}>
                          {partner.address}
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
                                  onClick={() => handleEdit(partner)}
                                  className="text-blue-600 hover:text-blue-700 hover:bg-blue-100 rounded-lg transition-all p-2"
                                >
                                  <Edit className="w-4 h-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Edit Partner</p>
                              </TooltipContent>
                            </Tooltip>

                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => setDeleteId(partner.id)}
                                  className="text-red-600 hover:text-red-700 hover:bg-red-100 rounded-lg transition-all p-2"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Delete Partner</p>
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

      {/* Create Partner Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="bg-white max-w-3xl rounded-xl shadow-xl">
          <DialogHeader>
            <DialogTitle className="text-blue-900">
              Create New Partner
            </DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              <Label className="text-blue-900 text-sm">Full Name</Label>
              <Input
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
                className="mt-1 border-blue-200 focus:border-blue-400 rounded-lg"
                placeholder="Dr. John Doe"
              />
            </div>
            <div>
              <Label className="text-blue-900 text-sm">Phone Number</Label>
              <Input
                value={formData.phoneNumber}
                onChange={(e) =>
                  setFormData({ ...formData, phoneNumber: e.target.value })
                }
                className="mt-1 border-blue-200 focus:border-blue-400 rounded-lg"
                placeholder="+1 (555) 123-4567"
              />
            </div>

            <div>
              <Label className="text-blue-900 text-sm">Commissions (%)</Label>
              <Input
                type="number"
                value={formData.commissions}
                onChange={(e) =>
                  setFormData({ ...formData, commissions: e.target.value })
                }
                className="mt-1 border-blue-200 focus:border-blue-400 rounded-lg"
                placeholder="15"
              />
            </div>
            <div>
              <Label className="text-blue-900 text-sm">Address</Label>
              <Textarea
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                className="mt-1 border-blue-200 focus:border-blue-400 rounded-lg"
                placeholder="123 Medical Plaza, New York"
              />
            </div>
            <div>
              <Label className="text-blue-900 text-sm">Username</Label>
              <Input
                value={formData.username}
                onChange={(e) =>
                  setFormData({ ...formData, username: e.target.value })
                }
                className="mt-1 border-blue-200 focus:border-blue-400 rounded-lg"
                placeholder="jdoe"
              />
            </div>
            <div>
              <Label className="text-blue-900 text-sm">Password</Label>
              <Input
                type="password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                className="mt-1 border-blue-200 focus:border-blue-400 rounded-lg"
                placeholder="••••••••"
              />
            </div>
          </div>
          <div className="flex gap-2 pt-4">
            <Button
              variant="outline"
              onClick={() => setIsCreateDialogOpen(false)}
              className="flex-1 border-blue-300 text-blue-600 hover:bg-blue-50 rounded-lg"
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreatePartner}
              className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg shadow-md"
            >
              Save Partner
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Partner Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="bg-white max-w-3xl rounded-xl shadow-xl">
          <DialogHeader>
            <DialogTitle className="text-blue-900">Edit Partner</DialogTitle>
          </DialogHeader>
          {editingPartner && (
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                <Label className="text-blue-900 text-sm">Full Name</Label>
                <Input
                  value={editingPartner.fullName}
                  onChange={(e) =>
                    setEditingPartner({
                      ...editingPartner,
                      fullName: e.target.value,
                    })
                  }
                  className="mt-1 border-blue-200 focus:border-blue-400 rounded-lg"
                />
              </div>
              <div>
                <Label className="text-blue-900 text-sm">Phone Number</Label>
                <Input
                  value={editingPartner.phoneNumber}
                  onChange={(e) =>
                    setEditingPartner({
                      ...editingPartner,
                      phoneNumber: e.target.value,
                    })
                  }
                  className="mt-1 border-blue-200 focus:border-blue-400 rounded-lg"
                />
              </div>
              <div>
                <Label className="text-blue-900 text-sm">Username</Label>
                <Input
                  value={editingPartner.username}
                  onChange={(e) =>
                    setEditingPartner({
                      ...editingPartner,
                      username: e.target.value,
                    })
                  }
                  className="mt-1 border-blue-200 focus:border-blue-400 rounded-lg"
                />
              </div>
              <div>
                <Label className="text-blue-900 text-sm">Commissions (%)</Label>
                <Input
                  type="number"
                  value={editingPartner.commissions}
                  onChange={(e) =>
                    setEditingPartner({
                      ...editingPartner,
                      commissions: parseFloat(e.target.value),
                    })
                  }
                  className="mt-1 border-blue-200 focus:border-blue-400 rounded-lg"
                />
              </div>
              <div>
                <Label className="text-blue-900 text-sm">Total Referrals</Label>
                <Input
                  type="number"
                  value={editingPartner.totalReferrals}
                  onChange={(e) =>
                    setEditingPartner({
                      ...editingPartner,
                      totalReferrals: parseInt(e.target.value),
                    })
                  }
                  className="mt-1 border-blue-200 focus:border-blue-400 rounded-lg"
                />
              </div>
              <div>
                <Label className="text-blue-900 text-sm">Password</Label>
                <Input
                  type="password"
                  value={editingPartner.password}
                  onChange={(e) =>
                    setEditingPartner({
                      ...editingPartner,
                      password: e.target.value,
                    })
                  }
                  className="mt-1 border-blue-200 focus:border-blue-400 rounded-lg"
                />
              </div>
              <div className="col-span-2">
                <Label className="text-blue-900 text-sm">Address</Label>
                <Textarea
                  value={editingPartner.address}
                  onChange={(e) =>
                    setEditingPartner({
                      ...editingPartner,
                      address: e.target.value,
                    })
                  }
                  className="mt-1 border-blue-200 focus:border-blue-400 rounded-lg"
                  rows={3}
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
              Are you sure you want to delete this partner? This action cannot
              be undone and will remove all associated data.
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
