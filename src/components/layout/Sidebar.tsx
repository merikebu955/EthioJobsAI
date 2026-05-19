import React from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  FileText, 
  MessageSquare, 
  Target, 
  Briefcase,
  Bookmark,
  Search,
  Settings, 
  LogOut,
  ChevronLeft,
  Rocket,
  User,
  CheckCircle2,
  GraduationCap,
  FlaskConical
} from "lucide-react";
import { cn } from "../../lib/utils";

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { label: "Overview", icon: LayoutDashboard, path: "/dashboard" },
    { label: "Academy", icon: GraduationCap, path: "/dashboard/academy" },
    { label: "AI Labs", icon: FlaskConical, path: "/dashboard/labs" },
    { label: "CV Review", icon: FileText, path: "/dashboard/cv-review" },
    { label: "Portfolio Builder", icon: User, path: "/dashboard/portfolio" },
    { label: "Interview Prep", icon: MessageSquare, path: "/dashboard/interview" },
    { label: "Job Search", icon: Briefcase, path: "/dashboard/jobs" },
    { label: "Applications", icon: CheckCircle2, path: "/dashboard/applications" },
    { label: "Saved Jobs", icon: Bookmark, path: "/dashboard/saved-jobs" },
    { label: "Saved Searches", icon: Search, path: "/dashboard/saved-searches" },
    { label: "Skill Gap", icon: Target, path: "/dashboard/skills" },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen sticky top-0">
      <div className="p-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-ethiopia-green rounded-lg flex items-center justify-center text-white">
            <Rocket size={18} />
          </div>
          <span className="text-xl font-bold font-display tracking-tight">
            EthioJobs <span className="text-ethiopia-green">AI</span>
          </span>
        </Link>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group",
              location.pathname === item.path
                ? "bg-ethiopia-green/10 text-ethiopia-green shadow-sm"
                : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
            )}
          >
            <item.icon className={cn(
              "w-5 h-5",
              location.pathname === item.path ? "text-ethiopia-green" : "text-gray-400 group-hover:text-gray-600"
            )} />
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-100 flex flex-col gap-2">
        <Link 
          to="/dashboard/settings" 
          className="flex items-center gap-3 px-4 py-2 text-sm text-gray-500 hover:text-gray-900"
        >
          <Settings className="w-5 h-5" />
          Settings
        </Link>
        <button className="flex items-center gap-3 px-4 py-2 text-sm text-red-500 hover:bg-red-50 rounded-lg transition-colors">
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
