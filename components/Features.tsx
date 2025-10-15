'use client';

import { Target, TrendingUp, Users, Zap } from 'lucide-react';

const features = [
  {
    icon: Target,
    title: 'Instant Resume Optimization',
    description: 'AI analyzes job descriptions and tailors your resume with relevant keywords and skills',
    color: 'text-blue-400',
  },
  {
    icon: TrendingUp,
    title: 'Skill Gap Analysis',
    description: 'Identify missing skills and get actionable suggestions to improve your profile',
    color: 'text-green-400',
  },
  {
    icon: Users,
    title: 'Peer Endorsements',
    description: 'Receive verifiable on-chain endorsements from your professional network',
    color: 'text-purple-400',
  },
  {
    icon: Zap,
    title: 'Achievement Badges',
    description: 'Earn NFT badges for optimization streaks and professional milestones',
    color: 'text-yellow-400',
  },
];

export function Features() {
  return (
    <section className="py-20 px-6 bg-surface/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Powerful Features</h2>
          <p className="text-xl text-fg/70">Everything you need to build a standout professional profile</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass-card hover:scale-105 transition-transform duration-200 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <feature.icon className={`w-10 h-10 ${feature.color} mb-4`} />
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-fg/70">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
