import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Briefcase, 
  Heart, 
  Star, 
  Send,
  Check,
  ChevronDown,
  Calendar,
  Globe,
  Sparkles
} from 'lucide-react';

export default function App() {
  const [formData, setFormData] = useState({
    serial_No: '',
    registration_No:'',
    facility_name: '',
    date_issue: '',
    NHIS_No:'',
    Mother_name:'',
    birth_date:'',
    age:'',
    address:'',
    landmark:'',
    sub_district:'',
    district:'',
    region:'',
    phone: '',
    marital_status:'',
    educational_status:'',
    occupation:'',
    spouse_name:'',
    location: '',
    profession: '',
    experience: '',
    interests: [],
    message: '',
    newsletter: false
  });
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState('');

  const totalSteps = 3;

  const interests = [
    { id: 'tech', label: 'Technology', icon: '💻' },
    { id: 'design', label: 'Design', icon: '🎨' },
    { id: 'music', label: 'Music', icon: '🎵' },
    { id: 'travel', label: 'Travel', icon: '✈️' },
    { id: 'food', label: 'Food', icon: '🍕' },
    { id: 'sports', label: 'Sports', icon: '⚽' },
    { id: 'reading', label: 'Reading', icon: '📚' },
    { id: 'fitness', label: 'Fitness', icon: '💪' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleInterestToggle = (interestId) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interestId)
        ? prev.interests.filter(id => id !== interestId)
        : [...prev.interests, interestId]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const getStepProgress = () => {
    return (currentStep / totalSteps) * 100;
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gray-100">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center transform animate-bounce">
          <div className="w-20 h-20 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Awesome! 🎉</h2>
          <p className="text-gray-600 mb-6">Your information has been submitted successfully. We'll get back to you soon!</p>
          <button 
            onClick={() => {
              setIsSubmitted(false);
              setCurrentStep(1);
              setFormData({
                firstName: '',
                lastName: '',
                email: '',
                phone: '',
                location: '',
                profession: '',
                experience: '',
                interests: [],
                message: '',
                newsletter: false
              });
            }}
            className="bg-gray-800 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            Submit Another Response
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-200 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-2xl w-full">
        {/* Header */}
        <div className="bg-gray-800 p-6 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute top-4 left-4 animate-pulse">
              <Sparkles className="w-8 h-8 text-gray-300" />
            </div>
            <div className="absolute top-8 right-8 animate-bounce">
              <Star className="w-6 h-6 text-gray-300" />
            </div>
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 animate-pulse">
              <Heart className="w-10 h-10 text-gray-300" />
            </div>
          </div>
          <div className="relative z-10">
            <h1 className="">Let's Get to Know You! </h1>

          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-gray-100 h-2">
          <div 
            className="bg-gray-700 h-2 transition-all duration-500 ease-out"
            style={{ width: `${getStepProgress()}%` }}
          />
        </div>

        {/* Step Indicator */}
        <div className="flex justify-center py-6 bg-gray-50">
          {[1, 2, 3].map((step) => (
            <div key={step} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                step <= currentStep 
                  ? 'bg-gray-700 text-white shadow-lg' 
                  : 'bg-gray-200 text-gray-400'
              }`}>
                {step}
              </div>
              {step < 3 && (
                <div className={`w-16 h-1 mx-2 rounded transition-all duration-300 ${
                  step < currentStep ? 'bg-gray-700' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>

        <div className="p-8">
          {/* Step 1: Personal Info */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-fade-in">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Personal Information</h2>

              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Serial No.for Mother</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      value={formData.serial_No}
                      onChange={(e) => handleInputChange('serial_No', e.target.value)}
                      onFocus={() => setFocusedField('serial_No.')}
                      onBlur={() => setFocusedField('')}
                      className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                        focusedField === 'serial_No.' 
                          ? 'border-gray-500 shadow-lg shadow-gray-200' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      placeholder="12"
                      required
                    />
                  </div>
                </div>

                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Registration No. for Mother</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      value={formData.registration_No}
                      onChange={(e) => handleInputChange('registration_No', e.target.value)}
                      onFocus={() => setFocusedField('registration_No')}
                      onBlur={() => setFocusedField('')}
                      className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                        focusedField === 'registration no.' 
                          ? 'border-gray-500 shadow-lg shadow-gray-200' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      placeholder="45"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">Name of Health Facility</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.facility_name}
                    onChange={(e) => handleInputChange('facility_name', e.target.value)}
                    onFocus={() => setFocusedField('facility_name')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'facility_name' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    placeholder=""
                    required
                  />
                </div>
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">Date Issue of MCH Record</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="date"
                    value={formData.date_issue}
                    onChange={(e) => handleInputChange('date_issue', e.target.value)}
                    onFocus={() => setFocusedField('date_issue')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'date_issue' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    placeholder="17th July, 2025"
                  />
                </div>
              </div>

                    <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">NHIS No</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    value={formData.NHIS_No}
                    onChange={(e) => handleInputChange('NHIS_No', e.target.value)}
                    onFocus={() => setFocusedField('NHIS_No')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'NHIS_No' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    placeholder="19870956"
                  />
                </div>
              </div>

                <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">Mother's Name</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.Mother_name}
                    onChange={(e) => handleInputChange('Mother_name', e.target.value)}
                    onFocus={() => setFocusedField('Mother_name')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'Mother_name' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    placeholder="Juliet"
                  />
                </div>
              </div>

               <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="date"
                    value={formData.birth_date}
                    onChange={(e) => handleInputChange('birth_date', e.target.value)}
                    onFocus={() => setFocusedField('birth_date')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'birth_date' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    placeholder="17th July, 1976"
                  />
                </div>
              </div>

                <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    value={formData.age}
                    onChange={(e) => handleInputChange('age', e.target.value)}
                    onFocus={() => setFocusedField('age')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'age' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    placeholder="78"
                  />
                </div>
              </div>

                <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    onFocus={() => setFocusedField('address')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'address' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    placeholder="17th July, 2025"
                  />
                </div>
              </div>

                  <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">Landmark</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.landmark}
                    onChange={(e) => handleInputChange('landmark', e.target.value)}
                    onFocus={() => setFocusedField('landmark')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'landmark' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    placeholder="Parliament"
                  />
                </div>
              </div>

                  <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">Sub District</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.sub_district}
                    onChange={(e) => handleInputChange('sub_district', e.target.value)}
                    onFocus={() => setFocusedField('sub_district')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'sub_district' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    placeholder="MTN Office"
                  />
                </div>
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">District</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.district}
                    onChange={(e) => handleInputChange('district', e.target.value)}
                    onFocus={() => setFocusedField('district')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'district' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    placeholder="Assembly hall"
                  />
                </div>
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">Region</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.region}
                    onChange={(e) => handleInputChange('region', e.target.value)}
                    onFocus={() => setFocusedField('region')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'region' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    placeholder="Greater Accra"
                  />
                </div>
                </div>

              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">Telephone No.</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'phone' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    placeholder="+233 789 456 9987"
                  />
                </div>
                </div>

                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Marital Status</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />

                      <select
                        value={formData.marital_status}
                        onChange={(e) => handleInputChange('marital_status', e.target.value)}
                        onFocus={() => setFocusedField('marital_status')}
                        onBlur={() => setFocusedField('')}
                        className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl appearance-none bg-white text-gray-700 transition-all duration-200 ${
                          focusedField === 'marital_status'
                            ? 'border-gray-500 shadow-lg shadow-gray-200'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <option value="">Select status</option>
                        <option value="Single">Single</option>
                        <option value="Married">Married</option>
                        <option value="Divorced">Other</option>
                        <option value="Widowed">Widowed</option>
                      </select>
                    </div>
                  </div>


                 <div className="relative">
                   <label className="block text-sm font-medium text-gray-700 mb-2">Educational Status</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <select
                    type="text"
                    value={formData.educational_status}
                    onChange={(e) => handleInputChange('educational_status', e.target.value)}
                    onFocus={() => setFocusedField('educational_status')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'educational_status' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    >
                    <option value="">Select Educational Status</option>
                        <option value="None">None</option>
                        <option value="Primary">Primary</option>
                        <option value="Junior High">Junior High</option>
                        <option value="Senior High">Senior High</option>
                        <option value="Tertiary">Tertiary</option>
                      </select>
                </div>
                </div>

              <div className="relative">
                   <label className="block text-sm font-medium text-gray-700 mb-2">Occupation</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.occupation}
                    onChange={(e) => handleInputChange('occupation', e.target.value)}
                    onFocus={() => setFocusedField('occupation')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'occupation' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    />
                  
                </div>
                </div>

                <div className="relative">
                   <label className="block text-sm font-medium text-gray-700 mb-2">Spouse Name</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.spouse_name}
                    onChange={(e) => handleInputChange('spouse_name', e.target.value)}
                    onFocus={() => setFocusedField('spouse_name')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'spouse_name' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    placeholder="Ibrahim"
                    />
                    
                  
                </div>
                </div>

                  <div className="relative">
                   <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleInputChange('birth_date', e.target.value)}
                    onFocus={() => setFocusedField('birth_date')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'birth_date' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    placeholder="12th june 2029"
                    />
                  
                </div>
                </div>

                <div className="relative">
                   <label className="block text-sm font-medium text-gray-700 mb-2">Occupation</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.occupation}
                    onChange={(e) => handleInputChange('occupation', e.target.value)}
                    onFocus={() => setFocusedField('occupation')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'occupation' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    placeholder="farmer"
                    />
                  
                </div>
                </div>

                <div className="relative">
                   <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    onFocus={() => setFocusedField('address')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'address' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    placeholder="AD-code street"
                    />
                  
                </div>
                </div>

                <div className="relative">
                   <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.age}
                    onChange={(e) => handleInputChange('age', e.target.value)}
                    onFocus={() => setFocusedField('age')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'age' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    placeholder="36"
                    />
                  
                </div>
                </div>

                <div className="relative">
                   <label className="block text-sm font-medium text-gray-700 mb-2">Landmark</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.landmark}
                    onChange={(e) => handleInputChange('landmark', e.target.value)}
                    onFocus={() => setFocusedField('landmark')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'landmark' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    placeholder="Accra Mall"
                    />
                  
                </div>
                </div>

               <div className="relative">
                   <label className="block text-sm font-medium text-gray-700 mb-2">Sub District</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.sub_district}
                    onChange={(e) => handleInputChange('sub_district', e.target.value)}
                    onFocus={() => setFocusedField('sub_district')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'sub_district' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    placeholder='dwowulo'
                    />
                  
                </div>
                </div>

              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">District</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="date"
                    value={formData.district}
                    onChange={(e) => handleInputChange('district', e.target.value)}
                    onFocus={() => setFocusedField('district')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'district' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    placeholder="Assembly hall"
                  />
                </div>
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">Region</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.region}
                    onChange={(e) => handleInputChange('region', e.target.value)}
                    onFocus={() => setFocusedField('region')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'region' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    placeholder="Greater Accra"
                  />
                </div>
                </div>

              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">Telephone No.</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'phone' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    placeholder="+233 789 456 9987"
                  />
                </div>
                </div>

                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Marital Status</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />

                      <select
                        value={formData.marital_status}
                        onChange={(e) => handleInputChange('marital_status', e.target.value)}
                        onFocus={() => setFocusedField('marital_status')}
                        onBlur={() => setFocusedField('')}
                        className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl appearance-none bg-white text-gray-700 transition-all duration-200 ${
                          focusedField === 'marital_status'
                            ? 'border-gray-500 shadow-lg shadow-gray-200'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <option value="">Select marital status</option>
                        <option value="Single">Single</option>
                        <option value="Married">Married</option>
                        <option value="Divorced">Other</option>
                        <option value="Widowed">Widowed</option>
                      </select>
                    </div>
                  </div>


                 <div className="relative">
                   <label className="block text-sm font-medium text-gray-700 mb-2">Educational Status</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <select
                    type="text"
                    value={formData.status}
                    onChange={(e) => handleInputChange('educational_status', e.target.value)}
                    onFocus={() => setFocusedField('educational_status')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'educational_status' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    >
                    <option value="">Select Educational Status</option>
                        <option value="None">None</option>
                        <option value="Primary">Primary</option>
                        <option value="Junior High">Junior High</option>
                        <option value="Senior High">Senior High</option>
                        <option value="Tertiary">Tertiary</option>
                      </select>
                </div>
                </div>

              <div className="relative">
                   <label className="block text-sm font-medium text-gray-700 mb-2">Occupation</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.occupation}
                    onChange={(e) => handleInputChange('occupation', e.target.value)}
                    onFocus={() => setFocusedField('occupation')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'occupation' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    />
                  
                </div>
                </div>


                
              
            </div>
          )}

          {/* Step 2: Professional Info */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-fade-in">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Professional Background</h2>
                <p className="text-gray-600">Tell us about your career</p>
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    onFocus={() => setFocusedField('location')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'location' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    placeholder="New York, NY"
                  />
                </div>
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">Profession</label>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.profession}
                    onChange={(e) => handleInputChange('profession', e.target.value)}
                    onFocus={() => setFocusedField('profession')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
                      focusedField === 'profession' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    placeholder="Software Developer"
                  />
                </div>
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">Years of Experience</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <select
                    value={formData.experience}
                    onChange={(e) => handleInputChange('experience', e.target.value)}
                    onFocus={() => setFocusedField('experience')}
                    onBlur={() => setFocusedField('')}
                    className={`w-full pl-10 pr-10 py-3 border-2 rounded-xl transition-all duration-200 appearance-none ${
                      focusedField === 'experience' 
                        ? 'border-gray-500 shadow-lg shadow-gray-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <option value="">Select experience level</option>
                    <option value="0-1">0-1 years</option>
                    <option value="2-5">2-5 years</option>
                    <option value="6-10">6-10 years</option>
                    <option value="10+">10+ years</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-3 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-4">What interests you? (Select all that apply)</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {interests.map((interest) => (
                    <button
                      key={interest.id}
                      type="button"
                      onClick={() => handleInterestToggle(interest.id)}
                      className={`p-3 rounded-xl border-2 transition-all duration-200 text-center ${
                        formData.interests.includes(interest.id)
                          ? 'border-gray-500 bg-gray-100 text-gray-700 shadow-lg'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="text-2xl mb-1">{interest.icon}</div>
                      <div className="text-sm font-medium">{interest.label}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Message */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-fade-in">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Final Step!</h2>
                <p className="text-gray-600">Any additional message for us?</p>
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">Message (Optional)</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField('')}
                  rows="4"
                  className={`w-full p-4 border-2 rounded-xl transition-all duration-200 resize-none ${
                    focusedField === 'message' 
                      ? 'border-gray-500 shadow-lg shadow-gray-200' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  placeholder="Tell us anything else you'd like us to know..."
                />
              </div>

              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="newsletter"
                  checked={formData.newsletter}
                  onChange={(e) => handleInputChange('newsletter', e.target.checked)}
                  className="w-5 h-5 text-gray-600 rounded focus:ring-gray-500 focus:ring-2"
                />
                <label htmlFor="newsletter" className="text-sm text-gray-700">
                  I'd like to receive updates and newsletters
                </label>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <button
              type="button"
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
                currentStep === 1
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Previous
            </button>

            {currentStep < totalSteps ? (
              <button
                type="button"
                onClick={nextStep}
                className="px-6 py-3 bg-purple-900 text-white rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                Next Step
              </button>
            ) : (
              <button
                type="submit"
                onClick={handleSubmit} // Added onClick for submit button
                className="px-8 py-3 bg-gray-700 text-white rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center space-x-2"
              >
                <Send className="w-5 h-5" />
                <span>Submit Form</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}