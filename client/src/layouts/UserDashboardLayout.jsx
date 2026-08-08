import { Outlet } from "react-router-dom";
import UserSidebar from "../components/UserSidebar";

function UserDashboardLayout() {
  return (
    <div className="flex min-h-screen bg-slate-100">
      <UserSidebar />

      <main className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}

export default UserDashboardLayout;