import {
  LayoutDashboard,
  Users,
  FileText,
  ChevronLeft,
  ChevronRight,
  Settings,
  LogOut,
} from "lucide-react";
import { Button } from "../../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../ui/dropdown-menu";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

interface HospitalSidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  onLogout: () => void;
}

export function Sidebar({
  collapsed,
  onToggleCollapse,
  onLogout,
}: HospitalSidebarProps) {
  const navigate = useNavigate();

  // 🔥 ROLE OLAMIZ
  const role = localStorage.getItem("role");
  const { t } = useTranslation();
  // 🔥 ROLE ASOSIDA FILTER QILAMIZ
  const menuItems = [
    {
      id: "dashboard",
      icon: LayoutDashboard,
      label: t("dashboard"),
      path: "/",
    },
    { id: "partners", icon: Users, label: t("partners"), path: "/partners" },

    // doctor bo‘lsa Referrals ko‘rinmaydi
    ...(role !== "doctor"
      ? [
          {
            id: "referrals",
            icon: FileText,
            label: t("referrals"),
            path: "/referrals",
          },
        ]
      : []),
  ];

  const handleLogout = () => {
    localStorage.removeItem("role");
    localStorage.setItem("logout", Date.now().toString());
    navigate("/login");
  };

  return (
    <aside
      className={`relative bg-white border-r border-blue-100 flex flex-col shadow-sm transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Collapse Toggle */}
      <Button
        variant="ghost"
        size="icon"
        onClick={onToggleCollapse}
        className="absolute top-4 -right-4 z-10 hover:bg-blue-50 rounded-full bg-white border border-blue-100 shadow-sm w-8 h-8"
      >
        {collapsed ? (
          <ChevronRight className="w-4 h-4 text-gray-600" />
        ) : (
          <ChevronLeft className="w-4 h-4 text-gray-600" />
        )}
      </Button>

      {/* NAVIGATION */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.id}
                to={item.path}
                className={({ isActive }) =>
                  `w-full flex items-center ${
                    collapsed ? "justify-center" : "gap-3"
                  } px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? "bg-blue-50 text-blue-600 shadow-sm"
                      : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                  }`
                }
                title={collapsed ? item.label : ""}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* SETTINGS + LOGOUT */}
      <div className="border-t border-blue-100 p-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className={`w-full flex items-center ${
                collapsed ? "justify-center" : "gap-3"
              } px-4 py-3 rounded-lg transition-all text-gray-600 hover:bg-blue-50 hover:text-blue-600`}
              title={collapsed ? "Settings" : ""}
            >
              <Settings className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span>{t("settings")}</span>}
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="start" className="w-48 bg-white ml-4">
            <DropdownMenuLabel>{t("settings")}</DropdownMenuLabel>
            <DropdownMenuSeparator />

            {/* doctor bo'lsa Preferences yo'qoladi */}

            <Link to="/settings">
              <DropdownMenuItem className="cursor-pointer">
                <Settings className="w-4 h-4 mr-2" />
                <span>{t("preferences")}</span>
              </DropdownMenuItem>
            </Link>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              className="cursor-pointer text-red-600"
              onClick={handleLogout}
            >
              <LogOut className="w-4 h-4 mr-2" />
              <span>{t("logout")}</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </aside>
  );
}
