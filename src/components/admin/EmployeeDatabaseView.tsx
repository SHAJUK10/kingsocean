import React from 'react';
import Table from '../ui/Table';
import { mockEmployees } from '../../data/mockData';
import { Employee, EmployeeCertification } from '../../types';
import { X, Plus, Trash2 } from 'lucide-react';

const DEPARTMENT_OPTIONS: Employee['department'][] = [
  'Management',
  'Administration',
  'Finance',
  'HR',
  'Operations',
  'Technical',
  'Analytics'
];

const EMPLOYMENT_TYPE_OPTIONS: Employee['employmentType'][] = ['Permanent', 'Contract', 'Freelancer'];
const GENDER_OPTIONS: Employee['gender'][] = ['Male', 'Female'];

type FormCertification = EmployeeCertification & { document: string };

type FormState = {
  employeeId: string;
  name: string;
  designation: string;
  department: string;
  employmentType: Employee['employmentType'];
  dateOfBirth: string;
  gender: Employee['gender'];
  bloodGroup: string;
  email: string;
  phone: string;
  emergencyContact: string;
  panCardDocument: string;
  aadharCardDocument: string;
  passportNumber: string;
  passportDocument: string;
  passportValidTill: string;
  seamanBookNumber: string;
  seamanBookDocument: string;
  seamanBookValidTill: string;
  travelInsuranceDocument: string;
  travelInsuranceValidTill: string;
  medicalInsuranceDocument: string;
  medicalInsuranceValidTill: string;
  certifications: FormCertification[];
  dateOfJoining: string;
  bankDetails: string;
  ratingCriteria: string;
  status: Employee['status'];
};

const createEmptyCertification = (): FormCertification => ({
  id: `cert-${Date.now()}-${Math.random().toString(16).slice(2)}`,
  name: '',
  document: ''
});

const INITIAL_FORM_STATE: FormState = {
  employeeId: '',
  name: '',
  designation: '',
  department: '',
  employmentType: 'Permanent',
  dateOfBirth: '',
  gender: 'Male',
  bloodGroup: '',
  email: '',
  phone: '',
  emergencyContact: '',
  panCardDocument: '',
  aadharCardDocument: '',
  passportNumber: '',
  passportDocument: '',
  passportValidTill: '',
  seamanBookNumber: '',
  seamanBookDocument: '',
  seamanBookValidTill: '',
  travelInsuranceDocument: '',
  travelInsuranceValidTill: '',
  medicalInsuranceDocument: '',
  medicalInsuranceValidTill: '',
  certifications: [createEmptyCertification()],
  dateOfJoining: '',
  bankDetails: '',
  ratingCriteria: '',
  status: 'Active'
};

