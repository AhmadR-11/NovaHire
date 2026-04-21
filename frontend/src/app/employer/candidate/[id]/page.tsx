"use client";

import { use, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/shared/Navbar";
import { getCandidateById, updateCandidateStatus } from "@/lib/api";
import { ArrowLeft, Sparkles, FileText, CheckCircle2, XCircle, Zap, Loader2, Download, ExternalLink } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default function CandidateScorecardPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [candidate, setCandidate] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStatus, setCurrentStatus] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    getCandidateById(resolvedParams.id)
      .then(data => {
        setCandidate(data);
        setCurrentStatus(data.status);
        setIsProcessing(data.status === "Processing" || data.status === "PENDING");
        setIsLoading(false);
      })
      .catch(err => {
        console.error(err);
        setIsLoading(false);
      });
  }, [resolvedParams.id]);

  // Simulate AI processing finishing if it's currently processing
  useEffect(() => {
    if (isProcessing) {
      const timer = setTimeout(() => {
        setIsProcessing(false);
      }, 3500); // Fake delay to show the animation
      return () => clearTimeout(timer);
    }
  }, [isProcessing]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-black font-sans pb-24 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-500" />
      </div>
    );
  }

  if (!candidate) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-black font-sans pb-24 flex items-center justify-center">
        <p className="text-zinc-500 text-lg">Candidate application not found.</p>
      </div>
    );
  }

  const handleUpdateStatus = async (newStatus: string) => {
    setIsUpdating(true);
    try {
      await updateCandidateStatus(candidate.id, newStatus);
      setCurrentStatus(newStatus);
    } catch (e) {
      console.error(e);
    } finally {
      setIsUpdating(false);
    }
  };

  const isFinalDecision = currentStatus === "Rejected" || currentStatus === "Interview";

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black font-sans pb-24">
      <Navbar />
      
      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 pt-24 sm:pt-32">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Link href={`/employer/jobs/${candidate.jobId}/pipeline`} className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Pipeline
          </Link>
          
          <div className="flex items-center gap-3">
            {isFinalDecision ? (
              <div className={`px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 ${currentStatus === "Interview" ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"}`}>
                {currentStatus === "Interview" ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                Decision Made: {currentStatus}
              </div>
            ) : (
              <>
                <button 
                  onClick={() => handleUpdateStatus("Rejected")}
                  disabled={isUpdating || isProcessing}
                  className="px-4 py-2 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-900 dark:text-white rounded-lg text-sm font-semibold transition-colors disabled:opacity-50"
                >
                  {isUpdating ? <Loader2 className="w-4 h-4 animate-spin" /> : "Reject"}
                </button>
                <button 
                  onClick={() => handleUpdateStatus("Interview")}
                  disabled={isUpdating || isProcessing}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-semibold transition-colors disabled:opacity-50 flex items-center gap-2"
                >
                  {isUpdating && <Loader2 className="w-4 h-4 animate-spin" />}
                  Move to Interview
                </button>
              </>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-200px)] min-h-[800px]">
          
          {/* Left Panel: Raw PDF View (Mocked) */}
          <div className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 shadow-xl flex flex-col">
            <div className="bg-zinc-950 px-6 py-4 flex justify-between items-center border-b border-zinc-800">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-zinc-400" />
                <h2 className="text-zinc-200 font-medium">{candidate.name}_Resume.pdf</h2>
              </div>
              <div className="flex gap-2 text-zinc-400">
                <button className="p-2 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"><Download className="w-4 h-4" /></button>
                <button className="p-2 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"><ExternalLink className="w-4 h-4" /></button>
              </div>
            </div>
            
            <div className="flex-1 bg-[#525659] p-4 sm:p-8 overflow-y-auto flex justify-center items-start">
              {/* Fake PDF Document UI */}
              <div className="bg-white w-full max-w-[800px] min-h-[1056px] shadow-2xl p-12 space-y-6">
                <div className="border-b-2 border-zinc-200 pb-6 mb-6">
                  <h1 className="text-4xl font-serif font-bold text-zinc-900 mb-2">{candidate.name}</h1>
                  <p className="text-zinc-600 font-sans">{candidate.email} • (555) 123-4567 • linkedin.com/in/{candidate.name.toLowerCase().replace(' ', '')}</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 uppercase tracking-wider mb-3">Experience</h3>
                  <div className="mb-6">
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="font-bold text-zinc-800">Senior Developer at TechCorp</h4>
                      <span className="text-zinc-500 font-medium">2020 - Present</span>
                    </div>
                    <ul className="list-disc list-inside text-zinc-700 space-y-1 ml-2">
                      <li>Led the migration of legacy monolith to Next.js micro-frontend.</li>
                      <li>Improved Core Web Vitals by 40% across the main product suite.</li>
                      <li>Mentored a team of 5 junior developers in React best practices.</li>
                    </ul>
                  </div>
                  <div className="mb-6">
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="font-bold text-zinc-800">Web Developer at StartupX</h4>
                      <span className="text-zinc-500 font-medium">2017 - 2020</span>
                    </div>
                    <ul className="list-disc list-inside text-zinc-700 space-y-1 ml-2">
                      <li>Developed interactive dashboards using React and Redux.</li>
                      <li>Integrated RESTful APIs and optimized database queries.</li>
                    </ul>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 uppercase tracking-wider mb-3">Skills</h3>
                  <p className="text-zinc-700">JavaScript, TypeScript, React, Next.js, Node.js, HTML/CSS, Tailwind, Git, Agile</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: AI Match Analysis */}
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col overflow-hidden relative">
            <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 bg-emerald-50/50 dark:bg-emerald-950/20">
              <h2 className="text-lg font-bold flex items-center gap-2 text-zinc-900 dark:text-white">
                <Sparkles className="w-5 h-5 text-emerald-500" />
                NovaHire AI Analysis
              </h2>
            </div>

            <div className="flex-1 overflow-y-auto p-6 sm:p-8 relative">
              <AnimatePresence mode="wait">
                {isProcessing ? (
                  <motion.div 
                    key="processing"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm z-10"
                  >
                    <div className="relative">
                      <div className="w-20 h-20 border-4 border-emerald-100 dark:border-emerald-900/30 rounded-full"></div>
                      <div className="w-20 h-20 border-4 border-emerald-500 rounded-full border-t-transparent animate-spin absolute top-0 left-0"></div>
                      <Sparkles className="w-6 h-6 text-emerald-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                    </div>
                    <h3 className="mt-6 text-lg font-bold text-zinc-900 dark:text-white">AI Worker Processing</h3>
                    <p className="text-zinc-500 mt-2 text-center max-w-xs">Extracting skills, computing semantic match, and generating summary...</p>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="results"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                  >
                    {/* Match Score Display */}
                    <div className="flex flex-col items-center justify-center p-8 bg-zinc-50 dark:bg-zinc-950 rounded-3xl border border-zinc-200 dark:border-zinc-800">
                      <div className="w-32 h-32 relative flex items-center justify-center mb-4">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                          <path
                            className="text-zinc-200 dark:text-zinc-800"
                            strokeWidth="3"
                            stroke="currentColor"
                            fill="none"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          />
                          <path
                            className="text-emerald-500"
                            strokeWidth="3"
                            strokeDasharray={`${candidate.matchScore || 85}, 100`}
                            strokeLinecap="round"
                            stroke="currentColor"
                            fill="none"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-4xl font-black text-zinc-900 dark:text-white">{candidate.matchScore || 85}</span>
                          <span className="text-xs font-bold text-emerald-500">% Match</span>
                        </div>
                      </div>
                      <p className="text-center text-zinc-600 dark:text-zinc-400 font-medium">
                        Highly aligned with job requirements
                      </p>
                    </div>

                    {/* AI Summary */}
                    <div>
                      <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-4 border-b border-zinc-100 dark:border-zinc-800 pb-2">AI Executive Summary</h3>
                      <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed text-lg">
                        {candidate.summary || "This candidate demonstrates strong overall competency for the role. Their experience aligns well with the core responsibilities, though there may be minor gaps in specialized tooling."}
                      </p>
                    </div>

                    {/* Skills Checklist */}
                    <div>
                      <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-4 border-b border-zinc-100 dark:border-zinc-800 pb-2">Skills Verification</h3>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <h4 className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-3">Matched Skills</h4>
                          <ul className="space-y-3">
                            {(candidate.matchedSkills?.length ? candidate.matchedSkills : ["React", "JavaScript", "Problem Solving"]).map((skill: string) => (
                              <li key={skill} className="flex items-center gap-3 text-zinc-700 dark:text-zinc-300">
                                <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                                <span className="font-medium">{skill}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h4 className="text-xs font-bold text-red-600 dark:text-red-400 uppercase tracking-wider mb-3">Missing / Weak</h4>
                          <ul className="space-y-3">
                            {(candidate.missingSkills?.length ? candidate.missingSkills : ["GraphQL"]).map((skill: string) => (
                              <li key={skill} className="flex items-center gap-3 text-zinc-700 dark:text-zinc-300">
                                <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                                <span className="font-medium">{skill}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
