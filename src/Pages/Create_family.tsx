import React, { useState, useContext } from "react";
import { 
  Users, 
  User, 
  Heart, 
  Save, 
  ArrowLeft,
  Phone,
  MapPin,
  Calendar,
  GraduationCap,
  Briefcase,
  Lock,
  Shield
} from "lucide-react";
import Authentication from "../Components/Auth/Authentication";
import Sidebar from '../Components/Sidebar'
import Navbar from '../Components/Navbar'
import { AuthContext } from "../AuthContext";
import { useNavigate } from "react-router-dom";
import {Link} from 'react-router-dom'

// Constants
const GHANA_REGIONS = [
  'Greater Accra', 'Ashanti', 'Western', 'Central', 'Eastern', 
  'Volta', 'Northern', 'Upper East', 'Upper West', 'Brong Ahafo',
  'Western North', 'Ahafo', 'Bono East', 'Oti', 'North East', 'Savannah'
];

const EDUCATION_LEVELS = [
  'No Education', 'Primary', 'Junior High School (JHS)', 
  'Senior High School (SHS)', 'Tertiary', 'Vocational/Technical'
];

const MARITAL_STATUSES = [
  'Single', 'Married', 'Divorced', 'Widowed', 'Separated'
];

const DISTRICTS = [
  'Accra Metropolitan', 'Tema Metropolitan', 'Ga East Municipal',
  'Ga West Municipal', 'Ga South Municipal', 'Ga Central Municipal',
  'Ashaiman Municipal', 'Ledzokuku Municipal', 'Kpone-Katamanso Municipal'
];

// Authentication required message component
const AuthenticationRequired = ({ onAuthenticate }) => (

  <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center px-4 py-10">
    <div className="w-full max-w-md">
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden">
        <div className="bg-gradient-to-r from-red-600 to-orange-600 p-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
            <Lock className="text-white" size={32} />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Authentication Required</h2>
          <p className="text-red-100">Please authenticate to add new family records</p>
        </div>
        
        <div className="p-8 text-center">
          <div className="mb-6">
            <Shield className="mx-auto text-gray-400 mb-4" size={48} />
            <p className="text-gray-600 mb-4">
              You need to be authenticated as a healthcare staff member to register new families in the system.
            </p>
          </div>
          
          <button
            onClick={onAuthenticate}
            className="w-full py-3 px-4 rounded-lg font-medium bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 transform hover:scale-[1.02] shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Shield size={20} />
            Authenticate Now
          </button>
        </div>
      </div>
    </div>
  </div>

);

const FormSectionHeader = ({ icon: Icon, title, color }) => (
  <div className={`flex items-center gap-3 text-white bg-gradient-to-r ${color} p-4 rounded-t-lg`}>
    <Icon size={24} />
    <h2 className="text-xl font-semibold">{title}</h2>
  </div>
);

const FormSubSectionHeader = ({ title, color, className = "" }) => (
  <h3 className={`text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2 ${className}`}>
    <div className={`w-2 h-6 bg-gradient-to-b ${color} rounded`}></div>
    {title}
  </h3>
);

const InputField = ({ label, value, onChange, required = true, type = "text", placeholder, icon: Icon = undefined, ...props }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">
      {label} {required && '*'}
    </label>
    <div className="relative">
      {Icon && <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />}
      <input
        type={type}
        value={value}
        onChange={onChange}
        className={`w-full ${Icon ? 'pl-10' : 'pl-4'} pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 transition-all duration-200`}
        placeholder={placeholder}
        {...props}
      />
    </div>
  </div>
);

const SelectField = ({ label, value, onChange, options, required = true, icon: Icon, ...props }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">
      {label} {required && '*'}
    </label>
    <div className="relative">
      {Icon && <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />}
      <select
        value={value}
        onChange={onChange}
        className={`w-full ${Icon ? 'pl-10' : 'pl-4'} pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 transition-all duration-200`}
        {...props}
      >
        <option value="">Select {label.toLowerCase()}</option>
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </div>
  </div>
);

