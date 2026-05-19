import React, { useState } from "react";
import { Search, MapPin, Briefcase, Trash2, Calendar, LayoutGrid, Clock, Filter, Bell, BellOff, Edit2, X, Check, Settings, Save } from "lucide-react";
import { useSavedSearches } from "../context/SavedSearchesContext";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router-dom";
import { cn } from "../lib/utils";
import { AlertFrequency } from "../types";

const SavedSearches = () => {
  const { savedSearches, removeSearch, toggleEmailAlerts, updateSearch } = useSavedSearches();
  const navigate = useNavigate();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  
  const [settingsId, setSettingsId] = useState<string | null>(null);
  const [alertFreq, setAlertFreq] = useState<AlertFrequency>("Daily");
  const [alertKeywords, setAlertKeywords] = useState("");
  const [enableAlerts, setEnableAlerts] = useState(true);

  const handleApply = (s: any) => {
    const params = new URLSearchParams();
    if (s.searchTerm) params.set("q", s.searchTerm);
    if (s.locationFilter) params.set("l", s.locationFilter);
    if (s.activeTab !== "all") params.set("t", s.activeTab);
    if (s.seniorityFilter !== "all") params.set("s", s.seniorityFilter);
    if (s.industryFilter !== "all") params.set("i", s.industryFilter);
    if (s.remotePreference !== "all") params.set("r", s.remotePreference);
    
    navigate(`/dashboard/jobs?${params.toString()}`);
  };

  const startEditing = (search: any) => {
    setEditingId(search.id);
    setEditName(search.name);
  };

  const saveEdit = (id: string) => {
    if (editName.trim()) {
      updateSearch(id, { name: editName });
      setEditingId(null);
    }
  };

  const openAlertSettings = (search: any) => {
    setSettingsId(search.id);
    setAlertFreq(search.alertFrequency || "Daily");
    setAlertKeywords(search.alertKeywords?.join(", ") || "");
    setEnableAlerts(search.emailAlerts);
  };

  const saveAlertSettings = () => {
    if (settingsId) {
      updateSearch(settingsId, {
        alertFrequency: alertFreq,
        alertKeywords: alertKeywords.split(",").map(k => k.trim()).filter(k => k !== ""),
        emailAlerts: enableAlerts
      });
      setSettingsId(null);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Saved Searches</h1>
          <p className="text-gray-500">Quickly apply your preferred filters and find new opportunities.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {savedSearches.length > 0 ? (
          <AnimatePresence mode="popLayout">
            {savedSearches.map((search) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={search.id}
                className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-xl transition-all group relative flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-ethiopia-green/10 rounded-2xl">
                        <Search size={24} className="text-ethiopia-green" />
                      </div>
                      
                      {/* Alert Toggle Switch */}
                      <div className="flex flex-col gap-1">
                        <span className="text-[9px] font-black uppercase text-gray-400 tracking-widest pl-1">Alerts</span>
                        <button 
                          onClick={() => toggleEmailAlerts(search.id)}
                          className={cn(
                            "w-10 h-5 rounded-full transition-all relative",
                            search.emailAlerts ? "bg-ethiopia-green" : "bg-gray-200"
                          )}
                          title={search.emailAlerts ? "Email alerts active" : "Email alerts paused"}
                        >
                          <div className={cn(
                            "absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all shadow-sm",
                            search.emailAlerts ? "left-[22px]" : "left-[2px]"
                          )} />
                        </button>
                      </div>

                      <button 
                        onClick={() => openAlertSettings(search)}
                        className="p-3 bg-gray-50 text-gray-400 rounded-2xl hover:bg-gray-100 transition-all flex items-center justify-center translate-y-1.5"
                        title="Alert Preferences"
                      >
                        <Settings size={20} />
                      </button>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => startEditing(search)}
                        className="p-2 text-gray-300 hover:text-ethiopia-green hover:bg-ethiopia-green/5 rounded-xl transition-all"
                      >
                        <Edit2 size={20} />
                      </button>
                      <button 
                        onClick={() => removeSearch(search.id)}
                        className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                  
                  <div>
                    {editingId === search.id ? (
                      <div className="flex items-center gap-2 mb-2">
                        <input 
                          type="text" 
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="flex-1 bg-gray-50 border-none rounded-xl p-2 font-bold text-gray-900 focus:ring-1 focus:ring-ethiopia-green text-sm"
                          autoFocus
                          onKeyDown={(e) => e.key === 'Enter' && saveEdit(search.id)}
                        />
                        <button onClick={() => saveEdit(search.id)} className="text-ethiopia-green hover:bg-ethiopia-green/10 p-1 rounded-lg">
                          <Check size={18} />
                        </button>
                        <button onClick={() => setEditingId(null)} className="text-gray-400 hover:bg-gray-100 p-1 rounded-lg">
                          <X size={18} />
                        </button>
                      </div>
                    ) : (
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{search.name}</h3>
                    )}
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <Calendar size={12} /> Saved on {search.createdAt}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {search.searchTerm && (
                      <span className="px-2 py-1 bg-gray-50 text-gray-600 rounded-lg text-[10px] font-bold flex items-center gap-1">
                        <Search size={10} /> {search.searchTerm}
                      </span>
                    )}
                    {search.locationFilter && (
                      <span className="px-2 py-1 bg-gray-50 text-gray-600 rounded-lg text-[10px] font-bold flex items-center gap-1">
                        <MapPin size={10} /> {search.locationFilter}
                      </span>
                    )}
                    {search.seniorityFilter !== "all" && (
                      <span className="px-2 py-1 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-bold flex items-center gap-1">
                        <LayoutGrid size={10} /> {search.seniorityFilter}
                      </span>
                    )}
                    {search.industryFilter !== "all" && (
                      <span className="px-2 py-1 bg-purple-50 text-purple-600 rounded-lg text-[10px] font-bold flex items-center gap-1">
                         <Briefcase size={10} /> {search.industryFilter}
                      </span>
                    )}
                    {search.emailAlerts && (
                      <span className="px-2 py-1 bg-orange-50 text-orange-600 rounded-lg text-[10px] font-bold flex items-center gap-1">
                        <Bell size={10} /> {search.alertFrequency || "Daily"} Alerts
                      </span>
                    )}
                  </div>
                  
                  {search.alertKeywords && search.alertKeywords.length > 0 && (
                    <div className="pt-2 border-t border-gray-50">
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter mb-2">Keywords</p>
                      <div className="flex flex-wrap gap-1">
                        {search.alertKeywords.map(k => (
                          <span key={k} className="px-1.5 py-0.5 bg-gray-100 text-gray-500 rounded text-[9px] font-bold">{k}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <button 
                  onClick={() => handleApply(search)}
                  className="mt-6 w-full py-3 bg-gray-900 text-white rounded-2xl font-bold hover:bg-ethiopia-green transition-all flex items-center justify-center gap-2 shadow-lg"
                >
                  Apply Filters <Clock size={16} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        ) : (
          <div className="col-span-full bg-white p-20 rounded-[40px] border border-gray-100 text-center flex flex-col items-center">
             <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center mb-6">
              <Filter size={40} className="text-gray-300" />
            </div>
            <h3 className="text-xl font-bold mb-2">No saved searches</h3>
            <p className="text-gray-500">Save your search criteria from the Job Search page for quick access.</p>
            <button 
              onClick={() => navigate("/dashboard/jobs")}
              className="mt-6 bg-ethiopia-green text-white px-8 py-3 rounded-2xl font-bold hover:scale-105 transition-transform"
            >
               Go to Job Search
            </button>
          </div>
        )}
      </div>

      {/* Alert Settings Modal */}
      <AnimatePresence>
        {settingsId && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSettingsId(null)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[40px] p-10 shadow-2xl space-y-8"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Email Alert Preferences</h2>
                  <p className="text-gray-500">Configure how and when you want to be notified.</p>
                </div>
                <button 
                  onClick={() => setSettingsId(null)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X />
                </button>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Alert Frequency</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {(["Daily", "Weekly", "Monthly", "Instant"] as AlertFrequency[]).map(freq => (
                      <button
                        key={freq}
                        onClick={() => setAlertFreq(freq)}
                        className={cn(
                          "py-2 rounded-xl text-xs font-bold transition-all border",
                          alertFreq === freq 
                            ? "bg-ethiopia-green text-white border-ethiopia-green shadow-lg" 
                            : "bg-white text-gray-500 border-gray-100 hover:border-gray-300"
                        )}
                      >
                        {freq}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Keywords to Monitor</label>
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                      type="text" 
                      placeholder="React, Remote, Senior, AWS"
                      value={alertKeywords}
                      onChange={(e) => setAlertKeywords(e.target.value)}
                      className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 font-bold text-gray-900 focus:ring-2 focus:ring-ethiopia-green"
                    />
                  </div>
                  <p className="text-[10px] text-gray-400">Separate keywords with commas.</p>
                </div>

                <div className="flex items-center justify-between p-6 bg-gray-50 rounded-3xl border border-gray-100">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "p-3 rounded-2xl transition-all",
                      enableAlerts ? "bg-ethiopia-green/10 text-ethiopia-green" : "bg-gray-200 text-gray-400"
                    )}>
                      {enableAlerts ? <Bell size={24} /> : <BellOff size={24} />}
                    </div>
                    <div>
                      <div className="font-bold text-gray-900 text-sm">Enable Email Alerts</div>
                      <div className="text-gray-500 text-xs">Receive updates for new matches.</div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setEnableAlerts(!enableAlerts)}
                    className={cn(
                      "w-12 h-6 rounded-full transition-all relative",
                      enableAlerts ? "bg-ethiopia-green" : "bg-gray-300"
                    )}
                  >
                    <div className={cn(
                      "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
                      enableAlerts ? "left-7" : "left-1"
                    )} />
                  </button>
                </div>

                {enableAlerts && (
                  <div className="bg-orange-50 p-6 rounded-3xl border border-orange-100 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Bell className="text-orange-500" />
                      <div>
                        <div className="font-bold text-orange-900 text-sm">Status: {alertFreq} Notifications</div>
                        <div className="text-orange-700/60 text-xs text-left">Based on {savedSearches.find(s => s.id === settingsId)?.name}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[9px] font-black text-orange-400 uppercase">Next Alert</div>
                      <div className="font-bold text-orange-900 text-xs">Tomorrow 9:00 AM</div>
                    </div>
                  </div>
                )}
              </div>

              <button 
                onClick={saveAlertSettings}
                className="w-full py-4 bg-gray-900 text-white rounded-2xl font-black hover:bg-ethiopia-green hover:shadow-xl transition-all flex items-center justify-center gap-2"
              >
                Save Preferences <Save size={20} />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SavedSearches;
