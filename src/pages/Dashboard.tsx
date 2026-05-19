import React from "react";
import { 
  Users, 
  FileText, 
  CheckCircle, 
  Clock, 
  ArrowUpRight, 
  TrendingUp,
  BrainCircuit,
  Award,
  MessageSquare,
  Bookmark,
  Search
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from "recharts";
import { motion } from "motion/react";
import { useSavedJobs } from "../context/SavedJobsContext";
import { useSavedSearches } from "../context/SavedSearchesContext";
import { useApplications } from "../context/ApplicationContext";
import { cn } from "../lib/utils";

const data = [
  { name: "Jan", score: 45 },
  { name: "Feb", score: 52 },
  { name: "Mar", score: 61 },
  { name: "Apr", score: 68 },
  { name: "May", score: 75 },
];

const skillData = [
  { name: "Technical", value: 85, color: "#008810" },
  { name: "Soft Skills", value: 65, color: "#fcd116" },
  { name: "Interview", value: 72, color: "#da121a" },
  { name: "CV Quality", value: 90, color: "#2563eb" },
];

const OverviewCard = ({ title, value, icon: Icon, trend, color, link }: any) => (
  <a href={link || "#"} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 block">
    <div className="flex justify-between items-start mb-4">
      <div className={cn("p-3 rounded-2xl", color)}>
        <Icon size={24} className="text-white" />
      </div>
      {trend && (
        <span className="text-xs font-bold text-green-600 flex items-center gap-1 bg-green-50 px-2 py-1 rounded-full">
          <ArrowUpRight size={14} /> {trend}
        </span>
      )}
    </div>
    <h3 className="text-gray-500 text-sm font-medium mb-1">{title}</h3>
    <p className="text-2xl font-bold text-gray-900">{value}</p>
  </a>
);

const Dashboard = () => {
  const { savedJobs } = useSavedJobs();
  const { savedSearches } = useSavedSearches();
  const { applications } = useApplications();

  const appStats = {
    total: applications.length,
    interviews: applications.filter(a => a.status === "Interviewing").length,
    hired: applications.filter(a => a.status === "Hired").length,
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500">Welcome back! Here's your career progress in real-time.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border text-gray-700 px-4 py-2 rounded-xl text-sm font-bold shadow-sm hover:bg-gray-50">
            Export Report
          </button>
          <button className="bg-ethiopia-green text-white px-4 py-2 rounded-xl text-sm font-bold shadow-md hover:scale-105 transition-transform">
            New AI Review
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <OverviewCard 
          title="App Pipeline" 
          value={appStats.total.toString()} 
          icon={TrendingUp} 
          trend={appStats.total > 0 ? "+Active" : "New"} 
          color="bg-ethiopia-green" 
          link="/dashboard/applications"
        />
        <OverviewCard 
          title="CV ATS Score" 
          value="85/100" 
          icon={FileText} 
          color="bg-blue-600" 
          link="/dashboard/cv-review"
        />
        <OverviewCard 
          title="Interviews" 
          value={appStats.interviews.toString()} 
          icon={CheckCircle} 
          color="bg-ethiopia-yellow" 
          link="/dashboard/applications"
        />
        <OverviewCard 
          title="Saved Jobs" 
          value={savedJobs.length.toString()} 
          icon={Bookmark} 
          color="bg-purple-600" 
          link="/dashboard/saved-jobs"
        />
        <OverviewCard 
          title="Alerts On" 
          value={savedSearches.filter(s => s.emailAlerts).length.toString()} 
          icon={Search} 
          color="bg-orange-500" 
          link="/dashboard/saved-searches"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Analytics Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-xl font-bold">Readiness Trend</h3>
              <p className="text-sm text-gray-500">Monthly career preparation score</p>
            </div>
          </div>
          <div className="h-[300px] w-full" style={{ minHeight: '300px' }}>
            <ResponsiveContainer width="100%" height="100%" minHeight={300}>
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#008810" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#008810" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#6b7280'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#6b7280'}} />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#008810" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorScore)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Skill Gap */}
        <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
          <h3 className="text-xl font-bold mb-6">Skill Profile</h3>
          <div className="space-y-6">
            {skillData.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-gray-700">{skill.name}</span>
                  <span className="font-bold">{skill.value}%</span>
                </div>
                <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.value}%` }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: skill.color }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 bg-ethiopia-green/5 p-4 rounded-2xl border border-ethiopia-green/10">
            <div className="flex items-center gap-2 text-ethiopia-green mb-2">
              <BrainCircuit size={18} />
              <span className="font-bold text-sm">AI Tip</span>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed">
              Focus on improving your **Soft Skills**. Most tech recruiters in Ethiopia 
              now prioritize team communication alongside technical ability.
            </p>
          </div>
        </div>
      </div>

      {/* Recent Activity & Recent Applications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
          <h3 className="text-xl font-bold mb-6">Recent Applications</h3>
          <div className="space-y-6">
            {applications.length > 0 ? (
              applications.slice(0, 3).map((app) => (
                <div key={app.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100 group hover:border-ethiopia-green transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-gray-100 font-black text-ethiopia-green text-xs italic">
                      {app.companyName.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900 line-clamp-1">{app.jobTitle}</h4>
                      <p className="text-xs text-gray-500">{app.companyName}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-black uppercase text-gray-400 tracking-widest">{app.status}</div>
                    <div className="text-xs font-bold text-ethiopia-green">{app.applicationDate}</div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-6">
                <p className="text-sm text-gray-400 italic">No applications tracked yet.</p>
              </div>
            )}
            {applications.length > 3 && (
              <a href="/dashboard/applications" className="block text-center text-xs font-black uppercase tracking-widest text-ethiopia-green hover:underline pt-2">
                View All Applications
              </a>
            )}
          </div>
        </div>

        <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
          <h3 className="text-xl font-bold mb-6">Recent Activity</h3>
          <div className="space-y-6">
            {[
              { title: "Dashboard Stats Synced", time: "Just now", icon: TrendingUp, color: "bg-green-100 text-green-600" },
              { title: "CV Analysis Completed", time: "2 hours ago", icon: FileText, color: "bg-blue-100 text-blue-600" },
              { title: "Interview Practice: Web Dev", time: "1 day ago", icon: MessageSquare, color: "bg-purple-100 text-purple-600" },
            ].map((activity, i) => (
              <div key={i} className="flex items-center gap-4 group cursor-pointer hover:translate-x-1 transition-transform">
                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", activity.color)}>
                  <activity.icon size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900">{activity.title}</h4>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
