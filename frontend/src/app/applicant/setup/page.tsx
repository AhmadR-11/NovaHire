"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { saveApplicantProfile } from "@/lib/mockData";
import { CheckCircle2, FileText, UploadCloud, User, Loader2, Phone, Briefcase } from "lucide-react";

export default function ApplicantSetupPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  // Form Data
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    resumeUploaded: false
  });

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleSave = async () => {
    // Basic validation
    if (!formData.resumeUploaded) {
      alert("Please upload a resume to continue.");
      return;
    }

    setIsLoading(true);
    try {
      await saveApplicantProfile(formData);
      setSuccess(true);
      setTimeout(() => {
        router.push("/jobs"); // Mock redirect to jobs after setup
      }, 1500);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const [fileName, setFileName] = useState("");

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      setIsLoading(true);
      // Simulate file upload processing time
      setTimeout(() => {
        setFormData(prev => ({ ...prev, resumeUploaded: true }));
        setIsLoading(false);
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-black p-4 font-sans relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-2xl shadow-zinc-200/50 dark:shadow-none overflow-hidden relative z-10 p-8 sm:p-12"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="bg-blue-600 p-3 rounded-2xl mb-4 shadow-lg shadow-blue-500/30">
            <Briefcase className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-center text-zinc-900 dark:text-white">
            Complete your profile
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-2 text-center max-w-sm">
            Let's get you set up so you can start applying to jobs with one click.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center justify-between mb-8 relative">
          <div className="absolute left-0 right-0 h-1 bg-zinc-100 dark:bg-zinc-800 top-1/2 -translate-y-1/2 z-0 rounded-full" />
          <motion.div 
            className="absolute left-0 h-1 bg-blue-600 top-1/2 -translate-y-1/2 z-0 rounded-full" 
            initial={{ width: "0%" }}
            animate={{ width: step === 1 ? "50%" : "100%" }}
            transition={{ duration: 0.5 }}
          />
          <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step >= 1 ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30' : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-500'}`}>1</div>
          <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step >= 2 ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30' : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-500'}`}>2</div>
        </div>

        <AnimatePresence mode="wait">
          {success ? (
            <motion.div 
              key="success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-12 text-center"
            >
              <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-600 dark:text-green-400" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Profile Saved!</h2>
              <p className="text-zinc-500 dark:text-zinc-400">Taking you to the job board...</p>
            </motion.div>
          ) : step === 1 ? (
            <motion.form 
              key="step1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              onSubmit={handleNext}
              className="space-y-6"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">First Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-5 w-5 text-zinc-400" />
                    <input 
                      required
                      type="text"
                      value={formData.firstName}
                      onChange={e => setFormData({...formData, firstName: e.target.value})}
                      placeholder="John" 
                      className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-sm"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Last Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-5 w-5 text-zinc-400" />
                    <input 
                      required
                      type="text"
                      value={formData.lastName}
                      onChange={e => setFormData({...formData, lastName: e.target.value})}
                      placeholder="Doe" 
                      className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-5 w-5 text-zinc-400" />
                  <input 
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    placeholder="+1 (555) 000-0000" 
                    className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-sm"
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md shadow-blue-500/20 mt-4"
              >
                Continue to Resume
              </button>
            </motion.form>
          ) : (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-4">
                <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 flex items-center justify-between">
                  <span>Upload Resume (PDF, DOCX)</span>
                  {formData.resumeUploaded && <span className="text-green-500 text-xs font-semibold flex items-center gap-1"><CheckCircle2 className="w-3 h-3"/> Uploaded</span>}
                </label>
                
                <div className="relative">
                  <input 
                    type="file" 
                    accept=".pdf,.doc,.docx" 
                    onChange={handleFileUpload} 
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                    disabled={formData.resumeUploaded || isLoading}
                  />
                  <div className={`border-2 border-dashed rounded-2xl p-8 transition-colors text-center ${
                    formData.resumeUploaded 
                      ? "border-green-500 bg-green-50 dark:bg-green-900/10" 
                      : "border-zinc-200 dark:border-zinc-800 hover:border-blue-500 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/10 bg-zinc-50 dark:bg-zinc-950"
                  }`}>
                    {isLoading && !formData.resumeUploaded ? (
                      <div className="flex flex-col items-center justify-center">
                        <Loader2 className="w-10 h-10 text-blue-500 animate-spin mb-4" />
                        <p className="text-sm font-medium text-blue-600">Uploading...</p>
                      </div>
                    ) : formData.resumeUploaded ? (
                      <div className="flex flex-col items-center justify-center">
                        <FileText className="w-10 h-10 text-green-500 mb-4" />
                        <p className="text-sm font-medium text-green-600">{fileName} attached!</p>
                        <button 
                          type="button"
                          onClick={(e) => { e.preventDefault(); e.stopPropagation(); setFormData({...formData, resumeUploaded: false}); setFileName(""); }} 
                          className="text-xs text-zinc-500 underline mt-2 hover:text-zinc-700 relative z-20"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center">
                        <UploadCloud className="w-10 h-10 text-zinc-400 mb-4" />
                        <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Click to upload or drag & drop</p>
                        <p className="text-xs text-zinc-500 mt-2">Max file size: 5MB</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  onClick={() => setStep(1)}
                  className="w-1/3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-900 dark:text-white py-3 rounded-xl font-medium transition-colors"
                >
                  Back
                </button>
                <button 
                  onClick={handleSave}
                  disabled={isLoading}
                  className="w-2/3 flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md shadow-blue-500/20 disabled:opacity-70 disabled:hover:scale-100"
                >
                  {isLoading && formData.resumeUploaded && <Loader2 className="w-5 h-5 animate-spin" />}
                  Save and Continue
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
