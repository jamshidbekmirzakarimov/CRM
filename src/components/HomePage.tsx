import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ComposedChart, Bar, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Diamond, Circle } from 'lucide-react';

const temperatureRainfallData = [
  { month: 'Jan', temperature: 8, rainfall: 80 },
  { month: 'Feb', temperature: 10, rainfall: 90 },
  { month: 'Mar', temperature: 12, rainfall: 100 },
  { month: 'Apr', temperature: 16, rainfall: 120 },
  { month: 'May', temperature: 20, rainfall: 180 },
  { month: 'Jun', temperature: 24, rainfall: 220 },
  { month: 'Jul', temperature: 28, rainfall: 280 },
  { month: 'Aug', temperature: 32, rainfall: 320 },
  { month: 'Sep', temperature: 28, rainfall: 260 },
  { month: 'Oct', temperature: 20, rainfall: 200 },
  { month: 'Nov', temperature: 14, rainfall: 140 },
  { month: 'Dec', temperature: 10, rainfall: 100 },
];

const stockData = [
  { date: '01', prosus: 50.65, co38: 50.65 },
  { date: '02', prosus: 51.2, co38: 51.0 },
  { date: '03', prosus: 50.8, co38: 51.5 },
  { date: '04', prosus: 52.1, co38: 52.0 },
  { date: '05', prosus: 51.5, co38: 52.5 },
  { date: '06', prosus: 53.0, co38: 53.2 },
  { date: '07', prosus: 54.2, co38: 54.0 },
  { date: '08', prosus: 55.1, co38: 54.8 },
  { date: '09', prosus: 56.5, co38: 55.5 },
  { date: '10', prosus: 57.8, co38: 56.8 },
  { date: '11', prosus: 58.5, co38: 57.5 },
  { date: '12', prosus: 59.2, co38: 58.2 },
  { date: '13', prosus: 60.1, co38: 59.0 },
  { date: '14', prosus: 61.5, co38: 59.8 },
  { date: '15', prosus: 62.75, co38: 60.5 },
  { date: '16', prosus: 61.2, co38: 60.8 },
  { date: '17', prosus: 60.5, co38: 61.2 },
  { date: '18', prosus: 61.8, co38: 61.5 },
  { date: '19', prosus: 60.2, co38: 61.0 },
  { date: '20', prosus: 58.5, co38: 60.5 },
  { date: '21', prosus: 59.8, co38: 60.8 },
  { date: '22', prosus: 61.5, co38: 61.2 },
  { date: '23', prosus: 63.2, co38: 61.8 },
  { date: '24', prosus: 62.5, co38: 62.0 },
  { date: '25', prosus: 61.8, co38: 62.2 },
];