export default function EmployeeDatabaseView() {
  const [employees, setEmployees] = React.useState<Employee[]>(mockEmployees);
  const [showAddForm, setShowAddForm] = React.useState(false);
  const [formData, setFormData] = React.useState<FormState>(INITIAL_FORM_STATE);
  const [filters, setFilters] = React.useState({ department: '' });

  const columns = [
    { key: 'employeeId', label: 'Employee ID' },
    { key: 'name', label: 'Employee Name' },
    { key: 'designation', label: 'Designation' },
    { key: 'department', label: 'Department' },
    { key: 'employmentType', label: 'Employment Type' },
    { key: 'dateOfJoining', label: 'Date of Joining' },
    { key: 'ratingCriteria', label: 'Rating Criteria' },
    {
      key: 'status',
      label: 'Status',
      render: (value: Employee['status']) => (
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            value === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
          }`}
        >
          {value}
        </span>
      )
    }
  ];

  const handleAddEmployee = () => {
    setShowAddForm(true);
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (name: keyof FormState, fileList: FileList | null) => {
    const fileName = fileList && fileList[0] ? fileList[0].name : '';
    setFormData((prev) => ({
      ...prev,
      [name]: fileName
    }));
  };

  const handleCertificationNameChange = (id: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      certifications: prev.certifications.map((cert) =>
        cert.id === id ? { ...cert, name: value } : cert
      )
    }));
  };

  const handleCertificationFileChange = (id: string, fileList: FileList | null) => {
    const fileName = fileList && fileList[0] ? fileList[0].name : '';
    setFormData((prev) => ({
      ...prev,
      certifications: prev.certifications.map((cert) =>
        cert.id === id ? { ...cert, document: fileName } : cert
      )
    }));
  };

  const handleAddCertification = () => {
    setFormData((prev) => ({
      ...prev,
      certifications: [...prev.certifications, createEmptyCertification()]
    }));
  };

  const handleRemoveCertification = (id: string) => {
    setFormData((prev) => {
      if (prev.certifications.length === 1) {
        return prev;
      }
      return {
        ...prev,
        certifications: prev.certifications.filter((cert) => cert.id !== id)
      };
    });
  };

  const handleDeleteEmployee = (id: string) => {
    if (confirm('Are you sure you want to delete this employee?')) {
      setEmployees((prev) => prev.filter((employee) => employee.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.department === 'Finance' && !formData.bankDetails.trim()) {
      alert('Bank details are required for Finance department employees.');
      return;
    }

    const cleanedCertifications: EmployeeCertification[] = formData.certifications
      .filter((cert) => cert.name.trim() || cert.document)
      .map((cert) => ({
        id: cert.id || createEmptyCertification().id,
        name: cert.name.trim(),
        document: cert.document || undefined
      }));

    const newEmployee: Employee = {
      id: (employees.length + 1).toString(),
      employeeId: formData.employeeId.trim(),
      name: formData.name.trim(),
      designation: formData.designation.trim(),
      department: formData.department as Employee['department'],
      employmentType: formData.employmentType,
      dateOfBirth: formData.dateOfBirth,
      gender: formData.gender,
      bloodGroup: formData.bloodGroup.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      emergencyContact: formData.emergencyContact.trim(),
      panCardDocument: formData.panCardDocument || undefined,
      aadharCardDocument: formData.aadharCardDocument || undefined,
      passportNumber: formData.passportNumber.trim(),
      passportDocument: formData.passportDocument || undefined,
      passportValidTill: formData.passportValidTill,
      seamanBookNumber: formData.seamanBookNumber.trim(),
      seamanBookDocument: formData.seamanBookDocument || undefined,
      seamanBookValidTill: formData.seamanBookValidTill,
      travelInsuranceDocument: formData.travelInsuranceDocument || undefined,
      travelInsuranceValidTill: formData.travelInsuranceValidTill,
      medicalInsuranceDocument: formData.medicalInsuranceDocument || undefined,
      medicalInsuranceValidTill: formData.medicalInsuranceValidTill,
      certifications: cleanedCertifications.length ? cleanedCertifications : [],
      dateOfJoining: formData.dateOfJoining,
      bankDetails: formData.bankDetails.trim(),
      ratingCriteria: formData.ratingCriteria.trim(),
      status: formData.status
    };

    setEmployees((prev) => [...prev, newEmployee]);
    setFormData({ ...INITIAL_FORM_STATE, certifications: [createEmptyCertification()] });
    setShowAddForm(false);
  };

  const filteredEmployees = React.useMemo(() => {
    return employees.filter((employee) => {
      if (filters.department && employee.department !== filters.department) {
        return false;
      }
      return true;
    });
  }, [employees, filters]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Employee Management</h2>
        <p className="text-gray-600 mt-2">Comprehensive employee information and management system.</p>
      </div>

      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Add New Employee</h3>
              <button
                onClick={() => setShowAddForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                {[
                  {
                    label: 'Employee ID',
                    name: 'employeeId',
                    type: 'text',
                    required: true
                  },
                  {
                    label: 'Employee Name',
                    name: 'name',
                    type: 'text',
                    required: true
                  },
                  {
                    label: 'Designation',
                    name: 'designation',
                    type: 'text',
                    required: true
                  }
                ].map((field) => (
                  <div key={field.name} className="flex flex-col md:flex-row md:items-center gap-3">
                    <label className="md:w-56 text-sm font-medium text-gray-700">{field.label}</label>
                    <input
                      type={field.type}
                      name={field.name}
                      value={(formData as Record<string, string>)[field.name]}
                      onChange={handleInputChange}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required={field.required}
                    />
                  </div>
                ))}

                <div className="flex flex-col md:flex-row md:items-center gap-3">
                  <label className="md:w-56 text-sm font-medium text-gray-700">Department</label>
                  <select
                    name="department"
                    value={formData.department}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select Department</option>
                    {DEPARTMENT_OPTIONS.map((department) => (
                      <option key={department} value={department}>
                        {department}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col md:flex-row md:items-center gap-3">
                  <label className="md:w-56 text-sm font-medium text-gray-700">Employment Type</label>
                  <select
                    name="employmentType"
                    value={formData.employmentType}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    {EMPLOYMENT_TYPE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col md:flex-row md:items-center gap-3">
                  <label className="md:w-56 text-sm font-medium text-gray-700">Date of Birth</label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div className="flex flex-col md:flex-row md:items-center gap-3">
                  <label className="md:w-56 text-sm font-medium text-gray-700">Gender</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    {GENDER_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col md:flex-row md:items-center gap-3">
                  <label className="md:w-56 text-sm font-medium text-gray-700">Blood Group</label>
                  <input
                    type="text"
                    name="bloodGroup"
                    value={formData.bloodGroup}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div className="flex flex-col md:flex-row md:items-center gap-3">
                  <label className="md:w-56 text-sm font-medium text-gray-700">Email ID</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div className="flex flex-col md:flex-row md:items-center gap-3">
                  <label className="md:w-56 text-sm font-medium text-gray-700">Mobile Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div className="flex flex-col md:flex-row md:items-center gap-3">
                  <label className="md:w-56 text-sm font-medium text-gray-700">Emergency Contact</label>
                  <input
                    type="tel"
                    name="emergencyContact"
                    value={formData.emergencyContact}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                {[
                  { label: 'PAN Card (PDF)', name: 'panCardDocument' as const },
                  { label: 'Aadhar Card (PDF)', name: 'aadharCardDocument' as const }
                ].map((field) => (
                  <div key={field.name} className="flex flex-col md:flex-row md:items-center gap-3">
                    <label className="md:w-56 text-sm font-medium text-gray-700">{field.label}</label>
                    <div className="flex-1">
                      <input
                        type="file"
                        accept="application/pdf"
                        onChange={(event) => handleFileChange(field.name, event.target.files)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      {formData[field.name] && (
                        <p className="mt-1 text-sm text-gray-500">Uploaded: {formData[field.name]}</p>
                      )}
                    </div>
                  </div>
                ))}

                <div className="flex flex-col md:flex-row md:items-center gap-3">
                  <label className="md:w-56 text-sm font-medium text-gray-700">Passport No</label>
                  <input
                    type="text"
                    name="passportNumber"
                    value={formData.passportNumber}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div className="flex flex-col md:flex-row md:items-center gap-3">
                  <label className="md:w-56 text-sm font-medium text-gray-700">Passport (PDF)</label>
                  <div className="flex-1">
                    <input
                      type="file"
                      accept="application/pdf"
                      onChange={(event) => handleFileChange('passportDocument', event.target.files)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    {formData.passportDocument && (
                      <p className="mt-1 text-sm text-gray-500">Uploaded: {formData.passportDocument}</p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col md:flex-row md:items-center gap-3">
                  <label className="md:w-56 text-sm font-medium text-gray-700">Passport Valid Till</label>
                  <input
                    type="date"
                    name="passportValidTill"
                    value={formData.passportValidTill}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div className="flex flex-col md:flex-row md:items-center gap-3">
                  <label className="md:w-56 text-sm font-medium text-gray-700">Seaman Book No</label>
                  <input
                    type="text"
                    name="seamanBookNumber"
                    value={formData.seamanBookNumber}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div className="flex flex-col md:flex-row md:items-center gap-3">
                  <label className="md:w-56 text-sm font-medium text-gray-700">Seaman Book (PDF)</label>
                  <div className="flex-1">
                    <input
                      type="file"
                      accept="application/pdf"
                      onChange={(event) => handleFileChange('seamanBookDocument', event.target.files)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    {formData.seamanBookDocument && (
                      <p className="mt-1 text-sm text-gray-500">Uploaded: {formData.seamanBookDocument}</p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col md:flex-row md:items-center gap-3">
                  <label className="md:w-56 text-sm font-medium text-gray-700">Seaman Book Valid Till</label>
                  <input
                    type="date"
                    name="seamanBookValidTill"
                    value={formData.seamanBookValidTill}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                {[
                  {
                    label: 'Travel Insurance (PDF)',
                    name: 'travelInsuranceDocument' as const,
                    dateLabel: 'Travel Insurance Valid Till',
                    dateName: 'travelInsuranceValidTill' as const
                  },
                  {
                    label: 'Medical Insurance (PDF)',
                    name: 'medicalInsuranceDocument' as const,
                    dateLabel: 'Medical Insurance Valid Till',
                    dateName: 'medicalInsuranceValidTill' as const
                  }
                ].map((item) => (
                  <React.Fragment key={item.name}>
                    <div className="flex flex-col md:flex-row md:items-center gap-3">
                      <label className="md:w-56 text-sm font-medium text-gray-700">{item.label}</label>
                      <div className="flex-1">
                        <input
                          type="file"
                          accept="application/pdf"
                          onChange={(event) => handleFileChange(item.name, event.target.files)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        {formData[item.name] && (
                          <p className="mt-1 text-sm text-gray-500">Uploaded: {formData[item.name]}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col md:flex-row md:items-center gap-3">
                      <label className="md:w-56 text-sm font-medium text-gray-700">{item.dateLabel}</label>
                      <input
                        type="date"
                        name={item.dateName}
                        value={(formData as Record<string, string>)[item.dateName]}
                        onChange={handleInputChange}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>
                  </React.Fragment>
                ))}

                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-700">Certifications</label>
                    <button
                      type="button"
                      onClick={handleAddCertification}
                      className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1"
                    >
                      <Plus className="h-4 w-4" />
                      Add
                    </button>
                  </div>
                  <div className="mt-3 space-y-4">
                    {formData.certifications.map((cert, index) => (
                      <div key={cert.id} className="space-y-2 border border-gray-200 rounded-lg p-3">
                        <div className="flex flex-col md:flex-row md:items-center gap-3">
                          <label className="md:w-56 text-sm font-medium text-gray-700">
                            Certification Name
                          </label>
                          <input
                            type="text"
                            value={cert.name}
                            onChange={(event) => handleCertificationNameChange(cert.id, event.target.value)}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required={index === 0}
                          />
                        </div>
                        <div className="flex flex-col md:flex-row md:items-center gap-3">
                          <label className="md:w-56 text-sm font-medium text-gray-700">
                            Certificate (PDF)
                          </label>
                          <div className="flex-1">
                            <input
                              type="file"
                              accept="application/pdf"
                              onChange={(event) => handleCertificationFileChange(cert.id, event.target.files)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              required={index === 0}
                            />
                            {cert.document && (
                              <p className="mt-1 text-sm text-gray-500">Uploaded: {cert.document}</p>
                            )}
                          </div>
                          {formData.certifications.length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleRemoveCertification(cert.id)}
                              className="text-sm text-red-600 hover:text-red-800 flex items-center gap-1"
                            >
                              <Trash2 className="h-4 w-4" />
                              Remove
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col md:flex-row md:items-center gap-3">
                  <label className="md:w-56 text-sm font-medium text-gray-700">Date of Joining</label>
                  <input
                    type="date"
                    name="dateOfJoining"
                    value={formData.dateOfJoining}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div className="flex flex-col md:flex-row md:items-start gap-3">
                  <label className="md:w-56 text-sm font-medium text-gray-700">Bank Details</label>
                  <textarea
                    name="bankDetails"
                    value={formData.bankDetails}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required={formData.department === 'Finance'}
                    rows={3}
                  />
                </div>

                <div className="flex flex-col md:flex-row md:items-start gap-3">
                  <label className="md:w-56 text-sm font-medium text-gray-700">Rating Criteria</label>
                  <textarea
                    name="ratingCriteria"
                    value={formData.ratingCriteria}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                    rows={3}
                  />
                </div>

                <div className="flex flex-col md:flex-row md:items-center gap-3">
                  <label className="md:w-56 text-sm font-medium text-gray-700">Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="flex space-x-3 pt-4 border-t border-gray-200">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Add Employee
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFormData({ ...INITIAL_FORM_STATE, certifications: [createEmptyCertification()] });
                    setShowAddForm(false);
                  }}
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
        data={filteredEmployees}
        columns={columns}
        title="Employee Directory"
        onAdd={handleAddEmployee}
        onDelete={handleDeleteEmployee}
        addButtonLabel="Add Employee"
        filters={[
          {
            name: 'department',
            label: 'Department',
            value: filters.department,
            options: [
              { value: '', label: 'All Departments' },
              ...DEPARTMENT_OPTIONS.map((department) => ({
                value: department,
                label: department
              }))
            ],
            onChange: handleFilterChange
          }
        ]}
      />
    </div>
  );
}

