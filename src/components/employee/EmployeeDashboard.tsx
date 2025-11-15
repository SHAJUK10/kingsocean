import React from 'react';
import TaskCard from '../ui/TaskCard';
import { mockTasks } from '../../data/mockData';

export default function EmployeeDashboard() {
  const tasksByStatus = {
    'To Do': mockTasks.filter(task => task.status === 'To Do'),
    'In Progress': mockTasks.filter(task => task.status === 'In Progress'),
    'Completed': mockTasks.filter(task => task.status === 'Completed')
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">My Tasks</h2>
        <p className="text-gray-600 mt-2">Manage your assigned tasks and track progress.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">To Do</h3>
            <p className="text-2xl font-bold text-blue-600">{tasksByStatus['To Do'].length}</p>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">In Progress</h3>
            <p className="text-2xl font-bold text-yellow-600">{tasksByStatus['In Progress'].length}</p>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Completed</h3>
            <p className="text-2xl font-bold text-green-600">{tasksByStatus['Completed'].length}</p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {Object.entries(tasksByStatus).map(([status, tasks]) => (
          <div key={status}>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">{status} Tasks</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {tasks.map(task => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
            {tasks.length === 0 && (
              <div className="text-center py-8 bg-gray-50 rounded-lg">
                <p className="text-gray-500">No {status.toLowerCase()} tasks</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}