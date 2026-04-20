"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { saveEmployerProfile } from "@/lib/mockData";
import { CheckCircle2, Building2, UploadCloud, Link as LinkIcon, Loader2, Image as ImageIcon } from "lucide-react";

export default function EmployerSetupPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  // Form Data
  const [formData, setFormData] = useState({
    companyName: "",
    websiteUrl: "",
    description: "",
    logoUploaded: false
  });
  
  const [logoName, setLogoName] = useState("");

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoName(file.name);
      setIsLoading(true);
      setTimeout(() => {
        setFormData(prev => ({ ...prev, logoUploaded: true }));
        setIsLoading(false);
      }, 1000);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.logoUploaded) {
      alert("Please upload a company logo to continue.");
      return;
    }

    setIsLoading(true);
    try {
      await saveEmployerProfile(formData);
      setSuccess(true);
      setTimeout(() => {
        router.push("/employer/dashboard");
      }, 1500);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 p-4 font-sans relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-xl bg-zinc-900 border border-zinc-800 rounded-3xl shadow-2xl overflow-hidden relative z-10 p-8 sm:p-12"
      >
        <div className="flex flex-col items-center mb-10">
          <div className="bg-emerald-600 p-3 rounded-2xl mb-4 shadow-lg shadow-emerald-500/30">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-center text-white">
            Company Profile Setup
          </h1>
          <p className="text-zinc-400 mt-2 text-center max-w-sm">
            Establish your company identity to start posting jobs and attracting top talent.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {success ? (
            <motion.div 
              key="success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-12 text-center"
            >
              <div className="w-20 h-20 bg-emerald-900/30 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="w-10 h-10 text-emerald-400" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Company Verified!</h2>
              <p className="text-zinc-400">Taking you to your employer dashboard...</p>
            </motion.div>
          ) : (
            <motion.form 
              key="form"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              onSubmit={handleSave}
              className="space-y-6"
            >
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-zinc-300">Company Name</label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-3 h-5 w-5 text-zinc-500" />
                  <input 
                    required
                    type="text"
                    value={formData.companyName}
                    onChange={e => setFormData({...formData, companyName: e.target.value})}
                    placeholder="e.g. NovaTech Solutions" 
                    className="w-full pl-10 pr-4 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all text-sm text-white placeholder:text-zinc-600"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-zinc-300">Website URL</label>
                <div className="relative">
                  <LinkIcon className="absolute left-3 top-3 h-5 w-5 text-zinc-500" />
                  <input 
                    required
                    type="url"
                    value={formData.websiteUrl}
                    onChange={e => setFormData({...formData, websiteUrl: e.target.value})}
                    placeholder="https://company.com" 
                    className="w-full pl-10 pr-4 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all text-sm text-white placeholder:text-zinc-600"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-sm font-medium text-zinc-300 flex items-center justify-between">
                  <span>Company Logo</span>
                  {formData.logoUploaded && <span className="text-emerald-400 text-xs font-semibold flex items-center gap-1"><CheckCircle2 className="w-3 h-3"/> Uploaded</span>}
                </label>
                
                <div className="relative">
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleLogoUpload} 
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                    disabled={formData.logoUploaded || isLoading}
                  />
                  <div className={`border-2 border-dashed rounded-2xl p-8 transition-colors text-center ${
                    formData.logoUploaded 
                      ? "border-emerald-500 bg-emerald-900/10" 
                      : "border-zinc-800 hover:border-emerald-500 hover:bg-emerald-900/10 bg-zinc-950"
                  }`}>
                    {isLoading && !formData.logoUploaded ? (
                      <div className="flex flex-col items-center justify-center">
                        <Loader2 className="w-10 h-10 text-emerald-500 animate-spin mb-4" />
                        <p className="text-sm font-medium text-emerald-400">Uploading...</p>
                      </div>
                    ) : formData.logoUploaded ? (
                      <div className="flex flex-col items-center justify-center">
                        <ImageIcon className="w-10 h-10 text-emerald-500 mb-4" />
                        <p className="text-sm font-medium text-emerald-400">{logoName} attached!</p>
                        <button 
                          type="button"
                          onClick={(e) => { e.preventDefault(); e.stopPropagation(); setFormData({...formData, logoUploaded: false}); setLogoName(""); }} 
                          className="text-xs text-zinc-500 underline mt-2 hover:text-zinc-400 relative z-20"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center">
                        <UploadCloud className="w-10 h-10 text-zinc-500 mb-4" />
                        <p className="text-sm font-medium text-zinc-300">Upload your company logo</p>
                        <p className="text-xs text-zinc-500 mt-2">JPG, PNG, SVG up to 2MB</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-zinc-300">Brief Description</label>
                <textarea 
                  required
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  placeholder="What does your company do?" 
                  rows={3}
                  className="w-full p-4 bg-zinc-950 border border-zinc-800 rounded-xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all text-sm text-white placeholder:text-zinc-600 resize-none"
                />
              </div>

              <button 
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-xl font-medium transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md shadow-emerald-500/20 disabled:opacity-70 disabled:hover:scale-100 mt-4"
              >
                {isLoading && formData.logoUploaded && <Loader2 className="w-5 h-5 animate-spin" />}
                Complete Setup
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
