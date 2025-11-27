import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Calendar, Search } from 'lucide-react';
import { DealsTable } from './DealsTable';

const barChartData = [
  { month: 'Jan', value: 45 },
  { month: 'Feb', value: 52 },
  { month: 'Mar', value: 48 },
  { month: 'Apr', value: 61 },
  { month: 'May', value: 55 },
  { month: 'Jun', value: 67 },
  { month: 'Jul', value: 72 },
  { month: 'Aug', value: 65 },
  { month: 'Sep', value: 59 },
  { month: 'Oct', value: 70 },
  { month: 'Nov', value: 78 },
  { month: 'Dec', value: 68 },
];

const areaChartData = [
  { month: 'Jan', value: 30 },
  { month: 'Feb', value: 35 },
  { month: 'Mar', value: 45 },
  { month: 'Apr', value: 50 },
  { month: 'May', value: 55 },
  { month: 'Jun', value: 65 },
  { month: 'Jul', value: 70 },
  { month: 'Aug', value: 75 },
  { month: 'Sep', value: 80 },
  { month: 'Oct', value: 85 },
  { month: 'Nov', value: 90 },
  { month: 'Dec', value: 95 },
];

export function Dashboard() {
  const [activeFilter, setActiveFilter] = useState('deals');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-green-600">All Leads</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              type="text"
              placeholder="Search"
              className="pl-10 w-64"
            />
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-3 gap-6">
        {/* Left Panel - Analytics */}
        <div className="col-span-1 space-y-6">
          <Card className="p-6">
            <div className="space-y-4">
              {/* Date Range */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">From Date</span>
                </div>
                <Input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="w-full"
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">To Date</span>
                </div>
                <Input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="w-full"
                />
              </div>

              {/* Filter Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-2">
                <Button
                  variant={activeFilter === 'deals' ? 'default' : 'outline'}
                  onClick={() => setActiveFilter('deals')}
                  className="bg-gray-700 hover:bg-gray-800 text-white"
                >
                  Deals
                </Button>
                <Button
                  variant={activeFilter === 'leads' ? 'default' : 'outline'}
                  onClick={() => setActiveFilter('leads')}
                  className="bg-gray-700 hover:bg-gray-800 text-white"
                >
                  Leads
                </Button>
                <Button
                  variant={activeFilter === 'open' ? 'default' : 'outline'}
                  onClick={() => setActiveFilter('open')}
                  className="bg-gray-700 hover:bg-gray-800 text-white"
                >
                  Open
                </Button>
                <Button
                  variant={activeFilter === 'leads2' ? 'default' : 'outline'}
                  onClick={() => setActiveFilter('leads2')}
                  className="bg-gray-700 hover:bg-gray-800 text-white"
                >
                  Leads
                </Button>
              </div>

              <Button className="w-full bg-gray-700 hover:bg-gray-800 text-white">
                Save
              </Button>
            </div>
          </Card>

          {/* Bar Chart */}
          <Card className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm text-gray-600">Monthly Performance</h3>
              </div>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 10 }} />
                    <Tooltip />
                    <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Card>

          {/* Area Chart */}
          <Card className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm text-gray-600">Growth Trend</h3>
              </div>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={areaChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 10 }} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#3b82f6"
                      fill="#93c5fd"
                      fillOpacity={0.6}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Card>
        </div>

        {/* Middle Panel - Deals Table */}
        <div className="col-span-1">
          <Card className="p-6 h-full">
            <DealsTable />
          </Card>
        </div>

        {/* Right Panel - Settings */}
        <div className="col-span-1">
          <Card className="p-6 h-full">
            <div className="space-y-6">
              <div>
                <h3 className="text-sm text-gray-600 mb-4">Settings</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-600 mb-2 block">Home</label>
                  <Input placeholder="Home" className="w-full" />
                </div>

                <div>
                  <label className="text-sm text-gray-600 mb-2 block">Partners</label>
                  <Input placeholder="Partners" className="w-full" />
                </div>

                <div className="space-y-2">
                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1">New</Button>
                    <Button variant="outline" className="flex-1">Res...</Button>
                    <Button variant="outline" className="flex-1">Res...</Button>
                    <Button variant="outline" className="flex-1">St...</Button>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-sm text-gray-600">From Date</span>
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-sm text-gray-600">To Date</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="h-32 bg-gradient-to-br from-cyan-100 to-cyan-50 rounded border border-cyan-200"></div>
                  <div className="h-32 bg-gradient-to-br from-pink-100 to-pink-50 rounded border border-pink-200"></div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
