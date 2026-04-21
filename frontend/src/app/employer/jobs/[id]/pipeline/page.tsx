"use client";

import { use, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/shared/Navbar";
import { getEmployerJobCandidates, getEmployerJobs } from "@/lib/api";
import { ArrowLeft, Search, Loader2, Sparkles, ChevronRight, Zap } from "lucide-react";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";

export default function CandidatePipelinePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [candidates, setCandidates] = useState<any[]>([]);
  const [job, setJob] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const jobs = await getEmployerJobs();
        const foundJob = jobs.find((j: any) => j.id === resolvedParams.id);
        if (foundJob) setJob(foundJob);
        
        const cands = await getEmployerJobCandidates(resolvedParams.id);
        setCandidates(cands);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [resolvedParams.id]);

  const filteredCandidates = candidates.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedCandidates = [...filteredCandidates].sort((a, b) => {
    if (a.status === "PENDING" || a.status === "Processing") return 1;
    if (b.status === "PENDING" || b.status === "Processing") return -1;
    return (b.matchScore || 0) - (a.matchScore || 0);
  });

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black font-sans pb-24">
      <Navbar />
      
      <main className="max-w-6xl mx-auto px-6 pt-32">
        <Link href="/employer/dashboard" className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white mb-2">
              Candidate Pipeline
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400">
              Reviewing applicants for <span className="font-semibold text-zinc-900 dark:text-white">{job?.title || "Senior Full Stack Developer"}</span>
            </p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search candidates..." 
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-sm overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-50 dark:bg-zinc-950/50 border-b border-zinc-200 dark:border-zinc-800">
                  <th className="p-4 pl-8 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Candidate Name</th>
                  <th className="p-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Applied</th>
                  <th className="p-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Status</th>
                  <th className="p-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider text-center">AI Match Score</th>
                  <th className="p-4 pr-8 text-xs font-semibold text-zinc-500 uppercase tracking-wider text-right">View</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {sortedCandidates.map((candidate) => (
                  <tr 
                    key={candidate.id} 
                    onClick={() => router.push(`/employer/candidate/${candidate.id}`)}
                    className="hover:bg-zinc-50 dark:hover:bg-zinc-950/50 transition-colors group cursor-pointer"
                  >
                    <td className="p-4 pl-8">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-700 dark:text-emerald-400 font-bold border border-emerald-200 dark:border-emerald-800/30">
                          {candidate.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-zinc-900 dark:text-white group-hover:text-emerald-600 transition-colors">{candidate.name}</p>
                          <p className="text-xs text-zinc-500">{candidate.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">{candidate.appliedAt}</p>
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                        candidate.status === "Processing" ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400" :
                        candidate.status === "Interview" ? "bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800/30" :
                        "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/30"
                      }`}>
                        {candidate.status}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      {candidate.status === "Processing" || candidate.matchScore === null ? (
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-50 dark:bg-zinc-950 rounded-full border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-500">
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          Analyzing Resume...
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-full text-sm font-bold border border-green-200 dark:border-green-800/30">
                          <Zap className="w-4 h-4" />
                          {candidate.matchScore}%
                        </div>
                      )}
                    </td>
                    <td className="p-4 pr-8 text-right">
                      <button className="inline-flex items-center justify-center p-2 text-zinc-400 group-hover:text-emerald-600 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 group-hover:border-emerald-500 rounded-lg transition-all shadow-sm">
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
