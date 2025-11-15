import { Client, Employee, Task, StorageItem, Activity, Stats, ClassApproval, InternalMemo, Project } from '../types';

export const mockStats: Stats = {
  totalClients: 24,
  totalEmployees: 12,
  activeProjects: 8,
  storageItems: 45,
  pendingApprovals: 6,
  activeMemos: 3
};

export const mockClients: Client[] = [
  {
    id: '1',
    name: 'ABC Shipping',
    email: 'contact@abcshipping.com',
    phone: '+91 98765 43210',
    company: 'ABC Shipping Pvt. Ltd.',
    status: 'Active',
    lastContact: '2025-01-10',
    passportId: 'P1234567',
    nationalId: 'N987654321',
    panTaxId: 'ABCDE1234F',
    workPermit: 'WP2024001',
    seamansBook: 'SB123456',
    certificates: ['STCW Basic Safety', 'Advanced Fire Fighting', 'Medical First Aid']
  },
  {
    id: '2',
    name: 'OceanX Ltd.',
    email: 'info@oceanx.com',
    phone: '+91 87654 32109',
    company: 'OceanX Marine Solutions',
    status: 'Active',
    lastContact: '2025-01-08',
    passportId: 'P2345678',
    nationalId: 'N876543210',
    panTaxId: 'FGHIJ5678K',
    certificates: ['STCW Advanced', 'Ship Security Officer', 'Radar Observer']
  },
  {
    id: '3',
    name: 'MarineWorks',
    email: 'hello@marineworks.in',
    phone: '+91 76543 21098',
    company: 'MarineWorks Industries',
    status: 'Inactive',
    lastContact: '2024-12-15',
    passportId: 'P3456789',
    certificates: ['Basic Safety Training', 'Survival Craft']
  }
];

export const mockEmployees: Employee[] = [
  {
    id: '1',
    employeeId: 'EMP001',
    name: 'John Doe',
    designation: 'Senior Marine Engineer',
    department: 'Technical',
    employmentType: 'Permanent',
    dateOfBirth: '1988-04-15',
    gender: 'Male',
    bloodGroup: 'B+',
    email: 'john.doe@kingsocean.in',
    phone: '+91 98765 43210',
    emergencyContact: '+91 91234 56789',
    panCardDocument: 'john-doe-pan.pdf',
    aadharCardDocument: 'john-doe-aadhar.pdf',
    passportNumber: 'P1234567',
    passportDocument: 'john-doe-passport.pdf',
    passportValidTill: '2030-04-14',
    seamanBookNumber: 'SB987654',
    seamanBookDocument: 'john-doe-seaman-book.pdf',
    seamanBookValidTill: '2028-09-30',
    travelInsuranceDocument: 'john-doe-travel-insurance.pdf',
    travelInsuranceValidTill: '2025-12-31',
    medicalInsuranceDocument: 'john-doe-medical-insurance.pdf',
    medicalInsuranceValidTill: '2025-12-31',
    certifications: [
      { id: 'cert-1', name: 'STCW Basic Safety', document: 'stcw-basic.pdf' },
      { id: 'cert-2', name: 'Advanced Fire Fighting', document: 'advanced-firefighting.pdf' }
    ],
    dateOfJoining: '2023-01-15',
    bankDetails: 'Bank of India, A/C 1234567890, IFSC BKID0001234',
    ratingCriteria: 'Consistently exceeds expectations in technical assessments.',
    status: 'Active'
  },
  {
    id: '2',
    employeeId: 'EMP002',
    name: 'Sarah Lee',
    designation: 'Operations Manager',
    department: 'Operations',
    employmentType: 'Permanent',
    dateOfBirth: '1985-11-02',
    gender: 'Female',
    bloodGroup: 'O+',
    email: 'sarah.lee@kingsocean.in',
    phone: '+91 87654 32109',
    emergencyContact: '+91 93456 78901',
    panCardDocument: 'sarah-lee-pan.pdf',
    aadharCardDocument: 'sarah-lee-aadhar.pdf',
    passportNumber: 'P2345678',
    passportDocument: 'sarah-lee-passport.pdf',
    passportValidTill: '2029-10-15',
    seamanBookNumber: 'SB123789',
    seamanBookDocument: 'sarah-lee-seaman-book.pdf',
    seamanBookValidTill: '2027-05-20',
    travelInsuranceDocument: 'sarah-lee-travel-insurance.pdf',
    travelInsuranceValidTill: '2025-11-30',
    medicalInsuranceDocument: 'sarah-lee-medical-insurance.pdf',
    medicalInsuranceValidTill: '2025-11-30',
    certifications: [
      { id: 'cert-3', name: 'Project Management Professional', document: 'pmp-certificate.pdf' }
    ],
    dateOfJoining: '2021-03-10',
    bankDetails: 'HDFC Bank, A/C 9876543210, IFSC HDFC0004321',
    ratingCriteria: 'Strong leadership and coordination across teams.',
    status: 'Active'
  },
  {
    id: '3',
    employeeId: 'EMP003',
    name: 'Alex Smith',
    designation: 'Financial Analyst',
    department: 'Finance',
    employmentType: 'Contract',
    dateOfBirth: '1990-07-22',
    gender: 'Male',
    bloodGroup: 'A-',
    email: 'alex.smith@kingsocean.in',
    phone: '+91 76543 21098',
    emergencyContact: '+91 94567 89012',
    panCardDocument: 'alex-smith-pan.pdf',
    aadharCardDocument: 'alex-smith-aadhar.pdf',
    passportNumber: 'P9876543',
    passportDocument: 'alex-smith-passport.pdf',
    passportValidTill: '2031-03-18',
    seamanBookNumber: 'SB456123',
    seamanBookDocument: 'alex-smith-seaman-book.pdf',
    seamanBookValidTill: '2029-12-01',
    travelInsuranceDocument: 'alex-smith-travel-insurance.pdf',
    travelInsuranceValidTill: '2025-09-15',
    medicalInsuranceDocument: 'alex-smith-medical-insurance.pdf',
    medicalInsuranceValidTill: '2025-09-15',
    certifications: [
      { id: 'cert-4', name: 'Chartered Financial Analyst (CFA)', document: 'cfa-certificate.pdf' }
    ],
    dateOfJoining: '2024-06-22',
    bankDetails: 'Axis Bank, A/C 1029384756, IFSC UTIB0005678',
    ratingCriteria: 'High accuracy in financial reporting and analysis.',
    status: 'Active'
  }
];

