import React, { useState } from "react";
import { Bookmark, MapPin, Briefcase, Clock, Building2, ExternalLink, Trash2 } from "lucide-react";
import { useSavedJobs } from "../context/SavedJobsContext";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";
import JobDetailsModal from "../components/JobDetailsModal";
import { Job } from "../types";

const SavedJobs = () => {
  const { savedJobs, removeJob } = useSavedJobs();
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Saved Jobs</h1>
        <p className="text-gray-500">Keep track of opportunities you're interested in.</p>
      </div>

      <div className="space-y-4">
        {savedJobs.length > 0 ? (
          <AnimatePresence mode="popLayout">
            {savedJobs.map((job) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                key={job.id}
                className="bg-white p-6 rounded-[24px] border border-gray-100 shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-ethiopia-green" />
                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div 
                    className="flex gap-6 flex-1 cursor-pointer"
                    onClick={() => setSelectedJob(job)}
                  >
                    <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center shrink-0 border border-gray-100">
                      <Building2 size={32} className="text-gray-400" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-ethiopia-green transition-colors">
                        {job.title}
                      </h3>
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
                        onClick={() => removeJob(job.id)}
                        className="p-2.5 rounded-xl border border-red-100 bg-red-50 text-red-500 hover:bg-red-100 transition-all flex items-center justify-center"
                        title="Remove from saved"
                      >
                        <Trash2 size={20} />
                      </button>
                      <button className="bg-gray-900 text-white font-bold px-6 py-2.5 rounded-xl text-sm hover:bg-ethiopia-green transition-all flex items-center gap-2">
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
              <Bookmark size={40} className="text-gray-300" />
            </div>
            <h3 className="text-xl font-bold mb-2">No saved jobs</h3>
            <p className="text-gray-500">Browse the job board and save opportunities that interest you.</p>
            <a 
              href="/dashboard/jobs"
              className="mt-6 bg-ethiopia-green text-white px-8 py-3 rounded-2xl font-bold hover:scale-105 transition-transform shadow-lg"
            >
               Browse Jobs
            </a>
          </div>
        )}
      </div>

      <JobDetailsModal 
        job={selectedJob} 
        onClose={() => setSelectedJob(null)} 
      />
    </div>
  );
};

export default SavedJobs;
