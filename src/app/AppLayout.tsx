import { Outlet } from "react-router-dom";
import { Topbar } from "@/widgets/topbar/Topbar";

export function AppLayout() {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[rgb(var(--color-bg))] text-[rgb(var(--color-text))]">
      <Topbar />
      <div className="flex-1 overflow-y-auto">
        <Outlet />
      </div>
    </div>
  );
}
