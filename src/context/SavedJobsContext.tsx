import React, { createContext, useContext, useState, useEffect } from "react";
import { Job } from "../types";

interface SavedJobsContextType {
  savedJobs: Job[];
  saveJob: (job: Job) => void;
  removeJob: (jobId: string) => void;
  isJobSaved: (jobId: string) => boolean;
}

const SavedJobsContext = createContext<SavedJobsContextType | undefined>(undefined);

export const SavedJobsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [savedJobs, setSavedJobs] = useState<Job[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("ethiojobs_saved_jobs");
    if (stored) {
      try {
        setSavedJobs(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse saved jobs", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("ethiojobs_saved_jobs", JSON.stringify(savedJobs));
  }, [savedJobs]);

  const saveJob = React.useCallback((job: Job) => {
    setSavedJobs((prev) => {
      if (!prev.find((j) => j.id === job.id)) {
        return [...prev, job];
      }
      return prev;
    });
  }, []);

  const removeJob = React.useCallback((jobId: string) => {
    setSavedJobs((prev) => prev.filter((j) => j.id !== jobId));
  }, []);

  const isJobSaved = React.useCallback((jobId: string) => {
    return !!savedJobs.find((j) => j.id === jobId);
  }, [savedJobs]);

  const value = React.useMemo(() => ({
    savedJobs,
    saveJob,
    removeJob,
    isJobSaved
  }), [savedJobs, saveJob, removeJob, isJobSaved]);

  return (
    <SavedJobsContext.Provider value={value}>
      {children}
    </SavedJobsContext.Provider>
  );
};

export const useSavedJobs = () => {
  const context = useContext(SavedJobsContext);
  if (context === undefined) {
    throw new Error("useSavedJobs must be used within a SavedJobsProvider");
  }
  return context;
};
