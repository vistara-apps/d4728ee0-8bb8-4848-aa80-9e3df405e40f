'use client';

import { useState } from 'react';
import { Sparkles, Upload, Download } from 'lucide-react';

export function ResumeOptimizer() {
  const [jobDescription, setJobDescription] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizedResult, setOptimizedResult] = useState<string | null>(null);

  const handleOptimize = async () => {
    if (!jobDescription || !resumeText) return;
    
    setIsOptimizing(true);
    
    // Simulate AI optimization
    setTimeout(() => {
      setOptimizedResult(`
**Optimized Resume Summary:**

Experienced software engineer with 5+ years building scalable web applications. Expert in React, TypeScript, and Next.js with proven track record of delivering high-performance solutions. Strong focus on user experience and modern development practices.

**Key Skills Matched:**
• React & Next.js Development
• TypeScript & JavaScript
• API Design & Integration
• Performance Optimization
• Team Collaboration

**Suggested Improvements:**
• Add specific metrics (e.g., "Improved load time by 40%")
• Include relevant certifications
• Highlight leadership experience
• Emphasize problem-solving abilities
      `);
      setIsOptimizing(false);
    }, 2000);
  };

  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">AI Resume Optimizer</h2>
          <p className="text-xl text-fg/70">Tailor your resume to any job in seconds</p>
        </div>
        
        <div className="glass-card space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Job Description</label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description here..."
              className="input-field min-h-[120px] resize-none"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Your Resume</label>
            <textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste your resume text or upload a file..."
              className="input-field min-h-[200px] resize-none"
            />
            <button className="mt-3 btn-secondary text-sm">
              <Upload className="w-4 h-4 inline mr-2" />
              Upload Resume File
            </button>
          </div>
          
          <button
            onClick={handleOptimize}
            disabled={!jobDescription || !resumeText || isOptimizing}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isOptimizing ? (
              <>
                <Sparkles className="w-5 h-5 inline mr-2 animate-spin" />
                Optimizing...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 inline mr-2" />
                Optimize Resume
              </>
            )}
          </button>
          
          {optimizedResult && (
            <div className="mt-6 p-6 bg-surface rounded-lg border border-border animate-fade-in">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Optimization Results</h3>
                <button className="btn-secondary text-sm">
                  <Download className="w-4 h-4 inline mr-2" />
                  Download
                </button>
              </div>
              <div className="prose prose-invert max-w-none">
                <pre className="whitespace-pre-wrap text-sm text-fg/90">{optimizedResult}</pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
