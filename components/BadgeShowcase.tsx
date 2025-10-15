'use client';

import { Trophy, Flame, Star, Target } from 'lucide-react';

const badges = [
  {
    icon: Flame,
    title: 'Resume Pro',
    description: '10 resumes optimized',
    earned: true,
    color: 'text-orange-400',
  },
  {
    icon: Star,
    title: 'Skill Master',
    description: '5 endorsements received',
    earned: true,
    color: 'text-yellow-400',
  },
  {
    icon: Target,
    title: 'Job Hunter',
    description: '20 applications tracked',
    earned: false,
    color: 'text-blue-400',
  },
  {
    icon: Trophy,
    title: 'Network Builder',
    description: '10 connections made',
    earned: false,
    color: 'text-purple-400',
  },
];

export function BadgeShowcase() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Achievement Badges</h2>
          <p className="text-xl text-fg/70">Earn NFT badges for your accomplishments</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((badge, index) => (
            <div
              key={index}
              className={`glass-card text-center ${
                badge.earned ? 'border-accent' : 'opacity-60'
              } hover:scale-105 transition-transform duration-200`}
            >
              <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
                badge.earned ? 'bg-accent/20' : 'bg-surface'
              }`}>
                <badge.icon className={`w-8 h-8 ${badge.color}`} />
              </div>
              
              <h3 className="font-semibold mb-2">{badge.title}</h3>
              <p className="text-sm text-fg/70 mb-3">{badge.description}</p>
              
              {badge.earned ? (
                <span className="badge text-xs">Earned</span>
              ) : (
                <span className="text-xs text-fg/50">Locked</span>
              )}
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <button className="btn-primary">
            View All Badges
          </button>
        </div>
      </div>
    </section>
  );
}
