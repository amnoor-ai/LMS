import { MoreVertical, Mail, UserPlus, } from "lucide-react";

const learners = [
  { id: 1, name: "Hassan", email: "hassan@example.com", course: "Full-stack Web Dev", status: "Active", joinDate: "Jan 2026" },
  { id: 2, name: "Zaki Zakir", email: "zaki@example.com", course: "React & TypeScript", status: "On Break", joinDate: "Feb 2026" },
  { id: 3, name: "Liban Yussuf", email: "liban@example.com", course: "Next.js Mastery", status: "Active", joinDate: "Mar 2026" },
  { id: 4, name: "Aisha Ahmed", email: "aisha@example.com", course: "UI/UX Design", status: "Graduated", joinDate: "Dec 2025" },
];

export default function Learners() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Learners Directory</h1>
          <p className="text-muted-foreground text-sm">Manage and view all enrolled students.</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-all shadow-sm">
          <UserPlus className="w-4 h-4" />
          Add Student
        </button>
      </div>

      {/* Table Container */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-muted/30 border-b border-border">
                <th className="px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Name</th>
                <th className="px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Course</th>
                <th className="px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Join Date</th>
                <th className="px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {learners.map((learner) => (
                <tr key={learner.id} className="hover:bg-accent/5 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold text-sm">
                        {learner.name[0]}
                      </div>
                      <div>
                        <div className="font-medium text-foreground">{learner.name}</div>
                        <div className="text-xs text-muted-foreground flex items-center gap-1">
                          <Mail className="w-3 h-3" /> {learner.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-foreground">{learner.course}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{learner.joinDate}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStatusStyles(learner.status)}`}>
                      {learner.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1 hover:bg-muted rounded-md transition-colors text-muted-foreground">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function getStatusStyles(status: string) {
  switch (status) {
    case "Active":
      return "bg-secondary/10 text-secondary border border-secondary/20";
    case "Graduated":
      return "bg-primary/10 text-primary border border-primary/20";
    case "On Break":
      return "bg-destructive/10 text-destructive border border-destructive/20";
    default:
      return "bg-muted text-muted-foreground";
  }
}