import { CheckCircle2, Circle, Clock, AlertCircle } from "lucide-react";

const tasks = [
  { id: 1, task: "Grade React Assignment 1", deadline: "Today", priority: "High", completed: false },
  { id: 2, task: "Prepare Next.js Lecture Slides", deadline: "Tomorrow", priority: "Medium", completed: false },
  { id: 3, task: "Update Student Attendance", deadline: "May 16", priority: "Low", completed: true },
  { id: 4, task: "Meeting with Mentors (Hassan & Zaki)", deadline: "May 18", priority: "High", completed: false },
];

export default function MyTasks() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header>
        <h1 className="text-2xl font-bold text-foreground">My Tasks</h1>
        <p className="text-muted-foreground text-sm">Keep track of your daily responsibilities.</p>
      </header>

      <div className="grid gap-3">
        {tasks.map((task) => (
          <div 
            key={task.id} 
            className={`flex items-center justify-between p-4 bg-card border rounded-xl transition-all shadow-sm ${
              task.completed ? "opacity-60 border-border" : "border-border hover:border-primary/50"
            }`}
          >
            <div className="flex items-center gap-4">
              <button className="text-primary hover:scale-110 transition-transform">
                {task.completed ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
              </button>
              <div>
                <p className={`font-medium ${task.completed ? "line-through text-muted-foreground" : "text-foreground"}`}>
                  {task.task}
                </p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {task.deadline}
                  </span>
                  <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
                    task.priority === 'High' ? 'bg-destructive/10 text-destructive' : 'bg-secondary/10 text-secondary'
                  }`}>
                    {task.priority}
                  </span>
                </div>
              </div>
            </div>
            <AlertCircle className={`w-5 h-5 ${task.priority === 'High' && !task.completed ? "text-destructive" : "text-muted/20"}`} />
          </div>
        ))}
      </div>
    </div>
  );
}