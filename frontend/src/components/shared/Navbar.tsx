"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Briefcase, ArrowRight, User as UserIcon, LogOut } from "lucide-react";
import { logout } from "@/lib/api";

export function Navbar() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<any>(null);

  // Re-check authentication on mount and route changes (since this is client-side mock)
  useEffect(() => {
    const checkAuth = () => {
      if (typeof window !== "undefined") {
        const stored = localStorage.getItem("currentUser");
        if (stored) {
          setCurrentUser(JSON.parse(stored));
        } else {
          setCurrentUser(null);
        }
      }
    };
    checkAuth();
    // In a real app we'd use Context/Zustand, here we listen to storage or just rely on mount
    window.addEventListener("storage", checkAuth);
    return () => window.removeEventListener("storage", checkAuth);
  }, []);

  const handleNav = (path: string) => {
    if (path === "/auth/employer") {
      router.push(path);
      return;
    }
    
    if (!currentUser) {
      router.push("/auth/login");
    } else {
      router.push(path);
    }
  };

  const handleLogout = () => {
    logout();
    setCurrentUser(null);
    router.push("/");
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-white/70 dark:bg-black/70 backdrop-blur-md border-b border-zinc-200 dark:border-white/10"
    >
      <Link 
        href={currentUser ? (currentUser.role?.toLowerCase() === "applicant" ? "/applicant/dashboard" : "/employer/dashboard") : "/"} 
        className="flex items-center gap-2 text-xl font-bold tracking-tighter"
      >
        <div className="bg-blue-600 p-1.5 rounded-lg">
          <Briefcase className="w-5 h-5 text-white" />
        </div>
        <span>NovaHire</span>
      </Link>
      
      <div className="flex items-center gap-6 text-sm font-medium">
        {!currentUser && (
          <>
            <button onClick={() => handleNav("/jobs")} className="hidden sm:block text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer">
              Find Jobs
            </button>
            <button onClick={() => handleNav("/auth/employer")} className="hidden sm:block text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer">
              For Employers
            </button>
          </>
        )}

        {currentUser?.role?.toLowerCase() === "applicant" && (
          <>
            <button onClick={() => handleNav("/jobs")} className="hidden sm:block text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer">
              Find Jobs
            </button>
            <button onClick={() => handleNav("/applicant/saved")} className="hidden sm:block text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer">
              Saved Jobs
            </button>
            <button onClick={() => handleNav("/applicant/messages")} className="hidden sm:block text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer">
              Messages
            </button>
          </>
        )}

        {currentUser?.role?.toLowerCase() === "employer" && (
          <>
            <button onClick={() => handleNav("/employer/post")} className="hidden sm:block text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer">
              Post a Job
            </button>
            <button onClick={() => handleNav("/employer/candidates")} className="hidden sm:block text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer">
              Candidates
            </button>
          </>
        )}
        
        {currentUser ? (
          <div className="flex items-center gap-4 border-l border-zinc-200 dark:border-zinc-800 pl-6">
            <Link 
              href={currentUser.role?.toLowerCase() === "applicant" ? "/applicant/dashboard" : "/employer/dashboard"} 
              className="hidden sm:flex items-center gap-2 text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors"
            >
              Dashboard
            </Link>
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full font-bold">
                {currentUser.firstName?.[0] || <UserIcon className="w-4 h-4" />}
              </div>
              <button 
                onClick={handleLogout}
                className="text-zinc-500 hover:text-red-500 transition-colors"
                title="Log out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <Link href="/auth/login" className="flex items-center gap-2 bg-black text-white dark:bg-white dark:text-black px-4 py-2 rounded-full hover:scale-105 transition-transform">
            Log In <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </motion.nav>
  );
}
