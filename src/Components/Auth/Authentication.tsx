import React, { useContext, useState } from "react";
import {useNavigate} from 'react-router-dom' 
import { AuthContext } from "../../AuthContext";
import { 
  Shield, 
  User, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowLeft,
  UserCheck,
  AlertCircle,
  CheckCircle
} from "lucide-react";
import Navbar from '../Navbar'
import Sidebar from '../Sidebar'
import {Link} from 'react-router-dom'


const Authentication = ({ onAuthSuccess, onBack }) => {
  // const  {login}= useContext(AuthContext); //to call login from the AuthContext
  
  const navigate= useNavigate(); // initialize navigation
  const [formData, setFormData] = useState({
    staffId: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Mock staff credentials for demonstration
  const mockStaffCredentials = {
    'STAFF001': { password: 'health123', name: 'Dr. Sahada Rahid', role: 'Doctor' },
    'STAFF002': { password: 'nurse456', name: 'Nurse Mary Asante', role: 'Nurse' },
    'STAFF003': { password: 'admin789', name: 'Admin Peter Osei', role: 'Administrator' }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    // Basic validation
    if (!formData.staffId || !formData.password) {
      setError('Please enter both Staff ID and Password');
      setIsLoading(false);
      return;
    }

    // Simulate API call delay
    setTimeout(() => {
      const staff = mockStaffCredentials[formData.staffId.toUpperCase()];
      
      if (!staff) {
        setError('Invalid Staff ID. Please check your credentials.');
        setIsLoading(false);
        return;
      }

      if (staff.password !== formData.password) {
        setError('Invalid password. Please try again.');
        setIsLoading(false);
        return;
      }

      // Authentication successful
      setSuccess(`Welcome, ${staff.name}!`);
      
      // Call success callback after a brief delay to show success message
      setTimeout(() => {
        onAuthSuccess && onAuthSuccess({
          staffId: formData.staffId.toUpperCase(),
          name: staff.name,
          role: staff.role
        });
        navigate('/family'); // Redirect to family page
      }, 150);
      
      setIsLoading(false);
    }, 2000);

  };

  const [activeTab,setActiveTab]=useState('Record of Child Growth and Development')
    const [activeDropdown,setActiveDropdown] =useState ('Child Growth');
    const [expandedMenu,setExpandedMenu] = useState('Record of Child Growth');

  return (
    <div>
      {/* <Navbar/> */}

     {/* <Sidebar
      activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeDropdown={activeDropdown}
        setActiveDropdown={setActiveDropdown}
        expandedMenu={expandedMenu}
        setExpandedMenu={setExpandedMenu}
     
     /> */}
    
    <div className="min-h-screen  bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <div className="mb-6">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors duration-200"
          >
            <Link to="/family" className="text-gray-600 flex items-center">
                     <ArrowLeft size={20} className="mr-2" />
                  Back to Family
                   </Link>
          </button>
        </div>

        {/* Authentication Card */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
              <Shield className="text-white" size={32} />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Staff Authentication</h2>
            <p className="text-blue-100">Please verify your identity to add new family records</p>
          </div>

          {/* Form */}
          <div className="p-8">
            {/* Success Message */}
            {success && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
                <CheckCircle className="text-green-600" size={20} />
                <span className="text-green-800 font-medium">{success}</span>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
                <AlertCircle className="text-red-600" size={20} />
                <span className="text-red-800 font-medium">{error}</span>
              </div>
            )}

            <div onSubmit={handleSubmit}>
              {/* Staff ID Field */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Staff ID *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    value={formData.staffId}
                    onChange={(e) => handleInputChange('staffId', e.target.value.toUpperCase())}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 transition-all duration-200"
                    placeholder="Enter your Staff ID"
                    disabled={isLoading || success}
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password *
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className="w-full pl-10 pr-12 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 transition-all duration-200"
                    placeholder="Enter your password"
                    disabled={isLoading || success}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                    disabled={isLoading || success}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center mb-6">
                <input
                  type="checkbox"
                  id="rememberMe"
                  checked={formData.rememberMe}
                  onChange={(e) => handleInputChange('rememberMe', e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  disabled={isLoading || success}
                />
                <label htmlFor="rememberMe" className="ml-2 block text-sm text-gray-700">
                  Remember me on this device
                </label>
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                disabled={isLoading || success}
                className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
                  isLoading || success
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 transform hover:scale-[1.02] shadow-lg hover:shadow-xl'
                }`}
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Authenticating...
                  </>
                ) : success ? (
                  <>
                    <CheckCircle size={20} />
                    Authentication Successful
                  </>
                ) : (
                  <>
                    <UserCheck size={20} />
                    Authenticate & Continue
                  </>
                )}
              </button>
            </div>

            {/* Help Text */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500">
                Having trouble logging in? Contact your system administrator.
              </p>
            </div>

            {/* Demo Credentials */}
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h4 className="text-sm font-semibold text-gray-700 mb-2">Demo Credentials:</h4>
              <div className="text-xs text-gray-600 space-y-1">
                <div><strong>Doctor:</strong> STAFF001 / health123</div>
                <div><strong>Nurse:</strong> STAFF002 / nurse456</div>
                <div><strong>Admin:</strong> STAFF003 / admin789</div>
              </div>
            </div>
          </div>
        </div>

        {/* Security Note */}
        <div className="mt-6 text-center">
          <div className="inline-flex items-center gap-2 text-sm text-gray-500">
            <Shield size={16} />
            <span>Your session is secured with 256-bit encryption</span>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default Authentication;





