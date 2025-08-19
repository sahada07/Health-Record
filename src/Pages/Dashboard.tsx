// Dashboard.jsx
import React, { useState } from 'react';
import { Bell, Plus, Calendar, Check } from 'lucide-react';
import Sidebar from '../Components/Sidebar';
import Navbar from '../Components/Navbar';

const Dashboard = () => {
  // Sidebar state management
  const [activeTab, setActiveTab] = useState('Record of Child Growth and Development');
  const [activeDropdown, setActiveDropdown] = useState('Child Growth');
  const [expandedMenu, setExpandedMenu] = useState('Record of Child Growth and Development');

  return (
    <div className="flex bg-slate-50 font-sans py-1 w-full">
      {/* Top Navigation */}
      <Navbar/>

      {/* Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeDropdown={activeDropdown}
        setActiveDropdown={setActiveDropdown}
        expandedMenu={expandedMenu}
        setExpandedMenu={setExpandedMenu}
      />

      {/* Main Content */}
      <div className="flex-1 ml-80 mt-16">
        <div className="h-full w-full flex flex-col">
          <div className="flex-1">
            <div className="px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-40 flex flex-1 justify-center py-5">
              <div className="layout-content-container flex flex-col flex-1">
                
                {/* Page Header */}
                <div className="flex flex-wrap justify-between gap-3 p-4">
                  <div className="flex min-w-72 flex-col gap-3">
                    <p className="text-gray-900 tracking-tight text-[32px] font-bold leading-tight">Dashboard</p>
                    <p className="text-gray-600 text-sm font-normal leading-normal">
                      The Maternal And Child Health Record Book (MCH Record Book) contains record of mother and child's health, growth and development
                      (up to five years of age). It has information on how to maintain and care for the mother and child.
                    </p>
                  </div>
                </div>

                {/* Statistics Cards */}
                <div className="flex flex-wrap gap-2 p-2">
                  <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-6 bg-gray-200 hover:bg-gray-300 transition-colors">
                    <p className="text-gray-900 text-base font-medium leading-normal">Total Patients</p>
                    <p className="text-gray-900 tracking-tight text-2xl font-bold leading-tight">2,345</p>
                  </div>
                  <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-6 bg-gray-200 hover:bg-gray-300 transition-colors">
                    <p className="text-gray-900 text-base font-medium leading-normal">Active Mothers</p>
                    <p className="text-gray-900 tracking-tight text-2xl font-bold leading-tight">1,200</p>
                  </div>
                  <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-6 bg-gray-200 hover:bg-gray-300 transition-colors">
                    <p className="text-gray-900 text-base font-medium leading-normal">Children Under 5</p>
                    <p className="text-gray-900 tracking-tight text-2xl font-bold leading-tight">850</p>
                  </div>
                </div>

                {/* Recent Updates and Important Notes */}
                <div className="text-gray-900">
                  <h2 className="text-left font-bold leading-tight tracking-tight px-4 pb-3 pt-5">Recent Updates</h2>
                  <div className="flex flex-col lg:flex-row gap-8 px-0"> {/* Changed px-4 to px-0 to move left */}
                    
                    {/* Recent Updates Timeline - now more to the left */}
                    <div className="flex-1"> {/* Added pl-4 to maintain some padding */}
                      <div className="grid grid-cols-[40px_1fr] gap-x-1">
                        {/* Update 1 */}
                        <div className="flex flex-col items-center gap-1 pt-3">
                          <div className="text-gray-900 p-2 bg-green-100 rounded-full">
                            <Plus size={20} />
                          </div>
                          <div className="w-[1.5px] bg-gray-300 h-2 grow"></div>
                        </div>
                        <div className="flex flex-1 flex-col py-3">
                          <p className="text-gray-900 text-base font-medium leading-normal">New Patient Registered</p>
                          <p className="text-gray-600 text-sm font-normal leading-normal">Sophia Green, 28, registered for prenatal care.</p>
                        </div>

                        {/* Update 2 */}
                        <div className="flex flex-col items-center gap-1">
                          <div className="w-[1.5px] bg-gray-300 h-2"></div>
                          <div className="text-gray-900 p-2 bg-blue-100 rounded-full">
                            <Calendar size={20} />
                          </div>
                          <div className="w-[1.5px] bg-gray-300 h-2 grow"></div>
                        </div>
                        <div className="flex flex-1 flex-col py-3">
                          <p className="text-gray-900 text-base font-medium leading-normal">Child Vaccination Scheduled</p>
                          <p className="text-gray-600 text-sm font-normal leading-normal">Noah Williams, 3, scheduled for MMR vaccination.</p>
                        </div>

                        {/* Update 3 */}
                        <div className="flex flex-col items-center gap-1 pb-3">
                          <div className="w-[1.5px] bg-gray-300 h-2"></div>
                          <div className="text-gray-900 p-2 bg-emerald-100 rounded-full">
                            <Check size={20} />
                          </div>
                        </div>
                        <div className="flex flex-1 flex-col py-3">
                          <p className="text-gray-900 text-base font-medium leading-normal">Maternal Check-up Completed</p>
                          <p className="text-gray-600 text-sm font-normal leading-normal">Olivia Harper, 32, completed her 2nd trimester check-up.</p>
                        </div>
                      </div>
                    </div>

                    {/* Right side content - now in a vertical stack */}
                    <div className="flex-1 flex flex-col gap-6 pr-1"> {/* Added pr-4 for right padding */}
                      {/* Important Notes - expanded */}
                      <div className="bg-blue-50  rounded-lg">
                        <h3 className="text-lg font-semibold text-blue-800 mb-4">Important Notes For Care Givers</h3>
                        <div className="text-blue-800 text-sm leading-relaxed space-y-4">
                          <p>
                            <strong>Receive The MCH Record Book :</strong> You will receive one MCH Record Book at the first ANC.If you deliver twins,triplet,
                            or more, you will receive additional MCH Record Book(s) for each child.MCH Record Book tells you what services you need to take and when you need to visit health facility for the next care.
                          </p>
                          <p>
                            <strong>Bring the MCH Record Book :</strong>Please take the MCH Record Book along with you any time you visit the health facility .
                          </p>
                          <p>
                            <strong> Complete Continuum of Care(CoC) :</strong> You will receive a star on CoC card upon the completion of each service and health education
                          </p> 
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;