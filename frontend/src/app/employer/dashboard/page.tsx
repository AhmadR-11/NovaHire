"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/shared/Navbar";
import { getEmployerJobs } from "@/lib/api";
import { Search, Users, Briefcase, Plus, ChevronRight, TrendingUp, Building2, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function EmployerDashboardPage() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [jobs, setJobs] = useState<any[]>([]);
  const [isLoadingJobs, setIsLoadingJobs] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("currentUser");
      if (stored) {
        const parsedUser = JSON.parse(stored);
        setCurrentUser(parsedUser);
        
        getEmployerJobs()
          .then(data => {
            setJobs(data);
            setIsLoadingJobs(false);
          })
          .catch(err => {
            console.error(err);
            setIsLoadingJobs(false);
          });
      } else {
        router.push("/auth/employer");
      }
    }
  }, [router]);

  if (!currentUser) return null;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black font-sans">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-6 pt-32 pb-24">
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white mb-2 flex items-center gap-3">
              <Building2 className="w-8 h-8 text-emerald-600" />
              Welcome back, {currentUser.firstName}!
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400">
              Here's an overview of your active job postings and candidate pipeline.
            </p>
          </div>
          <Link 
            href="/employer/jobs/new" 
            className="flex items-center gap-2 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-all hover:scale-105 active:scale-95 shadow-lg shadow-emerald-500/25"
          >
            <Plus className="w-5 h-5" />
            Create New Job Posting
          </Link>
        </div>

        {/* Top-level Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 shadow-sm flex items-center gap-6"
          >
            <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-500">
              <Briefcase className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-1">Active Postings</p>
              <h2 className="text-4xl font-black text-zinc-900 dark:text-white">{jobs.length}</h2>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 shadow-sm flex items-center gap-6"
          >
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center text-emerald-600 dark:text-emerald-500">
              <Users className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-1">New Candidates</p>
              <h2 className="text-4xl font-black text-zinc-900 dark:text-white">17</h2>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 shadow-sm flex items-center gap-6"
          >
            <div className="w-16 h-16 rounded-2xl bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center text-purple-600 dark:text-purple-500">
              <TrendingUp className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-1">Total Views</p>
              <h2 className="text-4xl font-black text-zinc-900 dark:text-white">1,248</h2>
            </div>
          </motion.div>
        </div>

        {/* Active Job Postings Table */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-sm overflow-hidden"
        >
          <div className="p-6 md:p-8 border-b border-zinc-200 dark:border-zinc-800 flex justify-between items-center">
            <h2 className="text-xl font-bold flex items-center gap-2 text-zinc-900 dark:text-white">
              <Briefcase className="w-5 h-5 text-emerald-500" />
              Your Job Postings
            </h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <input 
                type="text" 
                placeholder="Search jobs..." 
                className="pl-9 pr-4 py-2 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-50 dark:bg-zinc-950/50 border-b border-zinc-200 dark:border-zinc-800">
                  <th className="p-4 pl-8 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Job Title</th>
                  <th className="p-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Location</th>
                  <th className="p-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Salary Range</th>
                  <th className="p-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider text-center">Candidates</th>
                  <th className="p-4 pr-8 text-xs font-semibold text-zinc-500 uppercase tracking-wider text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {isLoadingJobs ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center">
                      <Loader2 className="w-6 h-6 animate-spin text-emerald-500 mx-auto" />
                    </td>
                  </tr>
                ) : jobs.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-zinc-500">
                      No job postings yet. Create your first one above!
                    </td>
                  </tr>
                ) : (
                  jobs.map((job) => (
                    <tr key={job.id} onClick={() => router.push(`/employer/jobs/${job.id}/pipeline`)} className="hover:bg-zinc-50 dark:hover:bg-zinc-950/50 transition-colors group cursor-pointer">
                      <td className="p-4 pl-8">
                        <p className="font-bold text-zinc-900 dark:text-white group-hover:text-emerald-600 transition-colors">{job.title}</p>
                        <p className="text-xs text-zinc-500 mt-1 flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full bg-emerald-500"></span> {job.status} • Posted {job.postedAt}
                        </p>
                      </td>
                      <td className="p-4">
                        <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">{job.location}</p>
                      </td>
                      <td className="p-4">
                        <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">{job.salary}</p>
                      </td>
                      <td className="p-4 text-center">
                        <div className="inline-flex items-center justify-center px-3 py-1 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 rounded-full font-bold border border-emerald-200 dark:border-emerald-800/30">
                          {job.candidates}
                        </div>
                      </td>
                      <td className="p-4 pr-8 text-right">
                        <button className="inline-flex items-center justify-center p-2 text-zinc-400 group-hover:text-emerald-600 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 group-hover:border-emerald-500 rounded-lg transition-all shadow-sm">
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
