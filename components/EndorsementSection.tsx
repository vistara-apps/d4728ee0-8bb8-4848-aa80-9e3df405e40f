'use client';

import { useState } from 'react';
import { Award, Send, CheckCircle2 } from 'lucide-react';

interface Endorsement {
  id: string;
  skill: string;
  endorser: string;
  timestamp: string;
  verified: boolean;
}

export function EndorsementSection() {
  const [endorsements] = useState<Endorsement[]>([
    {
      id: '1',
      skill: 'React Development',
      endorser: 'alice.base.eth',
      timestamp: '2024-01-15',
      verified: true,
    },
    {
      id: '2',
      skill: 'TypeScript',
      endorser: 'bob.base.eth',
      timestamp: '2024-01-14',
      verified: true,
    },
    {
      id: '3',
      skill: 'Smart Contracts',
      endorser: 'charlie.base.eth',
      timestamp: '2024-01-13',
      verified: true,
    },
  ]);

  return (
    <section className="py-20 px-6 bg-surface/30">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Skill Endorsements</h2>
          <p className="text-xl text-fg/70">Build verifiable on-chain reputation</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="glass-card">
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Award className="w-6 h-6 text-accent" />
              Request Endorsement
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Skill</label>
                <input
                  type="text"
                  placeholder="e.g., React Development"
                  className="input-field"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Endorser (Basename)</label>
                <input
                  type="text"
                  placeholder="e.g., friend.base.eth"
                  className="input-field"
                />
              </div>
              
              <button className="btn-primary w-full">
                <Send className="w-4 h-4 inline mr-2" />
                Send Request
              </button>
            </div>
          </div>
          
          <div className="glass-card">
            <h3 className="text-xl font-semibold mb-6">Your Endorsements</h3>
            
            <div className="space-y-3">
              {endorsements.map((endorsement) => (
                <div
                  key={endorsement.id}
                  className="p-4 bg-surface rounded-lg border border-border hover:border-accent transition-colors duration-200"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium">{endorsement.skill}</span>
                        {endorsement.verified && (
                          <CheckCircle2 className="w-4 h-4 text-green-400" />
                        )}
                      </div>
                      <p className="text-sm text-fg/70">
                        Endorsed by {endorsement.endorser}
                      </p>
                      <p className="text-xs text-fg/50 mt-1">{endorsement.timestamp}</p>
                    </div>
                    <span className="badge text-xs">On-Chain</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
