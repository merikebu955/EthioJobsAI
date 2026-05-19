import React, { useState } from "react";
import { Search, History, MessageSquare, Trash2, Calendar, LayoutGrid, CheckCircle2, XCircle, Clock, AlertCircle, Plus, X, Trophy, Briefcase, Filter, ArrowUpDown, RotateCcw, SlidersHorizontal, ChevronDown } from "lucide-react";
import { useApplications } from "../context/ApplicationContext";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";
import { ApplicationStatus } from "../types";

const statusOptions: ApplicationStatus[] = ["Applied", "Interviewing", "Offer", "Hired", "Rejected"];

const getStatusColor = (status: ApplicationStatus) => {
  switch (status) {
    case "Applied": return "text-blue-600 bg-blue-50 border-blue-100";
    case "Interviewing": return "text-purple-600 bg-purple-50 border-purple-100";
    case "Offer": return "text-ethiopia-green bg-ethiopia-green/10 border-ethiopia-green/20";
    case "Rejected": return "text-red-600 bg-red-50 border-red-100";
    case "Hired": return "text-orange-600 bg-orange-50 border-orange-100";
    default: return "text-gray-600 bg-gray-50 border-gray-100";
  }
};

const Applications = () => {
  const { applications, deleteApplication, updateApplicationStatus, updateApplicationNotes, updateApplicationDate, addApplication } = useApplications();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilters, setStatusFilters] = useState<ApplicationStatus[]>([]);
  const [sortBy, setSortBy] = useState<"date" | "title" | "company">("date");
  const [isFilterMenuOpen, setIsFilterMenuOpen] = useState(false);
  
  // Manual Add Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newApp, setNewApp] = useState({
    jobTitle: "",
    companyName: "",
    applicationDate: new Date().toISOString().split('T')[0],
    status: "Applied" as ApplicationStatus,
    notes: ""
  });

  const filteredApps = applications
    .filter(app => {
      const matchesSearch = app.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           app.companyName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilters.length === 0 || statusFilters.includes(app.status);
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === "date") {
        return new Date(b.applicationDate).getTime() - new Date(a.applicationDate).getTime();
      }
      if (sortBy === "title") {
        return a.jobTitle.localeCompare(b.jobTitle);
      }
      return a.companyName.localeCompare(b.companyName);
    });

  const stats = {
    total: applications.length,
    applied: applications.filter(a => a.status === "Applied").length,
    interviewing: applications.filter(a => a.status === "Interviewing").length,
    offer: applications.filter(a => a.status === "Offer").length,
    rejected: applications.filter(a => a.status === "Rejected").length,
    hired: applications.filter(a => a.status === "Hired").length,
  };

  const handleAddManual = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newApp.jobTitle || !newApp.companyName) return;
    
    addApplication({
      jobId: `manual-${Math.random().toString(36).substring(7)}`,
      jobTitle: newApp.jobTitle,
      companyName: newApp.companyName,
      applicationDate: newApp.applicationDate,
      status: newApp.status,
      notes: newApp.notes
    });
    
    setNewApp({ jobTitle: "", companyName: "", applicationDate: new Date().toISOString().split('T')[0], status: "Applied", notes: "" });
    setIsAddModalOpen(false);
  };

  const getStatusIcon = (status: ApplicationStatus) => {
    switch (status) {
      case "Applied": return <Clock size={14} />;
      case "Interviewing": return <History size={14} />;
      case "Offer": return <CheckCircle2 size={14} />;
      case "Rejected": return <XCircle size={14} />;
      case "Hired": return <Trophy size={14} />;
    }
  };

  const toggleStatusFilter = (status: ApplicationStatus) => {
    setStatusFilters(prev => 
      prev.includes(status) 
        ? prev.filter(s => s !== status) 
        : [...prev, status]
    );
  };

  const clearFilters = () => {
    setSearchTerm("");
    setStatusFilters([]);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 leading-none mb-2">My Applications</h1>
          <p className="text-gray-500 text-sm">Track and manage your recruitment journeys in Ethiopia.</p>
        </div>
        
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2 bg-ethiopia-green text-white px-6 py-3 rounded-2xl font-bold shadow-lg hover:scale-105 transition-all text-sm group"
        >
          <Plus size={20} className="group-hover:rotate-90 transition-transform" /> Add Application
        </button>
      </div>

      {/* Statistics Dashboard */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          { label: "Total", value: stats.total, color: "bg-gray-50 text-gray-900", icon: LayoutGrid },
          { label: "Applied", value: stats.applied, color: "bg-blue-50 text-blue-600", icon: Clock },
          { label: "Interviews", value: stats.interviewing, color: "bg-purple-50 text-purple-600", icon: History },
          { label: "Hired", value: stats.hired, color: "bg-orange-50 text-orange-600", icon: Trophy },
          { label: "Offers", value: stats.offer, color: "bg-ethiopia-green/10 text-ethiopia-green", icon: CheckCircle2 },
          { label: "Rejected", value: stats.rejected, color: "bg-red-50 text-red-600", icon: XCircle },
        ].map((stat) => (
          <div key={stat.label} className={cn("p-4 rounded-3xl border border-transparent shadow-sm flex flex-col gap-1", stat.color)}>
            <div className="flex justify-between items-start">
              <stat.icon size={16} className="opacity-60" />
              <span className="text-sm font-black opacity-80 uppercase tracking-tighter">{stat.label}</span>
            </div>
            <div className="text-2xl font-black">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Filter Row */}
      <div className="space-y-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-ethiopia-green transition-colors" size={20} />
            <input 
              type="text"
              placeholder="Search applications..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-gray-100 rounded-2xl py-4 pl-12 pr-4 font-bold text-gray-900 focus:ring-2 focus:ring-ethiopia-green shadow-sm outline-none transition-all"
            />
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <button 
                onClick={() => setIsFilterMenuOpen(!isFilterMenuOpen)}
                className={cn(
                  "flex items-center gap-2 px-5 py-4 rounded-2xl border font-bold text-sm shadow-sm transition-all",
                  statusFilters.length > 0 
                  ? "bg-gray-900 text-white border-transparent" 
                  : "bg-white border-gray-100 text-gray-600 hover:border-gray-300"
                )}
              >
                <Filter size={18} />
                <span>Filter Status</span>
                {statusFilters.length > 0 && (
                  <span className="ml-1 w-5 h-5 bg-ethiopia-green text-white text-[10px] rounded-full flex items-center justify-center font-black">
                    {statusFilters.length}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {isFilterMenuOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setIsFilterMenuOpen(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 lg:left-0 mt-2 w-56 bg-white border border-gray-100 rounded-2xl shadow-xl z-50 p-2 space-y-1"
                    >
                      <div className="p-2 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-50 mb-1 flex justify-between items-center">
                        Select Status
                        {statusFilters.length > 0 && (
                          <button 
                            onClick={(e) => { e.stopPropagation(); setStatusFilters([]); }}
                            className="text-ethiopia-green hover:underline lowercase tracking-tight"
                          >
                            reset
                          </button>
                        )}
                      </div>
                      {statusOptions.map((s) => (
                        <button
                          key={s}
                          onClick={() => toggleStatusFilter(s)}
                          className={cn(
                            "w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all",
                            statusFilters.includes(s) 
                              ? "bg-gray-900 text-white" 
                              : "text-gray-600 hover:bg-gray-50"
                          )}
                        >
                          <div className="flex items-center gap-2 text-inherit">
                            <span className="opacity-70">{getStatusIcon(s)}</span>
                            {s}
                          </div>
                          {statusFilters.includes(s) && <CheckCircle2 size={14} className="text-ethiopia-green" />}
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            <div className="relative group/sort">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 group-focus-within/sort:text-ethiopia-green transition-colors">
                <ArrowUpDown size={18} />
              </div>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full lg:w-48 appearance-none bg-white border border-gray-100 rounded-2xl py-4 pl-12 pr-10 font-bold text-sm text-gray-900 shadow-sm focus:ring-2 focus:ring-ethiopia-green outline-none transition-all cursor-pointer"
                style={{ 
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                  backgroundPosition: 'right 16px center',
                  backgroundSize: '12px',
                  backgroundRepeat: 'no-repeat'
                }}
              >
                <option value="date" className="font-bold">Newest First</option>
                <option value="title" className="font-bold">By Title</option>
                <option value="company" className="font-bold">By Company</option>
              </select>
            </div>

            {(searchTerm || statusFilters.length > 0) && (
              <button 
                onClick={clearFilters}
                className="flex items-center gap-2 px-5 py-4 text-sm font-bold text-red-500 hover:bg-red-50 transition-all rounded-2xl"
              >
                <RotateCcw size={18} />
                <span className="hidden sm:inline">Reset Filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Active Filter Badges */}
        <div className="flex flex-wrap gap-2">
          {statusFilters.map(s => (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              key={s}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border",
                getStatusColor(s)
              )}
            >
              {s}
              <button onClick={() => toggleStatusFilter(s)} className="p-0.5 hover:bg-black/5 rounded-full transition-colors">
                <X size={12} />
              </button>
            </motion.div>
          ))}
          {searchTerm && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-gray-100 text-gray-600 border border-gray-200"
            >
              Search: "{searchTerm}"
              <button onClick={() => setSearchTerm("")} className="p-0.5 hover:bg-black/5 rounded-full transition-colors">
                <X size={12} />
              </button>
            </motion.div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredApps.length > 0 ? (
            filteredApps.map((app) => (
              <ApplicationCard 
                key={app.id} 
                app={app} 
                onDelete={deleteApplication}
                onUpdateStatus={updateApplicationStatus}
                onUpdateDate={updateApplicationDate}
                onUpdateNotes={updateApplicationNotes}
                getStatusIcon={getStatusIcon}
              />
            ))
          ) : (
            <div className="col-span-full bg-white p-20 rounded-[40px] border border-gray-100 text-center flex flex-col items-center">
              <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center mb-6 text-gray-300">
                <AlertCircle size={40} />
              </div>
              <h3 className="text-xl font-bold mb-2">No applications found</h3>
              <p className="text-gray-500 max-w-sm mx-auto mb-6">We couldn't find any applications matching your current search or filter criteria.</p>
              <button 
                onClick={clearFilters}
                className="text-xs font-black uppercase tracking-widest text-ethiopia-green bg-ethiopia-green/10 px-6 py-3 rounded-xl hover:bg-ethiopia-green hover:text-white transition-all flex items-center gap-2"
              >
                <RotateCcw size={16} /> Clear All Filters
              </button>
            </div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddModalOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-[40px] p-10 shadow-2xl space-y-6"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Add Application</h2>
                  <p className="text-gray-500 text-sm">Manually track an external role.</p>
                </div>
                <button 
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X />
                </button>
              </div>

              <form onSubmit={handleAddManual} className="space-y-6">
                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Job Title</label>
                    <div className="relative group">
                      <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-ethiopia-green transition-colors" size={18} />
                      <input 
                        type="text" 
                        required
                        value={newApp.jobTitle}
                        onChange={(e) => setNewApp({...newApp, jobTitle: e.target.value})}
                        placeholder="e.g. Senior Backend Engineer"
                        className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-gray-100 rounded-2xl py-4 pl-12 pr-4 font-bold text-gray-900 focus:ring-2 focus:ring-ethiopia-green/20 outline-none transition-all shadow-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Company</label>
                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 bg-ethiopia-green/10 rounded flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-ethiopia-green rounded-full" />
                      </div>
                      <input 
                        type="text" 
                        required
                        value={newApp.companyName}
                        onChange={(e) => setNewApp({...newApp, companyName: e.target.value})}
                        placeholder="e.g. Safaricom Ethiopia"
                        className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-gray-100 rounded-2xl py-4 pl-12 pr-4 font-bold text-gray-900 focus:ring-2 focus:ring-ethiopia-green/20 outline-none transition-all shadow-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="flex items-center gap-1.5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">
                      <Calendar size={12} className="opacity-70" /> Applied Date
                    </label>
                    <input 
                      type="date" 
                      required
                      value={newApp.applicationDate}
                      onChange={(e) => setNewApp({...newApp, applicationDate: e.target.value})}
                      className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-gray-100 rounded-2xl py-3.5 px-4 font-bold text-gray-900 text-xs focus:ring-2 focus:ring-ethiopia-green/20 outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-center gap-1.5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">
                      <Trophy size={12} className="opacity-70" /> Status
                    </label>
                    <div className="relative">
                      <select 
                        value={newApp.status}
                        onChange={(e) => setNewApp({...newApp, status: e.target.value as ApplicationStatus})}
                        className="w-full appearance-none bg-gray-50 border border-transparent focus:bg-white focus:border-gray-100 rounded-2xl py-3.5 px-4 font-bold text-gray-900 text-xs focus:ring-2 focus:ring-ethiopia-green/20 outline-none transition-all cursor-pointer"
                        style={{ 
                          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                          backgroundPosition: 'right 12px center',
                          backgroundSize: '12px',
                          backgroundRepeat: 'no-repeat'
                        }}
                      >
                        {statusOptions.map(opt => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-1.5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">
                    <MessageSquare size={12} className="opacity-70" /> Notes
                  </label>
                  <textarea 
                    value={newApp.notes}
                    onChange={(e) => setNewApp({...newApp, notes: e.target.value})}
                    placeholder="Interview details, recruiter contact, next steps..."
                    className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-gray-100 rounded-2xl py-4 px-4 text-xs font-medium text-gray-700 focus:ring-2 focus:ring-ethiopia-green/20 outline-none transition-all h-28 resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button 
                    type="submit"
                    className="w-full py-5 bg-gray-900 text-white rounded-[24px] font-black text-sm shadow-xl hover:bg-ethiopia-green hover:shadow-ethiopia-green/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                  >
                    <span>Track Application Journey</span>
                    <Plus size={18} />
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const StatusDropdown = ({ currentStatus, onSelect, getStatusIcon }: { currentStatus: ApplicationStatus, onSelect: (s: ApplicationStatus) => void, getStatusIcon: (s: ApplicationStatus) => React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center justify-between w-full pl-3 pr-2 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all",
          getStatusColor(currentStatus)
        )}
      >
        <div className="flex items-center gap-2">
          {getStatusIcon(currentStatus)}
          {currentStatus}
        </div>
        <ChevronDown size={14} className={cn("transition-transform duration-300", isOpen && "rotate-180")} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-100 rounded-2xl shadow-xl z-50 p-1 space-y-1 overflow-hidden"
            >
              {statusOptions.map(opt => (
                <button
                  key={opt}
                  onClick={() => {
                    onSelect(opt);
                    setIsOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center gap-2 px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                    currentStatus === opt ? "bg-gray-900 text-white" : "text-gray-500 hover:bg-gray-50"
                  )}
                >
                  <span className="opacity-70">{getStatusIcon(opt)}</span>
                  {opt}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

const ApplicationCard = ({ app, onDelete, onUpdateStatus, onUpdateDate, onUpdateNotes, getStatusIcon }: any) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between"
    >
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 mb-1">{app.jobTitle}</h3>
            <p className="text-ethiopia-green font-bold text-sm flex items-center gap-2">
              <Briefcase size={14} /> {app.companyName}
            </p>
          </div>
          <button 
            onClick={() => onDelete(app.id)}
            className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
          >
            <Trash2 size={18} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50/50 rounded-2xl border border-gray-100">
          <div className="space-y-1.5">
            <label className="flex items-center gap-1.5 text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">
              <Trophy size={10} className="opacity-70" /> Status
            </label>
            <StatusDropdown 
              currentStatus={app.status} 
              onSelect={(s) => onUpdateStatus(app.id, s)} 
              getStatusIcon={getStatusIcon}
            />
          </div>
          <div className="space-y-1.5">
            <label className="flex items-center gap-1.5 text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">
              <Calendar size={10} className="opacity-70" /> Last Applied
            </label>
            <div className="relative">
              <input 
                type="date"
                value={app.applicationDate}
                onChange={(e) => onUpdateDate(app.id, e.target.value)}
                className="w-full bg-white border border-gray-100 px-3 py-2 rounded-xl text-[10px] text-gray-700 font-bold focus:ring-2 focus:ring-ethiopia-green/20 cursor-pointer transition-all outline-none"
              />
            </div>
          </div>
        </div>

        {/* Notes Field Improvement */}
        <div className="space-y-2 p-4 bg-gray-50/50 rounded-2xl border border-gray-100">
          <div className="flex items-center justify-between">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
              <MessageSquare size={12} className="text-ethiopia-green" /> Recruitment Notes
            </label>
            <div className="text-[9px] font-bold text-gray-300 italic">Syncing...</div>
          </div>
          <textarea 
            value={app.notes}
            onChange={(e) => onUpdateNotes(app.id, e.target.value)}
            placeholder="Add interview details, contacts, follow-up tasks..."
            className="w-full bg-transparent border-none p-0 text-xs text-gray-700 font-medium focus:ring-0 resize-none h-28 placeholder:text-gray-300 transition-all scrollbar-hide"
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Applications;
