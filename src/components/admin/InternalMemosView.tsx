import React from 'react';
import { FileText, AlertCircle, Megaphone, Bell, Plus, X } from 'lucide-react';
import Table from '../ui/Table';
import { mockInternalMemos } from '../../data/mockData';
import { InternalMemo } from '../../types';

export default function InternalMemosView() {
  const [memos, setMemos] = React.useState<InternalMemo[]>(mockInternalMemos);
  const [showAddForm, setShowAddForm] = React.useState(false);
  const [selectedMemo, setSelectedMemo] = React.useState<InternalMemo | null>(null);
  const [showDetails, setShowDetails] = React.useState(false);
  const [formData, setFormData] = React.useState({
    title: '',
    content: '',
    type: 'Memo' as InternalMemo['type'],
    priority: 'Medium' as InternalMemo['priority'],
    department: '',
    status: 'Draft' as InternalMemo['status']
  });

  const columns = [
    { 
      key: 'type', 
      label: 'Type',
      render: (value: InternalMemo['type']) => {
        const icons = {
          'Memo': FileText,
          'Announcement': Megaphone,
          'Notice': Bell
        };
        const Icon = icons[value];
        return (
          <div className="flex items-center">
            <Icon className="h-4 w-4 mr-2 text-blue-600" />
            <span>{value}</span>
          </div>
        );
      }
    },
    { key: 'title', label: 'Title' },
    { key: 'department', label: 'Department' },
    { key: 'publishedBy', label: 'Published By' },
    { key: 'publishedDate', label: 'Published Date' },
    { 
      key: 'priority', 
      label: 'Priority',
      render: (value: InternalMemo['priority']) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'High' ? 'bg-red-100 text-red-800' : 
          value === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
          'bg-green-100 text-green-800'
        }`}>
          {value}
        </span>
      )
    },
    { 
      key: 'status', 
      label: 'Status',
      render: (value: InternalMemo['status']) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'Published' ? 'bg-green-100 text-green-800' : 
          value === 'Draft' ? 'bg-gray-100 text-gray-800' :
          'bg-yellow-100 text-yellow-800'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (value: any, row: InternalMemo) => (
        <button
          onClick={() => {
            setSelectedMemo(row);
            setShowDetails(true);
          }}
          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
        >
          View Details
        </button>
      )
    }
  ];

  const handleAddMemo = () => {
    setShowAddForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newMemo: InternalMemo = {
      id: (memos.length + 1).toString(),
      ...formData,
      publishedBy: 'Current User',
      publishedDate: new Date().toISOString().split('T')[0]
    };
    setMemos([...memos, newMemo]);
    setFormData({
      title: '',
      content: '',
      type: 'Memo',
      priority: 'Medium',
      department: '',
      status: 'Draft'
    });
    setShowAddForm(false);
  };

  const handleDeleteMemo = (id: string) => {
    if (confirm('Are you sure you want to delete this memo?')) {
      setMemos(memos.filter(memo => memo.id !== id));
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const getTypeIcon = (type: InternalMemo['type']) => {
    switch (type) {
      case 'Memo':
        return FileText;
      case 'Announcement':
        return Megaphone;
      case 'Notice':
        return Bell;
      default:
        return FileText;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Internal Memos & Notices</h2>
        <p className="text-gray-600 mt-2">Manage internal communications, announcements, and notices.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <FileText className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Memos</p>
              <p className="text-2xl font-semibold text-gray-900">
                {memos.filter(memo => memo.type === 'Memo').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-green-50 rounded-lg flex items-center justify-center">
              <Megaphone className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Announcements</p>
              <p className="text-2xl font-semibold text-gray-900">
                {memos.filter(memo => memo.type === 'Announcement').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-yellow-50 rounded-lg flex items-center justify-center">
              <Bell className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Notices</p>
              <p className="text-2xl font-semibold text-gray-900">
                {memos.filter(memo => memo.type === 'Notice').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Memo Details Modal */}
      {showDetails && selectedMemo && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center">
                {React.createElement(getTypeIcon(selectedMemo.type), { className: "h-6 w-6 text-blue-600 mr-2" })}
                <h3 className="text-xl font-semibold text-gray-900">{selectedMemo.title}</h3>
              </div>
              <button
                onClick={() => setShowDetails(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Type</p>
                  <p className="font-medium text-gray-900">{selectedMemo.type}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Priority</p>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    selectedMemo.priority === 'High' ? 'bg-red-100 text-red-800' : 
                    selectedMemo.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {selectedMemo.priority}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Department</p>
                  <p className="font-medium text-gray-900">{selectedMemo.department}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Status</p>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    selectedMemo.status === 'Published' ? 'bg-green-100 text-green-800' : 
                    selectedMemo.status === 'Draft' ? 'bg-gray-100 text-gray-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {selectedMemo.status}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Published By</p>
                  <p className="font-medium text-gray-900">{selectedMemo.publishedBy}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Published Date</p>
                  <p className="font-medium text-gray-900">{selectedMemo.publishedDate}</p>
                </div>
              </div>
              
              <div>
                <p className="text-sm text-gray-500 mb-2">Content</p>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-900 whitespace-pre-wrap">{selectedMemo.content}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Memo Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Add New Memo/Notice</h3>
              <button
                onClick={() => setShowAddForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Type
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="Memo">Memo</option>
                    <option value="Announcement">Announcement</option>
                    <option value="Notice">Notice</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Priority
                  </label>
                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Department
                  </label>
                  <select
                    name="department"
                    value={formData.department}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select Department</option>
                    <option value="All Departments">All Departments</option>
                    <option value="Technical">Technical</option>
                    <option value="Operations">Operations</option>
                    <option value="Administration">Administration</option>
                    <option value="Sales">Sales</option>
                    <option value="HR">Human Resources</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="Draft">Draft</option>
                    <option value="Published">Published</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Content
                </label>
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  rows={6}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter the memo/notice content..."
                  required
                />
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Add Memo/Notice
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Table
        data={memos}
        columns={columns}
        title="Internal Communications"
        onAdd={handleAddMemo}
        onDelete={handleDeleteMemo}
        addButtonLabel="Add Memo/Notice"
      />
    </div>
  );
}