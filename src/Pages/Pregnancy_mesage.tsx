import React, { useState } from 'react';
import Sidebar from '../Components/Sidebar';
import Navbar from '../Components/Navbar';
import { Heart, Baby, Shield, Users, Stethoscope, Calendar, CheckCircle, AlertCircle } from 'lucide-react';

const Pregnancy_mesage= () => {
  const [activeSection, setActiveSection] = useState('infant-feeding');
  const [activeTab, setActiveTab] = useState('Record Of Child Growth And Development');
  const [activeDropdown, setActiveDropdown] = useState('Child Growth');
  const [expandedMenu, setExpandedMenu] = useState('Record of Child Growth and Development');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSection, setSelectedSection] = useState('mother');

  const sections = [
    { id: 'infant-feeding', title: 'Infant Feeding', icon: Baby },
    { id: 'medical-history', title: 'Medical & Surgical History', icon: Heart },
    { id: 'social-risk', title: 'Social Risk Factors', icon: Shield },
    { id: 'family-history', title: 'Family History', icon: Users },
    { id: 'physical-exam', title: 'Physical Examination', icon: Stethoscope },
    { id: 'first-visit', title: 'First Visit Assessment', icon: Calendar }
  ];

// options for dropdowns 
 const breastfeeding =['Yes','No'];
 const exclusivefeed =['Yes','No'];

 // options for dropdowns for medical history
 const hypertension =['Yes','No'];
 const heartDisease =['yes','No',];
 const sicklecell =['yes','No'];
 const diabetes =['yes','No'];
 const epilepsy =['yes','No'];
 const hivinfections =['yes','No'];
 const asthma =['yes','No'];
 const allergies =['yes','No'];
 const medication =['yes','No'];
 const respiration =['yes','No'];
 const tb =['yes','no'];

// dropdown for social 
 const alcohol =['yes','no'];
 const smoking =['yes','no'];

//  dropdownn for family history
 const hyper = ['yes','no'];
 const heartdisease = ['yes','no']
 const sickle = ['yes','no'];
 const diabet = ['yes','no'];
 const multiplepreg = ['yes','no'];
 const birthdefect = ['yes','no'];
 const mentalhealth =['yes','no'];

