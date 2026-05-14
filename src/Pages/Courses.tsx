import { Search, Filter, PlayCircle, Clock, Users } from "lucide-react";

const courses = [
  { id: 1, title: "Advanced Web Development", instructor: "Hassan", progress: 75, students: 120, category: "Tech" },
  { id: 2, title: "UI/UX Design Principles", instructor: "Zaki Zakir", progress: 40, students: 85, category: "Design" },
  { id: 3, title: "Database Management", instructor: "Liban Yussuf", progress: 10, students: 60, category: "Backend" },
];

export default function Courses() {
  return (
    <div className="space-y-6">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Available Courses</h1>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Filter courses..." 
              className="bg-card border border-border pl-10 pr-4 py-2 rounded-lg text-sm outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-secondary/10 text-secondary border border-secondary/20 rounded-lg hover:bg-secondary/20 transition-all">
            <Filter className="w-4 h-4" />
            <span className="text-sm font-medium">Filter</span>
          </button>
        </div>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div key={course.id} className="bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all group">
            <div className="h-40 bg-muted flex items-center justify-center relative">
              <span className="text-xs font-bold absolute top-3 left-3 bg-primary/90 text-primary-foreground px-2 py-1 rounded">
                {course.category}
              </span>
              <PlayCircle className="w-12 h-12 text-primary/40 group-hover:text-primary transition-colors cursor-pointer" />
            </div>
            <div className="p-5">
              <h3 className="font-bold text-lg mb-1">{course.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">Instructor: {course.instructor}</p>
              
              <div className="space-y-3">
                <div className="flex justify-between text-xs font-medium">
                  <span>Progress</span>
                  <span>{course.progress}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-500" 
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
                <div className="flex items-center gap-4 pt-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {course.students}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> 12h 30m</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}