import React from 'react';
import { Calendar, ChevronDown, Upload, X, XCircle } from 'lucide-react';

const CERTIFICATION_OPTIONS = [
  'American Bureau of Shipping (ABS)',
  'Indian Register of Shipping (IRClass)',
  'DNV',
  'BV',
  'LR',
  'RINA',
  'KR',
  'NKK',
  'CCS',
  'TÜRK LOYDU',
  'ISO'
];

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10mb

export default function ClassDatabaseView() {
  const [selectedCertification, setSelectedCertification] = React.useState('');
  const [certificateNumber, setCertificateNumber] = React.useState('');
  const [validUntil, setValidUntil] = React.useState('');
  const [searchTerm, setSearchTerm] = React.useState('');
  const [showDropdown, setShowDropdown] = React.useState(false);
  const [uploadedFile, setUploadedFile] = React.useState<File | null>(null);
  const [error, setError] = React.useState('');
  const [isDragging, setIsDragging] = React.useState(false);

  const filteredOptions = React.useMemo(() => {
    if (!searchTerm.trim()) return CERTIFICATION_OPTIONS;
    return CERTIFICATION_OPTIONS.filter((option) =>
      option.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const resetForm = () => {
    setSelectedCertification('');
    setCertificateNumber('');
    setValidUntil('');
    setSearchTerm('');
    setUploadedFile(null);
    setError('');
  };

  const handleCancel = () => {
    resetForm();
  };

  const handleSave = () => {
    if (!selectedCertification || !certificateNumber || !validUntil || !uploadedFile) {
      setError('Please complete all fields before saving.');
      return;
    }

    setError('');
    alert('Certificate saved (client-side only).');
    resetForm();
  };

  const handleFileSelection = (fileList: FileList | null) => {
    setError('');
    const file = fileList?.[0];
    if (!file) return;

    if (!['application/pdf', 'image/png', 'image/jpeg', 'image/jpg'].includes(file.type)) {
      setError('Only PDF, JPG or PNG files are supported.');
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError('File size must be 10mb or less.');
      return;
    }

    setUploadedFile(file);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    handleFileSelection(event.dataTransfer.files);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-gray-900">Add certificate</h2>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleCancel}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Save
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
        {error && (
          <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-4 py-2">
            <XCircle className="h-4 w-4" />
            <span>{error}</span>
          </div>
        )}

        {/* Select certification */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Select certification</label>
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowDropdown((prev) => !prev)}
              className="w-full flex justify-between items-center px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-left"
            >
              <span className={selectedCertification ? 'text-gray-900' : 'text-gray-400'}>
                {selectedCertification || 'Select certification'}
              </span>
              <ChevronDown className="h-4 w-4 text-gray-500" />
            </button>

            {showDropdown && (
              <div className="absolute z-20 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg">
                <div className="p-2 border-b border-gray-100">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder="Search certifications"
                    className="w-full px-3 py-2 border border-gray-200 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                    autoFocus
                  />
                </div>
                <ul className="max-h-56 overflow-y-auto">
                  {filteredOptions.length === 0 && (
                    <li className="px-4 py-3 text-sm text-gray-500">No matches found</li>
                  )}
                  {filteredOptions.map((option) => (
                    <li key={option}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCertification(option);
                          setShowDropdown(false);
                          setSearchTerm('');
                        }}
                        className={`w-full text-left px-4 py-2.5 text-sm hover:bg-indigo-50 ${
                          selectedCertification === option ? 'text-indigo-600 font-medium' : 'text-gray-700'
                        }`}
                      >
                        {option}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Certificate number */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Certificate number</label>
          <input
            type="text"
            value={certificateNumber}
            onChange={(event) => setCertificateNumber(event.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            placeholder="Enter certificate number"
          />
        </div>

        {/* Valid until date */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Valid until date</label>
          <div className="relative">
            <input
              type="date"
              value={validUntil}
              onChange={(event) => setValidUntil(event.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent pr-12"
            />
            <Calendar className="h-5 w-5 text-gray-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Upload certificate */}
        <div className="space-y-3">
          <div className="space-y-1">
            <h3 className="text-sm font-medium text-gray-700">Upload certificate</h3>
            <p className="text-xs text-gray-500">PDF, JPG or PNG up to 10mb in size</p>
          </div>

          <div
            onDragEnter={(event) => {
              event.preventDefault();
              setIsDragging(true);
            }}
            onDragOver={(event) => {
              event.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={(event) => {
              event.preventDefault();
              setIsDragging(false);
            }}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
              isDragging ? 'border-indigo-400 bg-indigo-50' : 'border-gray-300 bg-gray-50'
            }`}
          >
            <Upload className="h-10 w-10 text-indigo-500 mx-auto mb-4" />
            <p className="text-sm text-gray-700 font-medium">Drag and drop your certificate</p>
            <p className="text-sm text-gray-500">
              or{' '}
              <button
                type="button"
                onClick={() => document.getElementById('certificate-upload-input')?.click()}
                className="text-indigo-600 font-semibold hover:underline"
              >
                upload from your computer
              </button>
            </p>
            <p className="text-xs text-gray-400 mt-2">.png, .jpg, .jpeg or .pdf</p>
            <input
              id="certificate-upload-input"
              type="file"
              accept="application/pdf,image/png,image/jpeg"
              className="hidden"
              onChange={(event) => handleFileSelection(event.target.files)}
            />
          </div>

          {uploadedFile && (
            <div className="flex items-center justify-between bg-indigo-50 border border-indigo-100 rounded-lg px-4 py-3">
              <div className="space-y-1">
                <p className="text-sm font-medium text-indigo-700">{uploadedFile.name}</p>
                <p className="text-xs text-indigo-500">
                  {(uploadedFile.size / (1024 * 1024)).toFixed(1)} MB • {uploadedFile.type || 'File'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setUploadedFile(null)}
                className="text-indigo-600 hover:text-indigo-800 transition-colors"
                aria-label="Remove file"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}