//  options for physical examination
 const generalcondition = ['normal','abnormal'];
 const face = ['normal','abnormal'];
 const head = ['normal','abnormal'];
 const breast =['normal', 'abnormal'];
 const abdomen = ['normal', 'abnormal'];
 const heart = ['normal', 'abnormal'];
 const lung = ['normal', 'abnormal'];

  const infantFeedingData = [
    // { category: 'Did you breastfeed your last child ?', status: 'Assessed', notes: 'Patient expressing interest in exclusive breastfeeding', priority: 'high' },
    { category: 'Did you breastfeed your last child ?', status: 'Yes', notes: 'Patient expressing interest in exclusive breastfeeding', priority: 'high' },
    { category: 'Nutritional Counseling', status: 'Scheduled', notes: 'Appointment with lactation consultant booked', priority: 'medium' },
    { category: 'Formula Backup Plan', status: 'Discussed', notes: 'Emergency formula feeding options reviewed', priority: 'low' },
    { category: 'Feeding Equipment', status: 'Pending', notes: 'Breast pump prescription needed', priority: 'medium' }
  ];

  const medicalHistoryData = [
    { condition: 'Hypertension', status: 'Controlled', treatment: 'Methyldopa 250mg BID', lastReview: '2024-08-15' },
    { condition: 'Gestational Diabetes', status: 'Monitoring', treatment: 'Diet control + glucose monitoring', lastReview: '2024-08-28' },
    { condition: 'Previous C-Section', status: 'History', treatment: 'VBAC counseling provided', lastReview: '2024-07-20' },
    { condition: 'Thyroid Disorder', status: 'Stable', treatment: 'Levothyroxine 75mcg daily', lastReview: '2024-08-10' }
  ];

  const socialRiskData = [
    { factor: 'Smoking', risk: 'Low', status: 'Never smoker', intervention: 'Education provided' },
    { factor: 'Alcohol Use', risk: 'Low', status: 'Discontinued since pregnancy', intervention: 'Counseling completed' },
    { factor: 'Domestic Violence', risk: 'Low', status: 'Screened negative', intervention: 'Resources provided' },
    { factor: 'Financial Stress', risk: 'Medium', status: 'Limited resources', intervention: 'Social work referral' }
  ];

  const familyHistoryData = [
    { relation: 'Mother', condition: 'Diabetes Type 2', age: '45', status: 'Ongoing monitoring' },
    { relation: 'Father', condition: 'Hypertension', age: '52', status: 'Well controlled' },
    { relation: 'Sister', condition: 'Preeclampsia', age: '28', status: 'Previous pregnancy' },
    { relation: 'Maternal Grandmother', condition: 'Gestational Diabetes', age: 'N/A', status: 'Historical' }
  ];

  const physicalExamData = [
    { system: 'Cardiovascular', findings: 'RRR, no murmur', normal: true, date: '2024-09-01' },
    { system: 'Respiratory', findings: 'Clear to auscultation bilaterally', normal: true, date: '2024-09-01' },
    { system: 'Abdominal', findings: 'Gravid uterus, FHR 140 bpm', normal: true, date: '2024-09-01' },
    { system: 'Extremities', findings: 'Trace pedal edema', normal: false, date: '2024-09-01' }
  ];

  const firstVisitData = [
    { assessment: 'Gestational Age', value: '28 weeks 3 days', status: 'confirmed' },
    { assessment: 'Fundal Height', value: '28 cm', status: 'appropriate' },
    { assessment: 'Blood Pressure', value: '128/78 mmHg', status: 'borderline' },
    { assessment: 'Weight Gain', value: '22 lbs total', status: 'appropriate' },
    { assessment: 'Fetal Movement', value: 'Active, >10/day', status: 'normal' },
    { assessment: 'Lab Results', value: 'Hgb 11.2, Glucose normal', status: 'reviewed' }
  ];

  const renderTable = () => {
  
    switch (activeSection) {
      case 'infant-feeding':
        return (
          // <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
           
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 px-6 py-4 border-b border-slate-200">
              <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                <Baby className="w-5 h-5 text-pink-600" />
                Infant Feeding Assessment
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Notes</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Priority</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {infantFeedingData.map((item, index) => (
                    <tr key={index} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{item.category}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          item.status === 'Assessed' ? 'bg-green-100 text-green-800' :
                          item.status === 'Scheduled' ? 'bg-blue-100 text-blue-800' :
                          item.status === 'Discussed' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">{item.notes}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          item.priority === 'high' ? 'bg-red-100 text-red-800' :
                          item.priority === 'medium' ? 'bg-orange-100 text-orange-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {item.priority.toUpperCase()}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'medical-history':
        return (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="bg-gradient-to-r from-red-50 to-pink-50 px-6 py-4 border-b border-slate-200">
              <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                <Heart className="w-5 h-5 text-red-600" />
                Medical & Surgical History
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Condition</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Current Treatment</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Last Review</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {medicalHistoryData.map((item, index) => (
                    <tr key={index} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{item.condition}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full ${
                          item.status === 'Controlled' || item.status === 'Stable' ? 'bg-green-100 text-green-800' :
                          item.status === 'Monitoring' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {item.status === 'Controlled' || item.status === 'Stable' ? (
                            <CheckCircle className="w-3 h-3 mr-1" />
                          ) : (
                            <AlertCircle className="w-3 h-3 mr-1" />
                          )}
                          {item.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">{item.treatment}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{item.lastReview}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'social-risk':
        return (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="bg-gradient-to-r from-orange-50 to-yellow-50 px-6 py-4 border-b border-slate-200">
              <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Social Risk Factor Assessment
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Risk Factor</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Risk Level</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Current Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Intervention</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {socialRiskData.map((item, index) => (
                    <tr key={index} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{item.factor}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          item.risk === 'Low' ? 'bg-green-100 text-green-800' :
                          item.risk === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {item.risk}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">{item.status}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{item.intervention}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'family-history':
        return (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-slate-200">
              <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600" />
                Family History Assessment
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Relation</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Medical Condition</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Age of Onset</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Clinical Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {familyHistoryData.map((item, index) => (
                    <tr key={index} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{item.relation}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{item.condition}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{item.age}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{item.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'physical-exam':
        return (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="bg-gradient-to-r from-green-50 to-teal-50 px-6 py-4 border-b border-slate-200">
              <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                <Stethoscope className="w-5 h-5 text-green-600" />
                Physical Examination Findings
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">System</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Findings</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Normal</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Exam Date</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {physicalExamData.map((item, index) => (
                    <tr key={index} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{item.system}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{item.findings}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full ${
                          item.normal ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {item.normal ? (
                            <CheckCircle className="w-3 h-3 mr-1" />
                          ) : (
                            <AlertCircle className="w-3 h-3 mr-1" />
                          )}
                          {item.normal ? 'Normal' : 'Abnormal'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{item.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'first-visit':
        return (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 px-6 py-4 border-b border-slate-200">
              <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-purple-600" />
                First Visit Assessment Summary
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Assessment Parameter</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Value/Finding</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {firstVisitData.map((item, index) => (
                    <tr key={index} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{item.assessment}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{item.value}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full ${
                          item.status === 'confirmed' || item.status === 'normal' || item.status === 'appropriate' ? 'bg-green-100 text-green-800' :
                          item.status === 'borderline' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {(item.status === 'confirmed' || item.status === 'normal' || item.status === 'appropriate') ? (
                            <CheckCircle className="w-3 h-3 mr-1" />
                          ) : (
                            <AlertCircle className="w-3 h-3 mr-1" />
                          )}
                          {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-lg border-b-4 border-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-xl">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                {/* <div>
                  <h1 className="text-3xl font-bold text-slate-900">Pregnancy Health Assessment</h1>
                  <p className="text-slate-600 mt-1">Comprehensive maternal care monitoring system</p>
                </div> */}
              </div>
               <Navbar/>
            
            <Sidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            activeDropdown={activeDropdown}
            setActiveDropdown={setActiveDropdown}
            expandedMenu={expandedMenu}
            setExpandedMenu={setExpandedMenu}
            />
              <div className="text-right">
                <p className="text-sm text-slate-500">Patient ID: PH-2024-0891</p>
                <div className="text-sm text-gray-500">
                   Assesment Date: {new Date().toLocaleDateString()}
               </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation */}
        <div className="mb-8">
          <nav className="bg-white rounded-2xl shadow-lg p-2 border border-slate-200">
            <div className="grid grid-cols-2 lg:grid-cols-6 gap-2">
              {sections.map((section) => {
                const IconComponent = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`flex flex-col items-center justify-center p-4 rounded-xl transition-all duration-200 group ${
                      activeSection === section.id
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <IconComponent className={`w-6 h-6 mb-2 ${
                      activeSection === section.id ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'
                    }`} />
                    <span className="text-xs font-medium text-center leading-tight">{section.title}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </div>

        {/* Content Area */}
        <div className="space-y-6">
          {renderTable()}
          
          {/* Footer Info */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="flex flex-col items-center">
                <div className="bg-green-100 p-3 rounded-full mb-3">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="font-semibold text-slate-900">Assessment Complete</h3>
                <p className="text-sm text-slate-600 mt-1">All required evaluations documented</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="bg-blue-100 p-3 rounded-full mb-3">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-slate-900">Next Appointment</h3>
                <p className="text-sm text-slate-600 mt-1">September 15, 2024 at 2:00 PM</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="bg-purple-100 p-3 rounded-full mb-3">
                  <AlertCircle className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-semibold text-slate-900">Action Items</h3>
                <p className="text-sm text-slate-600 mt-1">3 pending follow-ups required</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pregnancy_mesage;