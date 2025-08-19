// components/Sidebar.jsx
import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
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
    <Link to ='/family'>Family Identification</Link>,
    <Link to ='/record'>Pregnancy Record</Link>,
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

  const growthDropdownItems = [
    'Child Growth',
    'Growth Child and Immunization and Vitamin A Supplement',
    'Growth (Development Milestones)'
  ];

  const handleMenuClick = (item) => {
    setActiveTab(item);
    if (item === 'Record of Child Growth and Development') {
      setExpandedMenu(expandedMenu === item ? '' : item);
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
            <div key={item}> 
              <div
                onClick={() => handleMenuClick(item)}
                className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium cursor-pointer transition-colors ${
                  activeTab === item
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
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