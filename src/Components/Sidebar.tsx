// components/Sidebar.jsx
import React, { useState } from 'react';
import { ChevronDown,
   ChevronRight,
  Home, User,
  FileText,
  Baby,
  MessageSquare,
  Users,
  Activity,
  BookOpen,
  Heart,
  Smile,
  CalendarCheck,
  LayoutList
 } from 'lucide-react';
import {Link} from 'react-router-dom'

const Sidebar = ({
  activeTab,
  setActiveTab,
  activeDropdown,
  setActiveDropdown,
  expandedMenu,
  setExpandedMenu,
}) => {
  const menuItems = [
    // <Link to ='/family'>Family Identification</Link>,
    { label: 'Family Identification', icon: Users, link: '/family'},
    { label: 'Pregnancy Record', icon: FileText,  link: '/record'},   
    { label: 'Health Messages During Pregnancy', icon: MessageSquare, link: '/pregnancy' },
    { label: 'Health Messages for Delivery', icon: MessageSquare },
    { label: 'Delivery Records', icon: BookOpen },
    { label: 'Postnatal Records for Mothers', icon: FileText },
    { label: 'Child Identification', icon: Baby },
    { label: 'Postnatal Record for Child', icon: FileText },
    { label: 'Health Messages for Mothers After Delivery', icon: MessageSquare },
    { label: 'Health Messages on Family Planning', icon: Heart },
    { label: 'Health Messages for Newborn Baby (Less Than 1 Month)', icon: Smile },
    { label: 'Health Messages for Child (Age 1 Month Up to 5 Years)', icon: Smile },
    { label: 'Record of Child Growth and Development', icon: LayoutList },
  ];

  const growthDropdownItems = [
    'Child Growth',
    'Growth Child and Immunization and Vitamin A Supplement',
    'Growth (Development Milestones)'
  ];

  const handleMenuClick = (item) => {
    setActiveTab(item.label);
    if (item.label === 'Record of Child Growth and Development') {
      setExpandedMenu(expandedMenu === item.label ? '' : item.label);
    } else {
      setExpandedMenu('');
    }
  };

  return (
    <div className="fixed left-0 top-16 bottom-0 w-80 bg-white border-r border-slate-200 overflow-y-auto z-40">
      <div className="p-4">
        <h2 className="text-lg font-semibold text-slate-800 mb-4"></h2>
        <nav className="space-y-1">
          {menuItems.map((item) => (
            
            <div key={item.label}> 
              <div
                onClick={() => handleMenuClick(item)}
                className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium cursor-pointer transition-colors ${
                  activeTab === item.label
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                }`}
              >
                {/* icon + label. React.createElement: to render the correct icon dynamically*/} 
                      <div className="flex items-center gap-2">
                  {React.createElement(item.icon, { size: 18 })}
                  <span className="truncate">{item.label}</span>
                </div>

                    {/* Chevron for dropdown */}
                {/* <span className="truncate">{item.label}</span> */}
                {item.label === 'Record of Child Growth and Development' && (
                  <div className="ml-2 flex-shrink-0">
                    {expandedMenu === item ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                  </div>
                )}
              </div>

              {/* Dropdown items */}
              {item.label === 'Record of Child Growth and Development' && expandedMenu === item.label && (
                <div className="ml-4 mt-1 space-y-1">
                  {growthDropdownItems.map((dropdownItem) => (
                    <div
                      key={dropdownItem}
                      onClick={() => setActiveDropdown(dropdownItem)}
                      className={`px-3 py-2 rounded-lg text-sm cursor-pointer transition-colors ${
                        activeDropdown === dropdownItem
                          ? 'bg-blue-100 text-blue-800'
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

export default Sidebar;