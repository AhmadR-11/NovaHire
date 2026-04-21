"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/shared/Navbar";
import { Search, MapPin, DollarSign, Clock, Zap, Filter, Briefcase, Loader2 } from "lucide-react";
import { getAllJobs } from "@/lib/api";

export default function JobBoardPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [jobs, setJobs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getAllJobs()
      .then(data => {
        setJobs(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error(err);
        setIsLoading(false);
      });
  }, []);

  const filters = ["All", "Full-time", "Contract", "Remote", "Engineering", "Design"];

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          job.company.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeFilter === "All") return matchesSearch;
    if (activeFilter === "Remote") return matchesSearch && job.location.toLowerCase().includes("remote");
    if (activeFilter === "Full-time" || activeFilter === "Contract") return matchesSearch && job.type === activeFilter;
    
    // Simple mock logic for Engineering/Design based on tags/title
    if (activeFilter === "Engineering") return matchesSearch && (job.title.includes("Engineer") || job.title.includes("Developer"));
    if (activeFilter === "Design") return matchesSearch && job.title.includes("Designer");
    
    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black font-sans">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-6 pt-32 pb-24">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white mb-4"
          >
            Find your next <span className="text-blue-600 dark:text-blue-500">opportunity</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl"
          >
            Explore AI-matched roles tailored perfectly to your skills and career goals.
          </motion.p>
        </div>

        {/* Search and Filters */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-4 shadow-sm mb-12"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search job titles, companies, or keywords..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>
            <button className="flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-medium transition-colors md:w-auto">
              <Search className="w-5 h-5" />
              Search
            </button>
          </div>

          <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-2 scrollbar-hide">
            <div className="flex items-center text-sm font-medium text-zinc-500 mr-2">
              <Filter className="w-4 h-4 mr-2" />
              Filters:
            </div>
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeFilter === filter 
                    ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow-sm" 
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Job List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {isLoading ? (
            <div className="col-span-full py-20 flex justify-center">
              <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
            </div>
          ) : filteredJobs.length > 0 ? (
            filteredJobs.map((job, index) => (
              <Link href={`/jobs/${job.id}`} key={job.id} className="block">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="group h-full flex flex-col justify-between bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 hover:shadow-xl hover:shadow-blue-500/5 hover:border-blue-500/30 transition-all cursor-pointer"
                >
                  <div>
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex gap-4">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold text-xl ${job.logoColor} shadow-md`}>
                          {job.company[0]}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {job.title}
                          </h3>
                          <p className="text-zinc-500 font-medium">{job.company}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-full text-sm font-bold border border-green-200 dark:border-green-800/30">
                        <Zap className="w-4 h-4" />
                        {job.matchScore}% Match
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 mb-6">
                      <div className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400 text-sm">
                        <MapPin className="w-4 h-4 text-zinc-400" />
                        {job.location}
                      </div>
                      <div className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400 text-sm">
                        <Briefcase className="w-4 h-4 text-zinc-400" />
                        {job.type}
                      </div>
                      <div className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400 text-sm">
                        <DollarSign className="w-4 h-4 text-zinc-400" />
                        {job.salary}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-8">
                      {job.tags.map((tag: string) => (
                        <span key={tag} className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 text-xs font-medium rounded-lg">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-zinc-100 dark:border-zinc-800">
                    <div className="flex items-center gap-1.5 text-zinc-400 text-sm">
                      <Clock className="w-4 h-4" />
                      Posted {job.postedAt}
                    </div>
                    <button className="px-6 py-2.5 bg-zinc-900 hover:bg-black dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-black font-semibold rounded-xl transition-colors pointer-events-none">
                      Apply Now
                    </button>
                  </div>
                </motion.div>
              </Link>
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-zinc-100 dark:bg-zinc-900 mb-4">
                <Search className="w-8 h-8 text-zinc-400" />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">No jobs found</h3>
              <p className="text-zinc-500">We couldn't find any jobs matching your current search or filters.</p>
              <button 
                onClick={() => { setSearchTerm(""); setActiveFilter("All"); }}
                className="mt-6 text-blue-600 font-medium hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
