'use client';

import { Sparkles, FileText, Award } from 'lucide-react';
import { ConnectWallet } from './ConnectWallet';

export function Hero() {
  return (
    <section className="relative overflow-hidden py-20 px-6">
      <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent"></div>
      
      <div className="relative max-w-7xl mx-auto">
        <div className="text-center space-y-6 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-border">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium">AI-Powered Resume Builder</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Build Your Professional
            <br />
            <span className="text-accent">On-Chain Identity</span>
          </h1>
          
          <p className="text-xl text-fg/70 max-w-2xl mx-auto">
            Optimize your resume with AI, earn verifiable endorsements, and showcase your skills on Base blockchain
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <ConnectWallet />
            <button className="btn-secondary">
              Learn More
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 max-w-4xl mx-auto">
            <div className="glass-card text-center">
              <FileText className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold mb-2">AI Optimization</h3>
              <p className="text-sm text-fg/70">Tailor resumes to job descriptions instantly</p>
            </div>
            
            <div className="glass-card text-center">
              <Award className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold mb-2">On-Chain Endorsements</h3>
              <p className="text-sm text-fg/70">Verifiable skill validation from peers</p>
            </div>
            
            <div className="glass-card text-center">
              <Sparkles className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Achievement Badges</h3>
              <p className="text-sm text-fg/70">Earn NFT badges for milestones</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