const TextAreaField = ({ label, value, onChange, required = true, placeholder, icon: Icon, rows = 3 }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">
      {label} {required && '*'}
    </label>
    <div className="relative">
      {Icon && <Icon className="absolute left-3 top-3 text-gray-400" size={20} />}
      <textarea
        value={value}
        onChange={onChange}
        className={`w-full ${Icon ? 'pl-10' : 'pl-4'} pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 resize-none transition-all duration-200`}
        placeholder={placeholder}
        rows={rows}
      />
    </div>
  </div>
);

const FormNavigation = ({ currentStep, onNext, onPrev, onSubmit }) => (
  <div className="flex justify-between mt-8">
    {currentStep > 1 && (
      <button
        type="button"
        onClick={onPrev}
        className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors duration-200 flex items-center gap-2"
      >
        <ArrowLeft size={20} />
        Previous
      </button>
    )}
    
    {currentStep < 2 ? (
      <button
        type="button"
        onClick={onNext}
        className="ml-auto px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
      >
        Next: {currentStep === 1 ? "Father's Info" : "Review"}
        <User size={20} />
      </button>
    ) : (
      <Link to ='/family'>
      <button
        type="button"
        onClick={onSubmit}
        className="ml-auto px-8 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:from-green-700 hover:to-blue-700 transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
      >
        <Save size={20} />
        Register Family
      </button>
      </Link>
    )}
  </div>
);

