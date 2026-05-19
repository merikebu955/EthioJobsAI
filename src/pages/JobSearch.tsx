import React, { useState } from "react";
import { Search, MapPin, Briefcase, Clock, Building2, ExternalLink, Filter, Bookmark, BookmarkCheck, Heart } from "lucide-react";
import { MOCK_JOBS } from "../constants/data";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";
import { useSavedJobs } from "../context/SavedJobsContext";
import { useSavedSearches } from "../context/SavedSearchesContext";
import { useApplications } from "../context/ApplicationContext";
import JobDetailsModal from "../components/JobDetailsModal";
import { Job } from "../types";
import { useSearchParams } from "react-router-dom";

const JobSearch = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [seniorityFilter, setSeniorityFilter] = useState<string>("all");
  const [industryFilter, setIndustryFilter] = useState<string>("all");
  const [remotePreference, setRemotePreference] = useState<string>("all");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const { saveJob, removeJob, isJobSaved } = useSavedJobs();
  const { saveSearch } = useSavedSearches();
  const { getApplicationForJob } = useApplications();

  // Load filters from URL params on mount
  React.useEffect(() => {
    const q = searchParams.get("q");
    const l = searchParams.get("l");
    const t = searchParams.get("t");
    const s = searchParams.get("s");
    const i = searchParams.get("i");
    const r = searchParams.get("r");

    if (q) setSearchTerm(q);
    if (l) setLocationFilter(l);
    if (t) setActiveTab(t);
    if (s) setSeniorityFilter(s);
    if (i) setIndustryFilter(i);
    if (r) setRemotePreference(r);
    
    if ((s && s !== "all") || (i && i !== "all") || (r && r !== "all")) {
      setShowFilters(true);
    }
  }, []); // Only on mount

  // Sync state to URL
  React.useEffect(() => {
    const params: any = {};
    if (searchTerm) params.q = searchTerm;
    if (locationFilter) params.l = locationFilter;
    if (activeTab !== "all") params.t = activeTab;
    if (seniorityFilter !== "all") params.s = seniorityFilter;
    if (industryFilter !== "all") params.i = industryFilter;
    if (remotePreference !== "all") params.r = remotePreference;
    
    setSearchParams(params, { replace: true });
  }, [searchTerm, locationFilter, activeTab, seniorityFilter, industryFilter, remotePreference, setSearchParams]);

  const handleSaveSearch = () => {
    const name = prompt("Enter a name for this search:", `${searchTerm || "All jobs"} in ${locationFilter || "Ethiopia"}`);
    if (name) {
      const receiveAlerts = confirm("Would you like to receive email alerts for new jobs matching these criteria?");
      saveSearch({
        name,
        searchTerm,
        locationFilter,
        activeTab,
        seniorityFilter,
        industryFilter,
        remotePreference,
      }, receiveAlerts);
      alert(receiveAlerts ? "Search criteria saved with email alerts active!" : "Search criteria saved!");
    }
  };

  const industries = Array.from(new Set(MOCK_JOBS.map(job => job.industry)));

  const filteredJobs = MOCK_JOBS.filter((job) => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = job.location.toLowerCase().includes(locationFilter.toLowerCase());
    const matchesType = activeTab === "all" || job.type.toLowerCase() === activeTab.toLowerCase();
    const matchesSeniority = seniorityFilter === "all" || job.seniority === seniorityFilter;
    const matchesIndustry = industryFilter === "all" || job.industry === industryFilter;
    const matchesRemote = remotePreference === "all" || 
                         (remotePreference === "remote" && job.isRemote) || 
                         (remotePreference === "on-site" && !job.isRemote);
    
    return matchesSearch && matchesLocation && matchesType && matchesSeniority && matchesIndustry && matchesRemote;
  });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Job Search</h1>
          <p className="text-gray-500">Find your next opportunity in Ethiopia's top companies.</p>
        </div>
      </div>

      {/* Search Bars */}
      <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-xl space-y-4 md:space-y-0 md:flex md:gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search job title or company..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-ethiopia-green transition-all"
          />
        </div>
        <div className="flex-1 relative">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Location (e.g. Addis Ababa)"
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-ethiopia-green transition-all"
          />
        </div>
        <button className="bg-ethiopia-green text-white px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-transform shadow-lg">
          Search
        </button>
      </div>

      {/* Filters & Tabs */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2">
            {["all", "full-time", "contract"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-bold capitalize transition-all",
                  activeTab === tab 
                    ? "bg-gray-900 text-white shadow-md" 
                    : "bg-white text-gray-500 border hover:border-gray-300"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button 
              onClick={handleSaveSearch}
              className="flex items-center gap-2 text-sm font-bold text-ethiopia-green hover:bg-ethiopia-green/5 border border-ethiopia-green/20 px-4 py-2 rounded-xl transition-all"
            >
              <Heart size={16} /> Save Search
            </button>
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                "flex items-center gap-2 text-sm font-bold border px-4 py-2 rounded-xl transition-all",
                showFilters 
                  ? "bg-gray-900 text-white border-gray-900" 
                  : "text-gray-500 hover:text-gray-900 bg-white border-gray-200"
              )}
            >
              <Filter size={16} /> {showFilters ? "Hide Filters" : "Advanced Filters"}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Seniority Level</label>
                  <select 
                    value={seniorityFilter}
                    onChange={(e) => setSeniorityFilter(e.target.value)}
                    className="w-full bg-gray-50 border-none rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-ethiopia-green transition-all"
                  >
                    <option value="all">All Levels</option>
                    <option value="Junior">Junior</option>
                    <option value="Mid">Mid Level</option>
                    <option value="Senior">Senior</option>
                    <option value="Lead">Lead</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Industry</label>
                  <select 
                    value={industryFilter}
                    onChange={(e) => setIndustryFilter(e.target.value)}
                    className="w-full bg-gray-50 border-none rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-ethiopia-green transition-all"
                  >
                    <option value="all">All Industries</option>
                    {industries.map(industry => (
                      <option key={industry} value={industry}>{industry}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Work Setup</label>
                  <select 
                    value={remotePreference}
                    onChange={(e) => setRemotePreference(e.target.value)}
                    className="w-full bg-gray-50 border-none rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-ethiopia-green transition-all"
                  >
                    <option value="all">All Setups</option>
                    <option value="remote">Remote Only</option>
                    <option value="on-site">On-site Only</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Job List */}
      <div className="space-y-4">
        {filteredJobs.length > 0 ? (
          <AnimatePresence mode="popLayout">
            {filteredJobs.map((job) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                key={job.id}
                className="bg-white p-6 rounded-[24px] border border-gray-100 shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-ethiopia-green opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div 
                    className="flex gap-6 cursor-pointer flex-1"
                    onClick={() => setSelectedJob(job)}
                  >
                    <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center shrink-0 border border-gray-100 group-hover:bg-ethiopia-green/5 transition-colors">
                      <Building2 size={32} className="text-gray-400 group-hover:text-ethiopia-green transition-colors" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-ethiopia-green transition-colors">
                          {job.title}
                        </h3>
                        {getApplicationForJob(job.id) && (
                          <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded-md text-[10px] font-black uppercase tracking-widest flex items-center gap-1 border border-blue-100">
                             Applied
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500">
                        <span className="font-bold text-gray-700">{job.company}</span>
                        <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                        <span className="flex items-center gap-1"><Briefcase size={14} /> {job.type}</span>
                        <span className="flex items-center gap-1 text-ethiopia-green font-bold">{job.salary}</span>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded-md text-xs font-bold capitalize">
                          {job.seniority}
                        </span>
                        <span className="px-2 py-0.5 bg-purple-50 text-purple-600 rounded-md text-xs font-bold capitalize">
                          {job.industry}
                        </span>
                        {job.isRemote && (
                          <span className="px-2 py-0.5 bg-green-50 text-green-600 rounded-md text-xs font-bold capitalize">
                            Remote Available
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col md:items-end gap-3">
                    <span className="text-xs font-medium text-gray-400 flex items-center gap-1">
                      <Clock size={12} /> {job.postedAt}
                    </span>
                    <div className="flex gap-2">
                       <button 
                        onClick={() => isJobSaved(job.id) ? removeJob(job.id) : saveJob(job)}
                        className={cn(
                          "p-2.5 rounded-xl border transition-all flex items-center justify-center",
                          isJobSaved(job.id) 
                            ? "bg-ethiopia-green/10 border-ethiopia-green text-ethiopia-green" 
                            : "bg-white text-gray-400 hover:text-gray-900 border-gray-100 h-10 w-10"
                        )}
                      >
                        {isJobSaved(job.id) ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
                      </button>
                      <button className="bg-gray-50 text-gray-900 font-bold px-6 py-2.5 rounded-xl text-sm border hover:bg-gray-900 hover:text-white transition-all flex items-center gap-2">
                        Apply Now <ExternalLink size={14} />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-50">
                  <p className="text-sm text-gray-600 leading-relaxed max-w-3xl">
                    {job.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        ) : (
          <div className="bg-white p-20 rounded-[32px] border border-gray-100 text-center flex flex-col items-center">
            <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center mb-6">
              <Search size={40} className="text-gray-300" />
            </div>
            <h3 className="text-xl font-bold mb-2">No jobs found</h3>
            <p className="text-gray-500">Try adjusting your search terms or location filters.</p>
            <button 
              onClick={() => { 
                setSearchTerm(""); 
                setLocationFilter(""); 
                setActiveTab("all"); 
                setSeniorityFilter("all");
                setIndustryFilter("all");
                setRemotePreference("all");
              }}
              className="mt-6 text-ethiopia-green font-bold text-sm hover:underline"
            >
               Clear all filters
            </button>
          </div>
        )}
      </div>

       {/* Banner */}
       <div className="bg-gradient-to-r from-gray-900 to-black p-10 rounded-[40px] text-white flex flex-col md:flex-row items-center justify-between gap-8 mt-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-ethiopia-yellow/10 rounded-full blur-3xl" />
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-2">Want to get ahead?</h3>
            <p className="text-gray-400 text-sm">Our AI can automatically apply to jobs that match your profile.</p>
          </div>
          <button className="bg-ethiopia-green text-white font-bold px-8 py-4 rounded-2xl hover:scale-105 transition-transform shrink-0 relative z-10">
            Coming Soon: AI Auto-Apply
          </button>
        </div>

      <JobDetailsModal 
        job={selectedJob} 
        onClose={() => setSelectedJob(null)} 
      />
    </div>
  );
};

export default JobSearch;
