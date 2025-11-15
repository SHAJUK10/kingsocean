import React from 'react';
import { Briefcase, Calendar, User, Ship, CheckCircle, Clock, AlertCircle, X } from 'lucide-react';
import Table from '../ui/Table';
import { mockProjects } from '../../data/mockData';
import { Project, User as UserType } from '../../types';

interface ProjectsViewProps {
  user: UserType;
}

export default function ProjectsView({ user }: ProjectsViewProps) {
  const [projects, setProjects] = React.useState<Project[]>(mockProjects);
  const [showAddForm, setShowAddForm] = React.useState(false);
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(null);
  const [showDetails, setShowDetails] = React.useState(false);
  const [filters, setFilters] = React.useState({
    vesselName: '',
    supervisorName: '',
    technicianName: '',
    jobRecordNumber: '',
    jobStatus: '',
    reportStatus: ''
  });
  const [formData, setFormData] = React.useState({
    jobType: 'UTM' as Project['jobType'],
    jobStatus: 'Not Started' as Project['jobStatus'],
    jobReferenceNumber: '',
    classReportNumber: '',
    vesselName: '',
    imoNumber: '',
    vesselType: '',
    dateOfBuilt: '',
    class: '',
    registeredOwner: '',
    managers: '',
    contactPerson: '',
    emailId: '',
    scopeOfWork: '',
    placeOfAttendance: '',
    assignedSupervisor: '',
    assignedOperator: '',
    assignedDate: '',
    travelDate: '',
    targetCompletionDate: '',
    statusOfJob: 'Pending' as Project['statusOfJob'],
    statusOfReport: 'Not Started' as Project['statusOfReport'],
    remarksJobStatus: '',
    remarksReportStatus: ''
  });

  const isSuperAdmin = user.role === 'admin'; // Assuming admin is Super Admin

  const columns = [
    { key: 'jobReferenceNumber', label: 'Job Record Number' },
    { key: 'scopeOfWork', label: 'Scope of Work' },
    { key: 'vesselName', label: 'Vessel Name' },
    { key: 'assignedSupervisor', label: 'Supervisor' },
    { key: 'assignedOperator', label: 'Operator' },
    { key: 'targetCompletionDate', label: 'Target Date' },
    { 
      key: 'jobStatus', 
      label: 'Job Status',
      render: (value: Project['jobStatus']) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'Completed' ? 'bg-green-100 text-green-800' : 
          value === 'In Progress' ? 'bg-blue-100 text-blue-800' :
          value === 'On Hold' ? 'bg-yellow-100 text-yellow-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {value}
        </span>
      )
    },
    { 
      key: 'statusOfReport', 
      label: 'Report Status',
      render: (value: Project['statusOfReport']) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'Approved' ? 'bg-green-100 text-green-800' : 
          value === 'Submitted' ? 'bg-blue-100 text-blue-800' :
          value === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_value: any, row: Project) => (
        <button
          onClick={() => {
            setSelectedProject(row);
            setShowDetails(true);
          }}
          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
        >
          View Details
        </button>
      )
    }
  ];

  const handleAddProject = () => {
    setShowAddForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newProject: Project = {
      id: (projects.length + 1).toString(),
      ...formData
    };
    setProjects([...projects, newProject]);
    setFormData({
      jobType: 'UTM',
      jobStatus: 'Not Started',
      jobReferenceNumber: '',
      classReportNumber: '',
      vesselName: '',
      imoNumber: '',
      vesselType: '',
      dateOfBuilt: '',
      class: '',
      registeredOwner: '',
      managers: '',
      contactPerson: '',
      emailId: '',
      scopeOfWork: '',
      placeOfAttendance: '',
      assignedSupervisor: '',
      assignedOperator: '',
      assignedDate: '',
      travelDate: '',
      targetCompletionDate: '',
      statusOfJob: 'Pending',
      statusOfReport: 'Not Started',
      remarksJobStatus: '',
      remarksReportStatus: ''
    });
    setShowAddForm(false);
  };

  const handleDeleteProject = (id: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      setProjects(projects.filter(project => project.id !== id));
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  // Get unique values for filter dropdowns
  const uniqueVesselNames = Array.from(new Set(projects.map(p => p.vesselName))).sort();
  const uniqueSupervisors = Array.from(new Set(projects.map(p => p.assignedSupervisor))).sort();
  const uniqueOperators = Array.from(new Set(projects.map(p => p.assignedOperator))).sort();
  const uniqueJobRecordNumbers = Array.from(new Set(projects.map(p => p.jobReferenceNumber))).sort();
  const uniqueJobStatuses = Array.from(new Set(projects.map(p => p.jobStatus))).sort();
  const uniqueReportStatuses = Array.from(new Set(projects.map(p => p.statusOfReport))).sort();

  // Filter projects based on selected filters
  const filteredProjects = React.useMemo(() => {
    return projects.filter(project => {
      if (filters.vesselName && project.vesselName !== filters.vesselName) return false;
      if (filters.supervisorName && project.assignedSupervisor !== filters.supervisorName) return false;
      if (filters.technicianName && project.assignedOperator !== filters.technicianName) return false;
      if (filters.jobRecordNumber && project.jobReferenceNumber !== filters.jobRecordNumber) return false;
      if (filters.jobStatus && project.jobStatus !== filters.jobStatus) return false;
      if (filters.reportStatus && project.statusOfReport !== filters.reportStatus) return false;
      return true;
    });
  }, [projects, filters]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Projects Management</h2>
        <p className="text-gray-600 mt-2">Track and manage marine service projects and assignments.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <Briefcase className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Projects</p>
              <p className="text-2xl font-semibold text-gray-900">{projects.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-green-50 rounded-lg flex items-center justify-center">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Completed</p>
              <p className="text-2xl font-semibold text-gray-900">
                {projects.filter(p => p.jobStatus === 'Completed').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-yellow-50 rounded-lg flex items-center justify-center">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">In Progress</p>
              <p className="text-2xl font-semibold text-gray-900">
                {projects.filter(p => p.jobStatus === 'In Progress').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="h-12 w-12 bg-red-50 rounded-lg flex items-center justify-center">
              <AlertCircle className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">On Hold</p>
              <p className="text-2xl font-semibold text-gray-900">
                {projects.filter(p => p.jobStatus === 'On Hold').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Project Details Modal */}
      {showDetails && selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Project Details</h3>
              <button
                onClick={() => setShowDetails(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-6">
                {/* Project Information */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center mb-4">
                    <Briefcase className="h-5 w-5 text-blue-600 mr-2" />
                    <h4 className="text-lg font-semibold text-gray-900">Project Information</h4>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-500">Job Reference Number</p>
                      <p className="font-medium text-gray-900">{selectedProject.jobReferenceNumber}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Scope of Work</p>
                      <p className="font-medium text-gray-900">{selectedProject.scopeOfWork}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500">Job Status</p>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          selectedProject.jobStatus === 'Completed' ? 'bg-green-100 text-green-800' : 
                          selectedProject.jobStatus === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                          selectedProject.jobStatus === 'On Hold' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {selectedProject.jobStatus}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Status of Job</p>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          selectedProject.statusOfJob === 'Completed' ? 'bg-green-100 text-green-800' : 
                          selectedProject.statusOfJob === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {selectedProject.statusOfJob}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Vessel Information */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center mb-4">
                    <Ship className="h-5 w-5 text-blue-600 mr-2" />
                    <h4 className="text-lg font-semibold text-gray-900">Vessel Information</h4>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-500">Vessel Name</p>
                      <p className="font-medium text-gray-900">{selectedProject.vesselName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">IMO Number</p>
                      <p className="font-medium text-gray-900">{selectedProject.imoNumber}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Travel Date</p>
                      <p className="font-medium text-gray-900">{selectedProject.travelDate}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                {/* Assignment Information */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center mb-4">
                    <User className="h-5 w-5 text-blue-600 mr-2" />
                    <h4 className="text-lg font-semibold text-gray-900">Assignment Information</h4>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-500">Assigned Supervisor</p>
                      <p className="font-medium text-gray-900">{selectedProject.assignedSupervisor}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Assigned Operator</p>
                      <p className="font-medium text-gray-900">{selectedProject.assignedOperator}</p>
                    </div>
                  </div>
                </div>

                {/* Timeline Information */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center mb-4">
                    <Calendar className="h-5 w-5 text-blue-600 mr-2" />
                    <h4 className="text-lg font-semibold text-gray-900">Timeline</h4>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-500">Assigned Date</p>
                      <p className="font-medium text-gray-900">{selectedProject.assignedDate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Target Completion Date</p>
                      <p className="font-medium text-gray-900">{selectedProject.targetCompletionDate}</p>
                    </div>
                  </div>
                </div>

                {/* Report Status */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Report Status</h4>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    selectedProject.statusOfReport === 'Approved' ? 'bg-green-100 text-green-800' : 
                    selectedProject.statusOfReport === 'Submitted' ? 'bg-blue-100 text-blue-800' :
                    selectedProject.statusOfReport === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {selectedProject.statusOfReport}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Project Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-5xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Add New Project</h3>
              <button
                onClick={() => setShowAddForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Two-column form layout */}
              <div className="space-y-4">
                {/* Job Type */}
                <div className="flex items-center gap-4">
                  <label className="w-48 text-sm font-medium text-gray-700 text-right">
                    Job Type
                  </label>
                  <select
                    name="jobType"
                    value={formData.jobType}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="UTM">UTM</option>
                    <option value="Rope Access">Rope Access</option>
                    <option value="Hold Cleaning">Hold Cleaning</option>
                    <option value="Mechanical Jobs">Mechanical Jobs</option>
                  </select>
                </div>

                {/* Job Status */}
                <div className="flex items-center gap-4">
                  <label className="w-48 text-sm font-medium text-gray-700 text-right">
                    Job Status
                  </label>
                  <select
                    name="jobStatus"
                    value={formData.jobStatus}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="Not Started">Not Started</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="On Hold">On Hold</option>
                  </select>
                </div>

                {/* Job Record Number */}
                <div className="flex items-center gap-4">
                  <label className="w-48 text-sm font-medium text-gray-700 text-right">
                    Job Record Number
                  </label>
                  <select
                    name="jobReferenceNumber"
                    value={formData.jobReferenceNumber}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select Job Record Number</option>
                    <option value="UTM-001">UTM-001</option>
                    <option value="UTM-002">UTM-002</option>
                    <option value="RA-001">RA-001</option>
                    <option value="HC-001">HC-001</option>
                    <option value="MJ-001">MJ-001</option>
                  </select>
                </div>

                {/* Class Report Number */}
                <div className="flex items-center gap-4">
                  <label className="w-48 text-sm font-medium text-gray-700 text-right">
                    Class Report Number
                  </label>
                  <input
                    type="text"
                    name="classReportNumber"
                    value={formData.classReportNumber}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                {/* Vessel Name */}
                <div className="flex items-center gap-4">
                  <label className="w-48 text-sm font-medium text-gray-700 text-right">
                    Vessel Name
                  </label>
                  <input
                    type="text"
                    name="vesselName"
                    value={formData.vesselName}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                {/* IMO */}
                <div className="flex items-center gap-4">
                  <label className="w-48 text-sm font-medium text-gray-700 text-right">
                    IMO
                  </label>
                  <input
                    type="text"
                    name="imoNumber"
                    value={formData.imoNumber}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                {/* Vessel Type */}
                <div className="flex items-center gap-4">
                  <label className="w-48 text-sm font-medium text-gray-700 text-right">
                    Vessel Type
                  </label>
                  <input
                    type="text"
                    name="vesselType"
                    value={formData.vesselType}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                {/* Date of Built */}
                <div className="flex items-center gap-4">
                  <label className="w-48 text-sm font-medium text-gray-700 text-right">
                    Date of Built
                  </label>
                  <input
                    type="date"
                    name="dateOfBuilt"
                    value={formData.dateOfBuilt}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                {/* Class */}
                <div className="flex items-center gap-4">
                  <label className="w-48 text-sm font-medium text-gray-700 text-right">
                    Class
                  </label>
                  <input
                    type="text"
                    name="class"
                    value={formData.class}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                {/* Registered Owner - Super Admin Only */}
                {isSuperAdmin && (
                  <div className="flex items-center gap-4">
                    <label className="w-48 text-sm font-medium text-gray-700 text-right">
                      Registered Owner <span className="text-yellow-600">*</span>
                    </label>
                    <input
                      type="text"
                      name="registeredOwner"
                      value={formData.registeredOwner}
                      onChange={handleInputChange}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                )}

                {/* Managers - Super Admin Only */}
                {isSuperAdmin && (
                  <div className="flex items-center gap-4">
                    <label className="w-48 text-sm font-medium text-gray-700 text-right">
                      Managers <span className="text-yellow-600">*</span>
                    </label>
                    <input
                      type="text"
                      name="managers"
                      value={formData.managers}
                      onChange={handleInputChange}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                )}

                {/* Contact Person - Super Admin Only */}
                {isSuperAdmin && (
                  <div className="flex items-center gap-4">
                    <label className="w-48 text-sm font-medium text-gray-700 text-right">
                      Contact Person <span className="text-yellow-600">*</span>
                    </label>
                    <input
                      type="text"
                      name="contactPerson"
                      value={formData.contactPerson}
                      onChange={handleInputChange}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                )}

                {/* Email ID - Super Admin Only */}
                {isSuperAdmin && (
                  <div className="flex items-center gap-4">
                    <label className="w-48 text-sm font-medium text-gray-700 text-right">
                      Email ID <span className="text-yellow-600">*</span>
                    </label>
                    <input
                      type="email"
                      name="emailId"
                      value={formData.emailId}
                      onChange={handleInputChange}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                )}

                {/* Scope of Work */}
                <div className="flex items-start gap-4">
                  <label className="w-48 text-sm font-medium text-gray-700 text-right pt-2">
                    Scope of Work
                  </label>
                  <textarea
                    name="scopeOfWork"
                    value={formData.scopeOfWork}
                    onChange={handleInputChange}
                    rows={3}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                {/* Place of Attendance */}
                <div className="flex items-center gap-4">
                  <label className="w-48 text-sm font-medium text-gray-700 text-right">
                    Place of Attendance
                  </label>
                  <input
                    type="text"
                    name="placeOfAttendance"
                    value={formData.placeOfAttendance}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                {/* Assigned Supervisor */}
                <div className="flex items-center gap-4">
                  <label className="w-48 text-sm font-medium text-gray-700 text-right">
                    Assigned Supervisor
                  </label>
                  <input
                    type="text"
                    name="assignedSupervisor"
                    value={formData.assignedSupervisor}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                {/* Assigned Operator */}
                <div className="flex items-center gap-4">
                  <label className="w-48 text-sm font-medium text-gray-700 text-right">
                    Assigned Operator
                  </label>
                  <select
                    name="assignedOperator"
                    value={formData.assignedOperator}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select Operator</option>
                    <option value="Both Supervisor & Operator">Both Supervisor & Operator</option>
                    <option value="Supervisor Only">Supervisor Only</option>
                    <option value="Operator Only">Operator Only</option>
                  </select>
                </div>

                {/* Assigned Date */}
                <div className="flex items-center gap-4">
                  <label className="w-48 text-sm font-medium text-gray-700 text-right">
                    Assigned Date
                  </label>
                  <input
                    type="date"
                    name="assignedDate"
                    value={formData.assignedDate}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                {/* Travel Date */}
                <div className="flex items-center gap-4">
                  <label className="w-48 text-sm font-medium text-gray-700 text-right">
                    Travel Date
                  </label>
                  <input
                    type="date"
                    name="travelDate"
                    value={formData.travelDate}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                {/* Target Completion Date */}
                <div className="flex items-center gap-4">
                  <label className="w-48 text-sm font-medium text-gray-700 text-right">
                    Target Completion Date
                  </label>
                  <input
                    type="date"
                    name="targetCompletionDate"
                    value={formData.targetCompletionDate}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                {/* Status of Job */}
                <div className="flex items-center gap-4">
                  <label className="w-48 text-sm font-medium text-gray-700 text-right">
                    Status of Job
                  </label>
                  <select
                    name="statusOfJob"
                    value={formData.statusOfJob}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>

                {/* Status of Report */}
                <div className="flex items-center gap-4">
                  <label className="w-48 text-sm font-medium text-gray-700 text-right">
                    Status of Report
                  </label>
                  <select
                    name="statusOfReport"
                    value={formData.statusOfReport}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="Not Started">Not Started</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Submitted">Submitted</option>
                    <option value="Approved">Approved</option>
                  </select>
                </div>

                {/* Remarks – Job Status */}
                <div className="flex items-start gap-4">
                  <label className="w-48 text-sm font-medium text-gray-700 text-right pt-2">
                    Remarks – Job Status
                  </label>
                  <textarea
                    name="remarksJobStatus"
                    value={formData.remarksJobStatus}
                    onChange={handleInputChange}
                    rows={2}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                {/* Remarks – Report Status */}
                <div className="flex items-start gap-4">
                  <label className="w-48 text-sm font-medium text-gray-700 text-right pt-2">
                    Remarks – Report Status
                  </label>
                  <textarea
                    name="remarksReportStatus"
                    value={formData.remarksReportStatus}
                    onChange={handleInputChange}
                    rows={2}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>
              
              <div className="flex space-x-3 pt-4 border-t border-gray-200">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Add Project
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
        data={filteredProjects}
        columns={columns}
        title="Projects Overview"
        onAdd={handleAddProject}
        onDelete={handleDeleteProject}
        addButtonLabel="Add Project"
        filters={[
          {
            name: 'vesselName',
            label: 'Vessel Name',
            value: filters.vesselName,
            options: [
              { value: '', label: 'All Vessels' },
              ...uniqueVesselNames.map(vessel => ({ value: vessel, label: vessel }))
            ],
            onChange: handleFilterChange
          },
          {
            name: 'supervisorName',
            label: 'Supervisor Name',
            value: filters.supervisorName,
            options: [
              { value: '', label: 'All Supervisors' },
              ...uniqueSupervisors.map(supervisor => ({ value: supervisor, label: supervisor }))
            ],
            onChange: handleFilterChange
          },
          {
            name: 'technicianName',
            label: 'Technician Name',
            value: filters.technicianName,
            options: [
              { value: '', label: 'All Operators' },
              ...uniqueOperators.map(operator => ({ value: operator, label: operator }))
            ],
            onChange: handleFilterChange
          },
          {
            name: 'jobRecordNumber',
            label: 'Job Record Number',
            value: filters.jobRecordNumber,
            options: [
              { value: '', label: 'All Job Records' },
              ...uniqueJobRecordNumbers.map(jobRef => ({ value: jobRef, label: jobRef }))
            ],
            onChange: handleFilterChange
          },
          {
            name: 'jobStatus',
            label: 'Job Status',
            value: filters.jobStatus,
            options: [
              { value: '', label: 'All Statuses' },
              ...uniqueJobStatuses.map(status => ({ value: status, label: status }))
            ],
            onChange: handleFilterChange
          },
          {
            name: 'reportStatus',
            label: 'Report Status',
            value: filters.reportStatus,
            options: [
              { value: '', label: 'All Report Statuses' },
              ...uniqueReportStatuses.map(status => ({ value: status, label: status }))
            ],
            onChange: handleFilterChange
          }
        ]}
      />
    </div>
  );
}