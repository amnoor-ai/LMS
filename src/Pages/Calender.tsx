import { ChevronLeft, ChevronRight, Plus } from "lucide-react";

export default function Calender() {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const calendarDays = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Calendar Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">School Schedule</h1>
          <p className="text-muted-foreground text-sm">May 2026</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-card border border-border rounded-lg overflow-hidden">
            <button className="p-2 hover:bg-accent border-r border-border transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="p-2 hover:bg-accent transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <button className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-all">
            <Plus className="w-4 h-4" />
            Add Event
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
        {/* Day Names */}
        <div className="grid grid-cols-7 border-b border-border bg-muted/30">
          {days.map((day) => (
            <div key={day} className="py-3 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {day}
            </div>
          ))}
        </div>

        {/* Date Cells */}
        <div className="grid grid-cols-7">
          {calendarDays.map((date) => (
            <div 
              key={date} 
              className="min-h-30 p-2 border-r border-b border-border last:border-r-0 group hover:bg-accent/20 transition-colors"
            >
              <div className="flex justify-between items-start">
                <span className={`text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full ${
                  date === 14 ? 'bg-primary text-primary-foreground' : 'text-foreground'
                }`}>
                  {date}
                </span>
              </div>
             
              {date === 14 && (
                <div className="mt-2 p-1.5 bg-secondary/10 border-l-2 border-secondary rounded text-[10px] font-medium text-secondary">
                  Final Exam: React
                </div>
              )}
              {date === 16 && (
                <div className="mt-2 p-1.5 bg-accent/20 border-l-2 border-accent rounded text-[10px] font-medium text-accent-foreground">
                  Staff Meeting
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}