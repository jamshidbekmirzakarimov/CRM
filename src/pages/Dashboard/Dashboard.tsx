import { useState } from "react";
import { Card } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { Label } from "../../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  Calendar,
  Users,
  UserCheck,
  DollarSign,
  Search,
  Filter,
} from "lucide-react";

const yearlyData = [
  { month: "Jan", patients: 245, revenue: 45000, referrals: 38 },
  { month: "Feb", patients: 278, revenue: 52000, referrals: 42 },
  { month: "Mar", patients: 312, revenue: 58000, referrals: 48 },
  { month: "Apr", patients: 298, revenue: 54000, referrals: 45 },
  { month: "May", patients: 334, revenue: 61000, referrals: 52 },
  { month: "Jun", patients: 356, revenue: 65000, referrals: 58 },
  { month: "Jul", patients: 389, revenue: 72000, referrals: 62 },
  { month: "Aug", patients: 402, revenue: 75000, referrals: 65 },
  { month: "Sep", patients: 378, revenue: 68000, referrals: 60 },
  { month: "Oct", patients: 421, revenue: 78000, referrals: 68 },
  { month: "Nov", patients: 445, revenue: 82000, referrals: 72 },
  { month: "Dec", patients: 412, revenue: 76000, referrals: 67 },
];

const monthlyPatientData = [
  { week: "Week 1", patients: 85, appointments: 92 },
  { week: "Week 2", patients: 92, appointments: 98 },
  { week: "Week 3", patients: 78, appointments: 84 },
  { week: "Week 4", patients: 105, appointments: 112 },
];

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const patientTypeData = [
  { name: "New Patients", value: 285, color: "#3b82f6" },
  { name: "Returning Patients", value: 425, color: "#14b8a6" },
  { name: "Emergency Cases", value: 156, color: "#f59e0b" },
  { name: "Referrals", value: 234, color: "#8b5cf6" },
];

