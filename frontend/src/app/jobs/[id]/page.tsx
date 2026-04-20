"use client";

import { useState, use } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/shared/Navbar";
import { mockJobs } from "@/lib/mockData";
import { ArrowLeft, MapPin, DollarSign, Clock, Zap, Briefcase, FileText, UploadCloud, CheckCircle2, Loader2, X } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default function JobDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const job = mockJobs.find(j => j.id === resolvedParams.id);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [resumeOption, setResumeOption] = useState<"on_file" | "new">("on_file");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [newFileName, setNewFileName] = useState("");

  if (!job) {
    notFound();
  }

  const handleApply = () => {
    setIsModalOpen(true);
  };

  const handleSubmitApplication = () => {
    // Validation
    if (resumeOption === "new" && !newFileName) {
      alert("Please select a file to upload as your new resume.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsModalOpen(false);
        setIsSuccess(false);
        // Reset state for next time
        setResumeOption("on_file");
        setNewFileName("");
      }, 2000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black font-sans">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-6 pt-32 pb-24">
        <Link href="/jobs" className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Job Board
        </Link>

        {/* Header */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 mb-8 shadow-sm">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
            <div className="flex items-center gap-6">
              <div className={`w-20 h-20 rounded-3xl flex items-center justify-center text-white font-bold text-3xl ${job.logoColor} shadow-lg`}>
                {job.company[0]}
              </div>
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white mb-2">
                  {job.title}
                </h1>
                <p className="text-lg text-zinc-600 dark:text-zinc-400 font-medium">
                  {job.company}
                </p>
              </div>
            </div>
            <button 
              onClick={handleApply}
              className="w-full md:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/25 cursor-pointer"
            >
              Apply Now
            </button>
          </div>

          <div className="flex flex-wrap gap-6 border-t border-zinc-100 dark:border-zinc-800 pt-6">
            <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-300">
              <MapPin className="w-5 h-5 text-zinc-400" />
              <span className="font-medium">{job.location}</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-300">
              <Briefcase className="w-5 h-5 text-zinc-400" />
              <span className="font-medium">{job.type}</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-300">
              <DollarSign className="w-5 h-5 text-zinc-400" />
              <span className="font-medium">{job.salary}</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-1.5 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-full font-bold border border-green-200 dark:border-green-800/30">
              <Zap className="w-4 h-4" />
              {job.matchScore}% AI Match
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold mb-6">About the Role</h2>
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8 text-lg">
            {job.description}
          </p>

          <h3 className="text-xl font-bold mb-4">Requirements</h3>
          <ul className="space-y-3 mb-8">
            {job.requirements?.map((req, i) => (
              <li key={i} className="flex items-start gap-3 text-zinc-600 dark:text-zinc-400">
                <CheckCircle2 className="w-6 h-6 text-blue-500 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">{req}</span>
              </li>
            ))}
          </ul>
        </div>
      </main>

      {/* Application Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/40 dark:bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden relative"
            >
              {isSuccess ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-12 flex flex-col items-center justify-center text-center"
                >
                  <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10 text-green-600 dark:text-green-400" />
                  </div>
                  <h2 className="text-2xl font-bold mb-2">Application Submitted!</h2>
                  <p className="text-zinc-500 dark:text-zinc-400">The employer will review your profile shortly.</p>
                </motion.div>
              ) : (
                <>
                  <div className="flex items-center justify-between p-6 border-b border-zinc-100 dark:border-zinc-800">
                    <h2 className="text-xl font-bold">Apply for {job.title}</h2>
                    <button 
                      onClick={() => setIsModalOpen(false)}
                      className="p-2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="p-6">
                    <div className="bg-zinc-50 dark:bg-zinc-950 rounded-2xl p-4 mb-6 flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex flex-shrink-0 items-center justify-center text-white font-bold text-xl ${job.logoColor}`}>
                        {job.company[0]}
                      </div>
                      <div>
                        <p className="font-semibold text-zinc-900 dark:text-white">{job.company}</p>
                        <p className="text-sm text-zinc-500">{job.location}</p>
                      </div>
                    </div>

                    <h3 className="font-semibold text-zinc-900 dark:text-white mb-4">Resume Options</h3>
                    
                    <div className="space-y-3 mb-8">
                      <label className={`flex items-center p-4 border-2 rounded-2xl cursor-pointer transition-colors ${resumeOption === "on_file" ? "border-blue-500 bg-blue-50/50 dark:bg-blue-900/10" : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700"}`}>
                        <input 
                          type="radio" 
                          name="resume" 
                          value="on_file" 
                          checked={resumeOption === "on_file"}
                          onChange={() => setResumeOption("on_file")}
                          className="w-5 h-5 text-blue-600 focus:ring-blue-500 border-zinc-300"
                        />
                        <div className="ml-4 flex items-center gap-3">
                          <FileText className="w-5 h-5 text-blue-500" />
                          <div>
                            <p className="font-medium text-zinc-900 dark:text-zinc-200">Use resume on file</p>
                            <p className="text-sm text-zinc-500">JohnDoe_Resume.pdf</p>
                          </div>
                        </div>
                      </label>

                      <label className={`relative flex items-center p-4 border-2 rounded-2xl cursor-pointer transition-colors ${resumeOption === "new" ? "border-blue-500 bg-blue-50/50 dark:bg-blue-900/10" : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700"}`}>
                        <input 
                          type="file" 
                          accept=".pdf,.doc,.docx"
                          onClick={() => setResumeOption("new")}
                          onChange={(e) => {
                             if (e.target.files?.[0]) setNewFileName(e.target.files[0].name);
                          }}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                        />
                        <input 
                          type="radio" 
                          name="resume" 
                          value="new" 
                          readOnly
                          checked={resumeOption === "new"}
                          className="w-5 h-5 text-blue-600 focus:ring-blue-500 border-zinc-300 relative z-20 pointer-events-none"
                        />
                        <div className="ml-4 flex items-center gap-3 relative z-20 pointer-events-none">
                          {newFileName ? <FileText className="w-5 h-5 text-green-500" /> : <UploadCloud className="w-5 h-5 text-zinc-400" />}
                          <div>
                            <p className={`font-medium ${newFileName ? 'text-green-600 dark:text-green-500' : 'text-zinc-900 dark:text-zinc-200'}`}>
                              {newFileName ? "New resume attached" : "Upload new resume"}
                            </p>
                            <p className="text-sm text-zinc-500">{newFileName ? newFileName : "PDF, DOC, DOCX up to 5MB"}</p>
                          </div>
                        </div>
                      </label>
                    </div>

                    <div className="flex gap-4">
                      <button 
                        onClick={() => setIsModalOpen(false)}
                        className="flex-1 py-3.5 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-900 dark:text-white rounded-xl font-semibold transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={handleSubmitApplication}
                        disabled={isSubmitting}
                        className="flex-1 flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-xl font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:hover:scale-100 shadow-md shadow-blue-500/20 cursor-pointer"
                      >
                        {isSubmitting && <Loader2 className="w-5 h-5 animate-spin" />}
                        Submit Application
                      </button>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
