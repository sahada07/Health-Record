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

const Navbar = () => (
  <div className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-slate-200/50 z-50 h-16 shadow-sm">
    <div className="flex items-center justify-between h-full px-6">
      <div className="flex items-center gap-4 text-gray-900">
        <div className="size-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
          <Heart className="text-white" size={20} />
        </div>
        <h2 className="text-gray-900 text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          HealthTrack Pro
        </h2>
      </div>
      <div className="flex flex-1 justify-end gap-8">
        <div className="flex items-center gap-8">
          <a className="text-gray-700 text-sm font-medium hover:text-blue-600 transition-all duration-200 hover:scale-105" href="/">Dashboard</a>
          <a className="text-gray-700 text-sm font-medium hover:text-blue-600 transition-all duration-200 hover:scale-105" href="#">Patients</a>
          <a className="text-gray-700 text-sm font-medium hover:text-blue-600 transition-all duration-200 hover:scale-105" href="#">Records</a>
          <a className="text-gray-700 text-sm font-medium hover:text-blue-600 transition-all duration-200 hover:scale-105" href="#">Reports</a>
        </div>
        <div className="flex items-center gap-4">
          <button className="relative p-2 rounded-xl bg-gradient-to-r from-blue-100 to-purple-100 hover:from-blue-200 hover:to-purple-200 transition-all duration-200">
            <Bell size={20} className="text-blue-600" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
          </button>
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center text-white font-semibold cursor-pointer hover:scale-110 transition-transform duration-200">
            JD
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default Navbar