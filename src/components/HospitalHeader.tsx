import { useState, useEffect, useRef } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Bell,
  Search,
  UserCircle,
  LogOut,
  Settings,
  TrendingUp,
  Users,
  UserCheck,
  DollarSign,
  HelpCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

interface HospitalHeaderProps {
  activePage: string;
}

export function HospitalHeader({ activePage }: HospitalHeaderProps) {
  const [notifications] = useState(4);
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);

  // Close notification panel when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setShowNotifications(false);
      }
    };

    if (showNotifications) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showNotifications]);

  const notificationList = [
    {
      id: 1,
      sender: "Dr. Sarah Johnson",
      content: "New referral patient needs urgent consultation",
      time: "5 minutes ago",
      unread: true,
    },
    {
      id: 2,
      sender: "City General Hospital",
      content: "Partnership agreement renewal pending",
      time: "1 hour ago",
      unread: true,
    },
    {
      id: 3,
      sender: "Dr. Michael Chen",
      content: "Patient records updated successfully",
      time: "3 hours ago",
      unread: true,
    },
    {
      id: 4,
      sender: "Admin Department",
      content: "Monthly report is ready for review",
      time: "5 hours ago",
      unread: true,
    },
  ];
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("role");
    localStorage.setItem("logout", Date.now().toString());
    navigate("/login");
  };

  return (
    <header className="bg-white border-b border-blue-100 sticky top-0 z-50 shadow-sm">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between gap-3">
          {/* Logo and Branding */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-md">
              <span className="text-white text-xl">🏥</span>
            </div>
            <div>
              <div className="text-blue-900">Hospital CRM</div>
              <div className="text-xs text-blue-600">Admin Panel</div>
            </div>
          </div>

          {/* Right Side - Search, Notifications, User */}
          <div className="flex items-center gap-3">
            {/* Search Bar */}
            <div className="hidden md:block">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  type="text"
                  placeholder="Search..."
                  className="w-64 pl-9 pr-4 py-2 h-9 text-sm border-blue-200 focus:border-blue-400 focus:ring-blue-400 rounded-lg"
                />
              </div>
            </div>

            {/* Notifications */}
            <div className="relative" ref={notificationRef}>
              <Button
                variant="ghost"
                size="icon"
                className="relative hover:bg-blue-50 rounded-lg h-9 w-9"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Bell className="w-4 h-4 text-gray-600" />
                {notifications > 0 && (
                  <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 bg-red-500 text-white text-xs">
                    {notifications}
                  </Badge>
                )}
              </Button>

              {/* Notification Panel */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-xl border border-blue-100 z-50">
                  <div className="p-4 border-b border-blue-100">
                    <div className="flex items-center justify-between">
                      <h3 className="text-blue-900">Notifications</h3>
                      <Badge className="bg-blue-100 text-blue-700">
                        {notifications}
                      </Badge>
                    </div>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notificationList.map((notification) => (
                      <div
                        key={notification.id}
                        className={`p-4 border-b border-blue-50 hover:bg-blue-50 cursor-pointer transition-colors ${
                          notification.unread ? "bg-blue-50/30" : ""
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xs">
                              {notification.sender.charAt(0)}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <p className="text-sm text-blue-900 truncate">
                                {notification.sender}
                              </p>
                              {notification.unread && (
                                <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                              )}
                            </div>
                            <p className="text-sm text-gray-600 mb-1">
                              {notification.content}
                            </p>
                            <p className="text-xs text-gray-400">
                              {notification.time}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 border-t border-blue-100">
                    <button className="w-full text-center text-sm text-blue-600 hover:text-blue-700">
                      View all notifications
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* User Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="flex items-center gap-2 hover:bg-blue-50 rounded-lg h-9"
                >
                  <Avatar className="w-8 h-8">
                    <AvatarImage src="" alt="Admin" />
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                      AD
                    </AvatarFallback>
                  </Avatar>
                  <div className="hidden xl:block text-left">
                    <div className="text-sm text-gray-900">Admin User</div>
                    <div className="text-xs text-gray-500">Administrator</div>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64 bg-white">
                <DropdownMenuLabel>
                  <div className="flex items-center gap-3 pb-2">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src="" alt="Admin" />
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                        AD
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col space-y-0.5">
                      <p className="text-sm text-gray-900">Admin User</p>
                      <p className="text-xs text-gray-500">Administrator</p>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-gray-100">
                    <p className="text-xs text-gray-500">admin@hospital.com</p>
                    <p className="text-xs text-gray-400 mt-1">
                      Last login: Today at 9:30 AM
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer">
                  <UserCircle className="w-4 h-4 mr-2" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  <Settings className="w-4 h-4 mr-2" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  <HelpCircle className="w-4 h-4 mr-2" />
                  <span>Support</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="cursor-pointer text-red-600"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
}
