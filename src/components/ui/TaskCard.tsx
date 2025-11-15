import React from 'react';
import { Clock, User, AlertCircle } from 'lucide-react';
import { Task } from '../../types';

interface TaskCardProps {
  task: Task;
}

export default function TaskCard({ task }: TaskCardProps) {
  const statusColors = {
    'To Do': 'bg-gray-100 text-gray-800',
    'In Progress': 'bg-yellow-100 text-yellow-800',
    'Completed': 'bg-green-100 text-green-800'
  };

  const priorityColors = {
    'Low': 'text-green-600',
    'Medium': 'text-yellow-600',
    'High': 'text-red-600'
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[task.status]}`}>
          {task.status}
        </span>
      </div>
      
      <p className="text-gray-600 text-sm mb-4">{task.description}</p>
      
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1 text-gray-500">
            <Clock className="h-4 w-4" />
            <span>{task.dueDate}</span>
          </div>
          
          {task.assignee && (
            <div className="flex items-center space-x-1 text-gray-500">
              <User className="h-4 w-4" />
              <span>{task.assignee}</span>
            </div>
          )}
        </div>
        
        <div className={`flex items-center space-x-1 ${priorityColors[task.priority]}`}>
          <AlertCircle className="h-4 w-4" />
          <span className="font-medium">{task.priority}</span>
        </div>
      </div>
    </div>
  );
}