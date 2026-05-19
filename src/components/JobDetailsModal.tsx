import React, { useState } from "react";
import { X, MapPin, Briefcase, Building2, ExternalLink, Globe, Users, Calendar, DollarSign, CheckCircle2, History, MessageSquare, Save } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Job, ApplicationStatus } from "../types";
import { cn } from "../lib/utils";
import { useApplications } from "../context/ApplicationContext";

interface JobDetailsModalProps {
  job: Job | null;
  onClose: () => void;
}

const JobDetailsModal: React.FC<JobDetailsModalProps> = ({ job, onClose }) => {
  const { getApplicationForJob, addApplication, updateApplicationStatus, updateApplicationNotes, updateApplicationDate } = useApplications();
  const [isEditingNotes, setIsEditingNotes] = useState(false);
  const [notesDraft, setNotesDraft] = useState("");

  if (!job) return null;

  const app = getApplicationForJob(job.id);

  const handleMarkApplied = () => {
    addApplication({
      jobId: job.id,
      jobTitle: job.title,
      companyName: job.company,
      applicationDate: new Date().toISOString().split('T')[0],
      status: "Applied",
      notes: ""
    });
  };

  const handleSaveNotes = () => {
    if (app) {
      updateApplicationNotes(app.id, notesDraft);
      setIsEditingNotes(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white w-full max-w-4xl max-h-[90vh] rounded-[40px] shadow-2xl overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="p-8 border-b border-gray-100 flex justify-between items-start">
            <div className="flex gap-6">
              <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center border border-gray-100">
                <Building2 size={40} className="text-gray-400" />
              </div>
              <div className="space-y-1">
                <h2 className="text-3xl font-bold text-gray-900">{job.title}</h2>
                <div className="flex items-center gap-4 text-gray-500 font-medium">
                  <span className="text-ethiopia-green font-bold">{job.company}</span>
                  <span className="flex items-center gap-1"><MapPin size={16} /> {job.location}</span>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-8 space-y-8">
            {/* Quick Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <div className="text-gray-400 mb-1 flex items-center gap-1"><Briefcase size={14} /> Job Type</div>
                <div className="font-bold text-gray-900">{job.type}</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <div className="text-gray-400 mb-1 flex items-center gap-1"><DollarSign size={14} /> Salary</div>
                <div className="font-bold text-ethiopia-green">{job.salary}</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <div className="text-gray-400 mb-1 flex items-center gap-1"><Calendar size={14} /> Seniority</div>
                <div className="font-bold text-gray-900">{job.seniority}</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <div className="text-gray-400 mb-1 flex items-center gap-1"><Globe size={14} /> Setup</div>
                <div className="font-bold text-gray-900">{job.isRemote ? "Remote" : "On-site"}</div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-xl font-bold mb-4">Job Description</h3>
              <div className="text-gray-600 leading-relaxed space-y-4">
                <p>{job.description}</p>
                <p>
                  As a {job.seniority} {job.title} at {job.company}, you will be part of a dynamic team 
                  shaping the future of {job.industry} in Ethiopia. We are looking for passionate individuals 
                  who are ready to make an impact.
                </p>
                <h4 className="font-bold text-gray-900 mt-6">Responsibilities:</h4>
                <ul className="list-disc list-inside space-y-2">
                  <li>Collaborate with cross-functional teams to define and ship new features.</li>
                  <li>Ensure the performance, quality, and responsiveness of applications.</li>
                  <li>Identify and correct bottlenecks and fix bugs.</li>
                  <li>Help maintain code quality, organization, and automatization.</li>
                </ul>
              </div>
            </div>

            {/* Application Tracking Section */}
            <div className="bg-blue-50/50 rounded-[32px] p-8 border border-blue-100/50">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold flex items-center gap-2 text-blue-900">
                  <CheckCircle2 className="text-blue-600" /> Application Tracking
                </h3>
                {!app && (
                  <button 
                    onClick={handleMarkApplied}
                    className="bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors flex items-center gap-2"
                  >
                    Mark as Applied <CheckCircle2 size={16} />
                  </button>
                )}
              </div>

              {app ? (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-blue-400 uppercase tracking-wider flex items-center gap-1">
                        <History size={12} /> Status
                      </label>
                      <select 
                        value={app.status}
                        onChange={(e) => updateApplicationStatus(app.id, e.target.value as ApplicationStatus)}
                        className="w-full bg-white border-blue-100 rounded-xl p-2 font-bold text-blue-900 text-sm focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="Applied">Applied</option>
                        <option value="Interviewing">Interviewing</option>
                        <option value="Offer">Offer</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-blue-400 uppercase tracking-wider flex items-center gap-1">
                        <Calendar size={12} /> Last Applied
                      </label>
                      <input 
                        type="date"
                        value={app.applicationDate}
                        onChange={(e) => updateApplicationDate(app.id, e.target.value)}
                        className="w-full bg-white border-blue-100 rounded-xl p-2 font-bold text-blue-900 text-sm focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-bold text-blue-400 uppercase tracking-wider flex items-center gap-1">
                        <MessageSquare size={12} /> Application Notes
                      </label>
                      {!isEditingNotes ? (
                        <button 
                          onClick={() => {
                            setNotesDraft(app.notes);
                            setIsEditingNotes(true);
                          }}
                          className="text-xs font-bold text-blue-600 hover:underline"
                        >
                          Edit Notes
                        </button>
                      ) : (
                        <button 
                          onClick={handleSaveNotes}
                          className="text-xs font-bold text-green-600 hover:underline flex items-center gap-1"
                        >
                          <Save size={12} /> Save
                        </button>
                      )}
                    </div>
                    
                    {isEditingNotes ? (
                      <textarea 
                        value={notesDraft}
                        onChange={(e) => setNotesDraft(e.target.value)}
                        placeholder="Add recruitment process details, interview dates, or follow-up tasks..."
                        className="w-full bg-white border-blue-100 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-blue-500 min-h-[100px]"
                      />
                    ) : (
                      <div className="bg-white/50 border border-blue-100/50 rounded-2xl p-4 text-sm text-blue-800 italic">
                        {app.notes || "No notes added yet. Keep track of your interview progress here."}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <p className="text-blue-700/60 text-sm">
                  Track your journey for this job. Mark it as applied to manage interview stages and keep personal notes.
                </p>
              )}
            </div>

            {/* Company Info (Mock) */}
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-[32px] p-8 text-white">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Building2 className="text-ethiopia-green" /> About {job.company}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {job.company} is a leading organization in the {job.industry} sector in Ethiopia. 
                With a focus on innovation and community growth, we pride ourselves on being 
                an employer of choice for both seasoned professionals and ambitious new graduates.
              </p>
              <div className="flex gap-8">
                <div className="flex flex-col">
                  <span className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Founded</span>
                  <span className="font-bold">2014</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Company Size</span>
                  <span className="font-bold">200-500 Employees</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Headquarters</span>
                  <span className="font-bold">Addis Ababa</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-8 border-t border-gray-100 flex justify-end gap-4">
            <button
              onClick={onClose}
              className="px-8 py-4 rounded-2xl font-bold text-gray-500 hover:bg-gray-50 transition-colors"
            >
              Close
            </button>
            {app ? (
              <div className="flex items-center gap-3 bg-blue-50 text-blue-600 px-12 py-4 rounded-2xl font-bold">
                 <CheckCircle2 size={20} /> Application Logged
              </div>
            ) : (
              <button 
                onClick={handleMarkApplied}
                className="bg-ethiopia-green text-white px-12 py-4 rounded-2xl font-bold shadow-xl hover:scale-105 transition-transform flex items-center gap-2"
              >
                Apply for this Position <ExternalLink size={20} />
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default JobDetailsModal;
