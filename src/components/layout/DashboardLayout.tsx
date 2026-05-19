import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import { Bell, Search, User } from "lucide-react";

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-10 sticky top-0 z-30">
          <div className="relative w-96 hidden md:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search features, advice, jobs..." 
              className="w-full bg-gray-50 border-none rounded-xl pl-12 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-ethiopia-green transition-all"
            />
          </div>
          <div className="flex items-center gap-6">
            <button className="relative text-gray-500 hover:text-gray-900 transition-colors">
              <Bell size={22} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-ethiopia-red text-[10px] text-white flex items-center justify-center rounded-full border-2 border-white font-bold">
                2
              </span>
            </button>
            <div className="flex items-center gap-3 border-l pl-6 h-8">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-gray-900">Amanuel S.</p>
                <p className="text-[10px] font-bold text-ethiopia-green uppercase">Pro Account</p>
              </div>
              <div className="w-10 h-10 bg-ethiopia-green text-white rounded-xl flex items-center justify-center font-bold shadow-md">
                AS
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-10 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