export function Dashboard() {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [selectedYear, setSelectedYear] = useState("2024");
  const [selectedMonth, setSelectedMonth] = useState("November");

  return (
    <div className="h-full overflow-y-auto scroll-smooth">
      <div className="p-6 max-w-[1920px] mx-auto">
        {/* Filters Section */}
        <Card className="p-4 mb-4 bg-white border border-blue-100 shadow-sm rounded-xl hover:shadow-md transition-shadow">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {/* From Date */}
            <div>
              <Label className="text-blue-900 mb-1 block text-xs">
                From Date
              </Label>
              <div className="relative">
                <Calendar className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-3 h-3 pointer-events-none" />
                <Input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="w-full pl-8 text-sm h-9 border-blue-200 focus:border-blue-400 focus:ring-blue-400 rounded-lg"
                />
              </div>
            </div>

            {/* To Date */}
            <div>
              <Label className="text-blue-900 mb-1 block text-xs">
                To Date
              </Label>
              <div className="relative">
                <Calendar className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-3 h-3 pointer-events-none" />
                <Input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="w-full pl-8 text-sm h-9 border-blue-200 focus:border-blue-400 focus:ring-blue-400 rounded-lg"
                />
              </div>
            </div>

            {/* Filter Button */}
            <div className="flex items-end">
              <Button className="w-full h-9 text-sm bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-md rounded-lg transition-all hover:shadow-lg">
                <Filter className="w-3 h-3 mr-1" />
                Apply Filter
              </Button>
            </div>
          </div>
        </Card>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          {/* Total Partners Card */}
          <Card className="p-4 bg-white border border-blue-100 shadow-sm hover:shadow-md transition-all duration-300 rounded-xl cursor-pointer hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-xs text-gray-600">Total Partners</p>
                <h3 className="text-2xl text-gray-900">42</h3>
                <p className="text-xs text-gray-500">Active partners</p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </Card>

          {/* Total Patients Card */}
          <Card className="p-4 bg-white border border-blue-100 shadow-sm hover:shadow-md transition-all duration-300 rounded-xl cursor-pointer hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-xs text-gray-600">Total Patients</p>
                <h3 className="text-2xl text-gray-900">1,248</h3>
                <p className="text-xs text-gray-500">This year</p>
              </div>
              <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <UserCheck className="w-5 h-5 text-teal-600" />
              </div>
            </div>
          </Card>

          {/* Unpaid Commissions Card */}
          <Card className="p-4 bg-white border border-blue-100 shadow-sm hover:shadow-md transition-all duration-300 rounded-xl cursor-pointer hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-xs text-gray-600">Unpaid Commissions</p>
                <h3 className="text-2xl text-gray-900">$12,450</h3>
                <p className="text-xs text-gray-500">Pending payment</p>
              </div>
              <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <DollarSign className="w-5 h-5 text-amber-600" />
              </div>
            </div>
          </Card>

          {/* Total Commissions Card */}
          <Card className="p-4 bg-white border border-blue-100 shadow-sm hover:shadow-md transition-all duration-300 rounded-xl cursor-pointer hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-xs text-gray-600">Total Commissions</p>
                <h3 className="text-2xl text-gray-900">$85,240</h3>
                <p className="text-xs text-gray-500">Total earnings</p>
              </div>
              <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <DollarSign className="w-5 h-5 text-emerald-600" />
              </div>
            </div>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 gap-4">
          {/* Yearly Overview Chart */}
          <Card className="p-4 bg-white border border-blue-100 shadow-lg rounded-xl hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="text-blue-900 mb-0.5">Yearly Overview</h2>
                <p className="text-xs text-gray-500">
                  Patient and referral trends
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Select value={selectedYear} onValueChange={setSelectedYear}>
                  <SelectTrigger className="w-28 h-8 text-sm border-blue-200 focus:border-blue-400 rounded-lg shadow-sm">
                    <SelectValue placeholder="Select year" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2024">2024</SelectItem>
                    <SelectItem value="2023">2023</SelectItem>
                    <SelectItem value="2022">2022</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={yearlyData}>
                  <defs>
                    <linearGradient
                      id="colorPatients"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient
                      id="colorReferrals"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.1} />
                      <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#e0e7ff"
                    strokeOpacity={0.5}
                  />
                  <XAxis
                    dataKey="month"
                    stroke="#64748b"
                    style={{ fontSize: "11px" }}
                    tickLine={false}
                  />
                  <YAxis
                    stroke="#64748b"
                    style={{ fontSize: "11px" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #dbeafe",
                      borderRadius: "8px",
                      boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
                      padding: "8px",
                      fontSize: "11px",
                    }}
                    cursor={{
                      stroke: "#3b82f6",
                      strokeWidth: 2,
                      strokeDasharray: "5 5",
                    }}
                  />
                  <Legend
                    wrapperStyle={{ paddingTop: "12px", fontSize: "11px" }}
                    iconType="circle"
                  />
                  <Line
                    type="monotone"
                    dataKey="patients"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={{
                      fill: "#3b82f6",
                      r: 3,
                      strokeWidth: 2,
                      stroke: "#fff",
                    }}
                    activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }}
                    name="Patients"
                    fill="url(#colorPatients)"
                    animationDuration={1500}
                    animationEasing="ease-in-out"
                  />
                  <Line
                    type="monotone"
                    dataKey="referrals"
                    stroke="#14b8a6"
                    strokeWidth={2}
                    dot={{
                      fill: "#14b8a6",
                      r: 3,
                      strokeWidth: 2,
                      stroke: "#fff",
                    }}
                    activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }}
                    name="Referrals"
                    fill="url(#colorReferrals)"
                    animationDuration={1500}
                    animationEasing="ease-in-out"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Bar Chart and Doughnut Chart Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Monthly Patient Statistics */}
            <Card className="p-4 bg-white border border-blue-100 shadow-lg rounded-xl hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="text-blue-900 mb-0.5">
                    Monthly Patient Statistics
                  </h2>
                  <p className="text-xs text-gray-500">Weekly breakdown</p>
                </div>
                <div className="flex items-center gap-2">
                  <Select
                    value={selectedMonth}
                    onValueChange={setSelectedMonth}
                  >
                    <SelectTrigger className="w-32 h-8 text-sm border-blue-200 focus:border-blue-400 rounded-lg shadow-sm">
                      <SelectValue placeholder="Select month" />
                    </SelectTrigger>
                    <SelectContent>
                      {months.map((month) => (
                        <SelectItem key={month} value={month}>
                          {month}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyPatientData}>
                    <defs>
                      <linearGradient
                        id="barPatients"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity={1} />
                        <stop
                          offset="100%"
                          stopColor="#60a5fa"
                          stopOpacity={0.8}
                        />
                      </linearGradient>
                      <linearGradient
                        id="barAppointments"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#14b8a6" stopOpacity={1} />
                        <stop
                          offset="100%"
                          stopColor="#2dd4bf"
                          stopOpacity={0.8}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#e0e7ff"
                      strokeOpacity={0.5}
                    />
                    <XAxis
                      dataKey="week"
                      stroke="#64748b"
                      style={{ fontSize: "11px" }}
                      tickLine={false}
                    />
                    <YAxis
                      stroke="#64748b"
                      style={{ fontSize: "11px" }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "1px solid #dbeafe",
                        borderRadius: "8px",
                        boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
                        padding: "8px",
                        fontSize: "11px",
                      }}
                      cursor={{ fill: "rgba(59, 130, 246, 0.1)" }}
                    />
                    <Legend
                      wrapperStyle={{ paddingTop: "12px", fontSize: "11px" }}
                      iconType="circle"
                    />
                    <Bar
                      dataKey="patients"
                      fill="url(#barPatients)"
                      radius={[8, 8, 0, 0]}
                      name="Patients"
                      animationDuration={1500}
                      animationEasing="ease-in-out"
                    />
                    <Bar
                      dataKey="appointments"
                      fill="url(#barAppointments)"
                      radius={[8, 8, 0, 0]}
                      name="Appointments"
                      animationDuration={1500}
                      animationEasing="ease-in-out"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Patient Type Distribution */}
            <Card className="p-6 bg-white border border-blue-100 shadow-lg rounded-xl hover:shadow-xl transition-all duration-300">
              <div className="flex items-center gap-6 h-full">
                {/* Chart on the left */}
                <div className="flex-shrink-0 w-80 h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={patientTypeData}
                        cx="50%"
                        cy="50%"
                        innerRadius={80}
                        outerRadius={130}
                        paddingAngle={5}
                        dataKey="value"
                        animationDuration={1500}
                        animationEasing="ease-in-out"
                      >
                        {patientTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "white",
                          border: "1px solid #dbeafe",
                          borderRadius: "8px",
                          boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
                          padding: "8px",
                          fontSize: "11px",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                {/* Text and legend on the right */}
                <div className="flex-1 flex flex-col justify-center">
                  <div className="mb-6">
                    <h2 className="text-blue-900 mb-1">
                      Patient Type Distribution
                    </h2>
                    <p className="text-xs text-gray-500">
                      Current year breakdown
                    </p>
                  </div>

                  <div className="space-y-4">
                    {patientTypeData.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="w-3 h-3 rounded-full flex-shrink-0"
                            style={{ backgroundColor: item.color }}
                          />
                          <span className="text-sm text-gray-700">
                            {item.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-blue-900">{item.value}</span>
                          <span className="text-xs text-gray-500">
                            patients
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 pt-4 border-t border-blue-100">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">
                        Total Patients
                      </span>
                      <span className="text-blue-900">
                        {patientTypeData.reduce(
                          (sum, item) => sum + item.value,
                          0
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
