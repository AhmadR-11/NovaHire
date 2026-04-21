"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/shared/Navbar";
import { getApplicantApplications } from "@/lib/api";
import { Search, Clock, CheckCircle2, XCircle, FileText, ChevronRight, LayoutDashboard, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ApplicantDashboardPage() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [applications, setApplications] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("currentUser");
      if (stored) {
        setCurrentUser(JSON.parse(stored));
        getApplicantApplications()
          .then(data => {
            setApplications(data);
            setIsLoading(false);
          })
          .catch(err => {
            console.error(err);
            setIsLoading(false);
          });
      } else {
        router.push("/auth/login");
      }
    }
  }, [router]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Under Review":
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 rounded-full text-xs font-bold border border-yellow-200 dark:border-yellow-800/30"><Clock className="w-3.5 h-3.5" /> Under Review</span>;
      case "Interview":
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 rounded-full text-xs font-bold border border-blue-200 dark:border-blue-800/30"><CheckCircle2 className="w-3.5 h-3.5" /> Interview</span>;
      case "Offer":
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-full text-xs font-bold border border-green-200 dark:border-green-800/30"><CheckCircle2 className="w-3.5 h-3.5" /> Offer Received</span>;
      case "Rejected":
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 rounded-full text-xs font-bold border border-red-200 dark:border-red-800/30"><XCircle className="w-3.5 h-3.5" /> Not Selected</span>;
      default:
        return <span className="inline-flex items-center px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-400 rounded-full text-xs font-bold">{status}</span>;
    }
  };

  if (!currentUser) return null;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black font-sans">
      <Navbar />
      
      <main className="max-w-6xl mx-auto px-6 pt-32 pb-24">
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white mb-2 flex items-center gap-3">
              <LayoutDashboard className="w-8 h-8 text-blue-600" />
              Welcome back, {currentUser.firstName}!
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400">
              Here's an overview of your recent job applications.
            </p>
          </div>
          <Link href="/jobs" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors">
            Find New Jobs
          </Link>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: "Total Applications", value: applications.length.toString(), color: "text-blue-600" },
            { label: "Under Review", value: applications.filter(a => a.status === "PENDING" || a.status === "Under Review").length.toString(), color: "text-yellow-600 dark:text-yellow-500" },
            { label: "Interviews", value: applications.filter(a => a.status === "Interview").length.toString(), color: "text-purple-600 dark:text-purple-500" },
            { label: "Offers", value: applications.filter(a => a.status === "Offer").length.toString(), color: "text-green-600 dark:text-green-500" }
          ].map((stat, i) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm flex flex-col justify-center items-center text-center"
            >
              <span className={`text-3xl font-black mb-1 ${stat.color}`}>{stat.value}</span>
              <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">{stat.label}</span>
            </motion.div>
          ))}
        </div>

        {/* Applications Table */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-sm overflow-hidden"
        >
          <div className="p-6 md:p-8 border-b border-zinc-200 dark:border-zinc-800 flex justify-between items-center">
            <h2 className="text-xl font-bold flex items-center gap-2 text-zinc-900 dark:text-white">
              <FileText className="w-5 h-5 text-zinc-400" />
              Application History
            </h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="pl-9 pr-4 py-2 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-50 dark:bg-zinc-950/50 border-b border-zinc-200 dark:border-zinc-800">
                  <th className="p-4 pl-8 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Role & Company</th>
                  <th className="p-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Date Applied</th>
                  <th className="p-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Status</th>
                  <th className="p-4 pr-8 text-xs font-semibold text-zinc-500 uppercase tracking-wider text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {isLoading ? (
                  <tr>
                    <td colSpan={4} className="p-8 text-center">
                      <Loader2 className="w-8 h-8 animate-spin text-blue-500 mx-auto" />
                    </td>
                  </tr>
                ) : applications.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-zinc-500">
                      You haven't applied to any jobs yet.
                    </td>
                  </tr>
                ) : applications.map((app) => (
                  <tr key={app.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-950/50 transition-colors group">
                    <td className="p-4 pl-8">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl flex flex-shrink-0 items-center justify-center text-white font-bold ${app.logoColor} shadow-sm`}>
                          {app.company[0]}
                        </div>
                        <div>
                          <p className="font-bold text-zinc-900 dark:text-white">{app.jobTitle}</p>
                          <p className="text-sm text-zinc-500">{app.company}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">{app.dateApplied}</p>
                    </td>
                    <td className="p-4">
                      {getStatusBadge(app.status)}
                    </td>
                    <td className="p-4 pr-8 text-right">
                      <button className="inline-flex items-center justify-center p-2 text-zinc-400 hover:text-blue-600 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 hover:border-blue-500 rounded-lg transition-all shadow-sm">
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Pagination Mock */}
          <div className="p-6 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-sm text-zinc-500">
            <p>Showing <span className="font-medium text-zinc-900 dark:text-white">{applications.length > 0 ? 1 : 0}</span> to <span className="font-medium text-zinc-900 dark:text-white">{applications.length}</span> of <span className="font-medium text-zinc-900 dark:text-white">{applications.length}</span> results</p>
            <div className="flex gap-2">
              <button className="px-3 py-1 border border-zinc-200 dark:border-zinc-800 rounded-md hover:bg-zinc-50 dark:hover:bg-zinc-800 disabled:opacity-50">Prev</button>
              <button className="px-3 py-1 border border-zinc-200 dark:border-zinc-800 rounded-md hover:bg-zinc-50 dark:hover:bg-zinc-800">Next</button>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
