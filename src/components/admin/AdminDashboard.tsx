import React from 'react';
import { Users, UserCheck, TrendingUp, Package, FileText, CheckCircle, Calendar, AlertTriangle, Clock, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area } from 'recharts';
import StatsCard from '../ui/StatsCard';
import { mockStats, mockEmployees, mockClients, mockProjects, mockActivities, mockInternalMemos } from '../../data/mockData';

export default function AdminDashboard() {
  // Department distribution data
  const departmentData = [
    { name: 'Technical', count: 5, color: '#3B82F6' },
    { name: 'Operations', count: 4, color: '#10B981' },
    { name: 'Administration', count: 2, color: '#F59E0B' },
    { name: 'Sales', count: 1, color: '#EF4444' }
  ];

  // Project status data
  const projectStatusData = [
    { name: 'Completed', value: 3, color: '#10B981' },
    { name: 'In Progress', value: 1, color: '#3B82F6' },
    { name: 'Not Started', value: 1, color: '#F59E0B' },
    { name: 'On Hold', value: 0, color: '#EF4444' }
  ];

  // Monthly activity data
  const monthlyActivityData = [
    { month: 'Jul', projects: 2, clients: 3, employees: 1 },
    { month: 'Aug', projects: 3, clients: 5, employees: 2 },
    { month: 'Sep', projects: 4, clients: 8, employees: 3 },
    { month: 'Oct', projects: 6, clients: 12, employees: 4 },
    { month: 'Nov', projects: 7, clients: 18, employees: 6 },
    { month: 'Dec', projects: 8, clients: 20, employees: 8 },
    { month: 'Jan', projects: 8, clients: 24, employees: 12 }
  ];

  // Task completion data
  const taskCompletionData = [
    { week: 'Week 1', completed: 12, pending: 8 },
    { week: 'Week 2', completed: 15, pending: 6 },
    { week: 'Week 3', completed: 18, pending: 4 },
    { week: 'Week 4', completed: 22, pending: 3 }
  ];

  const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#EF4444'];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
        <p className="text-gray-600 mt-2">Welcome back! Here's a comprehensive view of Kings Ocean Marine Service operations.</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Employees"
          value={mockStats.totalEmployees}
          icon={UserCheck}
          trend={{ value: 3, isPositive: true }}
        />
        <StatsCard
          title="Total Clients"
          value={mockStats.totalClients}
          icon={Users}
          trend={{ value: 12, isPositive: true }}
        />
        <StatsCard
          title="Active Projects"
          value={mockStats.activeProjects}
          icon={TrendingUp}
          trend={{ value: 8, isPositive: true }}
        />
        <StatsCard
          title="Storage Items"
          value={mockStats.storageItems}
          icon={Package}
          trend={{ value: 2, isPositive: false }}
        />
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard
          title="Pending Approvals"
          value={mockStats.pendingApprovals}
          icon={CheckCircle}
          trend={{ value: 15, isPositive: false }}
        />
        <StatsCard
          title="Active Memos"
          value={mockStats.activeMemos}
          icon={FileText}
          trend={{ value: 5, isPositive: true }}
        />
        <StatsCard
          title="This Month's Tasks"
          value={47}
          icon={Calendar}
          trend={{ value: 23, isPositive: true }}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Distribution */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Employee Distribution by Department</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={departmentData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Project Status Distribution */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Status Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={projectStatusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {projectStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Growth Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Growth */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Growth Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyActivityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="projects" stroke="#3B82F6" strokeWidth={2} name="Projects" />
              <Line type="monotone" dataKey="clients" stroke="#10B981" strokeWidth={2} name="Clients" />
              <Line type="monotone" dataKey="employees" stroke="#F59E0B" strokeWidth={2} name="Employees" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Task Completion Trends */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Task Completion</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={taskCompletionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="completed" stackId="1" stroke="#10B981" fill="#10B981" fillOpacity={0.6} name="Completed" />
              <Area type="monotone" dataKey="pending" stackId="1" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.6} name="Pending" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Information Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
            <Activity className="h-5 w-5 text-blue-600" />
          </div>
          <div className="space-y-4">
            {mockActivities.slice(0, 5).map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className={`h-2 w-2 rounded-full mt-2 ${
                  activity.type === 'project' ? 'bg-blue-500' :
                  activity.type === 'client' ? 'bg-green-500' :
                  activity.type === 'employee' ? 'bg-purple-500' :
                  activity.type === 'storage' ? 'bg-yellow-500' :
                  'bg-gray-500'
                }`}></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900 font-medium">{activity.title}</p>
                  <p className="text-xs text-gray-500 truncate">{activity.description}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(activity.timestamp).toLocaleDateString()} • {activity.user}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Urgent Items */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Urgent Items</h3>
            <AlertTriangle className="h-5 w-5 text-red-600" />
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-red-900">Low Stock Alert</p>
                <p className="text-xs text-red-600">Safety Gear - 15 units left</p>
              </div>
              <Clock className="h-4 w-4 text-red-600" />
            </div>
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-yellow-900">Pending Approval</p>
                <p className="text-xs text-yellow-600">6 documents awaiting review</p>
              </div>
              <FileText className="h-4 w-4 text-yellow-600" />
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-blue-900">Project Deadline</p>
                <p className="text-xs text-blue-600">MV Ocean Star - Due Jan 20</p>
              </div>
              <Calendar className="h-4 w-4 text-blue-600" />
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-200 transition-colors">
              <div className="flex items-center space-x-3">
                <Users className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="font-medium text-gray-900">Add New Client</p>
                  <p className="text-sm text-gray-500">Register a new client in the system</p>
                </div>
              </div>
            </button>
            <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-green-50 hover:border-green-200 transition-colors">
              <div className="flex items-center space-x-3">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <div>
                  <p className="font-medium text-gray-900">Create New Project</p>
                  <p className="text-sm text-gray-500">Start a new marine service project</p>
                </div>
              </div>
            </button>
            <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-purple-50 hover:border-purple-200 transition-colors">
              <div className="flex items-center space-x-3">
                <FileText className="h-5 w-5 text-purple-600" />
                <div>
                  <p className="font-medium text-gray-900">Generate Report</p>
                  <p className="text-sm text-gray-500">Create monthly activity report</p>
                </div>
              </div>
            </button>
            <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-yellow-50 hover:border-yellow-200 transition-colors">
              <div className="flex items-center space-x-3">
                <Package className="h-5 w-5 text-yellow-600" />
                <div>
                  <p className="font-medium text-gray-900">Update Inventory</p>
                  <p className="text-sm text-gray-500">Modify storage item levels</p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Key Performance Indicators</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">98%</div>
            <div className="text-sm text-gray-600">Client Satisfaction</div>
            <div className="text-xs text-green-600 mt-1">↑ 2% from last month</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">87%</div>
            <div className="text-sm text-gray-600">Project Completion Rate</div>
            <div className="text-xs text-green-600 mt-1">↑ 5% from last month</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">24h</div>
            <div className="text-sm text-gray-600">Avg Response Time</div>
            <div className="text-xs text-green-600 mt-1">↓ 3h from last month</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-600 mb-2">156</div>
            <div className="text-sm text-gray-600">Tasks Completed</div>
            <div className="text-xs text-green-600 mt-1">↑ 12% from last month</div>
          </div>
        </div>
      </div>
    </div>
  );
}