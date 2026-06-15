import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900 font-sans">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer className="bg-[#1a1a2e] text-gray-400 py-8 text-center">
        <p>© {new Date().getFullYear()} RNVidyut Electrical Services. All rights reserved.</p>
      </footer>
    </div>
  );
}
