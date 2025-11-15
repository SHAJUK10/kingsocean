export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: 'Active' | 'Inactive';
  lastContact: string;
  // Enhanced client details
  passportId?: string;
  nationalId?: string;
  panTaxId?: string;
  workPermit?: string;
  visaDetails?: string;
  seamansBook?: string;
  certificates?: string[];
}

export interface EmployeeCertification {
  id: string;
  name: string;
  document?: string;
}

export interface Employee {
  id: string;
  employeeId: string;
  name: string;
  designation: string;
  department: 'Management' | 'Administration' | 'Finance' | 'HR' | 'Operations' | 'Technical' | 'Analytics';
  employmentType: 'Permanent' | 'Contract' | 'Freelancer';
  dateOfBirth: string;
  gender: 'Male' | 'Female';
  bloodGroup: string;
  email: string;
  phone: string;
  emergencyContact: string;
  panCardDocument?: string;
  aadharCardDocument?: string;
  passportNumber: string;
  passportDocument?: string;
  passportValidTill: string;
  seamanBookNumber: string;
  seamanBookDocument?: string;
  seamanBookValidTill: string;
  travelInsuranceDocument?: string;
  travelInsuranceValidTill: string;
  medicalInsuranceDocument?: string;
  medicalInsuranceValidTill: string;
  certifications: EmployeeCertification[];
  dateOfJoining: string;
  bankDetails: string;
  ratingCriteria: string;
  status: 'Active' | 'Inactive';
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'To Do' | 'In Progress' | 'Completed';
  priority: 'Low' | 'Medium' | 'High';
  dueDate: string;
  assignee?: string;
}

export interface StorageItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
  lastUpdated: string;
  location: string;
}

export interface ClassApproval {
  id: string;
  fileName: string;
  fileType: string;
  uploadDate: string;
  uploadedBy: string;
  fileSize: string;
}

export interface InternalMemo {
  id: string;
  title: string;
  content: string;
  type: 'Memo' | 'Announcement' | 'Notice';
  priority: 'Low' | 'Medium' | 'High';
  publishedBy: string;
  publishedDate: string;
  department: string;
  status: 'Draft' | 'Published' | 'Archived';
}

export interface Project {
  id: string;
  jobType: 'UTM' | 'Rope Access' | 'Hold Cleaning' | 'Mechanical Jobs';
  jobStatus: 'Not Started' | 'In Progress' | 'Completed' | 'On Hold';
  jobReferenceNumber: string;
  classReportNumber: string;
  vesselName: string;
  imoNumber: string;
  vesselType: string;
  dateOfBuilt: string;
  class: string;
  registeredOwner?: string;
  managers?: string;
  contactPerson?: string;
  emailId?: string;
  scopeOfWork: string;
  placeOfAttendance: string;
  assignedSupervisor: string;
  assignedOperator: string;
  assignedDate: string;
  travelDate: string;
  targetCompletionDate: string;
  statusOfJob: 'Pending' | 'In Progress' | 'Completed';
  statusOfReport: 'Not Started' | 'In Progress' | 'Submitted' | 'Approved';
  remarksJobStatus: string;
  remarksReportStatus: string;
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  user: string;
  timestamp: string;
  type: 'client' | 'employee' | 'storage' | 'system' | 'project' | 'memo';
}

export interface Stats {
  totalClients: number;
  totalEmployees: number;
  activeProjects: number;
  storageItems: number;
  pendingApprovals: number;
  activeMemos: number;
}

export type UserRole = 'admin' | 'employee';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}