export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Prepare client quotation',
    description: 'Create detailed quotation for OceanX Ltd. vessel maintenance',
    status: 'In Progress',
    priority: 'High',
    dueDate: '2025-01-15',
    assignee: 'John Doe'
  },
  {
    id: '2',
    title: 'Update class database',
    description: 'Update vessel classification records with latest inspection data',
    status: 'To Do',
    priority: 'Medium',
    dueDate: '2025-01-18',
    assignee: 'Sarah Lee'
  },
  {
    id: '3',
    title: 'Attend client meeting',
    description: 'Technical discussion with ABC Shipping regarding fleet maintenance',
    status: 'Completed',
    priority: 'High',
    dueDate: '2025-01-10',
    assignee: 'Alex Smith'
  }
];

export const mockStorageItems: StorageItem[] = [
  {
    id: '1',
    name: 'Engine Parts',
    quantity: 20,
    unit: 'units',
    status: 'In Stock',
    lastUpdated: '2025-01-10',
    location: 'Warehouse A'
  },
  {
    id: '2',
    name: 'Safety Gear',
    quantity: 15,
    unit: 'sets',
    status: 'Low Stock',
    lastUpdated: '2025-01-08',
    location: 'Warehouse B'
  },
  {
    id: '3',
    name: 'Navigation Tools',
    quantity: 10,
    unit: 'units',
    status: 'In Stock',
    lastUpdated: '2025-01-05',
    location: 'Warehouse A'
  }
];

export const mockClassApprovals: ClassApproval[] = [
  {
    id: '1',
    fileName: 'STCW_Basic_Safety_Certificate.pdf',
    fileType: 'PDF Certificate',
    uploadDate: '2025-01-08',
    uploadedBy: 'John Doe',
    fileSize: '2.4 MB'
  },
  {
    id: '2',
    fileName: 'Marine_Engineering_License.pdf',
    fileType: 'Professional License',
    uploadDate: '2025-01-05',
    uploadedBy: 'Sarah Lee',
    fileSize: '1.8 MB'
  },
  {
    id: '3',
    fileName: 'Vessel_Inspection_Report_2024.pdf',
    fileType: 'Inspection Report',
    uploadDate: '2025-01-03',
    uploadedBy: 'Alex Smith',
    fileSize: '3.2 MB'
  }
];

export const mockInternalMemos: InternalMemo[] = [
  {
    id: '1',
    title: 'New Safety Protocols Implementation',
    content: 'All staff must comply with the new safety protocols effective immediately. Training sessions will be conducted next week.',
    type: 'Memo',
    priority: 'High',
    publishedBy: 'Admin',
    publishedDate: '2025-01-10',
    department: 'All Departments',
    status: 'Published'
  },
  {
    id: '2',
    title: 'Holiday Schedule 2025',
    content: 'Please find attached the official holiday schedule for 2025. Plan your projects accordingly.',
    type: 'Announcement',
    priority: 'Medium',
    publishedBy: 'HR Department',
    publishedDate: '2025-01-08',
    department: 'All Departments',
    status: 'Published'
  },
  {
    id: '3',
    title: 'Equipment Maintenance Notice',
    content: 'Scheduled maintenance of warehouse equipment on January 20th. Access will be restricted.',
    type: 'Notice',
    priority: 'Medium',
    publishedBy: 'Operations',
    publishedDate: '2025-01-09',
    department: 'Technical',
    status: 'Published'
  }
];

