import React from 'react';
import { User, Mail, Phone, Calendar, MapPin } from 'lucide-react';

export default function ProfileView() {
  const employeeData = {
    name: 'John Doe',
    role: 'Senior Marine Engineer',
    email: 'john.doe@kingsocean.in',
    phone: '+91 98765 43210',
    joinDate: '2023-01-15',
    department: 'Technical Operations',
    location: 'Mumbai, India',
    skills: ['Marine Engineering', 'Vessel Maintenance', 'Safety Compliance', 'Technical Documentation']
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">My Profile</h2>
        <p className="text-gray-600 mt-2">View and manage your profile information.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-6 mb-6">
              <div className="h-20 w-20 bg-blue-600 text-white rounded-full flex items-center justify-center">
                <User className="h-10 w-10" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{employeeData.name}</h3>
                <p className="text-gray-600 text-lg">{employeeData.role}</p>
                <p className="text-gray-500">{employeeData.department}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="text-gray-900">{employeeData.email}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <p className="text-gray-900">{employeeData.phone}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Join Date</p>
                    <p className="text-gray-900">{employeeData.joinDate}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Location</p>
                    <p className="text-gray-900">{employeeData.location}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Skills & Expertise</h4>
            <div className="flex flex-wrap gap-2">
              {employeeData.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h4>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Tasks Completed</span>
                <span className="font-semibold text-green-600">24</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Active Projects</span>
                <span className="font-semibold text-blue-600">3</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Years of Service</span>
                <span className="font-semibold text-purple-600">2</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}