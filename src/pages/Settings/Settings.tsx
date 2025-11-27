import React, { useState } from "react";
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
import { Edit, Trash2, Plus } from "lucide-react";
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
import { LanguageSelect } from "../../components/ui/language-select";
import { useTranslation } from "react-i18next";

interface Illness {
  id: number;
  name: string;
  description: string;
}

export default function IllnessesSettings() {
  const [illnesses, setIllnesses] = useState<Illness[]>([
    { id: 1, name: "Flu", description: "Influenza virus infection" },
    { id: 2, name: "Diabetes", description: "High blood sugar disease" },
    { id: 3, name: "Hypertension", description: "High blood pressure" },
  ]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingIllness, setEditingIllness] = useState<Illness | null>(null);
  const [formData, setFormData] = useState({ name: "", description: "" });

  // Delete confirmation
  const [deleteId, setDeleteId] = useState<number | null>(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const totalPages = Math.ceil(illnesses.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedIllnesses = illnesses.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const { t } = useTranslation();

  const handleSave = () => {
    if (editingIllness) {
      setIllnesses(
        illnesses.map((ill) =>
          ill.id === editingIllness.id ? { ...ill, ...formData } : ill
        )
      );
      setEditingIllness(null);
    } else {
      const newIllness: Illness = {
        id: illnesses.length + 1,
        name: formData.name,
        description: formData.description,
      };
      setIllnesses([...illnesses, newIllness]);
    }
    setFormData({ name: "", description: "" });
    setIsDialogOpen(false);
  };

  const handleEdit = (illness: Illness) => {
    setEditingIllness(illness);
    setFormData({ name: illness.name, description: illness.description });
    setIsDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (deleteId !== null) {
      setIllnesses(illnesses.filter((ill) => ill.id !== deleteId));
      setDeleteId(null);
    }
  };

  const role = localStorage.getItem("role"); // 🔥 ROLE OLISH

  return (
    <div className="p-8 bg-gradient-to-br from-blue-50 to-white min-h-screenflex h-full flex-col bg-gradient-to-br from-blue-50 to-white p-6 md:p-8 overflow-hidden">
      <div className="flex flex-col gap-6 h-full">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl text-blue-900 mb-1">{t("settings")}</h1>
            <p>{t("settings_title")}</p>
          </div>
          <LanguageSelect />
        </div>

        {role !== "doctor" && (
          <div className="flex flex-col gap-6" style={{ height: "100%" }}>
            <Card className="p-6 bg-white border border-blue-100 shadow-sm rounded-xl mb-3">
              <Label className="text-blue-900 block text-md">
                {t("new-add-illnes")}
              </Label>
              <div className="flex items-end gap-3">
                {/* Commission % From */}
                <div className="w-full">
                  <Label className="text-blue-900 mb-2 block text-sm">
                    {t("illness_name")}
                  </Label>
                  <Input
                    type="text"
                    placeholder={t("illness_name")}
                    className="border-blue-200 focus:border-blue-400 focus:ring-blue-400 rounded-lg shadow-sm hover:shadow transition-shadow"
                  />
                </div>
                <Button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg shadow-md flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  {t("add-illnes")}
                </Button>

                {/* Reset Button */}
              </div>
            </Card>

            <Card className="p-6 bg-white border border-blue-100 shadow-sm rounded-xl flex-1 flex flex-col min-h-0">
              <div className="overflow-x-auto flex-1">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-blue-100">
                      <th className="text-left py-4 px-4 text-sm text-blue-900">
                        #
                      </th>
                      <th className="text-left py-4 px-4 text-sm text-blue-900">
                        {t("type_of_disease")}
                      </th>
                      <th
                        className="text-left py-4 px-4  text-sm text-blue-900 flex"
                        style={{ justifyContent: "end" }}
                      >
                        {t("action")}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedIllnesses.map((ill, index) => (
                      <tr
                        key={ill.id}
                        className="border-b border-blue-50 hover:bg-blue-50 transition-all duration-200"
                      >
                        <td className="py-4 px-4 text-sm text-gray-900">
                          {startIndex + index + 1}
                        </td>
                        <td className="py-4 px-4 text-sm text-gray-900">
                          {ill.name}
                        </td>
                        <td
                          style={{ justifyContent: "end" }}
                          className="w-full py-4 px-4 text-sm text-gray-900 flex justify-end gap-2"
                        >
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleEdit(ill)}
                                  className="text-blue-600 hover:text-blue-700 hover:bg-blue-100 rounded-lg p-2 transition-all"
                                >
                                  <Edit className="w-4 h-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Edit Illness</p>
                              </TooltipContent>
                            </Tooltip>

                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => setDeleteId(ill.id)}
                                  className="text-red-600 hover:text-red-700 hover:bg-red-100 rounded-lg p-2 transition-all"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Delete Illness</p>
                              </TooltipContent>
                            </Tooltip>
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
                          setCurrentPage((prev) =>
                            Math.min(totalPages, prev + 1)
                          )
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

            {/* Add/Edit Dialog */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogContent className="bg-white max-w-2xl rounded-xl shadow-xl">
                <DialogHeader>
                  <DialogTitle className="text-blue-900">
                    <h2>
                      {editingIllness ? t("edit_illness") : t("new-add-illnes")}{" "}
                    </h2>
                  </DialogTitle>
                </DialogHeader>
                <div className="grid grid-cols-1 gap-4 mt-4">
                  <div>
                    <Label className="text-blue-900 text-sm">
                      {t("type_of_disease")}
                    </Label>
                    <Input
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="mt-1 border-blue-200 focus:border-blue-400 rounded-lg"
                      placeholder="Type of disease"
                    />
                  </div>
                </div>
                <div className="flex gap-2 pt-4">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setIsDialogOpen(false);
                      setEditingIllness(null);
                      setFormData({ name: "", description: "" });
                    }}
                    className="flex-1 border-blue-300 text-blue-600 hover:bg-blue-50 rounded-lg"
                  >
                    {t("cencel")}
                  </Button>
                  <Button
                    onClick={handleSave}
                    className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg shadow-md"
                  >
                    <h2>
                      {editingIllness ? t("save_changes") : t("new-add-illnes")}{" "}
                    </h2>
                  </Button>
                </div>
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
                    {t("you_sure")}
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    {t("you_sure_desc")}
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel className="border-blue-300 text-blue-600 hover:bg-blue-50 rounded-lg">
                    {t("no")}
                  </AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleDeleteConfirm}
                    className="bg-red-600 hover:bg-red-700 text-white rounded-lg"
                  >
                    {t("yes")}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        )}
      </div>
    </div>
  );
}
