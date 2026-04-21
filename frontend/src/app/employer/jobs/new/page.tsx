"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/shared/Navbar";
import { saveJobPosting } from "@/lib/api";
import { ArrowLeft, Briefcase, MapPin, DollarSign, Loader2, X, Tags, AlignLeft } from "lucide-react";
import Link from "next/link";

export default function CreateJobPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    salary: "",
    description: "",
  });

  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");

  const handleAddSkill = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const val = skillInput.trim().replace(/,/g, '');
      if (val && !skills.includes(val)) {
        setSkills([...skills, val]);
        setSkillInput("");
      }
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (skills.length === 0) {
      alert("Please add at least one required skill.");
      return;
    }

    setIsLoading(true);
    try {
      await saveJobPosting({ 
        title: formData.title,
        location: formData.location,
        salaryRange: formData.salary,
        description: formData.description,
        requiredSkills: skills 
      });
      router.push("/employer/dashboard");
    } catch (err) {
      console.error(err);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black font-sans pb-24">
      <Navbar />
      
      <main className="max-w-3xl mx-auto px-6 pt-32">
        <Link href="/employer/dashboard" className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        <div className="mb-10">
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white mb-2">
            Create a Job Posting
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            Fill out the details below to publish your job to thousands of active candidates.
          </p>
        </div>

        <motion.form 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 sm:p-10 shadow-sm space-y-8"
        >
          {/* Basic Details */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white border-b border-zinc-100 dark:border-zinc-800 pb-2">Basic Details</h3>
            
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Job Title</label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-3 h-5 w-5 text-zinc-400" />
                <input 
                  required
                  type="text"
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  placeholder="e.g. Senior Frontend Engineer" 
                  className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all text-sm text-zinc-900 dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-5 w-5 text-zinc-400" />
                  <input 
                    required
                    type="text"
                    value={formData.location}
                    onChange={e => setFormData({...formData, location: e.target.value})}
                    placeholder="e.g. Remote, US" 
                    className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all text-sm text-zinc-900 dark:text-white"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Salary Range</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-3 h-5 w-5 text-zinc-400" />
                  <input 
                    required
                    type="text"
                    value={formData.salary}
                    onChange={e => setFormData({...formData, salary: e.target.value})}
                    placeholder="e.g. $130k - $160k" 
                    className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all text-sm text-zinc-900 dark:text-white"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Dynamic Tags for Skills */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white border-b border-zinc-100 dark:border-zinc-800 pb-2">Required Skills</h3>
            
            <div className="space-y-3">
              <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Add tags (Press Enter after each)</label>
              <div className="relative">
                <Tags className="absolute left-3 top-3 h-5 w-5 text-zinc-400" />
                <input 
                  type="text"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={handleAddSkill}
                  placeholder="e.g. React, TypeScript, Node.js..." 
                  className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all text-sm text-zinc-900 dark:text-white"
                />
              </div>
              
              <div className="flex flex-wrap gap-2 pt-2">
                {skills.map((skill) => (
                  <span 
                    key={skill} 
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 font-medium text-sm rounded-lg border border-emerald-200 dark:border-emerald-800/30"
                  >
                    {skill}
                    <button 
                      type="button"
                      onClick={() => removeSkill(skill)}
                      className="hover:text-emerald-900 dark:hover:text-emerald-200 focus:outline-none"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Job Description */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white border-b border-zinc-100 dark:border-zinc-800 pb-2">Job Description</h3>
            
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
                <AlignLeft className="w-4 h-4" />
                Description (Rich Text)
              </label>
              {/* Mock Rich Text Editor Toolbar */}
              <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-emerald-500/50 focus-within:border-emerald-500 transition-all">
                <div className="bg-zinc-50 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 px-3 py-2 flex gap-2">
                  <button type="button" className="p-1.5 text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-md font-bold">B</button>
                  <button type="button" className="p-1.5 text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-md italic font-serif">I</button>
                  <button type="button" className="p-1.5 text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-md underline">U</button>
                </div>
                <textarea 
                  required
                  rows={8}
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  placeholder="Describe the role, responsibilities, and who you are looking for..." 
                  className="w-full p-4 bg-zinc-50/50 dark:bg-black/50 outline-none text-sm text-zinc-900 dark:text-white resize-y"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex justify-end gap-4">
            <Link 
              href="/employer/dashboard"
              className="px-6 py-3 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-900 dark:text-white rounded-xl font-semibold transition-colors"
            >
              Cancel
            </Link>
            <button 
              type="submit"
              disabled={isLoading}
              className="flex justify-center items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-xl font-bold transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:hover:scale-100 shadow-md shadow-emerald-500/20"
            >
              {isLoading && <Loader2 className="w-5 h-5 animate-spin" />}
              Publish Job
            </button>
          </div>
        </motion.form>
      </main>
    </div>
  );
}
