import { Search, Bell, User } from "lucide-react";
import ThemeToggle from "../components/ThemeToggle";

const performanceData = [
  { day: "Mon", value: 45 },
  { day: "Tue", value: 52 },
  { day: "Wed", value: 38 },
  { day: "Thu", value: 65 },
  { day: "Fri", value: 48 },
  { day: "Sat", value: 70 },
  { day: "Sun", value: 40 },
];

function PerformanceChart() {
  return (
    <div className="bg-card p-6 rounded-xl border border-border shadow-sm h-full flex flex-col justify-between">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="font-bold text-lg text-foreground">Weekly Performance</h3>
          <p className="text-xs text-muted-foreground">Average student engagement this week</p>
        </div>
        <select className="bg-muted/50 border border-border rounded px-2 py-1 text-xs outline-none text-foreground">
          <option>Last 7 Days</option>
          <option>Last 30 Days</option>
        </select>
      </div>

      <div className="flex items-end justify-between h-48 gap-2 px-2">
        {performanceData.map((item) => (
          <div key={item.day} className="flex-1 flex flex-col items-center gap-2 group">
            <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-primary text-primary-foreground text-[10px] px-2 py-1 rounded mb-1 font-bold">
              {item.value}%
            </div>
            <div 
              className="w-full bg-red-600rounded-t-md group-hover:bg-secondary transition-all duration-500 ease-out relative overflow-hidden"
              style={{ height: `${item.value}%` }}
            >
              <div className="absolute inset-0 bg-linear-to-b from-white/10 to-transparent" />
            </div>
            <span className="text-[10px] font-bold text-muted-foreground uppercase">
              {item.day}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// 2. Main Dashboard Component
export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header Section */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Welcome back, Yasin!</h1>
          <p className="text-muted-foreground text-sm">Here's what's happening with your school today.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Search anything..." 
              className="bg-card border border-border pl-10 pr-4 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 w-64 transition-all text-foreground"
            />
          </div>
          <button className="p-2 hover:bg-accent rounded-full transition-colors relative">
            <Bell className="w-5 h-5 text-muted-foreground" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full border-2 border-background"></span>
          </button>
          <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center border border-border">
            <User className="w-6 h-6 text-secondary-foreground" />
          </div>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Students" value="1,284" change="+12%" />
        <StatCard title="Active Courses" value="42" change="+3" />
        <StatCard title="Total Revenue" value="$12,450" change="+18%" />
        <StatCard title="Assignments" value="156" change="-5%" />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          
          <PerformanceChart />
        </div>
        
        <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
          <h3 className="font-semibold mb-4 text-foreground">Recent Learners</h3>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">No recent activity found.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, change }: { title: string, value: string, change: string }) {
  const isPositive = change.startsWith('+');
  return (
    <div className="bg-card p-5 rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow">
      <p className="text-sm font-medium text-muted-foreground">{title}</p>
      <div className="flex items-end justify-between mt-2">
        <h2 className="text-2xl font-bold text-foreground">{value}</h2>
        <span className={`text-xs font-bold px-2 py-1 rounded-full ${isPositive ? 'bg-primary text-secondary' : 'bg-destructive/10 text-destructive'}`}>
          {change}
        </span>
      </div>
    </div>
  );
}