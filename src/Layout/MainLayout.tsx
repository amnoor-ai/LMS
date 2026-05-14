import { useState } from "react";
import SidebarComponent from "../components/sidebarcomponent";
import { Outlet } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function MainLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-background font-sans">
      <SidebarComponent isCollapsed={isCollapsed} />
      <main className="flex-1 overflow-y-auto p-8 transition-all duration-300 relative">
        <button
          type="button"
          onClick={() => setIsCollapsed((value) => !value)}
          className="absolute top-4 left-4 inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:bg-secondary/10 z-10"
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
        <Outlet />
      </main>
    </div>
  );
}