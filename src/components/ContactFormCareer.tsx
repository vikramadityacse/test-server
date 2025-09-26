import React, { useState, useRef } from 'react';
import { ChevronDown, Upload, X, Check, AlertCircle } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  position: string;
  jobType: string;
  experience: string;
  location: string;
  message: string;
  resume: File | null;
}

interface FormErrors {
  [key: string]: string;
}

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    position: '',
    jobType: '',
    experience: '',
    location: '',
    message: '',
    resume: null
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const [showCustomLocation, setShowCustomLocation] = useState(false);
  const [customLocation, setCustomLocation] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const jobTypes = [
    'Full-time',
    'Part-time',
    'Contract',
    'Freelance',
    'Internship'
  ];

  const experienceLevels = [
    'Entry Level (0-2 years)',
    'Mid Level (3-5 years)',
    'Senior Level (6-10 years)',
    'Lead Level (10+ years)',
    'Executive Level'
  ];

  const locations = [
    'Remote',
    'New York, USA',
    'London, UK',
    'Berlin, Germany',
    'Delhi, India',
    'Toronto, Canada',
    'Sydney, Australia',
    'Others'
  ];

  const validateField = (name: string, value: string | File | null): string => {
    switch (name) {
      case 'name':
        return !value || (typeof value === 'string' && value.trim().length < 2) 
          ? 'Name must be at least 2 characters' : '';
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return !value || (typeof value === 'string' && !emailRegex.test(value)) 
          ? 'Please enter a valid email address' : '';
      case 'position':
        return !value || (typeof value === 'string' && value.trim().length === 0) 
          ? 'Position is required' : '';
      case 'jobType':
        return !value || (typeof value === 'string' && value.trim().length === 0) 
          ? 'Job type is required' : '';
      case 'experience':
        return !value || (typeof value === 'string' && value.trim().length === 0) 
          ? 'Experience level is required' : '';
      case 'location':
        return !value || (typeof value === 'string' && value.trim().length === 0) 
          ? 'Location is required' : '';
      case 'resume':
        if (!value) return 'Resume is required';
        if (value instanceof File) {
          const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
          if (!validTypes.includes(value.type)) {
            return 'Resume must be a PDF or Word document';
          }
          if (value.size > 5 * 1024 * 1024) {
            return 'Resume must be less than 5MB';
          }
        }
        return '';
      default:
        return '';
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Real-time validation
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleSelectChange = (field: string, value: string) => {
    if (field === 'location' && value === 'Others') {
      setShowCustomLocation(true);
      setFormData(prev => ({ ...prev, [field]: '' }));
    } else {
      if (field === 'location' && value !== 'Others') {
        setShowCustomLocation(false);
        setCustomLocation('');
      }
      setFormData(prev => ({ ...prev, [field]: value }));
    }
    setDropdownOpen(null);
    
    // Real-time validation
    const error = validateField(field, field === 'location' && value === 'Others' ? '' : value);
    setErrors(prev => ({ ...prev, [field]: error }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData(prev => ({ ...prev, resume: file }));
    
    // Real-time validation
    const error = validateField('resume', file);
    setErrors(prev => ({ ...prev, resume: error }));
  };

  const handleCustomLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCustomLocation(value);
    setFormData(prev => ({ ...prev, location: value }));
    
    // Real-time validation
    const error = validateField('location', value);
    setErrors(prev => ({ ...prev, location: error }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all fields
    const newErrors: FormErrors = {};
    Object.entries(formData).forEach(([key, value]) => {
      const error = validateField(key, value);
      if (error) newErrors[key] = error;
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Here you would typically send the data to your backend
      console.log('Form submitted:', formData);
      
      setSubmitStatus('success');
      
      // Reset form after success
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          position: '',
          jobType: '',
          experience: '',
          location: '',
          message: '',
          resume: null
        });
        setShowCustomLocation(false);
        setCustomLocation('');
        setSubmitStatus('idle');
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }, 3000);
      
    } catch (error) {
      setSubmitStatus('error');
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const CustomSelect: React.FC<{
    field: string;
    value: string;
    options: string[];
    placeholder: string;
    required?: boolean;
  }> = ({ field, value, options, placeholder, required = false }) => (
    <div className="relative">
      <button
        type="button"
        onClick={() => setDropdownOpen(dropdownOpen === field ? null : field)}
        className={`w-full px-4 py-3 text-left bg-white border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
          errors[field] ? 'border-red-500' : 'border-gray-300'
        } ${value ? 'text-gray-900' : 'text-gray-500'}`}
      >
        <span className="block truncate">
          {value || placeholder}
          {required && <span className="text-red-500 ml-1">*</span>}
        </span>
        <ChevronDown className={`absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 transition-transform duration-200 ${
          dropdownOpen === field ? 'rotate-180' : ''
        }`} />
      </button>
      
      {dropdownOpen === field && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-auto">
          {options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => handleSelectChange(field, option)}
              className="w-full px-4 py-3 text-left hover:bg-blue-50 focus:bg-blue-50 focus:outline-none transition-colors duration-200"
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Left Side - Image */}
            <div className="relative bg-gradient-to-br from-blue-600 to-blue-800 p-8 flex items-center justify-center">
              <div className="absolute inset-0 bg-black opacity-20"></div>
              <img
                src="https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Professional business meeting"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            {/* Right Side - Form */}
            <div className="p-8">
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  Interested in our SAP Jobs? Let's get in touch!
                </h1>
                <p className="text-gray-600">
                  Be part of a diverse and passionate team and apply for our SAP jobs. Check Resource Augmentation as well!
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your name*
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.name ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter your full name"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your email*
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.email ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter your email address"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Position Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Position*
                  </label>
                  <input
                    type="text"
                    name="position"
                    value={formData.position}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      errors.position ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="SAP Consultant, Developer, etc."
                  />
                  {errors.position && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.position}
                    </p>
                  )}
                </div>

                {/* Job Type Dropdown */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Job Type*
                  </label>
                  <CustomSelect
                    field="jobType"
                    value={formData.jobType}
                    options={jobTypes}
                    placeholder="Please choose an option"
                    required
                  />
                  {errors.jobType && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.jobType}
                    </p>
                  )}
                </div>

                {/* Experience Dropdown */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Experience*
                  </label>
                  <CustomSelect
                    field="experience"
                    value={formData.experience}
                    options={experienceLevels}
                    placeholder="Please choose an option"
                    required
                  />
                  {errors.experience && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.experience}
                    </p>
                  )}
                </div>

                {/* Location Dropdown */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location*
                  </label>
                  <CustomSelect
                    field="location"
                    value={showCustomLocation ? 'Others' : formData.location}
                    options={locations}
                    placeholder="Please choose an option"
                    required
                  />
                  {showCustomLocation && (
                    <div className="mt-3">
                      <input
                        type="text"
                        value={customLocation}
                        onChange={handleCustomLocationChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                          errors.location ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Enter your location"
                      />
                    </div>
                  )}
                  {errors.location && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.location}
                    </p>
                  )}
                </div>

                {/* Message Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your message (optional)
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
                    placeholder="Tell us more about your experience and interests..."
                  />
                </div>

                {/* Resume Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Upload Resume*
                  </label>
                  <div className="relative">
                    <input
                      ref={fileInputRef}
                      type="file"
                      onChange={handleFileChange}
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className={`w-full px-4 py-3 border-2 border-dashed rounded-lg text-center hover:border-blue-500 transition-all duration-200 ${
                        errors.resume ? 'border-red-500' : 'border-gray-300'
                      } ${formData.resume ? 'border-green-500 bg-green-50' : 'hover:bg-blue-50'}`}
                    >
                      <Upload className={`w-6 h-6 mx-auto mb-2 ${formData.resume ? 'text-green-600' : 'text-gray-400'}`} />
                      <div className="text-sm">
                        {formData.resume ? (
                          <div className="flex items-center justify-center space-x-2">
                            <Check className="w-4 h-4 text-green-600" />
                            <span className="text-green-600 font-medium">{formData.resume.name}</span>
                          </div>
                        ) : (
                          <>
                            <span className="text-gray-600">Choose file</span>
                            <span className="text-gray-500 block">PDF, DOC, DOCX (Max 5MB)</span>
                          </>
                        )}
                      </div>
                    </button>
                  </div>
                  {errors.resume && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.resume}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 px-6 rounded-lg font-semibold text-white transition-all duration-300 ${
                    isSubmitting 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : submitStatus === 'success'
                        ? 'bg-green-600 hover:bg-green-700'
                        : submitStatus === 'error'
                          ? 'bg-red-600 hover:bg-red-700'
                          : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg transform hover:-translate-y-0.5'
                  }`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Submitting...</span>
                    </div>
                  ) : submitStatus === 'success' ? (
                    <div className="flex items-center justify-center space-x-2">
                      <Check className="w-5 h-5" />
                      <span>Application Submitted Successfully!</span>
                    </div>
                  ) : submitStatus === 'error' ? (
                    <div className="flex items-center justify-center space-x-2">
                      <AlertCircle className="w-5 h-5" />
                      <span>Submission Failed - Try Again</span>
                    </div>
                  ) : (
                    'Submit Application'
                  )}
                </button>

                {submitStatus === 'success' && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Check className="w-5 h-5 text-green-600" />
                      <p className="text-green-800">
                        Thank you for your application! We'll review your submission and get back to you within 2-3 business days.
                      </p>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;