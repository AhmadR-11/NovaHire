"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Bot, Sparkles, Building2, Users } from "lucide-react";
import { Navbar } from "@/components/shared/Navbar";

export default function LandingPage() {
  const router = useRouter();

  const handleNav = (path: string) => {
    const isLoggedIn = false; // Mock auth state for now
    if (!isLoggedIn) {
      router.push("/auth/login");
    } else {
      router.push(path);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black font-sans selection:bg-blue-500/30">
      <Navbar />
      
      <main className="relative flex flex-col items-center justify-center min-h-screen px-6 pt-24 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/10 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="relative z-10 flex flex-col items-center max-w-4xl text-center mt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 px-3 py-1 mb-8 text-sm font-medium text-blue-600 bg-blue-50 dark:bg-blue-900/30 dark:text-blue-400 rounded-full border border-blue-200 dark:border-blue-800/50"
          >
            <Sparkles className="w-4 h-4" />
            <span>The Next Generation AI ATS</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-zinc-900 to-zinc-500 dark:from-white dark:to-zinc-500 mb-8 leading-[1.1]"
          >
            Hire Smarter,<br className="hidden sm:block" /> Not Harder with AI.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mb-12"
          >
            NovaHire seamlessly connects top talent with visionary companies using advanced AI matching, automated screening, and intelligent insights.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <button
              onClick={() => handleNav("/jobs")}
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 text-base font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-full transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/25 cursor-pointer"
            >
              <Users className="w-5 h-5" />
              Find Your Dream Job
            </button>
            <button
              onClick={() => handleNav("/employer")}
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 text-base font-semibold text-zinc-900 bg-white border border-zinc-200 hover:border-zinc-300 dark:text-white dark:bg-zinc-900 dark:border-zinc-800 dark:hover:border-zinc-700 rounded-full transition-all hover:scale-105 active:scale-95 shadow-sm cursor-pointer"
            >
              <Building2 className="w-5 h-5" />
              Post a Job for Free
            </button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl text-left pb-20"
          >
            {[
              { title: "AI Skill Matching", desc: "Our models analyze resumes to find the perfect fit instantly." },
              { title: "Automated Screening", desc: "Save hours with AI-driven initial candidate assessments." },
              { title: "Bias Reduction", desc: "Fair and objective evaluation based purely on merit and skills." }
            ].map((feature, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
                <Bot className="w-8 h-8 text-blue-500 mb-4" />
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm">{feature.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
