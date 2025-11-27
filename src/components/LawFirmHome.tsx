import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

export function LawFirmHome() {
  return (
    <div className="p-8 bg-gray-50">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Dashboard Overview</h1>
        <p className="text-gray-600">Welcome back, John. Here's what's happening with your cases today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="p-6 bg-white border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Active Cases</div>
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-blue-900">📁</span>
            </div>
          </div>
          <div className="text-3xl text-gray-900 mb-1">24</div>
          <div className="text-xs text-green-600">+2 from last week</div>
        </Card>

        <Card className="p-6 bg-white border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Pending Reviews</div>
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <span className="text-amber-900">⏳</span>
            </div>
          </div>
          <div className="text-3xl text-gray-900 mb-1">12</div>
          <div className="text-xs text-gray-500">Due this week</div>
        </Card>

        <Card className="p-6 bg-white border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Appointments</div>
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-purple-900">📅</span>
            </div>
          </div>
          <div className="text-3xl text-gray-900 mb-1">8</div>
          <div className="text-xs text-gray-500">Next 7 days</div>
        </Card>

        <Card className="p-6 bg-white border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Documents</div>
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-green-900">📄</span>
            </div>
          </div>
          <div className="text-3xl text-gray-900 mb-1">156</div>
          <div className="text-xs text-gray-500">Total files</div>
        </Card>
      </div>

      {/* Recent Cases and Upcoming Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Cases */}
        <Card className="p-6 bg-white border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-gray-900">Recent Cases</h2>
            <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
              View All
            </Button>
          </div>
          <div className="space-y-4">
            {[
              { id: 'CS-2024-001', client: 'ABC Corporation', type: 'Corporate Law', status: 'In Progress', priority: 'High' },
              { id: 'CS-2024-002', client: 'John Smith', type: 'Family Law', status: 'Review', priority: 'Medium' },
              { id: 'CS-2024-003', client: 'Tech Innovations Inc', type: 'IP Law', status: 'Discovery', priority: 'High' },
              { id: 'CS-2024-004', client: 'Green Energy Ltd', type: 'Environmental', status: 'Filing', priority: 'Low' },
            ].map((caseItem) => (
              <div
                key={caseItem.id}
                className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all cursor-pointer"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm text-gray-900">{caseItem.client}</span>
                    <Badge
                      variant="secondary"
                      className={`text-xs ${
                        caseItem.priority === 'High'
                          ? 'bg-red-100 text-red-700'
                          : caseItem.priority === 'Medium'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {caseItem.priority}
                    </Badge>
                  </div>
                  <div className="text-xs text-gray-500">{caseItem.id} • {caseItem.type}</div>
                </div>
                <Badge variant="outline" className="text-xs border-blue-300 text-blue-700">
                  {caseItem.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* Upcoming Tasks */}
        <Card className="p-6 bg-white border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-gray-900">Upcoming Tasks</h2>
            <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
              View All
            </Button>
          </div>
          <div className="space-y-4">
            {[
              { task: 'File motion for summary judgment', case: 'CS-2024-001', due: 'Today, 3:00 PM', urgent: true },
              { task: 'Client consultation meeting', case: 'CS-2024-005', due: 'Tomorrow, 10:00 AM', urgent: false },
              { task: 'Review contract amendments', case: 'CS-2024-002', due: 'Nov 15, 2:00 PM', urgent: false },
              { task: 'Submit discovery documents', case: 'CS-2024-003', due: 'Nov 16, 5:00 PM', urgent: true },
            ].map((taskItem, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all cursor-pointer"
              >
                <div className="w-5 h-5 mt-0.5 border-2 border-gray-300 rounded hover:border-blue-500"></div>
                <div className="flex-1">
                  <div className="text-sm text-gray-900 mb-1">{taskItem.task}</div>
                  <div className="text-xs text-gray-500">{taskItem.case}</div>
                </div>
                <div className="text-right">
                  <div className={`text-xs ${taskItem.urgent ? 'text-red-600' : 'text-gray-500'}`}>
                    {taskItem.due}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
