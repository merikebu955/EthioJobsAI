import React, { createContext, useContext, useState, useEffect } from "react";
import { JobApplication, ApplicationStatus } from "../types";

interface ApplicationContextType {
  applications: JobApplication[];
  addApplication: (app: Omit<JobApplication, "id">) => void;
  updateApplicationStatus: (id: string, status: ApplicationStatus) => void;
  updateApplicationNotes: (id: string, notes: string) => void;
  updateApplicationDate: (id: string, date: string) => void;
  deleteApplication: (id: string) => void;
  getApplicationForJob: (jobId: string) => JobApplication | undefined;
}

const ApplicationContext = createContext<ApplicationContextType | undefined>(undefined);

export const ApplicationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [applications, setApplications] = useState<JobApplication[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("ethiojobs_applications");
    if (stored) {
      try {
        setApplications(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse applications", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("ethiojobs_applications", JSON.stringify(applications));
  }, [applications]);

  const addApplication = React.useCallback((app: Omit<JobApplication, "id">) => {
    const newApp: JobApplication = {
      applicationDate: new Date().toISOString().split('T')[0], // Default date
      ...app,
      id: Math.random().toString(36).substring(7),
    };
    setApplications((prev) => [newApp, ...prev]);
  }, []);

  const updateApplicationStatus = React.useCallback((id: string, status: ApplicationStatus) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status } : app))
    );
  }, []);

  const updateApplicationNotes = React.useCallback((id: string, notes: string) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, notes } : app))
    );
  }, []);

  const updateApplicationDate = React.useCallback((id: string, date: string) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, applicationDate: date } : app))
    );
  }, []);

  const deleteApplication = React.useCallback((id: string) => {
    setApplications((prev) => prev.filter((app) => app.id !== id));
  }, []);

  const getApplicationForJob = React.useCallback((jobId: string) => {
    return applications.find((app) => app.jobId === jobId);
  }, [applications]);

  const value = React.useMemo(() => ({
    applications,
    addApplication,
    updateApplicationStatus,
    updateApplicationNotes,
    updateApplicationDate,
    deleteApplication,
    getApplicationForJob,
  }), [
    applications,
    addApplication,
    updateApplicationStatus,
    updateApplicationNotes,
    updateApplicationDate,
    deleteApplication,
    getApplicationForJob
  ]);

  return (
    <ApplicationContext.Provider
      value={value}
    >
      {children}
    </ApplicationContext.Provider>
  );
};

export const useApplications = () => {
  const context = useContext(ApplicationContext);
  if (context === undefined) {
    throw new Error("useApplications must be used within an ApplicationProvider");
  }
  return context;
};
