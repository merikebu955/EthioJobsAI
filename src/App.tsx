import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import LandingPage from "./pages/LandingPage";
import DashboardLayout from "./components/layout/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import CVReview from "./pages/CVReview";
import InterviewPrep from "./pages/InterviewPrep";
import JobSearch from "./pages/JobSearch";
import SavedJobs from "./pages/SavedJobs";
import Features from "./pages/Features";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Chatbot from "./components/Chatbot";
import { SavedJobsProvider } from "./context/SavedJobsContext";
import { SavedSearchesProvider } from "./context/SavedSearchesContext";
import { ApplicationProvider } from "./context/ApplicationContext";
import SavedSearches from "./pages/SavedSearches";
import PortfolioBuilder from "./pages/PortfolioBuilder";
import Applications from "./pages/Applications";
import Academy from "./pages/Academy";
import ATMSystem from "./pages/ATMSystem";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { Navigate } from "react-router-dom";

// Protected Route Component
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gray-50 font-black text-gray-200 text-6xl animate-pulse italic uppercase tracking-tighter">Securing Session...</div>;
  if (!user) return <Navigate to="/login" replace />;
  
  return <>{children}</>;
};

function AppContent() {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard");

  return (
    <>
      {!isDashboard && <Navbar />}
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/features" element={<Features />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/academy" element={<Academy />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Dashboard Routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }>
          <Route index element={<Dashboard />} />
          <Route path="cv-review" element={<CVReview />} />
          <Route path="interview" element={<InterviewPrep />} />
          <Route path="jobs" element={<JobSearch />} />
          <Route path="saved-jobs" element={<SavedJobs />} />
          <Route path="saved-searches" element={<SavedSearches />} />
          <Route path="portfolio" element={<PortfolioBuilder />} />
          <Route path="applications" element={<Applications />} />
          <Route path="academy" element={<Academy />} />
          <Route path="labs" element={<ATMSystem />} />
          <Route path="skills" element={<div className="p-10 bg-white rounded-3xl border border-gray-100 italic text-gray-400">Skill tracking module is synchronized with Ethiopia's 2026 industrial requirements. Content loading...</div>} />
          <Route path="settings" element={<div className="p-10 bg-white rounded-3xl border border-gray-100 italic text-gray-400">Account settings loading...</div>} />
        </Route>
      </Routes>
      {!isDashboard && <Footer />}
      <Chatbot />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <ApplicationProvider>
          <SavedSearchesProvider>
            <SavedJobsProvider>
              <AppContent />
            </SavedJobsProvider>
          </SavedSearchesProvider>
        </ApplicationProvider>
      </AuthProvider>
    </Router>
  );
}
