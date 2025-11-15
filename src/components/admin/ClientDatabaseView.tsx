import React from 'react';
import Table from '../ui/Table';
import { mockClients } from '../../data/mockData';
import { Client } from '../../types';
import { X, User, FileText, Award } from 'lucide-react';

export default function ClientDatabaseView() {
  const [clients, setClients] = React.useState<Client[]>(mockClients);
  const [showAddForm, setShowAddForm] = React.useState(false);
  const [selectedClient, setSelectedClient] = React.useState<Client | null>(null);
  const [showDetails, setShowDetails] = React.useState(false);
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    status: 'Active' as Client['status'],
    passportId: '',
    nationalId: '',
    panTaxId: '',
    workPermit: '',
    visaDetails: '',
    seamansBook: '',
    certificates: [] as string[]
  });

  const columns = [
    { key: 'name', label: 'Client Name' },
    { key: 'company', label: 'Company' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { 
      key: 'status', 
      label: 'Status',
      render: (value: Client['status']) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
        }`}>
          {value}
        </span>
      )
    },
    { key: 'lastContact', label: 'Last Contact' },
    {
      key: 'actions',
      label: 'Actions',
      render: (value: any, row: Client) => (
        <button
          onClick={() => {
            setSelectedClient(row);
            setShowDetails(true);
          }}
          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
        >
          View Details
        </button>
      )
    }
  ];

  const handleAddClient = () => {
    setShowAddForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newClient: Client = {
      id: (clients.length + 1).toString(),
      ...formData,
      lastContact: new Date().toISOString().split('T')[0]
    };
    setClients([...clients, newClient]);
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      status: 'Active',
      passportId: '',
      nationalId: '',
      panTaxId: '',
      workPermit: '',
      visaDetails: '',
      seamansBook: '',
      certificates: []
    });
    setShowAddForm(false);
  };

  const handleDeleteClient = (id: string) => {
    if (confirm('Are you sure you want to delete this client?')) {
      setClients(clients.filter(client => client.id !== id));
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleCertificateChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const certificates = e.target.value.split('\n').filter(cert => cert.trim() !== '');
    setFormData({
      ...formData,
      certificates
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Clients</h2>
        <p className="text-gray-600 mt-2">Comprehensive client information including documents and certifications.</p>
      </div>

      {/* Client Details Modal */}
      {showDetails && selectedClient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Client Details</h3>
              <button
                onClick={() => setShowDetails(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                {/* Basic Information */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center mb-4">
                    <User className="h-5 w-5 text-blue-600 mr-2" />
                    <h4 className="text-lg font-semibold text-gray-900">Basic Information</h4>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Name</p>
                      <p className="font-medium text-gray-900">{selectedClient.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Company</p>
                      <p className="font-medium text-gray-900">{selectedClient.company}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="font-medium text-gray-900">{selectedClient.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Phone</p>
                      <p className="font-medium text-gray-900">{selectedClient.phone}</p>
                    </div>
                  </div>
                </div>

                {/* Document Information */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center mb-4">
                    <FileText className="h-5 w-5 text-blue-600 mr-2" />
                    <h4 className="text-lg font-semibold text-gray-900">Document Information</h4>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedClient.passportId && (
                      <div>
                        <p className="text-sm text-gray-500">Passport ID</p>
                        <p className="font-medium text-gray-900">{selectedClient.passportId}</p>
                      </div>
                    )}
                    {selectedClient.nationalId && (
                      <div>
                        <p className="text-sm text-gray-500">National ID</p>
                        <p className="font-medium text-gray-900">{selectedClient.nationalId}</p>
                      </div>
                    )}
                    {selectedClient.panTaxId && (
                      <div>
                        <p className="text-sm text-gray-500">PAN/Tax ID</p>
                        <p className="font-medium text-gray-900">{selectedClient.panTaxId}</p>
                      </div>
                    )}
                    {selectedClient.workPermit && (
                      <div>
                        <p className="text-sm text-gray-500">Work Permit</p>
                        <p className="font-medium text-gray-900">{selectedClient.workPermit}</p>
                      </div>
                    )}
                    {selectedClient.visaDetails && (
                      <div>
                        <p className="text-sm text-gray-500">Visa Details</p>
                        <p className="font-medium text-gray-900">{selectedClient.visaDetails}</p>
                      </div>
                    )}
                    {selectedClient.seamansBook && (
                      <div>
                        <p className="text-sm text-gray-500">Seaman's Book</p>
                        <p className="font-medium text-gray-900">{selectedClient.seamansBook}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                {/* Certificates */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center mb-4">
                    <Award className="h-5 w-5 text-blue-600 mr-2" />
                    <h4 className="text-lg font-semibold text-gray-900">Certificates & Licenses</h4>
                  </div>
                  {selectedClient.certificates && selectedClient.certificates.length > 0 ? (
                    <div className="space-y-2">
                      {selectedClient.certificates.map((cert, index) => (
                        <div key={index} className="bg-white p-2 rounded border">
                          <p className="text-sm font-medium text-gray-900">{cert}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm">No certificates on file</p>
                  )}
                </div>

                {/* Status */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Status</h4>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    selectedClient.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {selectedClient.status}
                  </span>
                  <p className="text-sm text-gray-500 mt-2">Last Contact: {selectedClient.lastContact}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Client Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Add New Client</h3>
              <button
                onClick={() => setShowAddForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Client Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Company
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Passport ID
                  </label>
                  <input
                    type="text"
                    name="passportId"
                    value={formData.passportId}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    National ID
                  </label>
                  <input
                    type="text"
                    name="nationalId"
                    value={formData.nationalId}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    PAN/Tax ID
                  </label>
                  <input
                    type="text"
                    name="panTaxId"
                    value={formData.panTaxId}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Work Permit
                  </label>
                  <input
                    type="text"
                    name="workPermit"
                    value={formData.workPermit}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Visa Details
                  </label>
                  <input
                    type="text"
                    name="visaDetails"
                    value={formData.visaDetails}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Seaman's Book
                  </label>
                  <input
                    type="text"
                    name="seamansBook"
                    value={formData.seamansBook}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Certificates & Licenses (one per line)
                </label>
                <textarea
                  value={formData.certificates.join('\n')}
                  onChange={handleCertificateChange}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="STCW Basic Safety&#10;Advanced Fire Fighting&#10;Medical First Aid"
                />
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
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Add Client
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
        data={clients}
        columns={columns}
        title="Client Directory & Contacts"
        onAdd={handleAddClient}
        onDelete={handleDeleteClient}
        addButtonLabel="Add Client"
      />
    </div>
  );
}