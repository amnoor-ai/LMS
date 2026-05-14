import {
  LayoutDashboard,
  Newspaper,
  ClipboardList,
  CalendarIcon,
  Users,
  BookOpen,
  LogOut,
  NotebookPen,
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: BookOpen, label: "Courses", path: "/courses" },
  { icon: Users, label: "Learners", path: "/learners" },
  { icon: CalendarIcon, label: "Calendar", path: "/calendar" },
  { icon: ClipboardList, label: "My Tasks", path: "/tasks" },
  { icon: Newspaper, label: "News", path: "/news" },
  { icon: NotebookPen, label: "Plans", path: "/plans" },
];

interface SidebarComponentProps {
  isCollapsed: boolean;
}

export default function SidebarComponent({ isCollapsed }: SidebarComponentProps) {
  const location = useLocation();

  return (
    <aside
      className={`h-screen bg-sidebar border-r border-sidebar-border flex flex-col p-4 transition-all duration-300 ${
        isCollapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Logo Section */}
      <div className="flex items-center gap-3 px-2 mb-10">
        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
          <span className="text-primary-foreground font-bold text-xl">Q</span>
        </div>
        {!isCollapsed && (
          <span className="text-lg font-semibold text-sidebar-foreground">Qurtuba</span>
        )}
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.label}
              to={item.path}
              className={`flex items-center ${isCollapsed ? "justify-center" : "gap-3"} px-3 py-2.5 rounded-md transition-all duration-300 group ${
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              }`}
            >
              <item.icon
                className={`w-5 h-5 ${isActive ? "text-sidebar-primary" : "group-hover:text-sidebar-primary"}`}
              />
              {!isCollapsed && <span className="font-medium">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="border-t border-sidebar-border pt-4 mt-auto">
        <button className={`flex items-center ${isCollapsed ? "justify-center" : "gap-3"} px-3 py-2.5 w-full text-muted-foreground hover:text-destructive transition-colors`}>
          <LogOut className="w-5 h-5" />
          {!isCollapsed && <span className="font-medium">Logout</span>}
        </button>
      </div>
    </aside>
  );
}