export default function ProtectedFamilyRegistrationForm() {
  // Authentication state
  const [showAuthentication, setShowAuthentication] = useState(false);
  const [authenticatedUser, setAuthenticatedUser] = useState('');
  
  // Check if user is already authenticated (you can also use AuthContext here)
  const { user, isAuthenticated, login } = useContext(AuthContext);
  
  // Form state
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    mother: {
      family_id: '',
      serial_number_for_mother: '',
      registration_number_for_mother: '',
      name_of_health_facility: '',
      date_of_issued_MCH: '',
      nhis_number: '',
      mother_name: '',
      date_of_birth: '',
      age: '',
      address: '',
      landmark: '',
      sub_district: '',
      district: '',
      region: '',
      telephone_number: '',
      marital_status: '',
      educational_status: '',
      occupation: '',
      name_of_a_contact_person: '',
      telephone_number_for_emergency: '',
      telephone_number_for_emergency_transformation: '',
      name_of_midwife_or_doctor: '',
      telephone_number_of_midwife_or_doctor: ''
    },
    father: {
      spouse_name: '',
      date_of_birth: '',
      age: '',
      address: '',
      landmark: '',
      sub_district: '',
      district: '',
      region: '',
      telephone_number: '',
      marital_status: '',
      educational_status: '',
      occupation: ''
    }
  });

  const [activeTab, setActiveTab] = useState('Record of Child Growth and Development');
  const [activeDropdown, setActiveDropdown] = useState('Child Growth');
  const [expandedMenu, setExpandedMenu] = useState('Record of Child Growth');

  // Check authentication status
  // const isAuthenticated = authenticatedUser !== null; // or use your AuthContext

  const handleInputChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleSubmit = () => {
    if (!isAuthenticated) {
      setShowAuthentication(true);
      return;
    }
    
    // Include authentication info in the submission
    const submissionData = {
      ...formData,
      registeredBy: authenticatedUser,
      registrationDate: new Date().toISOString()
    };
    
    console.log('Form Data:', submissionData);
    alert(`Family registration submitted successfully by ${authenticatedUser.name}!`);
  };

  const handleAuthSuccess = (userData) => {
    login(userData);
    setShowAuthentication(false);
  };

  const handleAuthenticationRequired = () => {
    setShowAuthentication(true);
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 2));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  // Show authentication component if required
  if (showAuthentication) {
    return (
      <Authentication 
        onAuthSuccess={handleAuthSuccess}
        onBack={() => setShowAuthentication(false)}
      />
    );
  }

  // Show authentication required message if not authenticated
  if (!isAuthenticated) {
    return <AuthenticationRequired onAuthenticate={handleAuthenticationRequired} />;
  }

  // Main form component (only shown when authenticated)
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex">
      {/* <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeDropdown={activeDropdown}
        setActiveDropdown={setActiveDropdown}
        expandedMenu={expandedMenu}
        setExpandedMenu={setExpandedMenu}
      /> */}

      {/* Main Content Area */}
      <div className="flex-1 ml-64">
        {/* <Navbar /> */}
        
        {/* Centered Container */}
        <div className="flex justify-center items-start min-h-screen pt-20 px-6">
          <div className="w-full max-w-6xl mx-auto">
            {/* Form Header with Authentication Status */}
            <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-6 mb-8 border border-white/20">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <button 
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    onClick={() => console.log('Navigate back')}
                  >
                    <Link to="/family" className="text-gray-600 flex items-center">
                        <ArrowLeft size={20} className="mr-2" />
                        Back to Family
                      </Link>
                                        </button>
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl">
                      <Users className="text-white" size={24} />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Family Registration</h2>
                      <p className="text-gray-600">Register a new family in the health system</p>
                    </div>
                  </div>
                </div>
                
                {/* Authentication Status */}
                <div className="flex items-center gap-2 px-4 py-2 bg-green-100 rounded-lg">
                  <Shield className="text-green-600" size={16} />
                  <span className="text-sm font-medium text-green-800">
                    Authenticated as: {authenticatedUser?.name} ({authenticatedUser?.role})
                  </span>
                </div>
              </div>

              {/* Progress Steps */}
              <div className="flex items-center justify-center mb-6">
                <div className="flex items-center space-x-4">
                  <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                    currentStep >= 1 ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'
                  }`}>
                    <User size={20} />
                    <span className="font-medium">Mother's Info</span>
                  </div>
                  <div className={`w-12 h-0.5 ${currentStep >= 2 ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
                  <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                    currentStep >= 2 ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'
                  }`}>
                    <User size={20} />
                    <span className="font-medium">Father's Info</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Mother's Information */}
            {currentStep === 1 && (
              <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 overflow-hidden transition-all duration-300 hover:shadow-xl">
                <FormSectionHeader 
                  icon={Heart} 
                  title="Mother's Information" 
                  color="from-pink-500 to-purple-600" 
                />

                <div className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Basic Information */}
                    <FormSubSectionHeader 
                      title="Basic Information" 
                      color="from-blue-500 to-purple-600" 
                      className="lg:col-span-3"
                    />

                    <InputField
                      label="Family ID"
                      value={formData.mother.family_id}
                      onChange={(e) => handleInputChange('mother', 'family_id', e.target.value)}
                      placeholder="Enter family ID"
                    />

                    <InputField
                      label="Serial Number"
                      value={formData.mother.serial_number_for_mother}
                      onChange={(e) => handleInputChange('mother', 'serial_number_for_mother', e.target.value)}
                      placeholder="Enter serial number"
                    />

                    <InputField
                      label="Registration Number"
                      value={formData.mother.registration_number_for_mother}
                      onChange={(e) => handleInputChange('mother', 'registration_number_for_mother', e.target.value)}
                      placeholder="Enter registration number"
                    />

                    <InputField
                      label="Health Facility Name"
                      value={formData.mother.name_of_health_facility}
                      onChange={(e) => handleInputChange('mother', 'name_of_health_facility', e.target.value)}
                      placeholder="Enter health facility name"
                    />

                    <InputField
                      label="MCH Issue Date"
                      type="date"
                      value={formData.mother.date_of_issued_MCH}
                      onChange={(e) => handleInputChange('mother', 'date_of_issued_MCH', e.target.value)}
                      icon={Calendar}
                    />

                    <InputField
                      label="NHIS Number"
                      value={formData.mother.nhis_number}
                      onChange={(e) => handleInputChange('mother', 'nhis_number', e.target.value)}
                      placeholder="Enter NHIS number"
                    />

                    {/* Personal Information */}
                    <FormSubSectionHeader 
                      title="Personal Information" 
                      color="from-pink-500 to-purple-600" 
                      className="lg:col-span-3 mt-6"
                    />

                    <InputField
                      label="Mother's Name"
                      value={formData.mother.mother_name}
                      onChange={(e) => handleInputChange('mother', 'mother_name', e.target.value)}
                      placeholder="Enter mother's full name"
                    />

                    <InputField
                      label="Date of Birth"
                      type="date"
                      value={formData.mother.date_of_birth}
                      onChange={(e) => handleInputChange('mother', 'date_of_birth', e.target.value)}
                      icon={Calendar}
                    />

                    <InputField
                      label="Age"
                      type="number"
                      value={formData.mother.age}
                      onChange={(e) => handleInputChange('mother', 'age', e.target.value)}
                      placeholder="Enter age"
                      min="1"
                      max="100"
                    />

                    <SelectField
                      label="Marital Status"
                      value={formData.mother.marital_status}
                      onChange={(e) => handleInputChange('mother', 'marital_status', e.target.value)}
                      options={MARITAL_STATUSES}
                    />

                    <SelectField
                      label="Educational Status"
                      value={formData.mother.educational_status}
                      onChange={(e) => handleInputChange('mother', 'educational_status', e.target.value)}
                      options={EDUCATION_LEVELS}
                      icon={GraduationCap}
                    />

                    <InputField
                      label="Occupation"
                      value={formData.mother.occupation}
                      onChange={(e) => handleInputChange('mother', 'occupation', e.target.value)}
                      placeholder="Enter occupation"
                      icon={Briefcase}
                    />

                    {/* Contact Information */}
                    <FormSubSectionHeader 
                      title="Contact Information" 
                      color="from-green-500 to-blue-600" 
                      className="lg:col-span-3 mt-6"
                    />

                    <InputField
                      label="Telephone Number"
                      value={formData.mother.telephone_number}
                      onChange={(e) => handleInputChange('mother', 'telephone_number', e.target.value)}
                      placeholder="Enter phone number"
                      icon={Phone}
                    />

                    <InputField
                      label="Contact Person Name"
                      value={formData.mother.name_of_a_contact_person}
                      onChange={(e) => handleInputChange('mother', 'name_of_a_contact_person', e.target.value)}
                      placeholder="Enter contact person name"
                    />

                    <InputField
                      label="Emergency Phone"
                      value={formData.mother.telephone_number_for_emergency}
                      onChange={(e) => handleInputChange('mother', 'telephone_number_for_emergency', e.target.value)}
                      placeholder="Enter emergency phone"
                      icon={Phone}
                    />

                    <InputField
                      label="Emergency Transport Phone"
                      value={formData.mother.telephone_number_for_emergency_transformation}
                      onChange={(e) => handleInputChange('mother', 'telephone_number_for_emergency_transformation', e.target.value)}
                      placeholder="Enter transport phone"
                      icon={Phone}
                    />

                    <InputField
                      label="Midwife/Doctor Name"
                      value={formData.mother.name_of_midwife_or_doctor}
                      onChange={(e) => handleInputChange('mother', 'name_of_midwife_or_doctor', e.target.value)}
                      placeholder="Enter midwife/doctor name"
                    />

                    <InputField
                      label="Midwife/Doctor Phone"
                      value={formData.mother.telephone_number_of_midwife_or_doctor}
                      onChange={(e) => handleInputChange('mother', 'telephone_number_of_midwife_or_doctor', e.target.value)}
                      placeholder="Enter midwife/doctor phone"
                      icon={Phone}
                    />

                    {/* Address Information */}
                    <FormSubSectionHeader 
                      title="Address Information" 
                      color="from-green-500 to-blue-600" 
                      className="lg:col-span-3 mt-6"
                    />

                    <TextAreaField
                      label="Address"
                      value={formData.mother.address}
                      onChange={(e) => handleInputChange('mother', 'address', e.target.value)}
                      placeholder="Enter full address"
                      icon={MapPin}
                    />

                    <InputField
                      label="Landmark"
                      value={formData.mother.landmark}
                      onChange={(e) => handleInputChange('mother', 'landmark', e.target.value)}
                      placeholder="Enter nearby landmark"
                    />

                    <InputField
                      label="Sub District"
                      value={formData.mother.sub_district}
                      onChange={(e) => handleInputChange('mother', 'sub_district', e.target.value)}
                      placeholder="Enter sub district"
                    />

                    <SelectField
                      label="District"
                      value={formData.mother.district}
                      onChange={(e) => handleInputChange('mother', 'district', e.target.value)}
                      options={DISTRICTS}
                    />

                    <SelectField
                      label="Region"
                      value={formData.mother.region}
                      onChange={(e) => handleInputChange('mother', 'region', e.target.value)}
                      options={GHANA_REGIONS}
                    />
                  </div>

                  <FormNavigation 
                    currentStep={currentStep} 
                    onNext={nextStep} 
                    onPrev={prevStep} 
                    onSubmit={handleSubmit} 
                  />
                </div>
              </div>
            )}

            {/* Father's Information */}
            {currentStep === 2 && (
              <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 overflow-hidden transition-all duration-300 hover:shadow-xl">
                <FormSectionHeader 
                  icon={User} 
                  title="Father's Information" 
                  color="from-blue-500 to-indigo-600" 
                />

                <div className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Personal Information */}
                    <FormSubSectionHeader 
                      title="Personal Information" 
                      color="from-blue-500 to-indigo-600" 
                      className="lg:col-span-3"
                    />

                    <InputField
                      label="Spouse Name"
                      value={formData.father.spouse_name}
                      onChange={(e) => handleInputChange('father', 'spouse_name', e.target.value)}
                      placeholder="Enter father's full name"
                    />

                    <InputField
                      label="Date of Birth"
                      type="date"
                      value={formData.father.date_of_birth}
                      onChange={(e) => handleInputChange('father', 'date_of_birth', e.target.value)}
                      icon={Calendar}
                    />

                    <InputField
                      label="Age"
                      type="number"
                      value={formData.father.age}
                      onChange={(e) => handleInputChange('father', 'age', e.target.value)}
                      placeholder="Enter age"
                      min="1"
                      max="100"
                    />

                    <SelectField
                      label="Marital Status"
                      value={formData.father.marital_status}
                      onChange={(e) => handleInputChange('father', 'marital_status', e.target.value)}
                      options={MARITAL_STATUSES}
                    />

                    <SelectField
                      label="Educational Status"
                      value={formData.father.educational_status}
                      onChange={(e) => handleInputChange('father', 'educational_status', e.target.value)}
                      options={EDUCATION_LEVELS}
                      icon={GraduationCap}
                    />

                    <InputField
                      label="Occupation"
                      value={formData.father.occupation}
                      onChange={(e) => handleInputChange('father', 'occupation', e.target.value)}
                      placeholder="Enter occupation"
                      icon={Briefcase}
                    />

                    {/* Contact Information */}
                    <FormSubSectionHeader 
                      title="Contact Information" 
                      color="from-green-500 to-blue-600" 
                      className="lg:col-span-3 mt-6"
                    />

                    <InputField
                      label="Telephone Number"
                      value={formData.father.telephone_number}
                      onChange={(e) => handleInputChange('father', 'telephone_number', e.target.value)}
                      placeholder="Enter phone number"
                      icon={Phone}
                    />

                    {/* Address Information */}
                    <FormSubSectionHeader 
                      title="Address Information" 
                      color="from-green-500 to-blue-600" 
                      className="lg:col-span-3 mt-6"
                    />

                    <TextAreaField
                      label="Address"
                      value={formData.father.address}
                      onChange={(e) => handleInputChange('father', 'address', e.target.value)}
                      placeholder="Enter full address"
                      icon={MapPin}
                    />

                    <InputField
                      label="Landmark"
                      value={formData.father.landmark}
                      onChange={(e) => handleInputChange('father', 'landmark', e.target.value)}
                      placeholder="Enter nearby landmark"
                    />

                    <InputField
                      label="Sub District"
                      value={formData.father.sub_district}
                      onChange={(e) => handleInputChange('father', 'sub_district', e.target.value)}
                      placeholder="Enter sub district"
                    />

                    <SelectField
                      label="District"
                      value={formData.father.district}
                      onChange={(e) => handleInputChange('father', 'district', e.target.value)}
                      options={DISTRICTS}
                    />

                    <SelectField
                      label="Region"
                      value={formData.father.region}
                      onChange={(e) => handleInputChange('father', 'region', e.target.value)}
                      options={GHANA_REGIONS}
                    />
                  </div>

                  <FormNavigation 
                    currentStep={currentStep} 
                    onNext={nextStep} 
                    onPrev={prevStep} 
                    onSubmit={handleSubmit} 
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}