import React, { useState, useMemo } from 'react';
import { 
  Bell,
  Search,
  Plus,
  Edit,
  Eye,
  Users,
  User,
  Heart,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import {Link} from 'react-router-dom'
import Navbar from '../Components/Navbar';
import Create_family from './Create_family'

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

const MARITAL_STATUSES = ['Single', 'Married', 'Divorced', 'Widowed', 'Other'];

const MENU_ITEMS = [
  'Family Identification',
   <Link to ='/record'>Pregnancy Record</Link>,
  'Health Messages During Pregnancy',
  'Health Messages for Delivery',
  'Delivery Records',
  'Pregnancy Record',
  'Postnatal Records for Mothers',
  'Child Identification',
  'Postnatal Record for Child',
  'Health Messages for Mothers After Delivery',
  'Health Messages on Family Planning',
  'Health Messages for Newborn Baby (Less Than 1 Month)',
  'Health Messages for Child (Age 1 Month Up to 5 Years)',
  'Record of Child Growth and Development'
];

const GROWTH_DROPDOWN_ITEMS = [
  'Child Growth',
  'Growth Child and Immunization and Vitamin A Supplement',
  'Growth (Development Milestones)'
];

// Sample Data
const MOTHER_DATA = [
  { 
    id: 'FAM001', 
    serial_number_for_mother: 'MOT001', 
    registration_number_for_mother: 'REG001',
    name_of_health_facility: 'Korle-Bu Teaching Hospital', 
    date_of_issued_MCH: '2024-01-15',
    nhis_number: 'NHIS123456789',
    mother_name: 'Akosua Mensah',
    date_of_birth: '12th June 1985',
    age: '39', 
    address: '123 Liberation Road',
    landmark: 'Near Circle',
    sub_district: 'Osu Klottey', 
    district: 'Accra Metropolitan', 
    region: 'Greater Accra',
    telephone_number: '+233 244 123 456',
    marital_status: 'Married',
    educational_status: 'Tertiary',
    occupation: 'Teacher',
    name_of_a_contact_person: 'John Doe',
    telephone_number_for_emergency: '+233 244 123 456',
    telephone_number_for_emergency_transformation: '+233 244 123 456',
    name_of_midwife_or_doctor: 'Dr.Sahada',
    telephone_number_of_midwife_or_doctor: '+233 244 748 870'
  },
  { 
    id: 'FAM002',
    serial_number_for_mother: 'MOT002',
    registration_number_for_mother: 'REG002',
    name_of_health_facility: 'Ridge Hospital', 
    date_of_issued_MCH: '2024-02-20',
    nhis_number: 'NHIS987654321',
    mother_name: 'Ama Darko',
    date_of_birth: '5th March 1990', 
    age: '34', 
    address: '45 Cantonments Road', 
    landmark: 'Near Airport', 
    sub_district: 'Airport Residential', 
    district: 'Accra Metropolitan', 
    region: 'Greater Accra',
    telephone_number: '+233 201 987 654',
    marital_status: 'Single',
    educational_status: 'Senior High School (SHS)',
    occupation: 'Trader',
    name_of_a_contact_person: 'John Doe',
    telephone_number_for_emergency: '+233 244 123 456',
    telephone_number_for_emergency_transformation: '+233 244 123 456',
    name_of_midwife_or_doctor: 'Dr.Sahada',
    telephone_number_of_midwife_or_doctor: '+233 244 748 870'
  }
];

const FATHER_DATA = [
  {
    spouse_name: 'Kwame Mensah',
    date_of_birth: '10th January 1980', 
    age: '44', 
    address: '123 Liberation Road', 
    landmark: 'Near Circle', 
    sub_district: 'Osu Klottey', 
    district: 'Accra Metropolitan', 
    region: 'Greater Accra',
    telephone_number: '+233 244 789 123',
    marital_status: 'Married',
    educational_status: 'Tertiary',
    occupation: 'Engineer'
  },
  { 
    spouse_name: 'Ibrahim Alhassan',
    date_of_birth: '14th July 1988', 
    age: '36', 
    address: '67 Nima Highway', 
    landmark: 'Near Nima Market', 
    sub_district: 'Nima', 
    district: 'Accra Metropolitan', 
    region: 'Greater Accra',
    telephone_number: '+233 208 456 789',
    marital_status: 'Single',
    educational_status: 'Vocational/Technical',
    occupation: 'Developer'
  }
];



const Sidebar = ({ activeTab, setActiveTab, activeDropdown, setActiveDropdown, expandedMenu, setExpandedMenu }) => {
  const handleMenuClick = (item) => {
    setActiveTab(item);
    if (item === 'Record of Child Growth and Development') {
      setExpandedMenu(expandedMenu === item ? '' : item);
    } else {
      setExpandedMenu('');
    }
  };


  return (
    <div className="fixed left-0 top-16 bottom-0 w-80 bg-white/90 backdrop-blur-sm border-r border-slate-200/50 overflow-y-auto z-40 shadow-lg">
      <div className="p-4">
        <nav className="space-y-1">
          {MENU_ITEMS.map((item) => (
            <div key={item}>
              <div
                onClick={() => handleMenuClick(item)}
                className={`flex items-center justify-between px-3 py-3 rounded-xl text-sm font-medium cursor-pointer transition-all duration-200 ${
                  activeTab === item
                    ? 'bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 border border-blue-200/50 shadow-sm'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800 hover:shadow-sm'
                }`}
              >
                <span className="truncate">{item}</span>
                {item === 'Record of Child Growth and Development' && (
                  <div className="ml-2 flex-shrink-0">
                    {expandedMenu === item ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                  </div>
                )}
              </div>
              {item === 'Record of Child Growth and Development' && expandedMenu === item && (
                <div className="ml-4 mt-2 space-y-1 border-l-2 border-blue-200 pl-3">
                  {GROWTH_DROPDOWN_ITEMS.map((dropdownItem) => (
                    <div
                      key={dropdownItem}
                      onClick={() => setActiveDropdown(dropdownItem)}
                      className={`px-3 py-2 rounded-lg text-sm cursor-pointer transition-all duration-200 ${
                        activeDropdown === dropdownItem
                          ? 'bg-blue-100 text-blue-800 shadow-sm'
                          : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                      }`}
                    >
                      {dropdownItem}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon: Icon, bgColor }) => (
  <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-600">{title}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
      <div className={`p-3 ${bgColor} rounded-full`}>
        <Icon className="text-white" size={20} />
      </div>
    </div>
  </div>
);

const ActionButton = ({ icon: Icon, color, onClick }) => (
  <button 
    onClick={onClick}
    className={`p-2 ${color} hover:bg-opacity-20 rounded-lg transition-colors duration-200`}
  >
    <Icon size={16} />
  </button>
);

const MaritalStatusBadge = ({ status }) => (
  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
    status === 'Married' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
  }`}>
    {status}
  </span>
);

const MotherTable = ({ data }) => (
  <div className="bg-white/30 backdrop-blur-xl rounded-xl border border-white/20 shadow-lg overflow-hidden">
    <div className="p-6 border-b border-gray-200/50">
      <div className="flex items-center gap-3">
        <User className="text-pink-600" size={24} />
        <h3 className="text-xl font-semibold text-gray-900">Mother's Information</h3>
      </div>
    </div>
    
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gradient-to-r from-blue-50 to-purple-50">
          <tr>
            {[
              'Family ID', 'Serial No.', 'Registration No.', 'Health Facility', 'MCH Issue Date',
              'NHIS No.', "Mother's Name", 'Date of Birth', 'Age', 'Address', 'Landmark',
              'Sub District', 'District', 'Region', 'Phone', 'Marital Status', 'Education',
              'Occupation', 'Contact Person', 'Emergency Phone', 'Emergency Transport',
              'Midwife/Doctor', 'Doctor Phone', 'Actions'
            ].map(header => (
              <th key={header} className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200/50">
          {data.map((family) => (
            <tr key={family.id} className="hover:bg-blue-50/30 transition-colors duration-200">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{family.id}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{family.serial_number_for_mother}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{family.registration_number_for_mother}</td>
              <td className="px-6 py-4 text-sm text-gray-700">{family.name_of_health_facility}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{family.date_of_issued_MCH}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{family.nhis_number}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{family.mother_name}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{family.date_of_birth}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{family.age}</td>
              <td className="px-6 py-4 text-sm text-gray-700">{family.address}</td>
              <td className="px-6 py-4 text-sm text-gray-700">{family.landmark}</td>
              <td className="px-6 py-4 text-sm text-gray-700">{family.sub_district}</td>
              <td className="px-6 py-4 text-sm text-gray-700">{family.district}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{family.region}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{family.telephone_number}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <MaritalStatusBadge status={family.marital_status} />
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{family.educational_status}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{family.occupation}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{family.name_of_a_contact_person}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{family.telephone_number_for_emergency}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{family.telephone_number_for_emergency_transformation}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{family.name_of_midwife_or_doctor}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{family.telephone_number_of_midwife_or_doctor}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <div className="flex gap-2">
                  <ActionButton icon={Eye} color="text-blue-600 hover:bg-blue-100" />
                  <ActionButton icon={Edit} color="text-green-600 hover:bg-green-100" />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const FatherTable = ({ data }) => (
  <div className="bg-white/30 backdrop-blur-xl rounded-xl border border-white/20 shadow-lg overflow-hidden">
    <div className="p-6 border-b border-gray-200/50">
      <div className="flex items-center gap-3">
        <User className="text-blue-600" size={24} />
        <h3 className="text-xl font-semibold text-gray-900">Father's Information</h3>
      </div>
    </div>
    
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gradient-to-r from-blue-50 to-purple-50">
          <tr>
            {[
              'Spouse Name', 'Date of Birth', 'Age', 'Address', 'Landmark',
              'Sub District', 'District', 'Region', 'Phone', 'Marital Status',
              'Education', 'Occupation', 'Actions'
            ].map(header => (
              <th key={header} className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200/50">
          {data.map((father, index) => (
            <tr key={index} className="hover:bg-blue-50/30 transition-colors duration-200">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{father.spouse_name}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{father.date_of_birth}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{father.age}</td>
              <td className="px-6 py-4 text-sm text-gray-700">{father.address}</td>
              <td className="px-6 py-4 text-sm text-gray-700">{father.landmark}</td>
              <td className="px-6 py-4 text-sm text-gray-700">{father.sub_district}</td>
              <td className="px-6 py-4 text-sm text-gray-700">{father.district}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{father.region}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{father.telephone_number}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <MaritalStatusBadge status={father.marital_status} />
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{father.educational_status}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{father.occupation}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <div className="flex gap-2">
                  <ActionButton icon={Eye} color="text-blue-600 hover:bg-blue-100" />
                  <ActionButton icon={Edit} color="text-green-600 hover:bg-green-100" />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const Family = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authenticatedUser, setAuthenticatedUser] = useState(null);

  const handleAuthSuccess = (user) => {
    setIsAuthenticated(true);
    setAuthenticatedUser(user);
  };

  if (isAuthenticated) {
    return <Create_family authenticatedUser={authenticatedUser} />;
  }
  const [activeTab, setActiveTab] = useState('Record of Child Growth and Development');
  const [activeDropdown, setActiveDropdown] = useState('Child Growth');
  const [expandedMenu, setExpandedMenu] = useState('Record of Child Growth and Development');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSection, setSelectedSection] = useState('mother');

  // Memoized filtered data for better performance
  const filteredMotherData = useMemo(() => 
    MOTHER_DATA.filter(family => 
      family.mother_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      family.id.toLowerCase().includes(searchTerm.toLowerCase())
    ), [searchTerm]
  );

  const filteredFatherData = useMemo(() => 
    FATHER_DATA.filter(family => 
      family.spouse_name.toLowerCase().includes(searchTerm.toLowerCase())
    ), [searchTerm]
  );

  const handleNewFamily = () => {
    // Navigate to create page - placeholder for actual routing
    console.log('Navigate to create family');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Navbar/>
      
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeDropdown={activeDropdown}
        setActiveDropdown={setActiveDropdown}
        expandedMenu={expandedMenu}
        setExpandedMenu={setExpandedMenu}
      />

      {/* Main Content */}
      <div className="ml-80 pt-16">
        <div className="w-full px-6 py-8">
          {/* Header Section */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg">
                <Users className="text-white" size={24} />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Family Profiles</h2>
                <p className="text-gray-600 mt-1">Manage and track family health records</p>
              </div>
            </div>
            
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <StatCard title="Total Families" value="24" icon={Users} bgColor="bg-blue-500" />
              <StatCard title="Active Records" value="18" icon={Heart} bgColor="bg-green-500" />
              <StatCard title="This Month" value="6" icon={Plus} bgColor="bg-purple-500" />
            </div>
          </div>

          {/* Combined Controls and Tables Container */}
          <div className="bg-white/30 backdrop-blur-xl rounded-xl p-6 border border-white/30 shadow-xl">
            {/* Controls Section */}
            <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between mb-6">
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center flex-1">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Search families..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 w-64 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/50 backdrop-blur-sm transition-all duration-200"
                  />
                </div>

                {/* Section Toggle */}
                <div className="flex bg-gray-100 rounded-xl p-1">
                  <button
                    onClick={() => setSelectedSection('mother')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      selectedSection === 'mother' 
                        ? 'bg-white text-blue-600 shadow-sm' 
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Mother's Info
                  </button>
                  <button
                    onClick={() => setSelectedSection('father')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      selectedSection === 'father' 
                        ? 'bg-white text-blue-600 shadow-sm' 
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Father's Info
                  </button>
                </div>
              </div>
              
              <Link to='/create'>
                <button 
                  onClick={handleNewFamily}
                  className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  <Plus size={20} />
                  New Family
                </button>
              </Link>
            </div>

            {/* Data Tables */}
            <div className="rounded-xl overflow-hidden">
              {selectedSection === 'mother' && <MotherTable data={filteredMotherData} />}
              {selectedSection === 'father' && <FatherTable data={filteredFatherData} />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};



export default Family;