export const mockProjects: Project[] = [
  {
    id: '1',
    jobType: 'UTM',
    jobStatus: 'In Progress',
    jobReferenceNumber: 'UTM-001',
    classReportNumber: 'CR-2025-001',
    vesselName: 'MV Ocean Star',
    imoNumber: 'IMO1234567',
    vesselType: 'Container Ship',
    dateOfBuilt: '2010-05-15',
    class: 'DNV',
    registeredOwner: 'Ocean Shipping Ltd.',
    managers: 'Marine Management Co.',
    contactPerson: 'John Smith',
    emailId: 'john.smith@oceanshipping.com',
    scopeOfWork: 'Annual vessel inspection and maintenance',
    placeOfAttendance: 'Port of Mumbai',
    assignedSupervisor: 'Sarah Lee',
    assignedOperator: 'Both Supervisor & Operator',
    assignedDate: '2025-01-05',
    travelDate: '2025-01-15',
    targetCompletionDate: '2025-01-20',
    statusOfJob: 'In Progress',
    statusOfReport: 'In Progress',
    remarksJobStatus: 'Inspection in progress, all systems operational',
    remarksReportStatus: 'Report being prepared'
  },
  {
    id: '2',
    jobType: 'Rope Access',
    jobStatus: 'Not Started',
    jobReferenceNumber: 'RA-001',
    classReportNumber: 'CR-2025-002',
    vesselName: 'MV Blue Wave',
    imoNumber: 'IMO2345678',
    vesselType: 'Bulk Carrier',
    dateOfBuilt: '2015-08-20',
    class: 'ABS',
    registeredOwner: 'Blue Wave Shipping',
    managers: 'Wave Management',
    contactPerson: 'Jane Doe',
    emailId: 'jane.doe@bluewave.com',
    scopeOfWork: 'Engine overhaul and certification',
    placeOfAttendance: 'Port of Chennai',
    assignedSupervisor: 'Sarah Lee',
    assignedOperator: 'Supervisor Only',
    assignedDate: '2025-01-08',
    travelDate: '2025-01-18',
    targetCompletionDate: '2025-01-25',
    statusOfJob: 'Pending',
    statusOfReport: 'Not Started',
    remarksJobStatus: 'Awaiting vessel arrival',
    remarksReportStatus: 'Not started'
  },
  {
    id: '3',
    jobType: 'Hold Cleaning',
    jobStatus: 'Completed',
    jobReferenceNumber: 'HC-001',
    classReportNumber: 'CR-2024-120',
    vesselName: 'MV Sea Breeze',
    imoNumber: 'IMO3456789',
    vesselType: 'Tanker',
    dateOfBuilt: '2012-03-10',
    class: 'Lloyd\'s Register',
    registeredOwner: 'Sea Breeze Marine',
    managers: 'Breeze Management',
    contactPerson: 'Robert Brown',
    emailId: 'robert.brown@seabreeze.com',
    scopeOfWork: 'Safety equipment inspection',
    placeOfAttendance: 'Port of Kochi',
    assignedSupervisor: 'John Doe',
    assignedOperator: 'Operator Only',
    assignedDate: '2024-12-20',
    travelDate: '2024-12-28',
    targetCompletionDate: '2025-01-05',
    statusOfJob: 'Completed',
    statusOfReport: 'Approved',
    remarksJobStatus: 'All inspections completed successfully',
    remarksReportStatus: 'Report approved and submitted'
  }
];

export const mockActivities: Activity[] = [
  {
    id: '1',
    title: 'New project assigned',
    description: 'KO-2025-001 assigned to John Doe for MV Ocean Star inspection',
    user: 'Sarah Lee',
    timestamp: '2025-01-10T14:30:00Z',
    type: 'project'
  },
  {
    id: '2',
    title: 'Class approval submitted',
    description: 'Vessel Safety Certificate submitted for MV Ocean Star',
    user: 'John Doe',
    timestamp: '2025-01-10T11:15:00Z',
    type: 'system'
  },
  {
    id: '3',
    title: 'Storage inventory updated',
    description: 'Safety gear stock levels adjusted',
    user: 'Alex Smith',
    timestamp: '2025-01-09T16:45:00Z',
    type: 'storage'
  },
  {
    id: '4',
    title: 'Internal memo published',
    description: 'New Safety Protocols Implementation memo published',
    user: 'Admin',
    timestamp: '2025-01-10T09:00:00Z',
    type: 'memo'
  }
];