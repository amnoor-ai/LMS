import { ExternalLink, Calendar } from "lucide-react";

const newsItems = [
  { id: 1, title: "New Semester Enrollment Open", date: "May 12, 2026", summary: "Students can now register for the upcoming advanced web development tracks.", tag: "Admin" },
  { id: 2, title: "React 19 Workshop for Instructors", date: "May 10, 2026", summary: "Join us for a deep dive into the latest React features and compiler updates.", tag: "Event" },
  { id: 3, title: "Campus Network Upgrade Complete", date: "May 08, 2026", summary: "High-speed fiber optics have been installed across all learning labs.", tag: "Update" },
];

export default function News() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-2xl font-bold text-foreground">Campus News</h1>
        <p className="text-muted-foreground text-sm">Latest updates and announcements from Qurtuba.</p>
      </header>

      {/* Featured News Card */}
      <div className="relative group overflow-hidden rounded-2xl bg-primary/10 border border-primary/20 p-8 flex flex-col md:flex-row gap-8 items-center">
        <div className="flex-1 space-y-4">
          <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold uppercase">Featured</span>
          <h2 className="text-3xl font-bold text-foreground leading-tight">LMS Upgrade: Version 2.0 Deployment Successfully Completed</h2>
          <p className="text-muted-foreground">The system now supports real-time project tracking and improved instructor-student messaging.</p>
          <button className="flex items-center gap-2 text-primary font-semibold hover:underline">
            Read full announcement <ExternalLink className="w-4 h-4" />
          </button>
        </div>
        <div className="w-full md:w-1/3 aspect-video bg-primary/20 rounded-xl border border-primary/10 flex items-center justify-center">
          <span className="text-primary font-black text-4xl">LMS 2.0</span>
        </div>
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {newsItems.map((item) => (
          <div key={item.id} className="bg-card border border-border p-6 rounded-xl hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-bold bg-muted px-2 py-1 rounded text-muted-foreground uppercase">{item.tag}</span>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> {item.date}
                </span>
              </div>
              <h3 className="font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground line-clamp-3">{item.summary}</p>
            </div>
            <button className="mt-6 text-sm  text-secondary hover:text-black ">
              Read more →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}