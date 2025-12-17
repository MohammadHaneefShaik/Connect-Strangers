import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const Layout = ({ children, showSidebar = false }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="h-screen overflow-hidden">
      <div className="flex h-full">
        {/* Sidebar */}
        {showSidebar && (
          <>
            {/* Mobile Sidebar */}
            <div
              className={`fixed inset-y-0 left-0 z-40 w-64 bg-base-200 transform transition-transform duration-300
              ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
              lg:hidden`}
            >
              <Sidebar />
            </div>

            {/* Desktop Sidebar */}
            <div className="hidden lg:flex">
              <Sidebar />
            </div>

            {/* Overlay */}
            {sidebarOpen && (
              <div
                className="fixed inset-0 bg-black/40 z-30 lg:hidden"
                onClick={() => setSidebarOpen(false)}
              />
            )}
          </>
        )}

        {/* Main content */}
        <div className="flex-1 flex flex-col h-full">
          <Navbar
            showSidebar={showSidebar}
            onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          />

          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Layout;