export function HomePage() {
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  return (
    <div className="flex-1 flex flex-col h-screen bg-blue-50">
      {/* Header */}
      <header className="bg-white border-b border-blue-200 px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex-1 max-w-md mx-auto px-8">
            <Input
              type="text"
              placeholder="Search..."
              className="w-full rounded-full border-blue-300"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 border-2 border-blue-500 flex items-center justify-center">
              <Diamond className="w-5 h-5 text-blue-500" />
            </button>
            <button className="w-10 h-10 border-2 border-blue-500 rounded-full flex items-center justify-center">
              <Circle className="w-5 h-5 text-blue-500" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto p-8">
        <div className="max-w-7xl">
          {/* Date Filters */}
          <Card className="p-6 mb-6 bg-white border border-blue-200 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <label className="block text-sm mb-2 text-blue-700">From Date</label>
                <Input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="w-full border-blue-300"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm mb-2 text-blue-700">To Date</label>
                <Input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="w-full border-blue-300"
                />
              </div>
              <div className="pt-7">
                <Button className="bg-blue-500 hover:bg-blue-600 text-white">
                  Butom
                </Button>
              </div>
            </div>
          </Card>

          {/* Metric Cards */}
          <div className="grid grid-cols-4 gap-6 mb-6">
            <Card className="p-6 bg-white border border-blue-200 shadow-sm">
              <div className="inline-block bg-blue-500 text-white px-3 py-1 rounded-full text-sm mb-4">
                Total Partners
              </div>
              <div className="text-3xl text-blue-600">10</div>
            </Card>

            <Card className="p-6 bg-white border border-blue-200 shadow-sm relative">
              <div className="inline-block bg-blue-500 text-white px-3 py-1 rounded-full text-sm mb-4">
                Total Patient
              </div>
              <Badge className="absolute top-6 right-6 bg-blue-400 text-white hover:bg-blue-500 px-3 py-1">
                Asma Azamatova
              </Badge>
              <div className="text-3xl text-blue-600">10</div>
            </Card>

            <Card className="p-6 bg-white border border-blue-200 shadow-sm">
              <div className="inline-block bg-blue-500 text-white px-3 py-1 rounded-full text-sm mb-4">
                Unpaid Commis...
              </div>
              <div className="text-3xl text-blue-600">10</div>
            </Card>

            <Card className="p-6 bg-white border border-blue-200 shadow-sm">
              <div className="inline-block bg-blue-500 text-white px-3 py-1 rounded-full text-sm mb-4">
                Total Commissio...
              </div>
              <div className="text-3xl text-blue-600">10</div>
            </Card>
          </div>

          {/* Temperature & Rainfall Chart */}
          <Card className="p-6 mb-6 bg-white border border-blue-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="inline-block bg-blue-500 text-white px-3 py-1 rounded text-sm">
                Chart
              </div>
              <Button variant="outline" className="border-blue-400 text-blue-600 hover:bg-blue-50">
                Filter
              </Button>
            </div>
            <div className="h-96 bg-blue-50 p-6 rounded">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={temperatureRainfallData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis 
                    dataKey="month" 
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis 
                    yAxisId="left"
                    label={{ value: 'Temperature', angle: -90, position: 'insideLeft', style: { fontSize: 12, fill: '#666' } }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis 
                    yAxisId="right"
                    orientation="right"
                    label={{ value: 'Rainfall', angle: 90, position: 'insideRight', style: { fontSize: 12, fill: '#666' } }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip />
                  <Legend 
                    verticalAlign="bottom"
                    content={() => (
                      <div className="text-center pt-4">
                        <h3 className="text-blue-600">Average Monthly Temperature and Rainfall</h3>
                        <div className="flex items-center justify-center gap-6 mt-2">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                            <span className="text-sm text-blue-600">Temperature</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-blue-400"></div>
                            <span className="text-sm text-blue-600">Rainfall</span>
                          </div>
                        </div>
                      </div>
                    )}
                  />
                  <Bar yAxisId="right" dataKey="rainfall" fill="#60a5fa" radius={[4, 4, 0, 0]} />
                  <Line 
                    yAxisId="left" 
                    type="monotone" 
                    dataKey="temperature" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    dot={{ fill: '#3b82f6', r: 4 }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Stock Comparison Chart */}
          <Card className="p-6 bg-white border border-blue-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="inline-block bg-blue-500 text-white px-3 py-1 rounded text-sm">
                Chart
              </div>
              <Button variant="outline" className="border-blue-400 text-blue-600 hover:bg-blue-50">
                Filter
              </Button>
            </div>
            <div className="h-96 bg-white p-6 rounded border border-blue-200">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stockData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis 
                    dataKey="date"
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis 
                    domain={[48, 64]}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip />
                  <Legend 
                    verticalAlign="top"
                    align="left"
                    content={() => (
                      <div className="flex items-center gap-6 mb-4">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-blue-500"></div>
                          <span className="text-sm text-blue-700">Prosus NV (Xetra)</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-blue-400"></div>
                          <span className="text-sm text-blue-700">CO 38 Tage</span>
                        </div>
                      </div>
                    )}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="prosus" 
                    stroke="#3b82f6" 
                    fill="#93c5fd" 
                    fillOpacity={0.6}
                    strokeWidth={2}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="co38" 
                    stroke="#1e3a8a" 
                    fill="#3b82f6" 
                    fillOpacity={0.4}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
